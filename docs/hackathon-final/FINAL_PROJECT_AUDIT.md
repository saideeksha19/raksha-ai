# Final Project Audit — Raksha AI (Web)

**Audit date:** 13 November 2026
**Scope:** `D:\raksha-ai\web` (the web application only; the pre-existing Android project is out of scope and was not modified)
**Method:** direct source inspection, a fresh production build, automated test run, HTTP probes of every route, and browser checks against the production build on `http://localhost:3000`.

Every statement below is grounded in an observable artifact (a file, command output, or HTTP response). Where something is incomplete or unverified it is labelled as such rather than presented as finished.

---

## 1. Verified snapshot

| Item | Verified value |
|---|---|
| Framework | Next.js 14.2.35, App Router (`src/app`) |
| UI runtime | React 18.3.1 + React DOM 18.3.1 |
| Language | TypeScript 5.6 (`tsc --noEmit` passes) |
| Styling | Tailwind CSS 3.4 + custom CSS variables (`src/app/globals.css`) |
| Validation | Zod 3.23 (AI request/response schemas) |
| Icons | lucide-react |
| Tests | Vitest 2.1.9 + jsdom + @vitejs/plugin-react |
| Lint | ESLint 8 + eslint-config-next |
| Audit machine | Node 22.22.3, npm 10.9.8 |
| App pages | 13 user-facing routes |
| API routes | 1 (`POST /api/ai-intelligence`) |
| Verified first-aid protocols | 14, across 8 categories |
| Local test suite | 19 files / 73 tests, all passing |
| Version control | **Not a git repository** (no `.git`, nothing committed) |
| Public deployment | **None** — verified only on localhost |

### Commands executed for this audit

| Command | Result |
|---|---|
| `npm run typecheck` | exit 0, no errors |
| `npm run lint` | "✔ No ESLint warnings or errors" |
| `npm run test` | 19 files passed, 73 tests passed |
| `npm run build` | succeeded; app pages prerendered, API route dynamic |
| `curl` of 13 routes + service worker + `protocols.json` | all HTTP 200 |
| `POST /api/ai-intelligence` with a choking scenario | HTTP 200, `source: "safe-fallback"`, `call112Priority: true`, grounded to `choking` |
| Browser console on `/offline-brain` (production build, service worker reset) | no errors |
| Offline reload with the production server stopped | page served from cache, 14 protocols, no hydration errors |

---

## 2. Route inventory (all verified HTTP 200)

| Route | Type | Status | What it actually does |
|---|---|---|---|
| `/` | Static page | Working | Landing page: mission, four capability entries, primary CTA to `/command-center`, "Open emergency protocols" to `/first-aid`, red `tel:112` action. |
| `/command-center` | Client page | Working | Human-controlled emergency workflow: practice/real mode, 3–10 s cancellation countdown, situation selection, deterministic guidance, opt-in one-time geolocation, prepared-message builder + copy, gated `tel:`/`sms:` actions in real mode only. |
| `/ai-intelligence` | Client page + API | Working | Structured guidance form (category + free-text situation, 5–1200 chars, four example prompts); renders seven result sections, a source badge (`Gemini grounded` / `Safe fallback`), a 112 priority badge, grounding IDs and medical source references. |
| `/first-aid` | Client page | Working | Searchable library of 14 protocols, 8-category filter, six common emergencies, "N results" counter, reset filters, full detail view (priorities, numbered steps, actions to avoid, warning signs, when to seek help, when to call 112, source and last-reviewed metadata) plus a prominent `tel:112`. |
| `/offline-brain` | Client page + SW | Working | Offline status panel (connectivity, SW registration, cache version, Cache-API-verified readiness, last preparation), user-initiated "Prepare for offline access", and the same 14-protocol local library with no API dependency. |
| `/contacts` | Client page | Working | Trusted contact list in `localStorage`: add (name, phone, relationship, notes), validation, delete, per-contact `tel:` link. |
| `/medical-id` | Client page | Working | Medical ID profile (name, date of birth, blood group, allergies, conditions, medications, emergency contact, notes), local save, formatted plain-text preview, copy to clipboard, clear local data. |
| `/preparedness` | Client page | Working | 12-item emergency kit/plan checklist grouped by category, persisted locally, with a live "% ready" progress bar. |
| `/playground` | Client page | Working | Simulation-only evaluator: three scripted scenarios advanced one decision at a time, with per-step safety notes, a decision/state log and a restart control. No calls, SMS or dispatch. |
| `/about` | Static page | Working | Provenance and honesty statement (pre-existing Android work vs. new web implementation). |
| `/safety` | Static page | Working | Safety boundaries: no auto-dispatch, simulated vs. real actions, no delivery claims, AI limitations, privacy. |
| `/ai` | Static page | Working (by design) | Explanatory page that describes the AI experience and links to `/ai-intelligence`. |
| `/offline` | Static page | Working (by design) | Explanatory page that describes the offline experience and links to `/offline-brain`. |
| `POST /api/ai-intelligence` | Dynamic API route | Working | Validates input with Zod, assesses escalation, grounds against verified protocols, calls Gemini when a key is configured, validates and safety-filters the response, then falls back deterministically. |

Static files also verified: `/raksha-offline-sw.js` (service worker) and `/offline-brain/protocols.json` (bundled protocol data).

---

## 3. Feature status

### 3.1 Fully implemented

| Feature | Evidence |
|---|---|
| Emergency Command Center state machine | `src/lib/command-center/emergencyStateMachine.ts` with dedicated tests; UI in `EmergencyCommandCenter.tsx`; phases `IDLE → COUNTDOWN → READY_TO_CONTACT / CANCELLED / RESOLVED`. |
| Practice vs. real mode separation | Practice disables the dialer and the SMS composer entirely; real mode requires an explicit per-action confirmation checkbox before a link becomes active. |
| Prepared emergency message (never auto-sent) | Built from mode, situation, timestamp and optional coordinates; shown read-only; copied only on an explicit click. |
| Opt-in geolocation | `navigator.geolocation.getCurrentPosition` on button click only, with distinct denied / unavailable / timeout / error states and an OpenStreetMap link. |
| Deterministic situation guidance | `src/lib/command-center/guidance.ts` covers six situations, with tests; always includes professional-help escalation text. |
| Verified first-aid library | 14 protocols in 8 categories with per-protocol sources (NHS, NHS inform, St John Ambulance, UK Highway Code Annex 7, European Resuscitation Council 2025 BLS); integrity asserted by tests. |
| First-aid search and filter | Searches names, categories, symptoms/tags, priorities and warning signs (`src/lib/first-aid/search.ts`), with tests; browser-checked earlier ("burn" → 4 of 14 results). |
| AI safety pipeline | Zod request schema, 13 deterministic escalation rule families, protocol grounding, response schema validation, unsafe-medical-claim filtering, mandatory 112 escalation text, 15 s timeout, deterministic fallback on any failure. |
| Offline Emergency Brain | Scoped service worker with Cache-API verification, user-initiated preparation, offline shell fallback, verified by stopping the server. |
| Local-only personal modules | Contacts, Medical ID and Preparedness in `localStorage`, with validation and tests. |
| Simulation playground | Three scripted scenarios with step-by-step safety framing and a decision log. |
| Honest status reporting | Offline readiness is claimed only after Cache API verification; the AI source badge distinguishes a model response from the fallback. |

### 3.2 Partially implemented (works, but narrower than a headline claim suggests)

| Area | What exists | What is missing |
|---|---|---|
| AI guidance | Single-turn, structured, grounded, safety-gated responses via one route | Conversation history, streaming, multi-language, clinician review workflow, per-user quotas |
| Offline scope | `/offline-brain`, its assets and `protocols.json` are cached and verified | The rest of the app (Command Center, AI, Contacts…) is **not** offline-capable; no background sync; no installable PWA manifest |
| Notifications | Geolocation and copy/prepared messages only | No push notifications, no SMS sending, no automatic contact alerts |
| Trusted Contacts | Local list with `tel:` links | No server-side sharing, delivery tracking or "notify my contacts" flow |
| Preparedness | Static 12-item checklist with progress | No custom items, reminders or household profiles |
| Playground | Three fixed scenarios, sequential steps | No dynamic classification engine, branching outcomes or scoring |

### 3.3 Planned / not implemented (do not claim these)

- User accounts, authentication, cloud sync, or any server-side database.
- Real emergency dispatch, automatic calls, or message delivery.
- Embedded map rendering (only coordinates plus an external OpenStreetMap link).
- Push notifications, background alerts, device sensors.
- Localisation, multi-language support, non-India emergency numbers (112 is India-centric; the UI notes local numbers differ).
- Native Android parity (the Android project is preserved historical work and is not part of this deliverable).

---

## 4. Architecture

```
src/app/                        App Router: 13 pages + 1 API route
  layout.tsx                    Root layout, skip link, metadata
  <route>/page.tsx              Server page shells; interactive ones mount "use client" components
  api/ai-intelligence/route.ts  POST handler (runtime: nodejs, force-dynamic)

src/components/                 UI layer
  AppShell.tsx                  Header/nav, online-offline banner, mobile drawer, footer
  command-center/               Emergency Command Center
  ai-intelligence/              AI guidance form + structured result rendering
  first-aid/                    First Aid library client
  offline-brain/                Offline Brain client
  contacts/ medical-id/ preparedness/ playground/
  ui/                           Alert, StatusBadge

src/lib/                        Framework-free logic (unit-tested where practical)
  command-center/               State machine, deterministic guidance, external-action policy
  ai-intelligence/              schemas, safety, grounding, Gemini client, service orchestration
  first-aid/                    Protocol types, schema, 14 protocols, search
  offline-brain/                constants, cache helpers, connectivity probe, SW registration
  contacts/ medical-id/ preparedness/ playground/
  useOnlineStatus.ts            Connectivity hook

public/
  raksha-offline-sw.js          Scoped service worker (scope /offline-brain)
  offline-brain/protocols.json  Bundled protocol data for the offline experience
docs/                           Phase 4/5/6 design notes + this submission pack
```

Design characteristics:

- **No backend state.** The only server code is the AI route; every personal module is browser-local.
- **Secrets stay server-side.** `GEMINI_API_KEY` is read in `src/lib/ai-intelligence/gemini.ts` from `process.env`, is never imported by a client component and is not prefixed with `NEXT_PUBLIC_`.
- **Deterministic core, optional AI.** Escalation, grounding, safety blocks and offline data are plain functions; the model only contributes explanatory text that must pass validation.

---

## 5. AI integration and safety mechanisms

Pipeline in `src/lib/ai-intelligence/service.ts`:

1. **Input validation** (`schemas.ts`): Zod schema for `situation` (5–1200 chars) and `category`; invalid input returns HTTP 400.
2. **Deterministic escalation assessment** (`safety.ts`): 13 regex rule families (not breathing, unresponsive, severe bleeding, airway, cardiac/neurological, seizure, burns/electric, poisoning, self-harm, major trauma, heatstroke, anaphylaxis, head/spinal injury) plus a category signal. `escalationRecommended` is always true; `call112Priority` is derived from the signals.
3. **Grounding** (`grounding.ts`): matches the description against the 14 verified protocols and presents them to the model as the only permitted medical source.
4. **Gemini call** (`gemini.ts`): server-side only; `temperature 0.2`, `maxOutputTokens 1024`, JSON response mode, 15 s `AbortController` timeout; model from `GEMINI_MODEL` (default `gemini-1.5-flash`).
5. **Response validation** (`parseAndValidateGeminiGuidance`): strict Zod shape; protocol IDs must exist in the grounded set; every medical source reference must match the verified library field-for-field; ID and reference sets must be identical.
6. **Safety filters**: disallowed-claim regexes (dosages/prescriptions, diagnoses, "no need to call…", guarantees); `whenToCall112` must mention 112/emergency; when no verified protocol matched, the model must say so explicitly and must not invent references.
7. **Deterministic fallback** (`buildSafeFallback`): used when there is no key, a network error, a timeout, a rate limit, invalid JSON, a schema failure, an unsafe claim, missing escalation text or a grounding violation. The response stays HTTP 200 with `source: "safe-fallback"` so the UI can label it honestly.

**Live verification (13 Nov 2026, no key configured):** `POST /api/ai-intelligence` with *"An adult is choking on food and cannot breathe or speak."* returned HTTP 200, `source: "safe-fallback"`, `call112Priority: true`, reasons *"Possible airway/breathing emergency."* and *"Selected category: Breathing & airway."*, grounded protocol `choking`, source *"NHS inform: Choking (adult)"*.

**Honesty point for the demo:** the project currently has **no `.env` / `.env.local`**, so the running app exercises the safe-fallback path, not a live model call. A live-Gemini demo requires setting `GEMINI_API_KEY` in the server environment first (see the demo script's pre-flight checklist).

---

## 6. Offline capabilities and verified limitations

Implementation:

- `public/raksha-offline-sw.js` is registered at scope `/offline-brain` from `src/lib/offline-brain/sw.ts`.
- Cache name `raksha-offline-brain-v1` with prefix isolation `raksha-offline-brain-`; other caches are never touched.
- Precache list: `/offline-brain` and `/offline-brain/protocols.json`.
- Navigation inside the scope: network-first, then the cached page, then the offline shell, then a plain-text 503 telling the user to prepare while online and to call 112.
- `/_next/static/*` and `protocols.json`: cache-first (hashed/versioned assets).
- Deliberately excluded from caching: `/api/*` (so AI responses and future sensitive calls are never stored), non-GET requests, and same-origin URLs with query strings.
- Readiness is reported only after the Cache API confirms the required resources exist; the UI shows `Required resources verified: n/2`, the protocol count and the last successful preparation time.

Verified behaviour (production build):

1. Clicking **Prepare for offline access** produced `OFFLINE CONTENT READY`, `Required resources verified: 2/2`, `Protocols data asset cached & verified: Yes (14 protocols)`.
2. With the production server stopped, a reload still rendered from cache with all 14 protocols, `tel:112` and no hydration errors (only the expected failed network request).

Limitations (state these plainly if asked):

- Offline coverage is **only** `/offline-brain` and its assets; other routes and AI require the network.
- The user must prepare **while online** at least once in that browser profile.
- Cache contents are per browser profile; clearing site data removes them.
- Cached assets from an older build are not pruned within the same cache version, so superseded `/_next` chunks can linger (harmless but untidy).
- Service worker and Cache API support is assumed; the only untested-fallback path is the plain-text 503, verified only in Chromium.

---

## 7. Data storage and privacy

| Module | Storage | Key | Leaves the device? |
|---|---|---|---|
| Trusted Contacts | `localStorage` | `raksha:contacts:v1` | No |
| Medical ID | `localStorage` | `raksha:medical-id:v1` | No (only if the user copies the formatted text themselves) |
| Preparedness checklist | `localStorage` | `raksha:preparedness:v1` | No |
| Offline preparation metadata | `localStorage` | `raksha:offlineBrain:prepMeta:v1` | No |
| Offline page/protocol cache | Cache API | `raksha-offline-brain-v1` | No |
| AI situation text | POST body → `/api/ai-intelligence` | — | Yes: to the app's own server, and to Google Gemini **only when a key is configured** |

Additional verified facts:

- No accounts, no server database, no sessions, no analytics and no tracking scripts (`package.json` has no analytics dependency; no `gtag`/`analytics`/`cookie` references in `src/`).
- Geolocation is requested only on an explicit click, is displayed locally, and is never transmitted by the app.
- The AI form asks users to avoid names, addresses and phone numbers; prompts and responses are not persisted anywhere.
- The offline worker refuses to cache `/api/*` and query-string URLs.

Caveats: `localStorage` is not encrypted and is readable by any script on the origin; it is unsuitable for highly sensitive records. The UI says so and Medical ID offers "Clear local data".

---

## 8. Testing and verification evidence

Automated (`npm run test`, 19 files / 73 tests):

- **Command Center** (3 files): state-machine transitions, deterministic guidance, external-action policy.
- **AI** (5 files): request/response schemas, safety filters and fallback text, grounding, service orchestration, client-secret non-exposure.
- **First aid** (3 files): protocol integrity and schema, search behaviour.
- **Offline** (4 files): cache helpers, worker registration, scoped-worker workspace behaviour, bundled 14-protocol access.
- **Personal modules and playground** (4 files): contacts, medical ID, preparedness storage, scenario integrity.

Manual/browser checks on the production build:

- All 13 routes, the service worker and the protocol bundle return 200.
- No missing chunks and no React hydration errors after resetting a stale service-worker cache. (The earlier hydration message had two causes: a `navigator.onLine` render that has since been fixed, and a browser replaying an old cached client chunk.)
- Command Center practice flow, First Aid search + detail, Contacts save, Medical ID local-only note, Preparedness progress, Playground step transitions.
- Offline preparation and offline reload with the server stopped.

Not covered: no end-to-end runner (no Playwright/Cypress), no automated accessibility audit, no cross-browser matrix, no physical mobile-device testing, no load/performance testing and no security penetration test.

---

## 9. Known limitations and risks

1. **No public deployment and no git repository.** Nothing is committed or hosted yet; both are manual steps.
2. **The AI demo depends on a key.** Without `GEMINI_API_KEY` the app shows the deterministic safe fallback by design; the narration must match whichever state is on screen.
3. **Documentation drift in the existing README** (see `README_REVIEW.md`): it mentions IndexedDB, an embedded map and a "Trusted Response Network" that the code does not implement.
4. **Unused dependencies:** `idb`, `leaflet` and `react-leaflet` are declared in `package.json` but imported nowhere in `src/` (verified by search). Harmless, but they inflate install size and invite wrong assumptions.
5. **Protocol data exists twice:** `src/lib/first-aid/protocols.ts` (typed library) and `public/offline-brain/protocols.json` (offline bundle). They agree today and are covered by tests, but future edits must update both.
6. **Offline caching is scope-limited** and can retain superseded assets across redeploys.
7. **112 is India-centric**, with a disclaimer that local numbers differ.
8. **Local storage is unencrypted** — honest in the UI, still a legitimate reviewer concern.
9. **Medical content is curated, not clinically certified.** Sources are cited per protocol; no clinician sign-off is documented.
10. **`/ai` and `/offline` are intentional explainer pages**, not full experiences — a judge clicking them may expect more.

---

## 10. What can be claimed with confidence

Safe claims (each verified): 13 working routes; 14 curated first-aid protocols with sources; a human-controlled emergency workflow with countdown, cancel and no auto-dispatch; a safety-gated AI route with deterministic fallback and protocol grounding; a genuinely offline `/offline-brain` experience verified with the server stopped; locally stored personal modules; a simulation playground; clean typecheck, lint and build with 73 passing tests.

Unsafe claims (do not use): "real emergency dispatch", "calls 112 for you", "notifies your contacts", "works fully offline", "AI diagnoses", "HIPAA / medical-grade", "used by responders", "live and deployed", or any usage statistics and user numbers.
