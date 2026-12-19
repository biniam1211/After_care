import { describe, expect, it } from "vitest";
import {
  decodeShare,
  encodeShare,
  emptyPlan,
  mergePlans,
  normalizePlan,
  planHasChoices,
  plansShareChoices,
} from "./my-plan.js";

describe("my-plan share encoding", () => {
  it("round-trips non-PII plan fields", () => {
    const plan = normalizePlan({
      age: "17",
      county: "Orange",
      resources: ["211", "988"],
      quests: ["drivers-license"],
      checklist: ["Get learner's permit"],
    });
    const token = encodeShare(plan);
    const back = decodeShare(token);
    expect(back.age).toBe("17");
    expect(back.county).toBe("Orange");
    expect(back.resources).toEqual(["211", "988"]);
    expect(back.quests).toEqual(["drivers-license"]);
  });

  it("rejects garbage tokens", () => {
    expect(decodeShare("not-valid")).toBeNull();
  });

  it("empty plan has version 1", () => {
    expect(emptyPlan().version).toBe(1);
  });
});

describe("my-plan merge", () => {
  it("detects an existing local plan", () => {
    expect(planHasChoices(emptyPlan())).toBe(false);
    expect(planHasChoices(normalizePlan({ resources: ["211"] }))).toBe(true);
  });

  it("unions resource ids without dropping local saves", () => {
    const local = normalizePlan({ age: "18", resources: ["211"] });
    const shared = normalizePlan({ age: "17", resources: ["988"], county: "Orange" });
    const merged = mergePlans(local, shared);
    expect(merged.age).toBe("17");
    expect(merged.county).toBe("Orange");
    expect(merged.resources).toEqual(["211", "988"]);
  });

  it("treats a just-imported share as the same plan, not a conflict", () => {
    const shared = normalizePlan({
      age: "18",
      county: "Orange",
      resources: ["211"],
    });
    expect(plansShareChoices(shared, { ...shared, updatedAt: "2026-01-01T00:00:00.000Z" })).toBe(
      true
    );
    expect(plansShareChoices(shared, normalizePlan({ resources: ["988"] }))).toBe(false);
  });
});
