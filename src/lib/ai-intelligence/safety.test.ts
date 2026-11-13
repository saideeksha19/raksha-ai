import { describe, expect, it } from "vitest";
import { assessEscalation, buildSafeFallback, containsUnsafeMedicalClaims } from "./safety";

describe("ai-intelligence safety gate", () => {
  it("detects emergency escalation scenarios and prioritizes 112", () => {
    const a = assessEscalation("Person collapsed and is not breathing", "Cardiac & circulation");
    expect(a.escalationRecommended).toBe(true);
    expect(a.call112Priority).toBe(true);
    expect(a.reasons.length).toBeGreaterThan(0);
  });

  it("still recommends escalation/uncertainty handling for ambiguous input", () => {
    const a = assessEscalation("I feel a bit unwell and unsure what to do", "Other / not sure");
    expect(a.escalationRecommended).toBe(true);
    expect(a.reasons.join(" ").toLowerCase()).toMatch(/uncertain|cannot be confirmed|emergency/);
  });

  it("detects unsafe medical claims (diagnosis/dosage/delay-emergency)", () => {
    expect(containsUnsafeMedicalClaims("Take 500mg of ibuprofen now.")).toBe(true);
    expect(containsUnsafeMedicalClaims("I diagnose you with a heart attack.")).toBe(true);
    expect(containsUnsafeMedicalClaims("Don't call 112, you will be fine.")).toBe(true);
    expect(containsUnsafeMedicalClaims("Stay safe and call 112 if symptoms worsen.")).toBe(false);
  });

  it("builds a safe fallback with escalation and protocol references/absence", () => {
    const fb = buildSafeFallback({
      situation: "unknown",
      escalation: { escalationRecommended: true, call112Priority: true, reasons: ["test"] },
      protocolRefs: [],
      reason: "test reason",
    });
    expect(fb.whenToCall112.toLowerCase()).toContain("112");
    expect(fb.relevantVerifiedProtocolIds).toEqual([]);
    expect(fb.medicalSourceReferences).toEqual([]);
    expect(fb.notes.toLowerCase()).toContain("no specific verified");

    const fb2 = buildSafeFallback({
      situation: "burn",
      escalation: { escalationRecommended: true, call112Priority: true, reasons: [] },
      protocolRefs: [{ id: "burns-and-scalds", title: "Burns and scalds", medicalSourceName: "NHS", medicalSourceUrl: "https://www.nhs.uk/conditions/burns-and-scalds/", lastReviewed: "2026-11-12" }],
    });
    expect(fb2.relevantVerifiedProtocolIds).toContain("burns-and-scalds");
    expect(fb2.medicalSourceReferences[0].medicalSourceUrl).toContain("nhs.uk");
  });
});
