# IceHacks 2026 — Submission Write-Up

> Draft for the submission form. Every capability described here exists in `D:\raksha-ai\web` and was verified locally (see `FINAL_PROJECT_AUDIT.md` for the evidence trail). Nothing here claims a public deployment, real emergency dispatch, or clinical certification.

---

## 1. Project title and tagline

**Raksha AI — When Every Second Matters**

*Emergency guidance that tells you what to do next, what not to do, and when to stop guessing and call for help — even when the network is gone.*

---

## 2. Short description

Raksha AI is a web application for the minutes before professional help arrives. It combines a human-controlled emergency workflow with a 5-second cancellation window, a library of 14 sourced first-aid protocols, a safety-gated AI guidance layer that must ground every answer in those verified protocols, and a scoped offline experience that keeps the full protocol library usable with no internet connection. Personal modules — trusted contacts, a medical ID and a preparedness checklist — stay on the user's own device. The application never places a call, never sends a message, and never claims that help is on the way.

---

## 3. Problem statement

In an emergency, three failures repeat:

1. **Decision paralysis.** People freeze because they do not know the first correct action, or they act on folklore ("put butter on a burn") that causes harm.
2. **Connectivity assumption.** Most digital safety tools assume a working network. Real emergencies happen in basements, on highways, in disasters and in dead zones — exactly where the network fails.
3. **Dangerous over-promising.** Apps that imply they will "call for help" create a false sense of rescue, and general-purpose chatbots will confidently invent medical advice, dosages and citations.

The gap is not another panic button. It is a calm, honest, offline-capable layer that structures the first few minutes: what to do now, what to avoid, which warning signs mean escalate immediately, and which verified source the advice comes from.

---

## 4. Proposed solution

Raksha AI structures the response into four layers, each useful on its own:

- **Human-controlled Emergency Command Center.** Choose the situation, activate a countdown you can cancel, and see deterministic next steps. In practice mode no external action is possible at all; in real mode a `tel:` link unlocks only after an explicit per-action confirmation. A prepared message (with optional one-time location) can be copied. Nothing is auto-dialled, auto-sent, or reported as delivered.
- **Verified First Aid library.** 14 protocols across 8 categories, each with immediate priorities, numbered steps, actions to avoid, warning signs, escalation criteria, a cited source and a review date.
- **Safety-gated AI guidance.** A server-side route validates input, applies 13 deterministic escalation rules, grounds the model in the verified protocols, validates the structured response, filters unsafe medical claims, and refuses the answer if escalation guidance is missing. Any failure falls back to deterministic, protocol-linked guidance.
- **Offline Emergency Brain.** A scoped service worker caches the offline page and the protocol bundle after a user-initiated preparation step, then serves them with no network. Readiness is only displayed after the Cache API confirms the resources are really there.

Personal modules — Trusted Contacts, Medical ID, Preparedness checklist — complete the preparedness loop and stay in browser storage on the user's device.

---

## 5. Key features

| Feature | What the user gets |
|---|---|
| Emergency Command Center | Situation-aware steps, 3–10 s cancellable countdown, practice/real separation, prepared message, gated dial/SMS in real mode only |
| Verified First Aid | 14 sourced protocols, search across names/symptoms/warning signs, category filter, six common emergencies, full detail view with `tel:112` |
| AI Emergency Intelligence | Structured seven-part guidance (priority, actions, what not to do, warning signs, when to call 112, grounding, sources), source badge, 112 priority badge, visible disclaimer |
| Offline Emergency Brain | User-controlled preparation, Cache-API-verified readiness, full protocol library with the server unreachable |
| Trusted Contacts | Local contact list with validated phone formats and `tel:` links |
| Medical ID | Local-only profile, formatted share text, copy, clear |
| Preparedness | 12-item kit/plan checklist with live readiness percentage |
| Evaluator Playground | Three scripted scenarios stepped through one decision at a time, with safety notes and a decision log — simulation only |
| Transparency pages | `/about` (provenance) and `/safety` (boundaries) are part of the product, not an afterthought |

---

## 6. Technical implementation

- **Framework:** Next.js 14 App Router with React 18 and TypeScript. All interactive modules are client components; the only server code is `POST /api/ai-intelligence`.
- **Deterministic core:** the emergency state machine, situation guidance, escalation rules, protocol search, grounding and safety filters are pure TypeScript modules with unit tests. Behaviour does not depend on the model being reachable.
- **AI layer:** server-side Gemini call (15 s timeout, low temperature, JSON response mode) wrapped in a validation pipeline: Zod request schema → escalation assessment → protocol grounding → response schema validation → citation field-matching → unsafe-claim filtering → mandatory 112 check → deterministic fallback on any failure. The API key never reaches the browser.
- **Offline layer:** a service worker scoped to `/offline-brain`, cache `raksha-offline-brain-v1`, network-first navigation with a cached-page and offline-shell fallback, cache-first for hashed assets, explicit exclusion of `/api/*`, non-GET requests and query-string URLs. Readiness is verified through the Cache API, not assumed.
- **Storage:** `localStorage` for contacts, medical ID, preparedness and offline preparation metadata; Cache API for the offline bundle. No accounts, no server database, no analytics.
- **Quality gates:** `tsc --noEmit`, `next lint`, a 73-test Vitest suite across 19 files, and a production build — all passing.

---

## 7. Technology stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14.2.35 (App Router) |
| UI | React 18.3.1, Tailwind CSS 3.4, lucide-react icons |
| Language | TypeScript 5.6 |
| Validation | Zod 3.23 |
| AI | Google Gemini (`gemini-1.5-flash` by default, `GEMINI_MODEL` override), server-side only |
| Offline | Service Worker + Cache API (browser-native) |
| Client storage | `localStorage` |
| Testing | Vitest 2.1.9, jsdom, @vitejs/plugin-react |
| Tooling | ESLint 8 + eslint-config-next, PostCSS, Autoprefixer |

---

## 8. Innovation and differentiation

1. **AI that is allowed to fail.** Most AI demos optimise for a plausible answer. Here an answer is rejected when it lacks 112 escalation, cites a protocol that is not in the verified set, or contains dosage/diagnosis language — and the app degrades to deterministic guidance it can defend.
2. **Grounding as a hard constraint, not a prompt hint.** Citations returned by the model are compared field-by-field against the verified library; any mismatch discards the response.
3. **Offline that is proven, not implied.** The UI shows a cache-verified readiness count, and the claim was tested by stopping the server and reloading.
4. **Refusal to simulate rescue.** Practice mode physically disables the dialer and SMS composer; real mode requires a per-action confirmation and explicitly states that delivery cannot be confirmed.
5. **Safety surface as a feature.** The `/safety` and `/about` pages publish the boundaries and the provenance — the parts most projects hide.

---

## 9. Social impact

- **Low-bandwidth, low-cost reach.** The offline library needs no account, no subscription and no connection after preparation — relevant for rural areas, disaster zones and users on constrained data plans.
- **Bystander competence.** The most common first-aid failure is inaction. Structured, sourced steps raise the chance that a bystander does something correct and avoids something harmful.
- **India-first escalation.** 112 is surfaced continuously rather than buried, with an explicit note that local numbers differ elsewhere.
- **Dignity and privacy.** Medical information stays on the user's device by default; nothing is uploaded to a profile.
- **Preparedness as habit.** A 12-item checklist and readiness percentage turn intent into a visible state.

*Any impact figures would be speculation at this stage; no user data, pilot or deployment exists.*

---

## 10. Safety, privacy and reliability considerations

**Safety**

- No automatic calls, messages or dispatch; no delivery or "help is coming" claims anywhere in the UI.
- Practice mode is the default and cannot perform external actions.
- Real mode gates each action behind an explicit confirmation checkbox.
- Every AI response must include 112 escalation text; unsafe medical claims force the fallback path.
- First-aid content cites published sources (NHS, NHS inform, St John Ambulance, UK Highway Code Annex 7, ERC 2025 BLS) with review dates, and carries a clear "not a substitute for professional care" disclaimer.
- The app states plainly that a website cannot contact emergency services.

**Privacy**

- Personal modules are `localStorage`-only; no account, no database, no analytics, no tracking scripts.
- Geolocation is requested on an explicit click only, shown locally, and never transmitted by the app.
- The AI form instructs users to omit identifying details; prompts and responses are not persisted.
- The service worker excludes `/api/*`, non-GET requests and query-string URLs from caching.

**Reliability**

- The AI path degrades deterministically: missing key, timeout, rate limit, invalid JSON, schema failure, unsafe claim or grounding violation all yield a safe, protocol-linked fallback with an honest source badge.
- Offline readiness is verified through the Cache API before it is displayed.
- TypeScript strict checking, lint and 73 automated tests guard the deterministic core.

**Honest limitations:** `localStorage` is not encrypted; offline coverage is limited to the `/offline-brain` scope; content is curated but not clinically certified; the app is not deployed publicly at the time of writing.

**Verification status (13 Nov 2026, local production build of commit `b130f45`):** typecheck, lint, 19 test files / 73 tests and the production build all pass; all ten public routes load with no console errors, no failed requests and no horizontal overflow at 1440 px or 390 px; the Command Center countdown reaches `READY_TO_CONTACT` with no `tel:` link in practice mode; the AI route returns 200 and renders the labelled safe fallback; `/offline-brain` reaches `Required resources verified: 2/2` and survives a reload with the network cut. Ten genuine screenshots are in `docs/hackathon-final/screenshots/`. The public repository URL and public deployment URL are still pending — no remote is configured and no host credentials are available in this environment, so neither is claimed here.

---

## 11. Future improvements

- Clinician review and versioning of the protocol library, with a change log per protocol.
- Expand offline coverage (Command Center guidance, contacts) and add an installable PWA manifest with a deliberate update strategy.
- Localisation: language packs and per-region emergency numbers.
- Optional encrypted storage (Web Crypto) for Medical ID, with an explicit export/erase flow.
- Push or SMS integration **through a real provider** with delivery receipts — only if it can be honest about status.
- Server-side rate limiting and abuse controls for the AI route before any public launch.
- Accessibility audit and cross-browser/mobile testing.
- Optional trusted-contact coordination with explicit consent and audit trail.

---

## 12. Development and provenance disclosure

**This is required text for the submission — do not remove it.**

> Raksha AI began as a native Android concept and implementation that predates IceHacks 2026. That Android project — Kotlin/Jetpack Compose, Gradle configuration and related documentation — is preserved unchanged in the original project and is deliberately **not included** in this public repository, which contains the web application only. It is disclosed as prior, historical work and was not created during the hackathon.
>
> The **web application** in `web/` is new development for IceHacks 2026: a browser-native Next.js/TypeScript implementation with its own architecture, UI, offline service-worker layer, AI safety pipeline, tests and documentation. Concepts, domain knowledge and first-aid organisation from the earlier work informed the web app, but the web code does not use Android APIs and was written for this submission.
>
> The first-aid protocols cite published public guidance (NHS, NHS inform, St John Ambulance, UK Highway Code Annex 7, European Resuscitation Council 2025 BLS) and are curated for this project; they are not clinically certified.
>
> At the time of writing the application runs locally. It has not been publicly deployed, has no real users, and has no usage statistics. The AI feature uses Google Gemini when a server-side key is configured; without a key the application deliberately serves a deterministic, protocol-grounded fallback.
>
> No claim is made that the entire project was created from scratch during the hackathon.
