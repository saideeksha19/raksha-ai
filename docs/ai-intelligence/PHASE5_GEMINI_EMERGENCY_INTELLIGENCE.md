# Phase 5 — Gemini Emergency Intelligence

**Workspace:** `D:\raksha-ai\web` (additive-only)  
**Route:** `/ai-intelligence` (isolated, direct URL)  
**API:** `POST /api/ai-intelligence` (server-side, Node.js, dynamic)

## 1. Objective and scope

Phase 5 adds an AI-powered emergency guidance assistant that is **grounded in the existing verified first-aid protocol dataset** (Phase 4) and protected by a **deterministic safety gate**. It matches the user's situation to relevant verified protocol IDs, retrieves protocol content and source metadata server-side, and returns structured, cautious guidance.

**Boundaries:** not a diagnosis tool, not medical treatment, not a replacement for emergency services or professionals. The website never contacts emergency services. No existing project files were modified.

## 2. Architecture (new files only)

- **UI (client):** `src/app/ai-intelligence/page.tsx`, `src/components/ai-intelligence/AiIntelligenceClient.tsx`
  - Reuses existing read-only components/design primitives (`AppShell`, `Alert`, `StatusBadge`) and Tailwind utilities.
  - Situation input, category selection, example prompts, prominent `tel:112` access (user-initiated, never auto-dial), loading/error/retry/reset, and the 7 required structured sections plus source references and disclaimer.
  - Calls only the internal server API; contains no Gemini key and no direct Google API calls.

- **Server API:** `src/app/api/ai-intelligence/route.ts`
  - `POST` only, Node.js runtime, `force-dynamic`. Parses JSON, delegates to service, returns validated result. No logging of request bodies/emergency descriptions; no internal error details exposed.

- **Domain/service (server-side):** `src/lib/ai-intelligence/`
  - `schemas.ts` — Zod request/response/protocol-ref schemas, input limits, category enum.
  - `grounding.ts` — deterministic matching of situation/category to existing `FIRST_AID_PROTOCOLS` from `@/lib/first-aid` (read-only). Returns matched protocols, verified refs (id/title/source name+URL/last reviewed), and availability flag.
  - `safety.ts` — deterministic escalation detection, unsafe-claim detection (diagnosis/dosage/guarantees/delay-emergency), and safe fallback builder (always includes 112 escalation and states if verified guidance unavailable).
  - `gemini.ts` — server-only Gemini client using native `fetch` to Google Generative Language API (`v1beta/models/{model}:generateContent`), configurable model (`GEMINI_MODEL`, default `gemini-1.5-flash`), timeout (`GEMINI_TIMEOUT_MS`), JSON response mode, extraction, and strict validation of model JSON against schema and **allowed grounded protocol refs/IDs** (rejects fabricated/mismatched IDs or source metadata).
  - `service.ts` — orchestration: validate request → assess escalation → ground protocols → build prompt → call Gemini if configured → parse/validate output → deterministic safety checks → return validated `gemini-grounded` response or **safe fallback**. Final response schema-validated before display.

## 3. Gemini request lifecycle

1. Client submits `{ situation, category }` to `POST /api/ai-intelligence`.
2. Server validates with Zod (trim, min/max length, category).
3. Deterministic escalation assessment runs (independent of Gemini).
4. Protocol grounding matches situation/category to relevant existing protocol IDs and gathers verified content + source refs server-side.
5. If `GEMINI_API_KEY` is missing/unconfigured, return safe fallback (grounded refs preserved when available).
6. Build prompt with safety constraints, untrusted user text, escalation signals, and verified protocol block (or `NO_VERIFIED_PROTOCOLS_MATCHED`). Model instructed to return strict JSON, reference only provided protocol IDs/refs, never fabricate citations or claim independent verification, and explicitly state unavailability when no verified protocol matched.
7. Call Gemini with timeout and error handling (network/timeout/rate limit/HTTP/empty/invalid).
8. Extract/parse JSON and cross-validate protocol IDs and source references against grounded allowed refs (exact match).
9. Apply deterministic safety gate to model text (unsafe claims, 112 escalation present, correct handling when no verified protocols matched).
10. On any failure/violation, return **safe fallback** (not raw/untrusted model output). On success, return validated structured guidance with `source: "gemini-grounded"`.

## 4. Server-side API key handling

- Key read exclusively from `process.env.GEMINI_API_KEY` in server-side `gemini.ts`; never from `NEXT_PUBLIC_*` and never sent to client.
- Client bundle/code does not contain the key and does not call `generativelanguage.googleapis.com` (covered by `client-security.test.ts`).
- `.env.example` already existed and documents `GEMINI_API_KEY` as server-side only; **not modified** (additive-only).

## 5. Verified first-aid grounding

- Grounding source: `FIRST_AID_PROTOCOLS` / types from `@/lib/first-aid` (Phase 4), read-only.
- Deterministic matching (keyword/tag/title boosts + category scoping) identifies relevant existing protocol IDs.
- Server passes verified protocol content and source metadata into the prompt; response must carry `relevantVerifiedProtocolIds` and `medicalSourceReferences` corresponding to grounded refs only.
- Sourced first-aid information (cited refs) is distinguished from AI explanatory text (`source`, disclaimer, notes). Gemini must not invent procedures/citations or claim independent verification.
- If no relevant protocol exists/matches confidently, response explicitly states verified guidance is unavailable for that specific situation and still provides safe escalation guidance.

## 6. Safety gate (deterministic, independent of Gemini)

- **Escalation detection:** pattern/category-based signals; escalation recommended with 112-priority emphasis when danger signals present.
- **Input controls:** empty/too-short and excessively long input rejected (Zod) before processing.
- **Output validation:** Zod schema validation, protocol ID/ref allowlist and exact-match checks, unsafe-claim detection (diagnosis, guarantees, medication/dosages, delaying/ignoring emergency care), required 112 escalation in `whenToCall112`, and explicit-unavailability enforcement when no verified protocols matched.
- **Fail-safe:** any Gemini/config/network/timeout/rate-limit/invalid/unsafe response yields a **safe fallback**. Prompting is not relied upon alone.

## 7. Privacy and security

- No database, no persistent conversation history, no analytics collection.
- No unnecessary personal information requested; UI warns against sharing identifying details.
- Emergency descriptions are not logged by the new API route; errors return generic messages without internal details.
- All incoming requests validated; reasonable input-length limits enforced.
- API key never exposed to client bundles.

## 8. Failure handling

| Condition | Handling |
|---|---|
| Invalid/empty/too-long request | 400 with safe validation message |
| Missing `GEMINI_API_KEY` | 200 safe fallback (grounded refs if available) |
| Network/timeout/rate limit/HTTP/empty Gemini response | 200 safe fallback |
| Invalid JSON/schema, invalid protocol IDs or mismatched source refs | 200 safe fallback |
| Unsafe model claims or missing 112 escalation | 200 safe fallback |
| No verified protocol match | No confident refs; response explicitly states verified guidance unavailable; 112 escalation maintained |
| Unexpected server error | 500 generic safe error (no internal details) |

## 9. Testing (new tests only, mocked, no real API key/calls)

Added under `src/lib/ai-intelligence/` (existing tests unchanged):
- `schemas.test.ts` — request validation, empty input rejection, input-length restrictions.
- `safety.test.ts` — emergency escalation detection, unsafe-claim detection, safe fallback behavior.
- `grounding.test.ts` — protocol grounding to relevant existing IDs, missing/no-confident-match handling.
- `service.test.ts` — request rejection, Gemini unavailable fallback, invalid Gemini response fallback, invalid/mismatched source reference rejection, valid gro
