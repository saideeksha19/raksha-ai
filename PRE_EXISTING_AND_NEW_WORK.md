# Pre-existing Work and New Hackathon Work — Raksha AI

> **Scope note (standalone repository):** this repository publishes the web application only. The Android artifacts described below are the earlier work that informed it; they are **not included here**, are not required to build or run anything in this repository, and are recorded purely as the provenance and honesty disclosure.

## Repository inspection summary (web transformation baseline)

- **Root:** `app/` (Android source), `build.gradle.kts`, `settings.gradle.kts`, `gradle/`, `gradle.properties`, `README.md` (Android/AI Studio instructions), `metadata.json`, `.env.example` (Android/Gemini placeholder), `.gitignore`.
- **Android app:** Kotlin/Compose UI, Room entities/DAO/DB, ViewModel/repository/service layers, helpline & first-aid data models, Robolectric/instrumented tests, real-device testing checklist (`app/REAL_DEVICE_TESTING_CHECKLIST.md`).
- **No prior `web/` directory.** No existing Node/Next.js project in repo.

## Pre-existing (historical, preserved unchanged as Android artifacts)

The following existed before this web-only transformation and are preserved:
- Android application code and resources under `app/`.
- Gradle/Android build configuration and wrapper properties at root/gradle.
- Original project README oriented to Android Studio / AI Studio deployment.
- `metadata.json` describing Raksha AI and major capabilities.
- `.env.example` (root) with Gemini placeholder comments for the Android/AI Studio context.
- Existing test sources and documentation (including `REAL_DEVICE_TESTING_CHECKLIST.md`).

**Nature of reuse:** Concepts, domain knowledge, and data structures (emergency categories, Indian helpline references, first-aid protocol organization, SOS countdown/safety UX ideas, offline-first intent, medical ID/checklist/preparedness concepts, safe simulation framing) inform the web app. Implementation in `web/` is new, browser-native, and does not use Android APIs.

## New work (IceHacks 2026 web build)

All files under `web/` are created/maintained as the new web implementation, including but not limited to:
- Next.js/TypeScript/React application, Tailwind styling, routing and UI components.
- Emergency modules (Command Center, AI guidance, Offline Brain, First Aid, Trusted Contacts, Medical ID, Preparedness, Evaluator Playground).
- Server-side API route(s) for Gemini with validation, safety prompts/boundaries, and local fallback behavior.
- PWA/offline scaffolding (service worker/IndexedDB) as implemented.
- Automated tests, lint/typecheck config, web README and deployment docs.

## Disclosure statement

Raksha AI’s concept and Android implementation predate this web transformation. Earlier work is disclosed as historical; the web application represents substantial new development for IceHacks 2026. No claim is made that pre-existing Android artifacts were created during the hackathon.
