# Phase 6 — Offline Emergency Brain

**Route:** `/offline-brain` (isolated, additive)  
**Service worker:** `public/raksha-offline-sw.js` (registered only from `/offline-brain`)  
**Scope:** `D:\raksha-ai\web` (new files only; no existing files modified)

## Objective
Provide an offline-first emergency information experience with immediate access to locally bundled, verified first-aid guidance without requiring Gemini, an internet connection, a server API request, user authentication, or a database. This is an informational/offline-preparedness experience, not an offline page that only shows a warning.

## Offline-first architecture
- **Unique service worker:** `public/raksha-offline-sw.js` with cache prefix `raksha-offline-brain-` and deliberate cache version `raksha-offline-brain-v1`. It owns and deletes only obsolete caches matching its own prefix; it does not interfere with other application caches.
- **Registration:** Performed only by the `/offline-brain` client (`OfflineBrainClient`) via `navigator.serviceWorker.register('/raksha-offline-sw.js', { scope: '/offline-brain/' })`. No existing layout/config/routes were modified.
- **Lifecycle:** `install` precaches the offline shell route (`/offline-brain`) and the verified protocol data asset (`/offline-brain/protocols.json`) with `cache: 'reload'` then `skipWaiting`; `activate` removes only owned obsolete caches and claims clients; `message` supports `SKIP_WAITING`.
- **Caching strategy:**
  - **Cache-first:** immutable/local emergency resources (`/_next/static/*` hashed assets, `/offline-brain/protocols.json`) and previously cached same-origin assets under `/offline-brain`/`/_next/` when available.
  - **Network-first with cache fallback:** navigation requests (to keep content fresh when online) with fallback to the cached request, then the cached offline shell, then a safe plain-text offline fallback message instructing preparation and calling 112.
  - **On-demand caching:** successful same-origin GET responses for `/offline-brain` and `/_next/` assets needed by the route are stored in the owned cache when fetched.
- **Exclusions/safety:** never caches non-GET requests, never caches `/api/ai-intelligence` or any `/api/*` responses, ignores query-string GETs except the shell route, and does not cache Gemini responses or API keys. Cross-origin requests are not handled.
- **No sensitive caching:** the UI collects no emergency descriptions/submissions; preparation caches only public route/protocol assets.

## Local emergency knowledge (offline data source)
- **Primary source (bundled, always local when route JS loads):** read-only reuse of `@/lib/first-aid` (`FIRST_AID_PROTOCOLS`, 14 verified protocols, schema/types/helpers). All 14 protocols are accessible offline through the bundled client app and searchable without network/Gemini/API.
- **Explicit cached data asset:** `public/offline-brain/protocols.json` (generated from the verified dataset, includes version/last reviewed/protocols) is precached and Cache API-verified to confirm protocol data availability.
- **Displayed fields per protocol:** emergency title and category, immediate priorities, numbered first-aid steps, actions to avoid, warning signs, when to seek professional help, when to call 112, medical source name and URL, last-reviewed metadata. Content is locally available after successful preparation/caching of required resources and route assets; no invented AI-generated advice is used.

## Offline preparation workflow
- User-controlled "Prepare for offline access" / "Retry / check caching" action (no automatic claims).
- Attempts to fetch and store required resources (`/offline-brain`, `/offline-brain/protocols.json`) with `cache: 'reload'` into the owned cache.
- Verifies presence using the Cache API before reporting success/readiness; reports cached/failed resources and shows progress/status messages.
- Records preparation metadata in `localStorage` key `raksha:offlineBrain:prepMeta:v1` (cache version, last successful preparation timestamp, cached resources, protocol-count/readiness flags). No credentials or sensitive user input stored.
- If Cache API/storage is unavailable or caching fails, UI explains the limitation and does not claim readiness.

## Connectivity and readiness status
- States shown: `ONLINE`, `OFFLINE`, `LIMITED CONNECTION`, and content states `OFFLINE CONTENT READY` / `OFFLINE CONTENT NOT YET CACHED`.
- `navigator.onLine` is displayed as a best-effort signal only; connectivity is assessed via a best-effort same-origin probe (HEAD `/offline-brain/protocols.json`, `no-store`, timeout). Probe failure with online signal is reported as limited/unverified, not as verified connectivity.
- Tracks/shows: service worker registration status/scope, cache installation/availability (Cache API-verified required resources), cache version, last successful offline-content preparation, and whether all 14 protocols are available locally (bundle + verified protocols asset). "Offline ready" is never shown solely because a service worker is registered.

## Offline emergency search
- Implemented with local bundled data via read-only `filterProtocols`/helpers over `FIRST_AID_PROTOCOLS` (no Gemini, no API, no network dependency).
- Searches across emergency names/titles, categories, symptoms and tags, immediate priorities, and warning signs (and other indexed fields in the existing matcher).
- Features: instant search, category filtering, common emergencies, clear empty states, direct protocol detail access.

## Gemini failure handling (additive, no changes to Phase 5)
- Offline Brain does not call Gemini or any AI endpoint. UI states that Gemini/AI assistance requires internet access and the server-side AI service, keeps the local verified protocol library fully functional, offers local protocols instead, never shows fake AI responses, and never blocks emergency information behind an AI loading state.

## Emergency access
- Prominent user-initiated `tel:112` action and repeated "do not delay emergency contact" guidance.
- Clear notice that the website cannot dispatch help. No automatic dialing, no SMS, and no claim that help has been contacted.

## Privacy and security
- No user account, no cloud database, no conversation persistence, no emergency-description transmission.
- No caching of sensitive user-entered information; no credentials in browser storage; no API key in service worker code.
- Data displayed comes from the verified local dataset and is rendered as text/links.

## Testing methodology
New tests only (Vitest, no real internet/Gemini):
- `src/lib/offline-brain/cache.test.ts`: cache version/owned-cache detection, resource selection, no caching of sensitive/Gemini/API/POST/query requests, Cache API readiness verification, cache failure handling without false success, preparation metadata persistence.
- `src/lib/offline-brain/protocols.test.ts`: all 14 protocols locally accessible with required fields, offline search across names/categories/symptoms-tags/priorities/warning signs (choking, severe bleeding, burns), category filtering, protocol retrieval, missing protocol handling, no Gemini/API dependency.
- `src/lib/offline-brain/sw.test.ts`: service worker registration failure handling and unsupported-browser handling (mocked).
- `src/lib/offline-brain/sw-behavior.test.ts`: static guarantees in `raksha-offline-sw.js` for owned cache version/cleanup, sensitive/API/Gemini exclusions, safe offline navigation fallback, and precache of shell/protocol data.

## Known limitations and browser constraints
- Real offline behavior depends on browser service worker/Cache API support, secure context/localhost rules, storage availability, and that the route's hashed Next.js assets are fetched/cached while online. Precache explicitly includes `/offline-brain` and `/offline-brain/protocols.json`; other runtime chunks may be cached on-demand by the SW when visited/prepared online, but cannot be exhaustively enumerated at source time in this additive setup.
- `navigator.onLine` and the same-origin probe are best-effort indicators, not guarantees of full intern
