# Phase 4 — First-Aid Intelligence Module

**Workspace:** `D:\raksha-ai\web` (web app only)  
**Scope:** Structured, searchable, source-linked first-aid protocol library with safety-first UI. No Gemini/external AI integration; no complete service worker/offline caching implementation in this phase.

## 1. Architecture

- **Offline-ready local data (core access):** All protocols are bundled as typed TypeScript data (`src/lib/first-aid/protocols.ts`) and validated at module load with Zod. No network/API/Gemini dependency is required to read or search protocols.
- **Domain/data layer (`src/lib/first-aid/`):**
  - `types.ts` — protocol, category, severity, and source types; category/severity constants.
  - `schema.ts` — Zod schemas (`protocolSchema`, `protocolListSchema`, `sourceSchema`), URL/ISO-date/ID validation, duplicate-ID detection, and `validateProtocols`/`assertValidProtocols`.
  - `protocols.ts` — canonical dataset (14 protocols) exported as `FIRST_AID_PROTOCOLS` after `assertValidProtocols` (invalid/missing-source data fails validation).
  - `search.ts` — pure search/filter/lookup utilities (`filterProtocols`, `matchesProtocol`, `getProtocolById`, `getCommonEmergencies`) and safe localStorage helpers for recently viewed protocol IDs (client-only, resilient to storage errors).
  - `index.ts` — public exports.
- **UI layer (`src/components/first-aid/`, `src/app/first-aid/`):**
  - `EmergencyCallCard.tsx` — prominent, user-initiated `tel:112` access with explicit note that it may open the device dialer when supported and is never auto-triggered.
  - `FirstAidHome.tsx` (client) — searchable/filterable home: emergency call access, safety notice, search input, category filter, common emergencies, recently viewed (localStorage), category browse cards, all protocols, and safe empty/no-match states.
  - `ProtocolDetail.tsx` (client) — readable protocol view: severity/limitations, immediate priorities, numbered steps, actions to avoid, warning signs, when to seek professional help, when to call emergency services (112 in India), source name/URL/last-reviewed, and notes; records recently viewed on mount.
  - `src/app/first-aid/page.tsx` and `src/app/first-aid/[id]/page.tsx` — App Router pages with metadata and static params from the local dataset; unknown IDs return 404.
- **Design system:** reuses existing Raksha AI navy/charcoal theme, `AppShell`, `Alert`, `StatusBadge`, Tailwind utilities, responsive layout, focus-visible states, and ARIA/live-region patterns consistent with Phase 3.

## 2. Protocol data structure

Each protocol conforms to `FirstAidProtocol` / `protocolSchema` and includes:

- **Identity & versioning:** `id` (stable kebab-case slug), `version` (semantic string).
- **Classification:** `title`, `category` (controlled set), `tags` (search keywords).
- **Severity:** `severity.level` (`low|moderate|high|critical`), `severity.label`, `severity.limitations` (clear limitations; not a diagnosis/severity guarantee).
- **Content:** `summary`, `immediatePriorities[]`, `steps[]` (numbered/actionable), `actionsToAvoid[]`, `warningSigns[]`.
- **Escalation:** `whenToSeekProfessionalHelp[]`, `whenToCallEmergencyServices[]` (explicitly includes 112 in India where appropriate).
- **Source & review metadata:** `medicalSource` `{ name, url, publisher? }` (direct, authoritative URL), `lastReviewed` (ISO `YYYY-MM-DD`, date the entry was verified/reviewed for inclusion).
- **Optional:** `notes[]` for context/uncertainty/circumstance dependence.

**Validation rules:** non-empty required strings/arrays, valid URL for `medicalSource.url`, ISO date format for `lastReviewed`, stable ID format, known category/severity enums, and **unique protocol IDs** across the dataset. Missing or invalid required data (including missing source metadata) is rejected by schema validation.

## 3. Source selection methodology

- **Authoritative sources prioritized:** NHS/NHS inform, UK government (e.g. GOV.UK Highway Code for road first response), St John Ambulance, and Poison Control (poison.org / HRSA-supported guidance context) as cited per protocol. Cardiac arrest recognition/response cites European Resuscitation Council (ERC) guidance (cprguidelines.eu / ERC 2025 BLS context) as an authoritative resuscitation source.
- **Verification:** each protocol includes a direct `medicalSource.url` to the cited guidance used for that protocol. Protocol text is written to align with the cited source's first-aid intent and safety warnings.
- **Conservative summarization:** content is **application-authored educational text** (summarized/paraphrased for clarity and stress-use readability) based on verified sources—not copied wholesale as a claim of official publication by this app. Where techniques vary by age, pregnancy, body size, training, or circumstance (e.g. choking), protocols include limitations/notes.
- **No fabricated citations:** no invented organizations, URLs, approval claims, or “officially approved by…” statements without evidence. Every protocol links to a real, direct source URL.
- **Uncertainty:** where reputable guidance can differ (sequence/details/thresholds), protocols flag limitations and direct users to follow trained guidance and emergency dispatcher instructions rather than presenting a universal rule.

## 4. Medical safety limitations

- **Not medical care:** general first-aid education only; not a diagnosis, not treatment advice tailored to an individual, and not a guarantee of outcome.
- **No dangerous/invented content:** no fabricated procedures, no medication dosages, no invented treatment recommendations.
- **Emergency escalation is prominent:** 112 (India) / local emergency services guidance is included in UI and protocol fields; users are warned not to delay emergency care while browsing.
- **Human/device limits:** `tel:112` links may open a device dialer when supported but **never** auto-place calls; the website cannot place calls, dispatch help, or confirm response.
- **Context-dependent actions:** protocols note that actions may depend on age, pregnancy, medical history, training, injuries, and circumstances; when in doubt, seek professional help immediately.
- **Verified vs. app-authored:** **verified source content** = the cited source name/URL/publisher the protocol is based on. **Application-authored explanatory text** = the summarized steps, priorities, warnings, and notes written by this app for clarity and usability; users should consult the linked source and professionals for authoritative detail.

## 5. How protocols can be reviewed and updated

1. **Edit data:** update/add entries in `src/lib/first-aid/protocols.ts` (or a future data module) ensuring all required fields are present and accurate.
2. **Verify sources:** confirm the direct source URL is correct, authoritative, and current; update `medicalSource`, protocol content, and `lastReviewed` (ISO date of verification) accordingly. Bump `version` for material clinical/content changes.
3. **Validate:** run schema/tests (`npm run test`) — `assertValidProtocols` and schema tests reject invalid data, missing source metadata, bad URLs/dates, and duplicate IDs.
4. **Safety review:** check for escalation clarity (112 in India), “do not delay care” messaging, no diagnosis/dosage/guarantees, and appropriate limitations/notes for uncertainty.
5. **Document changes:** record what changed and why in commit/docs; keep `FIRST_AID_PROTOCOLS_VERSION` / dataset review metadata aligned if needed.
6. **Verify app:** run `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build` before release.

## 6. Offline-ready considerations (this phase)

- Protocol access, search, and filtering run entirely on bundled local data (no external API). Recently viewed IDs are stored client-side in localStorage when available.
- Full offline app shell/caching (service worker, precache strategy) is **not** implemented in Phase 4 and is deferred to a later Offline Emergency Brain phase.

## 7. Current dataset (Phase 4)

14 protocols: Severe bleeding; Minor cuts and wounds; Burns and scalds; Choking; Unconsciousness;
