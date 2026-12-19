import { describe, expect, it } from "vitest";
import { RESOURCES } from "@/components/data";
import { COVENANT_CA_GET_HELP, COVENANT_CA_SITES } from "./covenant-california.js";

describe("Covenant House catalog rows", () => {
  it("keeps city shelter listings in Housing and open 24/7", () => {
    for (const site of COVENANT_CA_SITES) {
      const row = RESOURCES[site.id];
      expect(row).toBeTruthy();
      expect(row.cat).toBe("Housing");
      expect(row.catColor).toBe("sky");
      expect(row.open247).toBe(true);
      expect(row.meta).toBeTruthy();
      expect(row.phone).toBe(site.phone);
    }
  });

  it("gives the overview listing official site numbers and the get-help page", () => {
    const row = RESOURCES.covenant;
    expect(row.phone).toBeNull();
    expect(row.url).toBe(COVENANT_CA_GET_HELP);
    expect(row.open247).toBe(true);
    expect((row.sites || []).map((site) => site.phone)).toEqual(
      COVENANT_CA_SITES.map((site) => site.phone)
    );
  });
});
