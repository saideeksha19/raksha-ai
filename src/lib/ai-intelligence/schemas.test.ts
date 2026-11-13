import { describe, expect, it } from "vitest";
import { requestSchema, MAX_SITUATION_LENGTH } from "./schemas";

describe("ai-intelligence request validation", () => {
  it("rejects empty or too-short input", () => {
    expect(requestSchema.safeParse({ situation: "" }).success).toBe(false);
    expect(requestSchema.safeParse({ situation: "   " }).success).toBe(false);
    expect(requestSchema.safeParse({ situation: "help" }).success).toBe(false);
  });

  it("rejects excessively long input", () => {
    const long = "a".repeat(MAX_SITUATION_LENGTH + 1);
    expect(requestSchema.safeParse({ situation: long }).success).toBe(false);
  });

  it("accepts valid input and trims it", () => {
    const res = requestSchema.safeParse({ situation: "  Someone is choking and cannot breathe  ", category: "Breathing & airway" });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.situation).toBe("Someone is choking and cannot breathe");
      expect(res.data.category).toBe("Breathing & airway");
    }
  });
});
