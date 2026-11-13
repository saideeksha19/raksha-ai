import { describe, expect, it } from "vitest";
import { DEFAULT_CHECKLIST, progress } from "./storage";

describe("preparedness storage", () => {
  it("computes progress", () => {
    const items = DEFAULT_CHECKLIST.map((i, idx) => ({ ...i, checked: idx < 3 }));
    const p = progress(items);
    expect(p.total).toBe(DEFAULT_CHECKLIST.length);
    expect(p.done).toBe(3);
    expect(p.percent).toBe(Math.round((3 / DEFAULT_CHECKLIST.length) * 100));
  });
});
