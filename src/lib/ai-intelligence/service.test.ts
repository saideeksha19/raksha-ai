import { afterEach, describe, expect, it, vi } from "vitest";
import { generateAiIntelligenceResponse } from "./service";

const originalFetch = global.fetch;
const originalKey = process.env.GEMINI_API_KEY;

afterEach(() => {
  global.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
  vi.restoreAllMocks();
});

function mockGeminiText(text: string) {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ candidates: [{ content: { parts: [{ text }] } }] }),
  } as Response);
}

describe("ai-intelligence service (validation, grounding, fallback)", () => {
  it("rejects empty and excessively long input", async () => {
    const empty = await generateAiIntelligenceResponse({ situation: "   " });
    expect(empty.status).toBe(400);
    expect(empty.body.ok).toBe(false);

    const long = await generateAiIntelligenceResponse({ situation: "a".repeat(2000) });
    expect(long.status).toBe(400);
    expect(long.body.ok).toBe(false);
  });

  it("returns safe fallback when Gemini is unavailable/unconfigured", async () => {
    delete process.env.GEMINI_API_KEY;
    const res = await generateAiIntelligenceResponse({ situation: "Someone is choking and cannot breathe", category: "Breathing & airway" });
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    if (res.body.ok) {
      expect(res.body.source).toBe("safe-fallback");
      expect(res.body.guidance.whenToCall112.toLowerCase()).toContain("112");
      expect(res.body.grounding.relevantProtocolIds).toContain("choking");
    }
  });

  it("returns safe fallback for invalid Gemini response JSON/schema", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    mockGeminiText("not json at all");
    const res = await generateAiIntelligenceResponse({ situation: "Severe bleeding from arm", category: "Bleeding & wounds" });
    expect(res.status).toBe(200);
    if (res.body.ok) expect(res.body.source).toBe("safe-fallback");
  });

  it("rejects Gemini responses with invalid/mismatched source references and falls back", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    const bad = {
      immediatePriority: "Call 112 now.",
      recommendedImmediateActions: ["Apply pressure."],
      whatNotToDo: ["Do not delay."],
      warningSigns: ["Shock."],
      whenToCall112: "Call 112 in India immediately.",
      relevantVerifiedProtocolIds: ["severe-bleeding"],
      medicalSourceReferences: [{
        id: "severe-bleeding",
        title: "Severe bleeding",
        medicalSourceName: "Fake Source",
        medicalSourceUrl: "https://example.com/fake",
        lastReviewed: "2026-11-12",
      }],
      notes: "x",
    };
    mockGeminiText(JSON.stringify(bad));
    const res = await generateAiIntelligenceResponse({ situation: "Severe bleeding that will not stop", category: "Bleeding & wounds" });
    expect(res.status).toBe(200);
    if (res.body.ok) {
      expect(res.body.source).toBe("safe-fallback");
      expect(res.body.guidance.whenToCall112.toLowerCase()).toContain("112");
    }
  });

  it("accepts valid grounded Gemini response with matching verified protocol refs", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    delete process.env.GEMINI_API_KEY;
    const base = await generateAiIntelligenceResponse({ situation: "An adult is choking and cannot breathe", category: "Breathing & airway" });
    let ref: { id: string; title: string; medicalSourceName: string; medicalSourceUrl: string; lastReviewed: string } | undefined;
    if (base.body.ok) ref = base.body.guidance.medicalSourceReferences.find(r => r.id === "choking");
    expect(ref).toBeTruthy();

    process.env.GEMINI_API_KEY = "test-key";
    const good = {
      immediatePriority: "If they cannot breathe, this is an emergency. Call 112 in India now and act immediately.",
      recommendedImmediateActions: ["Encourage coughing if effective.", "If severe, give back blows and abdominal thrusts as appropriate if trained.", "Follow emergency dispatcher instructions."],
      whatNotToDo: ["Do not perform blind finger sweeps.", "Do not delay calling 112."],
      warningSigns: ["Cannot speak or breathe.", "Becomes unresponsive."],
      whenToCall112: "Call 112 in India immediately for severe choking or if the person becomes unresponsive.",
      relevantVerifiedProtocolIds: ["choking"],
      medicalSourceReferences: [ref],
      notes: "Grounded in the verified choking protocol; explanatory text only.",
    };
    mockGeminiText(JSON.stringify(good));
    const res = await generateAiIntelligenceResponse({ situation: "An adult is choking and cannot breathe", category: "Breathing & airway" });
    expect(res.status).toBe(200);
    if (res.body.ok) {
      expect(res.body.source).toBe("gemini-grounded");
      expect(res.body.guidance.relevantVerifiedProtocolIds).toContain("choking");
      expect(res.body.safety.call112Priority).toBe(true);
    }
  });

  it("handles missing protocol match by requiring explicit unavailability in safe output", async () => {
    delete process.env.GEMINI_API_KEY;
    const res = await generateAiIntelligenceResponse({ situation: "I need help organizing my bookshelf by color and size", category: "Other / not sure" });
    expect(res.status).toBe(200);
    if (res.body.ok) {
      expect(res.body.grounding.verifiedProtocolsAvailable).toBe(false);
      expect(res.body.guidance.relevantVerifiedProtocolIds).toEqual([]);
      expect((res.body.guidance.immediatePriority + " " + (res.body.guidance.notes || "")).toLowerCase()).toMatch(/unavailable|no specific verified|seek/);
      expect(res.body.guidance.whenToCall112.toLowerCase()).toContain("112");
    }
  });
});
