# Three-Minute Demo Script — Raksha AI

**Target length:** 2:55 (hard ceiling 3:00)
**Format:** screen recording with voice-over, 1080p, browser at ~1440 px wide, no personal notifications visible
**Golden rule:** every claim on screen must match a real badge or state. If the AI shows "Safe fallback", say "safe fallback". Never say a call was placed, a message was sent, or help was dispatched.

---

**Script verified against the production build** (`b130f45`, `next start`, 13 Nov 2026): practice-mode countdown reaches `READY_TO_CONTACT` with "Countdown complete — human action required" and no `tel:` link, First Aid search for "burn" returns "4 results (of 14)", the AI example prompt returns the **Safe fallback** badge with 112 priority, and `/offline-brain` reaches `Required resources verified: 2/2` and survives a reload with the network cut. Labels that differ from the original draft have been corrected below.

## Pre-flight checklist (do this before recording)

1. `cd web` → `npm run build` → `PORT=3000 npm run start` (fresh production build, no dev overlay).
2. Open `http://localhost:3000` in a clean browser window; close other tabs, mute notifications, hide bookmarks bar.
3. **Offline prep:** open `/offline-brain`, click **Prepare for offline access**, wait for `OFFLINE CONTENT READY` and `Required resources verified: 2/2`. Do not clear site data afterwards.
4. **Decide the AI story:**
   - *With a key:* set `GEMINI_API_KEY` in `.env.local` (or the host's server env) and restart. The badge will read **Gemini grounded**.
   - *Without a key (current state of this repo):* leave it unset; the badge reads **Safe fallback**. That is a real, defensible safety feature — narrate it as such.
   - Rehearse whichever path you will record so the narration matches the badge.
5. Pre-open four tabs so you never wait on a cold load: `/`, `/command-center`, `/first-aid`, `/ai-intelligence`, and `/offline-brain` (five, in that order).
6. Check the Command Center is in **Practice / Simulation (default)**, the situation reads **Medical emergency**, and the countdown field shows **5**.
6b. Clipboard caveat: the copy button only changes to `Copied (simulation)` when the browser grants clipboard write access. If it stays unchanged on the recording machine, do not say "copied" — say "the prepared message is ready to copy" and move on.
7. Zoom the browser to 100%; test that "ACTIVATE" and "Prepare for offline access" are visible without scrolling.

---

## Timeline

| Time | Screen / route | Exact action | Narration (say this) |
|---|---|---|---|
| 0:00–0:12 | `/` hero | Static, no clicks | "Every second in an emergency is a decision. In that moment, most people are not searching for information — they are trying not to make things worse. This is Raksha AI." |
| 0:12–0:30 | `/` hero + module cards | Slow scroll past the four hero buttons (Open Emergency Command Center, AI Guidance, Offline Brain, Safety & boundaries), the "Website safety boundary" callout, then the six module cards | "Raksha AI is an emergency preparedness and response companion. It gives guidance you can follow, verified first-aid you can read, an honest AI layer that escalates to real help, and an emergency brain that still works with no internet. It never pretends to call for you." |
| 0:30–0:45 | header nav | Hover the nav: Command Center, AI Guidance, First Aid, Offline Brain, Trusted Contacts, Medical ID, Preparedness, Playground | "Eight working modules, all built, all reachable — plus an about page that discloses exactly what is new and what is not." |
| 0:45–1:25 | `/command-center` | 1) Point at the **PRACTICE MODE (default)** badge. 2) Set **Emergency situation → Medical emergency**. 3) Click the big **ACTIVATE** button. 4) Let the 5-second ring run; call out the countdown. 5) In **READY_TO_CONTACT**, point at "Countdown complete — human action required", show the disabled dialer under "Call emergency number (112)" and the message preview. 6) Click **Copy prepared message** → "Copied (simulation)". 7) Click **Mark resolved**. | "This is the core safety design. Activating starts a five-second cancellation window — a misfire can always be undone. In practice mode nothing external is even possible: the dialer is disabled, the SMS composer never opens. What it *does* give you is a prepared, location-aware message you can copy, and a deterministic checklist for the situation. Real mode only unlocks a `tel:` link after an explicit per-action confirmation — and even then the app cannot place the call or confirm delivery." |
| 1:25–1:50 | `/first-aid` | 1) Type **burn** in the field labelled **Search protocols** → the counter reads "4 results (of 14)". 2) Click **Clear filters**. 3) Click **Choking** under "Common emergencies". 4) Point at numbered steps, "Actions to avoid", "Warning signs", the source line, then the red **Call 112 now**. | "Fourteen protocols, curated from published sources — NHS, St John Ambulance, the UK Highway Code, the 2025 European Resuscitation Council guidelines. Search runs entirely on bundled data. Every protocol carries priorities, numbered steps, what *not* to do, warning signs, when to escalate, and its citation with a review date. This one is choking — back blows, abdominal thrusts, start CPR if they go unresponsive." |
| 1:50–2:20 | `/ai-intelligence` | 1) Click the example chip "An adult is choking on food and cannot breathe or speak." 2) Set category **Breathing & airway**. 3) Click **Get emergency guidance**. 4) Point at the source badge and the **112 priority** badge. 5) Scroll through sections 1–5, then the "Medical source references" card. | *(With key)* "The model is grounded: it may only cite protocols from the verified library, every citation is field-checked against that library, dosages and diagnoses are filtered out, and a response that fails any check is thrown away." *(Without key)* "Right now the server has no model key, so you are seeing the deterministic safe fallback — and notice it still escalates to 112, still grounds to the verified choking protocol, and never invents a source. Safety does not depend on the model being available." |
| 2:20–2:50 | `/offline-brain` | 1) Point at `OFFLINE CONTENT READY` and `Required resources verified: 2/2`. 2) Go offline — recommended: DevTools → Network → **Offline** (alternative already proven: stop the server). 3) Click the browser reload. 4) Point at the still-present 14-protocol list and open **Cardiac arrest recognition and emergency response**. 5) Go back online. | "This is the part that matters when the network is gone: the page you are looking at is served from the Cache API by a scoped service worker, with all fourteen protocols bundled locally. No API, no account, no database, no model. Readiness is only ever claimed after the cache is actually verified — the app will not tell you it is offline-ready when it is not." |
| 2:50–3:00 | back to `/` | Static | "Raksha AI does not replace emergency services. It makes the minutes before they arrive count — with guidance you can trust, honesty about its limits, and information that survives a dead connection. Thank you." |

---

## Exact click map (for rehearsal)

- **Command Center:** `select#situation` → "Medical emergency" · button `ACTIVATE` (its second line reads "5s countdown") · countdown ring counts 5→1 · after it finishes the state reads `READY_TO_CONTACT` with "Countdown complete — human action required" · button `Copy prepared message` (label flips to `Copied (simulation)` for ~2 s) · button `Mark resolved`.
- **First Aid:** field labelled `Search protocols` (placeholder "Emergency name, symptoms/tags, priorities…") · link/button `Clear filters` if visible · button `Choking` in "Common emergencies" · link `Call 112 now`.
- **AI Guidance:** example chip text `An adult is choking on food and cannot breathe or speak.` · select labelled `Emergency category` (defaults to "Other / not sure"; setting "Breathing & airway" is optional) · button `Get emergency guidance`.
- **Offline Brain:** button `Prepare for offline access` · then reload while offline · button `Cardiac arrest recognition and emergency response` under "Common emergencies" (the same chip exists in `/first-aid`).

---

## Contingencies

| If this happens | Say / do this |
|---|---|
| AI badge reads **Safe fallback** | "The server has no model key configured right now, so this is the deterministic safety fallback — same escalation, same grounded protocol, no invented sources." Do not claim a model ran. |
| AI request errors or is slow (>5 s) | Keep talking about the safety gates; if it fails, say "the network path failed and the app refuses to invent guidance" and move on. Do not retry on camera more than once. |
| Geolocation prompt appears | Ignore or deny it — the UI already explains denied permission keeps everything usable. |
| Offline reload shows a spinner | Wait 2 s; the service worker answers quickly. If it fails, you prepared in a different profile — skip the segment and state the verified result honestly. |
| You mistime the countdown | Do not restart the recording; cancel and re-activate, or continue into `READY_TO_CONTACT`. |
| A judge/aside asks "does it call 112?" | "No. It opens the dialer only after explicit confirmation in real mode, and it never claims delivery or dispatch." |

---

## Do not do these on camera

- Do not let the countdown reach `READY_TO_CONTACT` in **real** mode with the confirm checkbox ticked, and do not click a `tel:` or `sms:` link.
- Do not type real personal data into Contacts or Medical ID (use "Test Contact", "Demo User").
- Do not say "sends", "sent", "dispatched", "notified", "works offline everywhere", "AI diagnoses", or quote any user numbers.
- Do not open `.env` files, the terminal history, or the account dashboard on screen.
- Do not show the browser's dev overlay or any console error.

---

## Recording settings

- 1920×1080, 30 fps, cursor highlighted, system audio off, mic mono.
- Trim dead air at the start; keep the whole thing at or under 3:00.
- Export MP4 (H.264) for the submission, and keep the file name informative, e.g. `raksha-ai-icehacks-2026-demo.mp4`.
