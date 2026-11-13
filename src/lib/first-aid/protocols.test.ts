import { describe, expect, it } from "vitest";
import { FIRST_AID_PROTOCOLS } from "./protocols";
import { PROTOCOL_CATEGORIES } from "./types";

describe("first-aid protocol dataset", () => {
  it("contains the required 14 protocols with stable unique IDs", () => {
    const required = [
      "severe-bleeding",
      "minor-cuts-and-wounds",
      "burns-and-scalds",
      "choking",
      "unconsciousness",
      "seizures",
      "suspected-fractures",
      "sprains",
      "fainting",
      "heat-related-illness",
      "electric-shock",
      "poisoning",
      "road-accident-first-response",
      "cardiac-arrest-recognition-and-response",
    ];
    expect(FIRST_AID_PROTOCOLS).toHaveLength(required.length);
    const ids = FIRST_AID_PROTOCOLS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    required.forEach((id) => expect(ids).toContain(id));
  });

  it("has valid source metadata, version, and last-reviewed date for every protocol", () => {
    for (const p of FIRST_AID_PROTOCOLS) {
      expect(p.version.length).toBeGreaterThan(0);
      expect(p.medicalSource.name.length).toBeGreaterThan(0);
      expect(p.medicalSource.url).toMatch(/^https?:\/\//);
      expect(p.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(p.category).toSatisfy((c: string) => (PROTOCOL_CATEGORIES as readonly string[]).includes(c));
    }
  });

  it("includes emergency escalation metadata (112 in India) and seek-help guidance", () => {
    for (const p of FIRST_AID_PROTOCOLS) {
      expect(p.whenToCallEmergencyServices.length).toBeGreaterThan(0);
      expect(p.whenToSeekProfessionalHelp.length).toBeGreaterThan(0);
      const escalationText = p.whenToCallEmergencyServices.join(" ").toLowerCase();
      expect(escalationText).toContain("112");
      expect(p.immediatePriorities.length).toBeGreaterThan(0);
      expect(p.steps.length).toBeGreaterThan(0);
      expect(p.actionsToAvoid.length).toBeGreaterThan(0);
      expect(p.warningSigns.length).toBeGreaterThan(0);
      expect(p.severity.label.length).toBeGreaterThan(0);
      expect(p.severity.limitations.length).toBeGreaterThan(0);
    }
  });
});
