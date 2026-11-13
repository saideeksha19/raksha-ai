# Final Submission Checklist

Legend: `[x]` verified in this workspace · `[ ]` needs you to do it manually · `[!]` blocker risk.

**Current state in one line:** the application is complete and verified locally (13 routes, 73 tests, clean build, offline flow proven), but there is **no git repository, no public deployment, no demo video and no screenshots** yet. Everything remaining is packaging and publishing, not engineering.

---

## A. Public GitHub repository

- [!] **There is no git repository.** `git rev-parse` fails in `D:\raksha-ai\web` and in `D:\raksha-ai`.
- [ ] Decide repository scope: `web/` alone, or the parent repo with the Android project included (if included, the provenance section must explain it).
- [ ] `git init`, initial commit, create the GitHub repo, push.
- [x] `.gitignore` already covers `node_modules`, `.next`, env files (`.env`, `.env*.local`), `*.tsbuildinfo`, `next-env.d.ts`.
- [!] **Before the first push**, verify nothing sensitive is staged: `.env.local`, API keys, `server*.log`, `dev.log`, `api-test.json`, `tsconfig.tsbuildinfo`, `_fix_nav.py`, `fix_cc.py`, `_write_protocols_part1.txt`. These scratch files exist at the `web/` root and should be deleted or git-ignored.
- [ ] Choose and add a licence (must match what the hackathon requires); note that medical text is adapted from public guidance and must keep its source attributions.
- [ ] Make the repository **public** and confirm the link opens in a logged-out browser.
- [ ] Set the repo description, topics and a link to the demo video.

## B. Working public deployment

- [!] **Nothing is deployed.** Verified only on `localhost:3000`.
- [ ] Choose a host that supports Next.js server routes (Vercel is the documented path; any Node host works).
- [ ] Set project root to `web/`, build command `npm run build`, start `npm start`.
- [ ] Add `GEMINI_API_KEY` as a **server-side** environment variable only (never `NEXT_PUBLIC_*`). Without it the app runs the labelled safe fallback — acceptable, but say which one the live site does.
- [ ] If a key is added: re-test `/ai-intelligence` on the deployed origin and confirm the badge reads *Gemini grounded* before claiming it.
- [ ] Post-deploy verification on the **deployed URL**:
  - [ ] all 13 routes load (no 404s, no chunk errors)
  - [ ] `/offline-brain` → *Prepare for offline access* → `Required resources verified: 2/2`
  - [ ] service worker registers with scope `/offline-brain` (Application → Service Workers)
  - [ ] offline reload still renders the 14 protocols
  - [ ] `/api/ai-intelligence` returns 200 for a benign sample
  - [ ] browser console clean on `/` and `/offline-brain`
- [ ] Record the live URL and paste it into the submission form and the README.

## C. Three-minute public demo video

- [x] Script written: `THREE_MINUTE_DEMO_SCRIPT.md` (timed to 2:55 with contingencies).
- [ ] Rehearse twice end-to-end before recording; confirm the AI badge state you will narrate.
- [ ] Record 1080p, ≤ 3:00, no personal data or notifications on screen, no `.env` visible.
- [ ] Upload to YouTube/Vimeo/Loom as **public or unlisted-but-link-accessible**, confirm the link works in a private window.
- [ ] Do not claim dispatch, delivery, "fully offline" or live deployment anywhere in the narration.

## D. Project write-up

- [x] Draft complete: `ICEHACKS_SUBMISSION_WRITEUP.md` (all 12 required sections).
- [ ] Fill in placeholders you own: team name, member names, roles, contact, track.
- [ ] Keep section 12 (provenance disclosure) **verbatim** — it is the honest core of the submission.
- [ ] Trim to the platform's character limit if it has one (cut section 11 first, never section 12).
- [ ] Re-read once to remove any sentence implying real emergency dispatch or public deployment.

## E. Technology and track details

- [x] Stack list ready in the write-up (Next.js 14, React 18, TypeScript, Tailwind, Zod, Gemini server-side, Service Worker + Cache API, `localStorage`, Vitest).
- [ ] Select the track that matches the event's own categories — do not invent a track name.
- [ ] If the form asks for "technologies used", paste the stack table rather than prose.

## F. Screenshots

- [ ] Required set (capture in the production build, 1440 px wide):
  1. Command Center mid-countdown in practice mode.
  2. First Aid protocol detail (Choking) showing steps, actions to avoid and `tel:112`.
  3. AI result showing the source badge and "Medical source references".
  4. Offline Brain showing `OFFLINE CONTENT READY` and `Required resources verified: 2/2`.
  5. Optional: Preparedness with a non-zero readiness bar.
- [ ] Use demo data only ("Test Contact", "Demo User"), never real personal or medical details.
- [ ] Upload to the repo under `docs/screenshots/` or the submission gallery, and reference them in the README.

## G. Environment variable security

- [x] `.gitignore` excludes `.env` and `.env*.local`.
- [x] No `.env` / `.env.local` currently exists in `web/` — nothing to leak.
- [x] `.env.example` contains placeholders only.
- [ ] After the first commit, run `git log -p -- . ':!.env.example' | grep -i "api_key"` and confirm no real key appears.
- [ ] Confirm the deployed environment uses the host's secret store, not a committed file.
- [ ] Screenshot check: no terminal, dashboard or `.env` content in any image or video frame.

## H. Provenance disclosure

- [x] `PRE_EXISTING_AND_NEW_WORK.md` present at `web/`.
- [x] In-app `/about` page states that the Android project predates the hackathon and the web app is new work.
- [x] Write-up section 12 contains the disclosure paragraph.
- [ ] Keep the disclosure visible in the repo root README and in the submission form; do not bury it.

## I. Deadline and submission mechanics

- [ ] Confirm the official submission deadline and time zone on the event dashboard (not recorded anywhere in this workspace).
- [ ] Confirm required deliverables actually requested by the event (some require a repo link only, some require a hosted demo, some require a slide deck). This pack covers the common set; add anything event-specific.
- [ ] Submit at least a few hours early; keep the demo link and repo link in a note.
- [ ] Do not force-push or restructure the repo after submitting.

## J. Final 30-minute sanity pass (before you submit)

```bash
# from the repository root
cd web
npm run typecheck && npm run lint && npm run test && npm run build
PORT=3000 npm start
```

- [ ] Re-run the four commands and confirm: 0 type errors, no lint warnings, 19 files / 73 tests, successful build.
- [ ] Open the production build, click every nav item once.
- [ ] Prepare offline, go offline, reload, confirm 14 protocols.
- [ ] Confirm the live URL (if deployed) behaves the same as localhost.
- [ ] Confirm the video link and repo link work in a logged-out window.
- [ ] Confirm the provenance paragraph is present in the submitted text.

---

## Blocker summary

| Blocker | Impact | Owner action |
|---|---|---|
| Not a git repository | Cannot submit a repo link | `git init` + push |
| No public deployment | Cannot demo a live URL | Deploy to a Next.js-capable host |
| No demo video | Many events require it | Record using the provided script |
| No screenshots | Weaker submission page | Capture the four states above |
| AI key not configured anywhere | Live site will show "Safe fallback" | Either add the server-side key or narrate the fallback honestly |
| Scratch files at `web/` root (`_fix_nav.py`, `fix_cc.py`, `_write_protocols_part1.txt`, `server*.log`, `dev.log`, `api-test.json`) | Untidy repository, possible noise in the first commit | Delete or ignore before committing |

Nothing in this list requires code changes to the application.
