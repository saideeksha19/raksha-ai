import { structuredGuidanceSchema, type ProtocolRef, type StructuredGuidance } from "./schemas";

export const DEFAULT_GEMINI_MODEL = "gemini-1.5-flash";
export const GEMINI_TIMEOUT_MS = 15000;

type GeminiCallResult =
  | { ok: true; text: string }
  | { ok: false; code: string; message: string };

function getApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY;
  if (!key || !key.trim()) return undefined;
  return key.trim();
}

export function isGeminiConfigured(): boolean {
  return Boolean(getApiKey());
}

function getModel(): string {
  const m = process.env.GEMINI_MODEL;
  return m && m.trim() ? m.trim() : DEFAULT_GEMINI_MODEL;
}

export async function callGemini(prompt: string): Promise<GeminiCallResult> {
  const apiKey = getApiKey();
  if (!apiKey) {
    return { ok: false, code: "GEMINI_NOT_CONFIGURED", message: "Gemini API key is not configured." };
  }
  const model = getModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          topP: 0.9,
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
        },
      }),
      signal: controller.signal,
    });

    if (res.status === 429) {
      return { ok: false, code: "GEMINI_RATE_LIMITED", message: "AI service is rate limited." };
    }
    if (!res.ok) {
      return { ok: false, code: "GEMINI_HTTP_ERROR", message: "AI service returned an error." };
    }

    const json = (await res.json()) as unknown;
    const obj = json as { candidates?: Array<{ content?: { parts?: Array<{ text?: unknown }> } }> };
    const text = obj?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof text !== "string" || !text.trim()) {
      return { ok: false, code: "GEMINI_EMPTY_RESPONSE", message: "AI service returned an invalid response." };
    }
    return { ok: true, text };
  } catch (err: unknown) {
    if (err && typeof err === "object" && "name" in err && (err as { name?: string }).name === "AbortError") {
      return { ok: false, code: "GEMINI_TIMEOUT", message: "AI service request timed out." };
    }
    return { ok: false, code: "GEMINI_NETWORK_ERROR", message: "AI service is unavailable." };
  } finally {
    clearTimeout(timeout);
  }
}

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error("No JSON");
  }
}

export function parseAndValidateGeminiGuidance(
  text: string,
  allowedProtocolRefs: ProtocolRef[]
): { ok: true; value: StructuredGuidance } | { ok: false; code: string } {
  let parsed: unknown;
  try {
    parsed = extractJson(text);
  } catch {
    return { ok: false, code: "GEMINI_INVALID_JSON" };
  }
  const result = structuredGuidanceSchema.safeParse(parsed);
  if (!result.success) {
    return { ok: false, code: "GEMINI_SCHEMA_INVALID" };
  }
  const g = result.data;

  const allowedIds = new Set(allowedProtocolRefs.map((p) => p.id));
  for (const id of g.relevantVerifiedProtocolIds) {
    if (!allowedIds.has(id)) return { ok: false, code: "GEMINI_INVALID_PROTOCOL_ID" };
  }

  const refById = new Map(allowedProtocolRefs.map((r) => [r.id, r]));
  for (const ref of g.medicalSourceReferences) {
    const allowed = refById.get(ref.id);
    if (!allowed) return { ok: false, code: "GEMINI_INVALID_SOURCE_REF" };
    if (
      ref.title !== allowed.title ||
      ref.medicalSourceName !== allowed.medicalSourceName ||
      ref.medicalSourceUrl !== allowed.medicalSourceUrl ||
      ref.lastReviewed !== allowed.lastReviewed
    ) {
      return { ok: false, code: "GEMINI_SOURCE_REF_MISMATCH" };
    }
  }
  const idSet = new Set(g.relevantVerifiedProtocolIds);
  const refIdSet = new Set(g.medicalSourceReferences.map((r: { id: string }) => r.id));
  if (idSet.size !== refIdSet.size || [...idSet].some((id) => !refIdSet.has(id))) {
    return { ok: false, code: "GEMINI_SOURCE_REF_MISMATCH" };
  }

  return { ok: true, value: g };
}
