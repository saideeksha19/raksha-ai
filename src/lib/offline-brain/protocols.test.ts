import { describe, expect, it } from "vitest";
import { FIRST_AID_PROTOCOLS, filterProtocols, getProtocolById } from "@/lib/first-aid";

describe("offline emergency protocol access (local bundled data)", () => {
  it("provides all 14 verified protocols offline from local bundle with required fields", () => {
    expect(FIRST_AID_PROTOCOLS).toHaveLength(14);
    for (const p of FIRST_AID_PROTOCOLS) {
      expect(p.title).toBeTruthy();
      expect(p.category).toBeTruthy();
      expect(p.immediatePriorities.length).toBeGreaterThan(0);
      expect(p.steps.length).toBeGreaterThan(0);
      expect(p.actionsToAvoid.length).toBeGreaterThan(0);
      expect(p.warningSigns.length).toBeGreaterThan(0);
      expect(p.whenToSeekProfessionalHelp.length).toBeGreaterThan(0);
      expect(p.whenToCallEmergencyServices.length).toBeGreaterThan(0);
      expect(p.medicalSource.name).toBeTruthy();
      expect(p.medicalSource.url).toMatch(/^https?:\/\//);
      expect(p.lastReviewed).toBeTruthy();
    }
  });

  it("searches locally across names, categories, symptoms/tags, priorities, and warning signs", () => {
    expect(filterProtocols(FIRST_AID_PROTOCOLS, { query: "choking" }).some((p) => p.id === "choking")).toBe(true);
    expect(filterProtocols(FIRST_AID_PROTOCOLS, { query: "severe bleeding" }).some((p) => p.id === "severe-bleeding")).toBe(true);
    expect(filterProtocols(FIRST_AID_PROTOCOLS, { query: "burns" }).some((p) => p.id === "burns-and-scalds")).toBe(true);
    // symptoms/tags/priority/warning content search (locally bundled data)
    expect(filterProtocols(FIRST_AID_PROTOCOLS, { query: "unresponsive" }).length).toBeGreaterThan(0);
  });

  it("filters by category locally", () => {
    const bleeding = filterProtocols(FIRST_AID_PROTOCOLS, { query: "", category: "Bleeding & wounds" });
    expect(bleeding.length).toBeGreaterThan(0);
    expect(bleeding.every((p) => p.category === "Bleeding & wounds")).toBe(true);
  });

  it("retrieves protocol details and handles missing protocols", () => {
    const p = getProtocolById(FIRST_AID_PROTOCOLS, "choking");
    expect(p?.title.toLowerCase()).toContain("chok");
    expect(getProtocolById(FIRST_AID_PROTOCOLS, "not-a-real-id")).toBeUndefined();
  });

  it("does not depend on Gemini or API for offline search (pure local functions)", () => {
    const results = filterProtocols(FIRST_AID_PROTOCOLS, { query: "fainting" });
    expect(results.some((p) => p.id === "fainting")).toBe(true);
  });
});
