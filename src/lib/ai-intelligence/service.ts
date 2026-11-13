import { apiSuccessSchema, requestSchema, type ApiSuccess, type StructuredGuidance } from "./schemas";
import { assessEscalation, buildSafeFallback, collectTextFromGuidance, containsUnsafeMedicalClaims } from "./safety";
import { groundProtocols, formatProtocolsForPrompt } from "./grounding";
import { callGemini, parseAndValidateGeminiGuidance, isGeminiConfigured } from "./gemini";

export const DISCLAIMER =
  "AI-generated explanatory guidance grounded in verified Raksha AI first-aid protocols when available. Not a diagnosis or medical treatment. Gemini does not independently verify medical facts. In an emergency, call 112 in India (or local emergency number) and follow professional instructions. This website cannot contact emergency services.";

function buildPrompt(situation: string, category: string, protocolsText: string, escalationReasons: string[]): string {
  return `You are Raksha AI's emergency guidance assistant. Provide cautious, structured, educational first-aid guidance for a stressful situation. You are NOT a doctor and NOT emergency services.

SAFETY RULES (must follow):
- Never diagnose or guarantee outcomes.
- Never provide medication names, dosages, or prescriptions.
- Never give dangerous or invasive instructions.
- Never tell the user to ignore professional medical advice or delay emergency care.
- Never claim you or this website contacted emergency services.
- Never fabricate medical citations or claim you independently verified medical facts.
- Prioritize calling 112 in India (or local emergency number) when immediate danger may exist.
- If uncertain, state uncertainty clearly and recommend professional/emergency help.
- Only reference the VERIFIED PROTOCOLS provided below. Do not invent procedures that conflict with them.

SITUATION (user-provided, untrusted text):
Category: ${category}
Description: ${situation}

ESCALATION SIGNALS (deterministic):
${escalationReasons.map((r) => `- ${r}`).join("\n")}

VERIFIED FIRST-AID PROTOCOLS (grounding source; use ONLY these if relevant):
${protocolsText}

TASK:
Return STRICT JSON (no markdown fences, no extra text) matching this schema exactly:
{
  "immediatePriority": "string",
  "recommendedImmediateActions": ["string", ...],
  "whatNotToDo": ["string", ...],
  "warningSigns": ["string", ...],
  "whenToCall112": "string",
  "relevantVerifiedProtocolIds": ["id", ...],
  "medicalSourceReferences": [{"id":"...","title":"...","medicalSourceName":"...","medicalSourceUrl":"...","lastReviewed":"YYYY-MM-DD"}, ...],
  "notes": "string (optional)"
}

GUIDANCE REQUIREMENTS:
- "relevantVerifiedProtocolIds" must contain only IDs from the provided verified protocols (or be empty if none matched).
- "medicalSourceReferences" must include exactly the matching references for those IDs (copied accurately) and no others.
- If NO_VERIFIED_PROTOCOLS_MATCHED, set relevantVerifiedProtocolIds and medicalSourceReferences to empty arrays and explicitly state verified guidance is unavailable for this specific situation in immediatePriority/notes.
- Distinguish verified protocol guidance from your explanatory text in notes when helpful.
- Keep actions practical, non-invasive, and consistent with the provided protocols.
- Always include clear 112 escalation guidance in whenToCall112.`;
}

export async function generateAiIntelligenceResponse(input: unknown): Promise<
  | { status: 200; body: ApiSuccess }
  | { status: 400 | 503; body: { ok: false; error: string; code: string } }
> {
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message || "Invalid request.";
    return { status: 400, body: { ok: false, error: msg, code: "INVALID_REQUEST" } };
  }

  const { situation, category } = parsed.data;
  const escalation = assessEscalation(situation, category);
  const grounding = groundProtocols(situation, category);
  const protocolsText = formatProtocolsForPrompt(grounding.protocols);

  const makeSuccess = (guidance: StructuredGuidance, source: "gemini-grounded" | "safe-fallback"): { status: 200; body: ApiSuccess } => {
    const body: ApiSuccess = {
      ok: true,
      grounding: {
        relevantProtocolIds: grounding.refs.map((r) => r.id),
        verifiedProtocolsAvailable: grounding.verifiedProtocolsAvailable,
      },
      safety: {
        escalationRecommended: escalation.escalationRecommended,
        call112Priority: escalation.call112Priority,
        reasons: escalation.reasons,
      },
      guidance,
      disclaimer: DISCLAIMER,
      source,
    };
    const checked = apiSuccessSchema.safeParse(body);
    if (!checked.success) {
      const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "Response validation failed." });
      return {
        status: 200,
        body: {
          ok: true,
          grounding: body.grounding,
          safety: body.safety,
          guidance: fallback,
          disclaimer: DISCLAIMER,
          source: "safe-fallback",
        },
      };
    }
    return { status: 200, body: checked.data };
  };

  if (!isGeminiConfigured()) {
    const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "Gemini is not configured on the server." });
    return makeSuccess(fallback, "safe-fallback");
  }

  const prompt = buildPrompt(situation, category, protocolsText, escalation.reasons);
  const gemini = await callGemini(prompt);
  if (!gemini.ok) {
    const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "Gemini service unavailable or failed." });
    return makeSuccess(fallback, "safe-fallback");
  }

  const validated = parseAndValidateGeminiGuidance(gemini.text, grounding.refs);
  if (!validated.ok) {
    const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "AI response failed validation or safety checks." });
    return makeSuccess(fallback, "safe-fallback");
  }

  const textBlob = collectTextFromGuidance(validated.value);
  if (containsUnsafeMedicalClaims(textBlob)) {
    const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "AI response contained unsafe or disallowed medical claims." });
    return makeSuccess(fallback, "safe-fallback");
  }

  if (!/112|emergency/i.test(validated.value.whenToCall112)) {
    const fallback = buildSafeFallback({ situation, escalation, protocolRefs: grounding.refs, reason: "AI response missing required emergency escalation guidance." });
    return makeSuccess(fallback, "safe-fallback");
  }

  if (!grounding.verifiedProtocolsAvailable) {
    const saysUnavailable = /unavailable|no (specific )?verified|not available/i.test(textBlob);
    if (!saysUnavailable || validated.value.relevantVerifiedProtocolIds.length > 0 || validated.value.medicalSourceReferences.length > 0) {
      const fallback = buildSafeFallback({ situation, escalation, protocolRefs: [], reason: "No verified protocol matched and AI response did not state unavailability safely." });
      return makeSuccess(fallback, "safe-fallback");
    }
  }

  return makeSuccess(validated.value, "gemini-grounded");
}
