# Final Submission Checklist

Legend: `[x]` verified in this workspace · `[ ]` needs you to do it manually · `[!]` blocker risk.

**Current state in one line:** the application is complete, committed (`b130f45`) and re-verified locally on 13 Nov 2026 (15 routes, clean lint, 73/73 tests, successful production build, offline flow proven with the network cut, 9 genuine screenshots) — but there is **no git remote, no public deployment and no demo video**. Everything remaining is publishing and recording, not engineering.

---

## A. GitHub repository

- [x] Git repository initialised on `main` with a single commit `b130f45` ("Initial commit: Raksha AI web application - IceHacks 2026"); 94 files, no rewrite since.
- [x] `.gitignore` covers `node_modules`, `.next`, env files (`.env`, `.env*.local`), `*.tsbuildinfo`, `next-env.d.ts`, logs and the local scratch files.
- [x] MIT licence committed as `LICENSE`; `package.json` declares `"license": "MIT"`.
- [x] README and all five hackathon documents are committed (`docs/hackathon-final/`: audit, three-minute demo script, submission write-up, final checklist, README review) plus `PRE_EXISTING_AND_NEW_WORK.md`.
- [x] No Android sources, `.env` files, logs, `.next` output, `node_modules` or credentials are tracked (`git ls-files` reviewed at commit time).
- [!] **No remote is configured and the GitHub CLI is not installed** (`gh` absent from `PATH` and the usual install locations; no `GITHUB_TOKEN` in the environment, no credential helper). Publishing needs your authentication.
- [ ] Manual: install GitHub CLI and `gh auth login`, **or** create an empty public repo `raksha-ai-web` in the browser, then:
      `git remote add origin https://github.com/<you>/raksha-ai-web.git && git push -u origin main`
- [ ] After pushing: confirm the repo is public in a logged-out window, and that the rendered README shows the provenance disclosure.

## B. Working public deployment

- [!] **Nothing is deployed.** All verification below is against the local production build on `localhost:3000`.
- [ ] Choose a Next.js-capable host (Vercel free tier is the documented path; the app needs a Node server for `/api/ai-intelligence`).
- [ ] Project root `web/`, build `npm run build`, start `npm start`, Node 18+ (verified locally on Node 22.22.3).
- [ ] Add `GEMINI_API_KEY` **server-side only** (never `NEXT_PUBLIC_*`). Without it the app serves the labelled **Safe fallback** — that is the verified behaviour locally and is acceptable for submission.
- [ ] If a key is added: re-open `/ai-intelligence` on the deployed origin and confirm the badge reads *Gemini grounded* before claiming live AI.
- [ ] Post-deploy re-check on the deployed URL: all routes load, `/offline-brain` → *Prepare for offline access* → `Required resources verified: 2/2`, service worker scope `/offline-brain`, offline reload renders the protocol library, `/api/ai-intelligence` returns 200, console clean.
- [ ] Record the live URL in the submission form, README §9 and section D of the write-up.

## C. Three-minute public demo video

- [x] Script written, timed to 2:55, and **checked line-by-line against the running build** — labels that had drifted (home call-to-action, First Aid search field, copy confirmation) are corrected.
- [ ] Rehearse twice end-to-end; decide before recording whether you will narrate the Safe fallback or a live Gemini result.
- [ ] Record 1080p, ≤ 3:00, no personal data, notifications, terminals or `.env` on screen.
- [ ] Upload as public or unlisted-but-link-accessible; confirm the link works in a private window.
- [ ] Never claim dispatch, delivery, "fully offline" or a live deployment in the narration.

## D. Project write-up

- [x] Draft complete: `ICEHACKS_SUBMISSION_WRITEUP.md` (all 12 required sections).
- [x] All technical claims in it match the verified build (stack, 19 test files / 73 tests, 14 protocols, safe fallback, offline cache name).
- [ ] Fill in the details only you own: team name, members, roles, contact, track.
- [ ] Keep section 12 (provenance disclosure) **verbatim**.
- [ ] Trim to the platform's character limit if it has one (cut section 11 first, never section 12).

## E. Technology and track details

- [x] Stack list verified against `package.json` and the build output: Next.js 14.2.35, React 18, TypeScript 5, Tailwind CSS 3, Zod, Gemini server-side adapter, Service Worker + Cache API, `localStorage`, Vitest.
- [ ] Select the track that matches the event's own categories — do not invent a track name.
- [ ] If the form asks for "technologies used", paste the stack table rather than prose.

## F. Screenshots

- [x] Captured from the production build at 1440×900 with demo-only data, in `docs/hackathon-final/screenshots/`:
  1. `01-homepage.png` — hero, safety boundary, module cards.
  2. `02-command-center-countdown.png` — practice mode, 5-second cancellation window, `COUNTDOWN`.
  3. `03-first-aid-library.png` — search "burn" → `4 results (of 14)`.
  4. `04-first-aid-choking.png` — Choking protocol: priorities, numbered steps, `Call 112 now`.
  5. `05-ai-guidance.png` — AI result with the **Safe fallback** badge and 112 priority.
  6. `05b-ai-sources.png` — the "Medical source references" section (NHS inform: Choking (adult)).
  7. `06-offline-brain.png` — `OFFLINE CONTENT READY`, `Required resources verified: 2/2`.
  8. `07-offline-protocols.png` — locally cached protocol library.
  9. `08-preparedness.png` — preparedness checklist.
  10. `09-offline-reload.png` — the offline page after a reload with the network emulated offline.
- [x] No personal data, terminal, dashboard or credential appears in any capture.
- [ ] Optional: add the best four to the submission gallery in the order 01, 02, 04, 06.

## G. Environment variable security

- [x] `.gitignore` excludes `.env` and `.env*.local`.
- [x] No `.env` / `.env.local` exists in `web/` — nothing to leak; the AI route therefore runs its safe fallback.
- [x] `.env.example` contains placeholders only.
- [ ] After the first push: `git log -p -- . ':!.env.example' | grep -i "api_key"` and confirm no real key appears.
- [ ] Confirm the deployed environment uses the host's secret store, not a committed file.

## H. Provenance disclosure

- [x] `PRE_EXISTING_AND_NEW_WORK.md` present in `web/` and committed.
- [x] In-app `/about` page states that the Android project predates the hackathon and the web app is new work.
- [x] Write-up section 12 contains the disclosure paragraph.
- [ ] Keep the disclosure visible in the README and in the submission form; do not bury it.

## I. Deadline and submission mechanics

- [ ] Confirm the official deadline and time zone on the event dashboard (not recorded anywhere in this workspace).
- [ ] Confirm the deliverables actually requested (repo link only / hosted demo / deck). This pack covers the common set.
- [ ] Submit a few hours early; keep the demo and repo links in a note.
- [ ] Do not force-push or restructure the repo after submitting.

## J. Final sanity pass (results from 13 Nov 2026, local production build)

```bash
cd web
npm run typecheck   # pass, exit 0
npm run lint        # pass — "✔ No ESLint warnings or errors"
npm test            # pass — 19 files / 73 tests
npm run build       # pass — 15 app routes + /api/ai-intelligence
PORT=3000 npm start # serves 200 on / and /offline-brain
```

- [x] Typecheck, lint, tests and production build all pass on the committed tree.
- [x] All 10 public routes load with no console errors, no failed requests, no horizontal overflow at 1440 px or 390 px.
- [x] Command Center: practice mode default → 5 s countdown → `READY_TO_CONTACT` with "Countdown complete — human action required"; no `tel:` link is rendered in practice mode.
- [x] First Aid: search, filters, protocol detail, `Call 112 now` link.
- [x] AI: `/api/ai-intelligence` returns 200 and the page renders the labelled Safe fallback grounded to the choking protocol.
- [x] Offline: cache prepares (`2/2`), then reload with the network cut still renders the protocol library.
- [!] Two environment notes for this machine (not app defects): with 12 CPUs and under ~1 GB free RAM, `next build` needs `experimental: { cpus: 1 }` (temporary) and `npm test` needs `--no-file-parallelism --poolOptions.threads.singleThread`; otherwise Node workers abort with a V8 out-of-memory crash. A normal 4 GB+ machine or a clean CI runner does not need either.
- [ ] Re-run the four commands once more on the machine you will submit from.
- [ ] Open the live URL (if deployed) and confirm it behaves like localhost.
- [ ] Confirm the video link and repo link work in a logged-out window.
- [ ] Confirm the provenance paragraph is present in the submitted text.

---

## Blocker summary

| Blocker | Impact | Owner action |
|---|---|---|
| No git remote, no GitHub CLI, no token | Cannot submit a repo link | `gh auth login` then push, or create the repo in the browser and push manually |
| No public deployment and no host credentials | Cannot demo a live URL | Deploy to a Next.js-capable free-tier host |
| No demo video | Many events require it | Record using the corrected script |
| AI key not configured | Live site shows "Safe fallback" | Either add the server-side key or narrate the fallback honestly |
| Submission form fields (team, track, contact) unknown | Form cannot be completed | Fill them in yourself |

No application code change is required for any remaining item.
