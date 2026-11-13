import { describe, expect, it } from "vitest";
import { protocolSchema, validateProtocols } from "./schema";
import type { FirstAidProtocol } from "./types";

const validProtocol: FirstAidProtocol = {
  id: "test-protocol",
  version: "1.0.0",
  title: "Test protocol",
  category: "Bleeding & wounds",
  severity: { level: "low", label: "Low", limitations: "Limitations stated." },
  summary: "Summary",
  immediatePriorities: ["Priority"],
  steps: ["Step 1"],
  actionsToAvoid: ["Avoid"],
  warningSigns: ["Warning"],
  whenToSeekProfessionalHelp: ["Seek help"],
  whenToCallEmergencyServices: ["Call 112 in India if emergency."],
  medicalSource: { name: "Example Source", url: "https://example.org/source" },
  lastReviewed: "2026-11-12",
  tags: ["test"],
};

describe("first-aid schema validation", () => {
  it("accepts a valid protocol and rejects missing source metadata", () => {
    expect(protocolSchema.safeParse(validProtocol).success).toBe(true);

    const missingUrl = { ...validProtocol, medicalSource: { name: "Example Source", url: "" } };
    expect(protocolSchema.safeParse(missingUrl).success).toBe(false);

    const missingName = { ...validProtocol, medicalSource: { name: "", url: "https://example.org" } };
    expect(protocolSchema.safeParse(missingName).success).toBe(false);

    const invalidUrl = { ...validProtocol, medicalSource: { name: "Example", url: "not-a-url" } };
    expect(protocolSchema.safeParse(invalidUrl).success).toBe(false);
  });

  it("rejects invalid protocols (missing required fields, bad id/date/category)", () => {
    expect(protocolSchema.safeParse({ ...validProtocol, id: "Bad Id" }).success).toBe(false);
    expect(protocolSchema.safeParse({ ...validProtocol, lastReviewed: "12-11-2026" }).success).toBe(false);
    expect(protocolSchema.safeParse({ ...validProtocol, category: "Unknown" }).success).toBe(false);
    expect(protocolSchema.safeParse({ ...validProtocol, steps: [] }).success).toBe(false);
    expect(protocolSchema.safeParse({ ...validProtocol, severity: { level: "low", label: "", limitations: "x" } }).success).toBe(false);
  });

  it("rejects duplicate protocol IDs in a dataset", () => {
    const result = validateProtocols([validProtocol, { ...validProtocol, title: "Duplicate" }]);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("Duplicate protocol id"))).toBe(true);
    }
  });
});
