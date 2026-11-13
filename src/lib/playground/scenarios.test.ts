import { describe, expect, it } from "vitest";
import { SCENARIOS } from "./scenarios";

describe("playground scenarios", () => {
  it("provides simulation-only scenarios with steps and safety notes", () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(3);
    for (const s of SCENARIOS) {
      expect(s.id).toBeTruthy();
      expect(s.name).toBeTruthy();
      expect(s.steps.length).toBeGreaterThan(0);
      for (const step of s.steps) {
        expect(step.title.length).toBeGreaterThan(0);
        expect(step.detail.length).toBeGreaterThan(0);
        expect(step.safety.length).toBeGreaterThan(0);
      }
    }
    const joined = JSON.stringify(SCENARIOS).toLowerCase();
    expect(joined).toContain("simulation");
  });
});
