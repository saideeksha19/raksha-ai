import { describe, expect, it } from "vitest";
import { getGuidanceForSituation, SITUATION_GUIDANCE } from "./guidance";
import type { EmergencySituation } from "./types";

const situations: EmergencySituation[] = [
  "medical",
  "personal_safety",
  "fire",
  "road_accident",
  "natural_disaster",
  "other",
];

describe("situation guidance", () => {
  it("provides deterministic guidance for every situation", () => {
    for (const s of situations) {
      const g = getGuidanceForSituation(s);
      expect(g.title.length).toBeGreaterThan(0);
      expect(g.steps.length).toBeGreaterThanOrEqual(3);
      expect(g.seekHelpNow).toMatch(/emergency|help|professional/i);
      expect(g).toBe(SITUATION_GUIDANCE[s]);
    }
  });

  it("includes safety-oriented instructions without fabricated dispatch claims", () => {
    const medical = getGuidanceForSituation("medical");
    expect(medical.warning).toMatch(/not a diagnosis/i);
    const fire = getGuidanceForSituation("fire");
    expect(fire.steps.some((s) => /112|101/i.test(s))).toBe(true);
  });
});
