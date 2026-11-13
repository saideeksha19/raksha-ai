# README Review and Improved Draft

**Reviewed file:** `D:\raksha-ai\web\README.md` (as of 13 November 2026)
**Verdict:** the structure, safety section and provenance disclosure are good and should be kept. Six claims overstate or misdescribe the implementation and would be embarrassing if a judge checked them. The README also lacks a route table, verification instructions and a limitations section.

The application source was **not** modified. The improved draft at the end of this file is ready to paste over `README.md` on request.

---

## 1. Claim-by-claim accuracy check

| # | README says | Reality in the code | Verdict |
|---|---|---|---|
| 1 | "Service Worker + IndexedDB for offline-first resources" | Service worker + **Cache API**; personal data uses **`localStorage`**. The `idb` package is declared but imported nowhere in `src/`. | **Inaccurate** — fix |
| 2 | "OpenStreetMap-compatible map visualization (location preview when permitted)" | Coordinates, accuracy, freshness and an external `openstreetmap.org` link. No embedded map. `leaflet`/`react-leaflet` are unused dependencies. | **Inaccurate** — fix |
| 3 | "Tailwind CSS (shadcn/ui patterns where appropriate)" | Tailwind with hand-written components (`Alert`, `StatusBadge`) and CSS variables. No shadcn dependency. | **Slightly misleading** — fix |
| 4 | "Trusted Response Network (prepare-for-review flows)" | A local Trusted Contacts list (name, phone, relationship, notes) with `tel:` links. No network, no delivery, no review flow. | **Overstated** — fix |
| 5 | "PWA/offline scaffolding" | Scoped service worker for `/offline-brain` only. No web manifest, not installable, no background sync. | **Overstated** — clarify |
| 6 | Playground "shows classification, reasoning summary, recommended actions, safety checks, and final outcome" | Three scripted scenarios advanced step by step, each with title, detail and a safety note, plus a decision/state log. No classification engine. | **Overstated** — clarify |
| 7 | "SOS flows include a configurable cancellation countdown" | True: 3–10 s, default 5 s, practice/real modes, cancel available during countdown. | Accurate |
| 8 | "Server-side API routes for Gemini (no keys in frontend)" | True: single `POST /api/ai-intelligence`, `process.env.GEMINI_API_KEY`, no `NEXT_PUBLIC_` exposure. | Accurate |
| 9 | "Zod for input validation" | True for the AI request/response schemas. | Accurate |
| 10 | "Vitest for automated tests; ESLint + TypeScript checks" | True: 19 files / 73 tests, `next lint` clean, `tsc --noEmit` clean. | Accurate (add the numbers) |
| 11 | Setup: `cp .env.example .env.local` then set `GEMINI_API_KEY` | Correct, but the README should state that the key is **optional** and that the app then serves a deterministic, protocol-grounded fallback (this is the current state of the repo). | Incomplete — clarify |
| 12 | "Deployment (Vercel-compatible)" | Plausible and structurally fine, but **no deployment has been performed or verified**. | Mark as instructions, not status |
| 13 | Provenance section (`PRE_EXISTING_AND_NEW_WORK.md`) | Accurate and consistent with `/about` and the source tree. | Accurate — keep verbatim |

---

## 2. Missing sections worth adding

- A **route table** so reviewers can see the 13 working pages and the one API route.
- The **verification commands and their real results** (typecheck / lint / 73 tests / build / route probes).
- How offline was **actually verified** (prepare, stop the server, reload, 14 protocols).
- **Known limitations**, stated up front: scope-limited offline, `localStorage` not encrypted, no accounts, India-centric 112, no public deployment, curated-but-not-certified medical content.
- A **"what not to claim"** line is optional but protects the team if multiple people present.
- Screenshot placeholders (the repo currently has no product screenshots).

---

## 3. Improved README draft

> **Status:** applied to `README.md`. The repository was later published as a standalone web-only repo, so the live README's Android wording was adjusted to say the Android project is excluded from this repository. Everything else below matches the applied file.

````markdown
# Raksha AI — When Every Second Matters (Web)

**Project:** Raksha AI — Intelligent Emergency Response & Preparedness Platform (web application)
**Event:** IceHacks 2026
**Status:** Complete locally; not yet publicly deployed.

Mission: make emergency preparedness, sourced safety guidance and a coordinated human response more
accessible through technology that stays honest about its limits — including when the network is gone.

> A website cannot contact emergency services. In an immediate emergency, call 112 in India
> (or your local emergency number) and follow professional instructions.

## 1. What this is

- A **web-only** implementation in this directory (Next.js + TypeScript). No Android toolchain is required.
- A **native Android project exists in the repository as prior, historical work**. It predates this web
  build and is preserved unchanged. See `PRE_EXISTING_AND_NEW_WORK.md` and the in-app `/about` page.

## 2. Features

| Route | What it does |
|---|---|
| `/` | Overview and entry points |
| `/command-center` | Human-controlled emergency workflow: practice/real mode, 3–10 s cancellable countdown, situation guidance, opt-in one-time location, prepared message, gated dial/SMS in real mode only |
| `/ai-intelligence` | Safety-gated structured guidance grounded in the verified protocols |
| `/first-aid` | 14 sourced protocols, search and category filter, full detail view |
| `/offline-brain` | Scoped offline experience with Cache-API-verified readiness |
| `/contacts` | Trusted contacts stored locally, with `tel:` links |
| `/medical-id` | Local-only medical profile with formatted share text and clear |
| `/preparedness` | 12-item checklist with readiness percentage |
| `/playground` | Simulation-only scenario walkthrough (no calls, SMS or dispatch) |
| `/about`, `/safety` | Provenance and safety boundaries |
| `/ai`, `/offline` | Short explainer pages that link to the modules above |
| `POST /api/ai-intelligence` | Server-side AI route (validation, grounding, safety filters, fallback) |

## 3. Architecture

- `src/app` — App Router pages plus the single API route.
- `src/components` — client UIs (`AppShell` provides nav, connectivity banner and footer).
- `src/lib` — framework-free logic: emergency state machine, deterministic guidance, AI schemas/safety/
  grounding/Gemini client, first-aid data + search, offline cache helpers, local storage modules.
- `public/raksha-offline-sw.js` — service worker scoped to `/offline-brain`.
- `public/offline-brain/protocols.json` — bundled protocol data for the offline experience.

Deterministic by design: escalation, grounding, safety blocks and offline data are plain TypeScript;
the model only supplies explanatory text that must pass validation.

## 4. Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Zod · Google Gemini (server-side only)
· Service Worker + Cache API · `localStorage` · Vitest + jsdom · ESLint

## 5. Local setup

```bash
cd web
npm install
cp .env.example .env.local     # optional: only for live AI
npm run dev                    # http://localhost:3000
```

Production check:

```bash
npm run build
PORT=3000 npm start
```

## 6. Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | No | Server-side key for live AI guidance. Without it the app serves a deterministic, protocol-grounded fallback labelled "Safe fallback". |
| `GEMINI_MODEL` | No | Overrides the default `gemini-1.5-flash`. |

Placeholders only:

```
GEMINI_API_KEY=
GEMINI_MODEL=
```

Never expose these through `NEXT_PUBLIC_*` variables or client code. `.env.local` is git-ignored.

## 7. Testing and verification

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm run test        # Vitest: 19 files / 73 tests
npm run build       # production build
```

Verified on 13 Nov 2026 (production build): all 13 routes plus the service worker and `protocols.json`
return HTTP 200; the AI route returns a grounded fallback with 112 priority when no key is set; the
offline page was verified by preparing the cache, **stopping the server** and reloading — 14 protocols
still rendered.

Manual offline check: open `/offline-brain` → **Prepare for offline access** → confirm
`OFFLINE CONTENT READY` and `Required resources verified: 2/2` → go offline (DevTools → Network →
Offline, or stop the server) → reload.

## 8. Screenshots / demo

- `docs/hackathon-final/` — audit, demo script, submission write-up, checklist.
- Add screenshots here: Command Center countdown, First Aid protocol detail, AI result with source badge,
  Offline Brain showing `Required resources verified: 2/2`.

## 9. Safety disclaimer

- No automatic emergency dispatch; no automatic calls or messages; no delivery claims.
- Practice mode is the default and cannot perform external actions; real mode requires an explicit
  per-action confirmation.
- AI guidance is explanatory, not a diagnosis or treatment, is grounded only in the verified protocol
  library, and is rejected when it contains unsafe medical claims or omits 112 escalation.
- First-aid content cites published sources with review dates and is not clinically certified.
- A website cannot contact emergency services.

## 10. Privacy

- Contacts, Medical ID, preparedness and offline preparation metadata live in `localStorage` on the
  device. No accounts, no server database, no analytics, no tracking scripts.
- Geolocation is requested only on an explicit click and is not transmitted by the app.
- AI text is sent to this app's server and, only when a key is configured, to Google Gemini; prompts and
  responses are not persisted.
- The service worker never caches `/api/*`, non-GET requests or query-string URLs.

## 11. Known limitations

- Offline coverage is limited to `/offline-brain`; other routes and AI need the network.
- `localStorage` is not encrypted; Medical ID offers a clear-local-data control.
- No accounts, cloud sync or multi-device support.
- 112 is India-centric; local numbers differ.
- Playground contains three fixed scenarios, not a general classifier.
- Curated medical content, not clinically certified.
- Not publicly deployed; no real users or usage statistics.

## 12. Deployment notes

Vercel-compatible in principle: set the project root to `web/`, add `GEMINI_API_KEY` as a server-side
environment variable, build with `npm run build`. **This has not been performed or verified yet.**
After deploying, re-check the service worker scope and the offline flow on the deployed origin.
````

---

## 4. Optional cleanups (not applied)

| Item | Why | Risk |
|---|---|---|
| Remove unused `idb`, `leaflet`, `react-leaflet` from `package.json` | They are imported nowhere and imply features that do not exist | Low, but it touches the dependency tree before submission — do it only if you re-run the full check suite afterwards |
| Add `public/manifest.webmanifest` | Would make the "PWA" phrasing defensible | Changes runtime behaviour; skip before the deadline |
| Add screenshots under `docs/` | The README references product visuals | None — but it needs a recording session |

**Recommendation:** apply the README replacement and leave the dependency tree alone until after submission.
