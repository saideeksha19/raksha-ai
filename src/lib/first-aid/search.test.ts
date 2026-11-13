import { describe, expect, it } from "vitest";
import { FIRST_AID_PROTOCOLS } from "./protocols";
import { filterProtocols, getProtocolById, getCommonEmergencies } from "./search";

describe("first-aid search and filtering", () => {
  it("searches by emergency name, symptom/tag, and text safely", () => {
    const burns = filterProtocols(FIRST_AID_PROTOCOLS, { query: "burn", category: "all" });
    expect(burns.some((p) => p.id === "burns-and-scalds")).toBe(true);

    const seizure = filterProtocols(FIRST_AID_PROTOCOLS, { query: "convulsion", category: "all" });
    expect(seizure.some((p) => p.id === "seizures")).toBe(true);

    const cpr = filterProtocols(FIRST_AID_PROTOCOLS, { query: "cpr", category: "all" });
    expect(cpr.some((p) => p.id === "cardiac-arrest-recognition-and-response")).toBe(true);
  });

  it("filters by category and combines with search", () => {
    const airway = filterProtocols(FIRST_AID_PROTOCOLS, { query: "", category: "Breathing & airway" });
    expect(airway.length).toBeGreaterThan(0);
    expect(airway.every((p) => p.category === "Breathing & airway")).toBe(true);

    const combined = filterProtocols(FIRST_AID_PROTOCOLS, { query: "bleeding", category: "Bleeding & wounds" });
    expect(combined.length).toBeGreaterThan(0);
    expect(combined.every((p) => p.category === "Bleeding & wounds")).toBe(true);
    expect(combined.some((p) => p.id === "severe-bleeding")).toBe(true);
  });

  it("handles empty and no-match searches safely without crashing", () => {
    const all = filterProtocols(FIRST_AID_PROTOCOLS, { query: "", category: "all" });
    expect(all.length).toBe(FIRST_AID_PROTOCOLS.length);

    const none = filterProtocols(FIRST_AID_PROTOCOLS, { query: "zzzz-no-such-emergency-xyz", category: "all" });
    expect(none).toEqual([]);

    const noneInCategory = filterProtocols(FIRST_AID_PROTOCOLS, { query: "burn", category: "Breathing & airway" });
    expect(noneInCategory).toEqual([]);
  });

  it("looks up protocols by id and provides common emergencies", () => {
    expect(getProtocolById(FIRST_AID_PROTOCOLS, "choking")?.title).toBe("Choking");
    expect(getProtocolById(FIRST_AID_PROTOCOLS, "does-not-exist")).toBeUndefined();

    const common = getCommonEmergencies(FIRST_AID_PROTOCOLS);
    expect(common.length).toBeGreaterThan(0);
    expect(common.some((p) => p.id === "cardiac-arrest-recognition-and-response")).toBe(true);
    expect(common.some((p) => p.id === "severe-bleeding")).toBe(true);
  });
});
