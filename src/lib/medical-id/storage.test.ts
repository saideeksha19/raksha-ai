import { describe, expect, it } from "vitest";
import { defaultMedicalId, formatMedicalIdForSharing, validateMedicalId } from "./storage";

describe("medical id storage", () => {
  it("validates basic limits", () => {
    const p = defaultMedicalId();
    expect(validateMedicalId(p).ok).toBe(true);
    expect(validateMedicalId({ ...p, fullName: "x".repeat(81) }).ok).toBe(false);
    expect(validateMedicalId({ ...p, notes: "x".repeat(601) }).ok).toBe(false);
  });

  it("formats a reviewable sharing summary without transmission", () => {
    const text = formatMedicalIdForSharing({ ...defaultMedicalId(), fullName: "Riya", bloodGroup: "O+", updatedAt: "2026-01-01T00:00:00.000Z" });
    expect(text).toContain("Emergency Medical ID");
    expect(text).toContain("not automatically transmitted");
    expect(text).toContain("Name: Riya");
    expect(text).toContain("Blood group: O+");
    expect(text).toContain("Review before sharing");
  });
});
