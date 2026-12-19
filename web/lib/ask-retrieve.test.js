import { describe, expect, it } from "vitest";
import { RESOURCES } from "@/components/data";
import {
  buildCitedAskReply,
  retrieveAskHits,
  resolveCaliforniaCounty,
} from "./ask-retrieve.js";

describe("retrieveAskHits", () => {
  it("returns housing-related hits for kicked-out style questions", () => {
    const hits = retrieveAskHits("I got kicked out and need a place to sleep");
    expect(hits.length).toBeGreaterThan(0);
    const hay = hits.map((h) => `${h.title} ${h.blurb}`).join(" ").toLowerCase();
    expect(hay).toMatch(/shelter|housing|covenant|sleep|homeless|211/);
  });

  it("returns Medi-Cal / health hits", () => {
    const hits = retrieveAskHits("How do I keep Medi-Cal after aging out?");
    expect(hits.length).toBeGreaterThan(0);
  });
});

describe("buildCitedAskReply", () => {
  it("includes citations for food questions", () => {
    const reply = buildCitedAskReply("I'm hungry and need food stamps");
    expect(reply.refuseGuess).toBe(false);
    expect(reply.citations.length).toBeGreaterThan(0);
    expect(reply.followups.length).toBeGreaterThan(0);
    expect(reply.followups[0]).toEqual(
      expect.objectContaining({ field: "age", options: expect.any(Array) })
    );
  });

  it("refuses to guess when nothing matches", () => {
    const reply = buildCitedAskReply("xyzzy qqq plugh zorblax");
    expect(reply.refuseGuess).toBe(true);
    expect(reply.resources).toEqual(expect.arrayContaining(["211", "988"]));
  });

  it("answers kid-style Chafee questions with citations", () => {
    const reply = buildCitedAskReply("is there free money for college if I was in foster care?");
    expect(reply.citations.length + reply.resources.length).toBeGreaterThan(0);
  });

  it("answers ID / documents kid-style questions", () => {
    const reply = buildCitedAskReply("I need my birth certificate and social security card");
    expect(reply.steps.length).toBeGreaterThan(0);
  });

  it("drops follow-ups once age, county, and situation are set", () => {
    const reply = buildCitedAskReply("I'm hungry and need food stamps", {
      age: "18-20",
      county: "Los Angeles",
      situation: "money",
    });
    expect(reply.followups).toEqual([]);
  });

  it("does not treat partial county text as a match", () => {
    expect(resolveCaliforniaCounty("San")).toBeNull();
    expect(resolveCaliforniaCounty("San Diego County")).toBe("San Diego");
    const unique = retrieveAskHits("food stamps", { county: "Orange" });
    retrieveAskHits("food stamps", { county: "San" });
    expect(
      unique.every((hit) => {
        if (hit.kind !== "resource") return true;
        const counties = RESOURCES[hit.id]?.counties || [];
        return counties.includes("Statewide") || counties.includes("Orange");
      })
    ).toBe(true);
    const reply = buildCitedAskReply("I'm hungry and need food stamps", { county: "San" });
    expect(reply.answer).not.toMatch(/in San County/i);
    expect(reply.followups.some((f) => f.field === "county")).toBe(true);
  });

  it("boosts listings whose ages overlap the selected band", () => {
    expect(RESOURCES.covenant.ages).toBe("18-24");
    const hits = retrieveAskHits("Covenant House shelter", { age: "18-20" });
    expect(hits.some((h) => h.id === "covenant" || String(h.id).startsWith("covenant-"))).toBe(
      true
    );
  });
});
