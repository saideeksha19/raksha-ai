# Raksha AI — When Every Second Matters (Web)

**Project:** Raksha AI — Intelligent Emergency Response & Preparedness Platform (web application)
**Event:** IceHacks 2026
**Status:** Complete and verified locally; not yet publicly deployed.

**Mission:** Make emergency preparedness, sourced safety guidance and coordinated human response more accessible through technology that stays honest about its limits — including when the network is gone.

> A website cannot contact emergency services. In an immediate emergency, call 112 in India (or your local emergency number) and follow professional instructions.

## 1. What this is

- **Website only.** This implementation is a responsive, browser-accessible web application in the repository root.
- **No Android toolchain required for the web app.** No Kotlin/Jetpack Compose/Android SDK/Gradle/Java toolchain is required.
- **Android project is historical and not part of this repository.** The original native Android implementation (`app/`, Gradle files, Android-oriented README) predates this work, informed its concepts, and is deliberately **excluded** from this standalone web repository. Nothing in this repository requires or contains Android code or tooling.

## 2. Provenance and honesty (disclosure)

### Pre-existing / historical (predates this web transformation)

The native Android implementation, its Gradle build configuration, the original Android-oriented README, test sources and related metadata were **not created as the new web deliverable during this hackathon build phase**. They are disclosed as historical work, are preserved unchanged outside this repository, and are **not included here** — this repository contains the web application only.

### New work (IceHacks 2026 web transformation)

The web application in `src/` is new development for this submission:

- Next.js (TypeScript) web application architecture, UI/UX, routing and modules.
- Web implementations of: Emergency Command Center (human-controlled, simulation-first), the AI guidance API route (server-side Gemini integration with validation, grounding, safety filtering and deterministic fallback), Offline Emergency Brain (service worker + Cache API foundations), First Aid library, Trusted Contacts, Personal Medical ID, Preparedness checklist and the safe-simulation Evaluator Playground.
- Web-specific docs, `.env.example`, tests, lint/typecheck configuration and deployment notes.

### Reuse credit

**Reusable concepts/assets adapted (credited):** Indian helpline categories/numbers and first-aid protocol structures were informed by the pre-existing Android data models and re-implemented/curated for the web with safety disclaimers. Any copied/adapted text must be reviewed for accuracy and sourced where required (especially medical guidance).

### Disclosure statement

Raksha AI's concept and Android implementation predate this web transformation. Earlier work is disclosed as historical; the web application represents substantial new development for IceHacks 2026. No claim is made that pre-existing Android artifacts were created during the hackathon. See [`PRE_EXISTING_AND_NEW_WORK.md`](./PRE_EXISTING_AND_NEW_WORK.md) and the in-app `/about` page.

## 3. Features

| Route | What it does |
|---|---|
| `/` | Overview and entry points |
| `/command-center` | Human-controlled emergency workflow: practice/real mode, 3–10 s cancellable countdown, situation guidance, opt-in one-time location, prepared message, gated dial/SMS in real mode only |
| `/ai-intelligence` | Safety-gated structured guidance grounded in the verified protocol library |
| `/first-aid` | 14 sourced protocols, search and category filter, full detail view |
| `/offline-brain` | Scoped offline experience with Cache-API-verified readiness |
| `/contacts` | Trusted contacts stored locally, with `tel:` links |
| `/medical-id` | Local-only medical profile with formatted share text and clear |
| `/preparedness` | 12-item checklist with readiness percentage |
| `/playground` | Simulation-only scenario walkthrough (no calls, SMS or dispatch) |
| `/about`, `/safety` | Provenance and safety boundaries |
| `/ai`, `/offline` | Short explainer pages that link to the modules above |
| `POST /api/ai-intelligence` | Server-side AI route (validation, grounding, safety filters, deterministic fallback) |

## 4. Architecture

- `src/app` — App Router pages plus the single API route.
- `src/components` — client UIs (`AppShell` provides nav, connectivity banner and footer).
- `src/lib` — framework-free logic: emergency state machine, deterministic guidance, AI schemas/safety/grounding/Gemini client, first-aid data + search, offline cache helpers, local storage modules.
- `public/raksha-offline-sw.js` — service worker scoped to `/offline-brain`.
- `public/offline-brain/protocols.json` — bundled protocol data for the offline experience.

Deterministic by design: escalation, grounding, safety blocks and offline data are plain TypeScript; the model only supplies explanatory text that must pass validation.

## 5. Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Zod · Google Gemini (server-side only) · Service Worker + Cache API · `localStorage` · Vitest + jsdom · ESLint

## 6. Local setup

```bash
cd web
npm install
cp .env.example .env.local     # optional: only needed for live AI
npm run dev                    # http://localhost:3000
```

Production check:

```bash
npm run build
PORT=3000 npm start
```

## 7. Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | No | Server-side key for live AI guidance. Without it the app serves a deterministic, protocol-grounded fallback labelled "Safe fallback". |
| `GEMINI_MODEL` | No | Overrides the default model (`gemini-1.5-flash`). |

Placeholders only — never commit real values:

```
GEMINI_API_KEY=
GEMINI_MODEL=
```

`.env.example` also contains commented-out `NEXT_PUBLIC_APP_URL` and future database variables; `NEXT_PUBLIC_APP_URL` is not currently read by application code. Never expose server keys through `NEXT_PUBLIC_*` variables or client code. `.env.local` is git-ignored.

## 8. Testing and verification

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm run test        # Run the Vitest test suite
npm run build       # production build
```

Verified on 13 Nov 2026 against a production build:

- `typecheck`, `lint` and `build` pass; the Vitest suite passes (19 files / 73 tests).
- All 13 routes, plus `/raksha-offline-sw.js` and `/offline-brain/protocols.json`, return HTTP 200.
- With no `GEMINI_API_KEY` configured, `POST /api/ai-intelligence` returns a grounded, 112-priority fallback with `source: "safe-fallback"`.
- Offline readiness shows `Required resources verified: 2/2`; with the server stopped, a reload still rendered all 14 protocols.

Manual offline check: open `/offline-brain` → **Prepare for offline access** → confirm `OFFLINE CONTENT READY` and `Required resources verified: 2/2` → go offline (DevTools → Network → Offline, or stop the server) → reload.

Local test run on 27 Dec 2026:

- 68 tests passed and 5 failed across the test suite.
- All 5 failures were in `src/lib/offline-brain/cache.test.ts`, where the test setup encountered `TypeError: Cannot read properties of undefined (reading 'clear')` at `localStorage.clear()`.
- These failures remain unresolved. The result does not establish whether the Offline Brain application functionality itself is failing; the test environment/setup needs investigation.

## 9. Screenshots / demo

- Submission pack: `docs/hackathon-final/` — audit, three-minute demo script, submission write-up and checklist.

### Application screenshots

The following screenshots document the application's interface and workflows.

**Core application screenshots**

![Raksha AI homepage](./docs/hackathon-final/screenshots/01-homepage.png)
![Emergency Command Center](./docs/hackathon-final/screenshots/02-command-center-countdown.png)
![First Aid library](./docs/hackathon-final/screenshots/03-first-aid-library.png)
![First Aid choking protocol](./docs/hackathon-final/screenshots/04-first-aid-choking.png)
![AI guidance](./docs/hackathon-final/screenshots/05-ai-guidance.png)
![AI source references](./docs/hackathon-final/screenshots/05b-ai-sources.png)
![Offline Brain](./docs/hackathon-final/screenshots/06-offline-brain.png)
![Offline protocols](./docs/hackathon-final/screenshots/07-offline-protocols.png)
![Preparedness checklist](./docs/hackathon-final/screenshots/08-preparedness.png)
![Offline reload](./docs/hackathon-final/screenshots/09-offline-reload.png)

**Additional screenshots — 27 December 2026**

![Additional application capture 1](./docs/hackathon-final/screenshots/10-capture-130303.png)
![Additional application capture 2](./docs/hackathon-final/screenshots/11-capture-130610.png)
![Additional application capture 3](./docs/hackathon-final/screenshots/12-capture-130648.png)
![Additional application capture 4](./docs/hackathon-final/screenshots/13-capture-130705.png)
![Additional application capture 5](./docs/hackathon-final/screenshots/14-capture-130740.png)
![Additional application capture 6](./docs/hackathon-final/screenshots/15-capture-130757.png)
![Additional application capture 7](./docs/hackathon-final/screenshots/16-capture-130827.png)

### Project demonstration

- **YouTube demo:** https://youtu.be/H15HuIbuRX4?si=9oKpsy3PZeS_KNZG
- **LinkedIn project post:** https://lnkd.in/p/dEE8vjf7
- **Demo script:** [`THREE_MINUTE_DEMO_SCRIPT.md`](./docs/hackathon-final/THREE_MINUTE_DEMO_SCRIPT.md)

Submission documentation is available in [`docs/hackathon-final/`](./docs/hackathon-final/).

## 10. Safety and boundaries (non-negotiable)

- **No automatic emergency dispatch.** The app never automatically calls 112 or sends distress messages; no delivery or "help is coming" claim is made anywhere.
- **Human-controlled only.** Practice mode is the default and cannot perform external actions; real mode requires an explicit per-action confirmation. Preparing a message does **not** mean it was delivered. Location sharing requires permission and an explicit click.
- **AI is not medical advice.** Guidance is explanatory, grounded only in the curated protocol library, rejected when it contains unsafe medical claims or omits 112 escalation, and labelled honestly when the deterministic fallback is used instead of a model response.
- **First-aid content is curated, not clinically certified.** Each protocol cites published sources with a review date.
- **No fake functionality.** UI actions reflect real implemented behaviour or are clearly labelled as simulations.

## 11. Privacy

- Contacts, Medical ID, preparedness and offline preparation metadata live in `localStorage` on the device. No accounts, no server database, no analytics, no tracking scripts.
- Geolocation is requested only on an explicit click and is not transmitted by the app.
- AI text is sent to this app's server and, only when a key is configured, to Google Gemini; prompts and responses are not persisted.
- The service worker never caches `/api/*`, non-GET requests or query-string URLs.
- `localStorage` is not encrypted and is readable by scripts on this origin; Medical ID offers a clear-local-data control.

## 12. Known limitations

- Offline coverage is limited to `/offline-brain`; other routes and the AI feature need the network.
- The offline experience requires one preparation step while online, per browser profile.
- No accounts, cloud sync or multi-device support.
- 112 is India-centric; local emergency numbers differ elsewhere.
- The Playground contains three fixed scenarios, not a general classifier.
- Medical content is curated, not clinically certified.
- `idb`, `leaflet` and `react-leaflet` are declared dependencies but are not imported by the application.
- Not publicly deployed; no real users and no usage statistics.

## 13. Deployment notes

The Next.js application is located at the repository root. Public deployment has not yet been performed or verified. To deploy, configure the project using the repository root and set `GEMINI_API_KEY` as a server-side environment variable if live AI guidance is required.

After deployment, verify the service worker scope and test the offline experience on the deployed origin.
## 14. License

Released under the [MIT License](./LICENSE). The licence covers the application code in this directory. Curated first-aid text remains attributed to its published sources (NHS, NHS inform, St John Ambulance, UK Highway Code Annex 7, European Resuscitation Council 2025 BLS) and those attributions must be preserved. The pre-existing Android project is not part of this repository and is therefore not covered by this licence.

## 15. Documentation

- `PRE_EXISTING_AND_NEW_WORK.md` — provenance detail.
- `docs/ai-intelligence/`, `docs/first-aid/`, `docs/offline-brain/` — design notes for those modules.
- `docs/hackathon-final/` — audit, demo script, submission write-up, README review and submission checklist.
