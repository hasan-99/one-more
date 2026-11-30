# ONE MORE implementation log

### 2026-11-14 — Phase 17 Fit the first onboarding step on one screen

- **Phase:** 17 — player onboarding layout; Phase 18 not started.
- **Status:** PARTIAL — layout is updated and published to Expo Go Preview; physical iPhone confirmation is pending.
- **Summary:** Raised the step-one player card within its preview, reserved more space for city and area controls, and increased the bottom safe margin so the Continue button is fully visible. The first step now fits all nine Limassol areas, the name and shirt controls, city choices, progress and action button without scrolling the controls list.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (39 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-onboarding-steps.spec.ts --project=mobile-chromium --workers=1` — PASS (2/2), verifies the control list fits at 393×852 and the progress, input and Continue button remain inside the viewport with at least 24 px below the button; `git diff --check` — PASS; Expo Preview update — PASS, group `b1fb795d-b98b-4ac6-9fd1-cfca2b9e935a`, iOS update `01a1db8d-4feb-7280-bd69-cd9320f56b29`, Android update `01a1db8d-4feb-7a8c-ad79-2074cc2e03a6`.
- **Browser verification:** Mobile Chromium at 393×852 with all Limassol areas loaded; header, name input and Continue action are within the screen. Physical iPhone not inspected.
- **Security verification:** No auth, database or permission changes.
- **Remaining issues:** Confirm on iPhone that the card and Continue button are fully visible on the first setup step.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Deleted-account session recovery

- **Phase:** 17 — auth/session recovery; Phase 18 not started.
- **Status:** PARTIAL — OTA published; physical-device confirmation pending.
- **Summary:** Preserve Supabase profile-query error codes through the timeout wrapper. When the profile check returns `PGRST116` (the account's profile row was deleted), clear the stored session locally and route to sign-in. Keep a localized Sign out action on other profile-load errors so a stale session can be cleared without relying on global server sign-out.
- **Changed files:** `src/app/(app)/_layout.tsx`, `src/features/auth/auth-service.ts`, `src/features/profile/profile-errors.ts`, `src/features/profile/profile-service.test.ts`, `e2e/phase-17-deleted-account-session.spec.ts`, and this log.
- **Checks:** `npm run lint` PASS; `npm run typecheck` PASS; `npm run test:run` PASS (41 tests); `npm run build:web` PASS; `npx playwright test e2e/phase-17-deleted-account-session.spec.ts --project=mobile-chromium --workers=1` PASS (1/1); `git diff --check` PASS; EAS OTA on `preview` PASS, group `05c82b74-a292-4144-8836-6fc5028265ba`, iOS update `01a1dbe0-ab01-738b-9506-395d1411f3f9`, Android update `01a1dbe0-ab01-7ffa-a446-6b4da41e9f54`.
- **Browser verification:** Mobile Chromium simulated a live signed-in session, missing profile (`PGRST116`), and rejected global logout; local sign-out returned to `/sign-in`. Physical iPhone not inspected.
- **Security verification:** No database, RLS, secrets, or Supabase Auth settings changed. Local logout clears this device's session; server-side session invalidation is not relied on for a deleted account.
- **Remaining issues:** Confirm the fix on the iPhone. The EAS update was generated from local uncommitted changes; the fix has not been pushed to GitHub `main`.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Publish latest main to Expo preview

- **Phase:** 17 — preview delivery; Phase 18 not started.
- **Status:** PARTIAL — OTA verified on EAS; physical iPhone confirmation pending.
- **Summary:** Fast-forwarded local `main` from `c3c14b2` to `bf6020b`, preserving the local stale-session recovery fix. Published the latest main onboarding/player-card work together with the session recovery change to the Expo `preview` branch.
- **Changed files:** Pulled from main: `src/features/profile/PlayerOnboarding.tsx`, `src/features/profile/PlayerCardShareModal.tsx`, onboarding screenshots; local recovery changes listed in the preceding entry.
- **Checks:** `git pull --ff-only origin main` PASS; lint PASS; typecheck PASS; unit tests PASS (41); deleted-profile session recovery E2E on mobile Chromium PASS (1/1); EAS OTA PASS, group `b2c522cd-f3a4-4310-8954-5d1dc8b3529c`, iOS update `01a1dbf7-bac5-7e89-9f87-32fc40b7344b`, Android update `01a1dbf7-bac5-723e-ad75-d23c4328685e`; `eas update:list --branch preview --limit 1` confirmed the group as latest.
- **Browser verification:** Mobile Chromium recovery flow passed; physical iPhone not inspected.
- **Security verification:** No database, RLS, secrets, or Supabase Auth settings changed.
- **Remaining issues:** Reopen ONE MORE in Expo Go and verify the update on the iPhone. Local recovery changes remain uncommitted and are not on GitHub `main`.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Republish latest main to Expo preview

- **Phase:** 17 — preview delivery; Phase 18 not started.
- **Status:** PARTIAL — EAS confirms publication; iPhone verification pending.
- **Summary:** Fast-forwarded `main` from `bf6020b` to `bafc12b` and republished its iOS onboarding card-height fix to Expo `preview`, together with the local deleted-account session recovery.
- **Checks:** `git pull --ff-only origin main` PASS; lint PASS; typecheck PASS; unit tests PASS (41); EAS OTA PASS, group `b09bcff5-6de0-4e3b-9291-29a39bc694a6`, iOS update `01a1dc01-1351-76a9-b2b2-0020eb5df621`, Android update `01a1dc01-1351-7e8b-b704-a3a02e3c56bb`; `eas update:list --branch preview --limit 1` confirmed the group as latest.
- **Remaining issues:** Reopen ONE MORE in Expo Go and verify on iPhone. The session recovery changes remain uncommitted and are not on GitHub `main`.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Republish latest main to Expo preview (32fee91)

- **Phase:** 17 — preview delivery; Phase 18 not started.
- **Status:** PARTIAL — OTA confirmed on EAS; iPhone check pending.
- **Summary:** Fast-forwarded local `main` to `32fee91` and published the latest onboarding updates plus local stale-session recovery to Expo `preview`.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (41); deleted-profile recovery E2E on mobile Chromium PASS (1/1); EAS OTA PASS, group `1279f520-d073-43a5-b375-c6be2bb97a76`, iOS update `01a1dc09-d504-7d26-bbc9-214f06493e03`, Android update `01a1dc09-d504-7d0d-bc84-52e0534c7213`; `eas update:list --branch preview --limit 1` confirms latest.
- **Remaining issues:** Verify on iPhone. Session recovery fix remains local and uncommitted, not on GitHub `main`.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Slightly round the onboarding player card

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS in mobile Chromium; physical iPhone review remains pending.
- **Summary:** Added a subtle 12 px clip radius to the player-card preview in onboarding so its square outer corners are softened without changing the card artwork or inner details.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (39/39); web export PASS; E2E `phase-17-onboarding-steps` mobile Chromium PASS (2/2), including a border-radius assertion and the >=80 px Continue button clearance; Expo preview update PASS, group `b2f32a3e-2cfd-48c7-b9b0-64dd7151a2a4`, iOS update `01a1dba0-84e4-79c3-a53d-b7e9a7808372`, Android update `01a1dba0-84e4-7479-a035-6b8771c50515`; `git diff --check` PASS.
- **Browser verification:** Mobile Chromium 393×852; screenshot `docs/screenshots/phase-17/onboarding-step-1-mobile.png` inspected for the softened card corners and visible Continue button. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** Ask user to confirm appearance on iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Keep onboarding Continue beside the first-step fields

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS in mobile Chromium; physical iPhone review remains pending.
- **Summary:** The user's iPhone screenshot showed the first-step action anchored at the screen bottom, leaving a large empty gap after the city row. Moved the first-step footer into the controls list so it follows the city/area choices; later-step actions remain in their existing footer position. Added a regression assertion for the no-city-selected state shown in the screenshot, plus the existing selected-city/full-area checks.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (39/39); web export PASS; E2E `phase-17-onboarding-steps` mobile Chromium PASS (2/2), including CTA proximity to city row, >=80 px viewport clearance, full area list/no overflow, and 12 px card radius; `git diff --check` PASS; Expo preview update PASS, group `67beeab9-e1e4-46ee-87f1-5adcd0bbfd96`, iOS update `01a1dba6-84a0-732b-aca7-6b1c23064dc3`, Android update `01a1dba6-84a0-745f-ad61-7c8c72b61b65`.
- **Browser verification:** Mobile Chromium 393×852; screenshot `docs/screenshots/phase-17/onboarding-step-1-mobile.png` shows Continue immediately after the selected area list with ample room below. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** Confirm the newly published preview on the user's iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Match player-card preview size on step one

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS in mobile Chromium; physical iPhone review remains pending.
- **Summary:** The first-step card preview had been reduced to create space for its denser form. Restored it to the same on-screen dimensions as step two (within 8 px for width and height) by reserving a width-based card height on mobile and compacting only first-step control spacing slightly. Kept Continue after the city/area options and visible with at least 80 px to the screen edge; all Limassol areas fit without scrolling.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (39/39); web export PASS; E2E `phase-17-onboarding-steps` mobile Chromium PASS (2/2), including preview-size comparison between steps one and two, >=80 px CTA clearance, first-step area fit, and save flow; Expo preview update PASS, group `2f48a82d-8f05-4aef-9f53-55537a82089d`, iOS update `01a1dbad-6fe2-7020-ab6f-20a6eb30059b`, Android update `01a1dbad-6fe2-7ab4-8ce6-1ec2e89bc5b3`; `git diff --check` PASS.
- **Browser verification:** Mobile Chromium 393×852; first and second preview bounding boxes differ by no more than 8 px; screenshot `docs/screenshots/phase-17/onboarding-step-1-mobile.png` inspected. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** Have user verify on iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Align Continue footer across onboarding steps

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS in mobile Chromium; physical iPhone review remains pending.
- **Summary:** Moved the first-step Continue action back to the shared footer used by every onboarding step. All steps now place the footer at the same vertical position, with at least 80 px below it; the button remains fully visible. First-step controls retain their full-area fit and the player card stays the same size as step two.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (39/39); web export PASS; E2E `phase-17-onboarding-steps` mobile Chromium PASS (2/2), including no control overflow, CTA clearance, and footer y-position match between steps one and two; Expo preview update PASS, group `bf3a0e83-b35d-4c9e-a168-8c32e75f9cef`, iOS update `01a1dbb3-6b1f-7147-8c3d-3d637b337835`, Android update `01a1dbb3-6b1f-732f-8d94-823d9692f010`; commit `75eda85` pushed to `origin/main`; iOS EAS Build (`preview-device`) BLOCKED because the Expo account has no Apple Developer team connected and no internal-distribution credentials; `git diff --check` PASS.
- **Browser verification:** Mobile Chromium 393×852; checked the first-step screenshot, button bottom clearance, and the shared footer position on step two. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** Have user verify the preview update on iPhone. An installable iOS build requires connecting an active Apple Developer team to the Expo account and registering the target iPhone for internal distribution.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 04 Limit location options to Nicosia, Limassol and Larnaca

- **Phase:** 04 — profile location catalog; Phase 18 not started.
- **Status:** PARTIAL — options are removed from the app and the Expo preview is published; device review is pending.
- **Summary:** Limited location choices in onboarding, profile editing and match filters to Nicosia, Limassol and Larnaca with their areas. Paphos, Famagusta and Kyrenia are hidden in all pickers. Existing Supabase rows are retained. Updated English and Greek city-scope copy.
- **Changed files:** `src/features/location/city-options.ts`, `src/features/location/city-options.test.ts`, `src/features/profile/PlayerOnboarding.tsx`, `src/features/profile/PlayerProfile.tsx`, `src/features/matches/match-service.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `docs/01_PRODUCT_REQUIREMENTS.md`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (39 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-onboarding-steps.spec.ts --project=mobile-chromium --workers=1` — PASS (2/2); `git diff --check` — PASS; Expo Preview update — PASS, group `32b56248-8844-4fe5-885b-87ff9ced0789`, iOS update `01a1db7f-1ad8-71b6-93f7-1704a3affee7`, Android update `01a1db7f-1ad8-7107-b970-363405a56473`.
- **Browser verification:** Mobile Chromium onboarding at 393×852 shows only Nicosia, Limassol and Larnaca; Paphos, Famagusta and Kyrenia are excluded. Unit tests verify the shared location filtering. Physical iPhone review remains pending.
- **Security verification:** No database rows, schema, RLS, or user profiles were deleted or modified.
- **Remaining issues:** Reopen Expo Go and confirm only Nicosia, Limassol and Larnaca appear in city selectors.
- **Next phase:** Continue Phase 04 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Smooth keyboard movement in player onboarding

- **Phase:** 17 — onboarding keyboard behavior; Phase 18 not started.
- **Status:** PARTIAL — synced transitions are implemented and published to Expo Go Preview; physical iPhone animation review remains pending.
- **Summary:** On iOS, onboarding layout changes now use the keyboard's native animation timing. Android uses a short ease-in/ease-out layout transition. Removed forced scroll-to-top calls on keyboard show/hide so the focused field and scroll position are not snapped away; normal keyboard avoidance now restores the screen layout when the keyboard closes. Reduced Motion skips the added layout transition.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx` and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (38 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-onboarding-steps.spec.ts --project=mobile-chromium --workers=1` — PASS (2/2); `git diff --check` — PASS; `npm run dev:web -- --host localhost` — started on port 8083 (8081 occupied); EAS Preview update — PASS, group `cfac382b-80a9-4c3f-8a21-68f4022b8368`, iOS update `01a1db6b-1f66-7f2d-844b-9cc5a3dbbda4`, Android update `01a1db6b-1f66-7560-8c61-46333922b1a7`.
- **Browser verification:** Mobile Chromium onboarding flow at 393×852 passed through all steps. Browser cannot reproduce the native iPhone keyboard motion; physical iPhone review is pending.
- **Security verification:** No auth, database, or permissions behavior changed.
- **Remaining issues:** Confirm on iPhone that the focused field stays visible while typing, the layout moves smoothly, and the original layout returns after dismissing the keyboard.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

## 2026-11-12 — Phase 00: Repo bootstrap and tooling

- **Status:** PASS
- **Summary:** Created the Expo SDK 58 / Expo Router TypeScript scaffold, copied the approved build pack, added a branded landing page with a clearly labeled demo card, added typed English and Greek landing copy, local font assets with system fallbacks, lint/type/test/Playwright/export commands, CI, environment example, and responsive browser setup.
- **Decisions:** Selected Expo SDK 58 and Expo Router from the current official Expo docs. Vitest is the unit runner; Playwright runs Chromium at 375×812 and 1440×900. The match shown on the landing page is demo content. Supabase is not connected during this phase.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 1 file / 2 tests, exit 0
  - `npm run test:e2e` — PASS, desktop + mobile, 2 tests, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npx expo-doctor` — PASS, 20/20 checks, exit 0
  - `npm run build:web` — PASS, web export created `dist`, exit 0
  - `npm run dev:web -- --port 8090 --clear` — PASS, started by Playwright `webServer`; browser loaded the app at `http://127.0.0.1:8090`
- **Browser verification:** Chromium desktop 1440×900 and mobile 375×812. Checked landing text, primary CTA, demo label, no horizontal page overflow, and responsive hero placement. Screenshots: `docs/screenshots/phase-00/desktop-chromium.png`, `docs/screenshots/phase-00/mobile-chromium.png`.
- **Security verification:** No Supabase client, schema, or data access was added. `.env.example` contains blank publishable-variable placeholders only; no credentials are committed.
- **Issues / deviations:** Expo's `npx expo lint` auto-setup reported a version-detection error after installing ESLint 9, so `npm run lint` uses ESLint directly and passes. npm reported 8 moderate advisories during dependency installation; they were not remediated in this phase.
- **Next:** Phase 01 — theme, brand, and i18n foundations. Not started.

### 2026-11-12 — Phase 01: Theme, brand, and i18n foundations

- **Status:** PASS
- **Summary:** Added semantic dark/light Electric Lime tokens and status colors; a cross-platform preference provider persists System/Dark/Light and EN/EL using AsyncStorage, resolves system appearance, localizes the document language, and reports persistence errors. The landing screen and placeholder BrandMark now follow the selected theme and locale. Added Cyprus-localized date/number formatting, a responsive navigation primitive, and a development-only component gallery for buttons, fields, badges, cards, dialog, and typography. Greek display copy uses Inter to preserve glyph coverage. Keyboard focus styles remain visible.
- **Dependencies:** Added Expo SDK 58-compatible `@react-native-async-storage/async-storage`. No Supabase client or credentials added.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 2 files / 5 tests, exit 0 (includes WCAG AA contrast pairs and Cyprus time formatting)
  - `npm run test:e2e` — PASS, 2 landing tests across desktop/mobile, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npx expo-doctor` — PASS, 20/20 checks, exit 0
  - `npm run build:web` — PASS, Expo Web export created `dist`, exit 0
  - `npm run dev:web -- --port 8092 --clear` — PASS, server loaded on `http://127.0.0.1:8092`; gallery inspected in Chromium
- **Browser verification:** Visited `/design-review`; confirmed all gallery controls and Greek copy render. Changed to Light + Greek, refreshed, and confirmed `html lang="el"`, `color-scheme: light`, and stored values `one-more.theme=light`, `one-more.locale=el`. System mode followed emulated light/dark OS settings. Keyboard Tab reached a button with `:focus-visible` and a solid outline. No horizontal overflow at 375, 768, and 1440px in Dark/EN and Light/EL. Browser console had no errors during the final single-server inspection.
- **Screenshots:** `docs/screenshots/phase-01/{dark-en,light-el}-{375,768,1440}.png`.
- **Security verification:** No backend connection or secrets introduced. Preference values only store theme and locale locally.
- **Issues / deviations:** None for the phase gate. Starting two Expo dev servers concurrently during inspection caused a temporary Metro cache error; after stopping both, all checks and the final browser inspection passed with one server.
- **Next:** Phase 02 — shell, landing, routes and polished design skeleton. Not started; waiting for the user's next instruction.

### 2026-11-12 — Phase 02: Shell, landing, routes and design skeleton

- **Status:** PASS
- **Summary:** Added the responsive guest app shell with desktop sidebar, tablet navigation and mobile bottom navigation; wired the landing CTA and shell links; added Home, Explore, Create, Teams, Profile, Notifications, Settings, Match, Team, Challenge and Chat route skeletons with honest empty states. Added English and Greek copy for all new visible text and retained the development-only design review link.
- **Decisions:** Kept every route as a localized preview/empty state because backend and feature phases are not implemented yet. Disabled Expo Router async routes in `app.json` after repeated Playwright navigations exposed Metro `unknown module` errors; route navigation and production web checks then passed. E2E uses the minified web bundle to avoid Metro HMR disconnects during repeated screenshot navigation.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 2 files / 5 tests, exit 0
  - `npm run test:e2e -- --workers=1 --project=desktop-chromium` — PASS, 4 tests, exit 0 (includes route/theme screenshot matrix)
  - `npm run test:e2e -- --workers=1 --project=mobile-chromium` — PASS, 3 tests passed / 1 screenshot-matrix test skipped by design, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npx expo-doctor` — PASS, 20/20 checks, exit 0
  - `npm run build:web` — PASS, Expo server-rendered web export created `dist`, exit 0
  - `npm run dev:web -- --port 8090 --clear` — PASS, app started and was opened in Chromium for direct navigation verification
- **Browser verification:** Tested landing CTA to Explore and shell navigation. Playwright checked every Phase 02 route at 375×812 and 1440×900 in Dark and Light, with no horizontal overflow. Greek localization was checked on desktop and mobile. Screenshots: `docs/screenshots/phase-02/` (44 images).
- **Security verification:** No database, Supabase client, credentials, or protected data access was added. Preview-only content is identified as a guest preview or empty state.
- **Issues / deviations:** The first browser run found a React Native Web `Link asChild` array-style incompatibility and an Expo dev-bundler cache issue. Flattened link styles, waited for preference hydration before interactions, and ran final E2E against a minified web bundle. No known blockers remain.
- **Next:** Phase 03 — Supabase foundation and reproducible schema. Not started; waiting for the user's next instruction.

### 2026-11-12 — Phase 03: Supabase environment, auth and verified OTP

- **Status:** PARTIAL
- **Summary:** Connected the app to the `ONE MORE` Supabase project with the public publishable key from ignored `.env.local`; added typed Supabase client setup, native SecureStore session persistence, auth session context, email/password signup and login, signup OTP verification/resend, password reset, password recovery, signout, localized auth pages, and signed-out guards for create, profile, notifications and private chat. Added `profiles` on auth-user creation with RLS limited to the authenticated user's own row. Added a global, dismissible, auto-expiring accessible toast system for auth errors/success and persisted theme/language saves. Auth pages now use a compact EN/EL language button and an accessible theme icon toggle in a single header row. Added EN/EL copy, unit/E2E coverage, local pgTAP coverage, and generated DB types.
- **Dependencies:** Added `@supabase/supabase-js` 2.119.0 and Expo SDK-compatible `expo-secure-store` ~58.0.3. `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are configured locally; only the publishable key is used in the client. No service-role or secret key was added.
- **Database:** Applied migration `20261112111944_create_profiles_for_auth_users` to the hosted project. Confirmed `public.profiles` exists with RLS enabled, `anon` has no SELECT grant, `authenticated` has SELECT, and the single SELECT policy requires `auth.uid() = id`. Live SQL checks inserted two disposable auth users inside a rolled-back transaction; the trigger created their profiles, the authenticated role saw only its own profile (1 row / 0 other rows), and an `anon` SELECT was rejected with SQLSTATE `42501`. Inspected the trigger function: SECURITY DEFINER with empty `search_path`. Hosted security, performance and health advisors returned no lints. The local pgTAP test file covers the same access boundary but local execution was blocked because Docker is unavailable.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 3 files / 9 tests, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 19 passed / 1 skipped, exit 0; includes auth forms, wrong-password and existing-account error toasts, preference save success/failure toasts, guard redirects, EN/EL, desktop/mobile and theme checks
  - `npm run test:e2e -- --workers=1 --grep 'wrong password is announced'` — PASS, 2 tests, desktop and mobile, exit 0; includes dismissing the toast
  - `npm run format:check` — PASS, exit 0
  - `npx expo-doctor` — PASS, 20/20 checks, exit 0
  - `npm run build:web` — PASS, Expo Web export created `dist`, exit 0
  - Auth preference UI follow-up: `npm run lint`, `npm run typecheck`, `npm run test:run` — PASS; `npm run test:e2e -- --workers=1` — PASS, 19 passed / 1 skipped; `npm run format:check` — PASS; `npx expo-doctor` — PASS, 20/20; `npm run build:web` — PASS.
  - Hosted Supabase verification: `/auth/v1/health` — PASS (GoTrue v2.197.0); `/auth/v1/settings` confirms email signups enabled, email confirmation required, signups enabled; invalid signup OTP returns HTTP 403 `otp_expired`.
  - Hosted pgTAP via Supabase MCP `execute_sql` — PASS, all 4 profile/RLS assertions passed inside a transaction and rolled back; covers profile trigger creation, `anon` denial, own-profile visibility and other-profile isolation. Security, performance and health advisors — PASS, no lints.
  - Live hosted Auth flow — PASS for default email-link signup confirmation, password login, session fetch, refresh-token rotation, logout and rejection of the old refresh token; password-recovery email returned HTTP 200, arrived in the team inbox, opened `/reset-password`, and the password-update success toast appeared. The test account and cascading profile were deleted afterward; verification returned zero remaining test rows. The temporary test credential file was removed.
  - `npx --yes supabase@2 test db --local` — BLOCKED, exit 1; Docker and Podman are not installed, so no local Supabase stack is available. The same four pgTAP assertions were run successfully on hosted Postgres via MCP inside a rolled-back transaction.
  - `npm run dev:web -- --port 8090 --clear --no-dev --minify` — PASS, started by Playwright; pages loaded in Chromium at `http://127.0.0.1:8090`
- **Browser verification:** Chromium checked `/sign-up`, `/sign-in`, `/create`, `/profile`, `/notifications` and `/chat/demo` at 375×812 and 1440×900; signup screens were checked in dark and light themes, and EN/EL switching and guard redirects were verified. Follow-up checked the compact EN/EL label and theme-icon toggle on 375×812 and 1440×900 in dark and light themes, with no horizontal overflow. Wrong-password and failed-preference-save toasts, screen-reader alert role and dismiss button were checked at desktop and mobile widths. The live email-link recovery flow was exercised on `/reset-password`, followed by sign-in and sign-out on `/profile`; success toasts were observed. Updated auth screenshots: `docs/screenshots/phase-03/signup-{dark,light}-{375,1440}.png` and `docs/screenshots/phase-03/toast-invalid-credentials-{desktop-chromium,mobile-chromium}.png`.
- **Security verification:** Client uses only the Supabase publishable key. Live SQL verified `anon` denial and authenticated own-row isolation; catalog checks confirmed grants, RLS policy and secure trigger settings. Hosted pgTAP passed all four assertions in a rolled-back transaction. The local CLI suite remains unavailable without Docker/Podman. No organizer data or organizer role exists in this foundation phase.
- **Issues / deviations:** The hosted project is on the Free plan and was created after Supabase's 2026-06-03 restriction on customizing auth email templates while using default SMTP. The dashboard confirms custom SMTP is disabled and says custom SMTP is required to edit templates; live Auth settings confirm email confirmation is required. Live inbox testing confirmed the default template sends a confirmation link rather than the six-digit code required by the app's `/verify-email` screen; a subsequent click returned `otp_expired` even though Auth had marked the address confirmed. Therefore the hosted six-digit signup-code flow is not verified and the product requirement remains blocked until custom SMTP is configured (or the project moves to a plan that permits template customization). Password reset via the default link did complete successfully. The local OTP HTML templates are ready and include `{{ .Token }}`; they are not proof of hosted email delivery. Supabase documents this restriction in its [email template customization change](https://supabase.com/changelog/46599-changes-to-email-template-customisation-on-free-tier). Docker is not installed, so local `supabase test db --local` cannot run; the equivalent four pgTAP assertions passed against hosted Postgres in a rolled-back transaction. A full 44-screenshot regression matrix exceeded the Metro Node heap; the phase check was narrowed to the four guarded paths, while Phase 02's prior route matrix remains recorded above. Existing persisted app writes in this phase are the theme and language preferences; later domain save/update screens can call the same `useToast()` API for both success and failure feedback.
- **Next:** Phase 04 — onboarding and profile/preferences. Not started; awaiting the user's next phase instruction.

## Follow-up product requirement — Open positions on a pitch map (2026-11-12)

- Organizer selects needed player positions by adding one marker per player on a pitch map during match creation/editing.
- Match cards and details reuse the map to show the positions still open, with an accessible text/count alternative.
- Markers are vacancy annotations, not extra capacity or automatic join approvals. Position assignment and slot updates remain organizer-controlled and capacity-safe.
- Recorded in the PRD, design system, architecture, Phase 05/06 tasks and QA matrix. **Not implemented in Phase 01.**

### 2026-11-12 — Phase 03 SMTP follow-up

- **Status:** PARTIAL — hosted six-digit OTP delivery is blocked by the SMTP credential, and the custom confirmation template remains unverified.
- **Summary:** Saved the hosted Supabase custom SMTP settings with `smtp.resend.com`, port `465`, username `resend`, and the Resend test sender `onboarding@resend.dev`; the existing masked password was preserved and never read. Reset the confirmation template to Supabase default while isolating a template parsing issue. A live signup attempt then failed with SMTP `535 Authentication credentials invalid`; no confirmation email arrived and no user was created. Resend SMTP requires a valid Resend API key as the SMTP password. The key is not available from the connected account session, and browser login was blocked by an extension popup.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 3 files / 9 tests, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npm run build:web` — PASS, Expo Web export created `dist`, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 19 passed / 1 skipped, exit 0 (prior Phase 03 run)
- **Browser verification:** Dashboard settings showed the saved SMTP host/port and a masked password. The live signup attempt reached the configured SMTP provider and failed; inbox verification found no email. Browser automation could not reach the Resend account because an extension popup blocked the browser.
- **Security verification:** Did not read, print, copy, or log the SMTP password or API key. No auth user was created by the failed attempt.
- **Remaining issue:** The required OTP flow is not complete. Needs a valid Resend API key saved as SMTP password and, for production sending, a sender address on a verified domain; then restore the confirmation template to `{{ .Token }}` and verify real inbox receipt and OTP confirmation. SMTP field requirements documented by [Resend](https://resend.com/changelog/smtp-service).
- **Next:** Phase 04 is implemented below; do not treat this SMTP follow-up as a Phase 03 PASS.

### 2026-11-12 — Phase 04: Onboarding and profile/preferences

- **Status:** PARTIAL — schema and guest protection are verified; authenticated profile screens could not be reached because Phase 03 OTP mail is blocked.
- **Summary:** Added persistent profile onboarding and profile editing with required display name/city/area and optional position, skill, formats, availability and radius. Added Nicosia area seed data, user/notification preferences, signup-trigger defaults, self-only RLS, route guards for incomplete profiles and settings, and EN/EL form copy. Added localized loading, retry, validation and save toasts. Captured regression for private `/settings` route.
- **Database:** Applied migrations `20261112135731_profile_onboarding_and_preferences` and `20261112141223_index_profile_location_foreign_keys`. Hosted transaction test passed all 16 assertions with two isolated users: seed read access, anon denial, trigger-created preferences, owner CRUD, and cross-user read/write denial. Security advisor had no lints. Performance advisor's foreign-key index warnings were fixed; only expected unused-index INFO remains before feature workload.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 4 files / 13 tests, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npm run build:web` — PASS, Expo Web export created `dist`, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 25 passed / 1 intentionally skipped, exit 0 (full regression after Phase 05; the previously discovered Expo heap exhaustion was fixed by setting 6 GB for Playwright's web server)
  - Hosted Supabase Phase 04 RLS test — PASS, 16 assertions in a rolled-back transaction
- **Browser verification:** Chromium desktop 1440×900 and mobile 375×812 opened `/settings`; incomplete/signed-out access redirected to `/sign-in?returnTo=%2Fsettings`. The full E2E regression passed on both viewports. No signed-in profile editing was possible until OTP delivery is repaired. Earlier console inspection saw a missing `/favicon.ico` (404), recorded for Phase 14 polish.
- **Security verification:** Security advisor returned no lints; owner-only policies enforced in hosted transaction tests; generated client types use the public schema. No service-role credential entered the app bundle.
- **Remaining issues:** Authenticated profile UI refresh/edit states remain unverified due to the Phase 03 mail credential blocker. Need real SMTP API key and verified sender as recorded above.
- **Next:** Phase 05 — Matches DB and discovery UI; user explicitly requested continuous phase execution.

### 2026-11-12 — Phase 05: Matches DB and discovery UI

- **Status:** PASS — public browsing and filters use the hosted database; the temporary web fixture was removed after UI verification.
- **Summary:** Added venues, matches, participant reservations, capacity-safe open-position slots, indexes and the RLS-invoker `match_discovery` view. The view returns only published upcoming matches, omits organizer identity/private notes/participant identities, derives capacity and free spots, aggregates active counts through a non-exposed `private` helper, and clips visible position markers to remaining vacancies. Added responsive Explore filters for city/area, format, minimum open places, maximum price, level and Cyprus-local date range; sorted pagination; localized cards, accessible pitch map and match detail deep links. Added graceful invalid-id, loading, error/retry and empty states in EN/EL.
- **Database:** Applied migrations `20261112142309_matches_discovery`, `20261112142411_discovery_count_privileges_and_indexes` and `20261112142632_match_position_markers_follow_capacity`. Hosted RLS test passed 13 assertions inside a rollback, covering 5v5 capacity, active-count and guest reservation math, slot counts, marker clipping when capacity changes, draft hiding, private notes and organizer/participant identity denial, write denial and owner-only participant visibility. Security advisor returned no lints; performance advisor found no unindexed foreign keys and only expected unused-index INFO before real workload.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 5 files / 16 tests, exit 0 (including Cyprus DST date bounds)
  - `npm run format:check` — PASS, exit 0
  - `npm run build:web` — PASS, Expo Web export created `dist`, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 25 passed / 1 skipped, exit 0; 26 discovered across desktop/mobile
  - Hosted Supabase discovery RLS test — PASS, 13/13 assertions, transaction rolled back
  - Supabase security advisor — PASS, no findings; performance advisor — no unindexed FKs; 13 unused-index INFO findings are expected until production data uses those indexes
  - `npm run dev:web -- --port 8093 --clear --no-dev --minify` — PASS, app served at `http://localhost:8093`
- **Browser verification:** Chromium desktop 1440×900 and mobile 375×812. Directly checked live empty state; then created a clearly identified temporary match fixture, opened its real Supabase-backed card and deep link, and verified 7v7 capacity 14, one active player, one guest reservation, 12 free spots and goalkeeper/defender/midfielder markers. EN, dark/light and mobile/desktop fit were checked; `scrollWidth` matched the viewport at both widths. Removed both disposable auth users and verified zero test users, match rows and slots remained. Final page had no console errors; screenshots: `docs/screenshots/phase-05/explore-{desktop,mobile}-{dark,light}.png`.
- **Security verification:** Anonymous users can browse only published upcoming matches through the view; cannot select organizer id, private notes or participant IDs, and cannot write slots. Authenticated participant reads remain self-only. Advisor clean; no service key in client. Disposable test users/match were deleted and cascade counts verified at zero.
- **Remaining issues:** No user-created real matches exist yet, so the normal Explore screen returns the honest empty state. Match creation is Phase 06. Authenticated onboarding is still blocked from live verification by the Phase 03 Resend API-key issue.
- **Next:** Phase 06 — Match creation/editing and booking tracker; user explicitly requested continuous phase execution.

### 2026-11-12 — Phase 06: Match creation/editing and booking tracker

- **Status:** PARTIAL — implementation, hosted DB scenarios, build and signed-out browser gate pass; authenticated editor interaction remains inaccessible while Phase 03 OTP delivery is blocked.
- **Summary:** Replaced the create placeholder with an EN/EL match editor for 5v5/7v7/8v8/11v11, Nicosia city/area, manual field name/address, Cyprus-local start time, duration, skill, price, guest reservations, public notes, draft/publish and manual booking status. Added a tappable pitch that creates one position marker at the selected coordinates and derives role from its pitch zone; form prevents position/reservation counts beyond free capacity. Added edit loading, organizer-only private booking notes/reference, localized success/error toasts, owner edit/cancel actions and public manual-booking disclosure on details. Save/update/cancel use the hosted atomic RPCs; client does not write match tables directly.
- **Database:** Applied `20261112160000_match_creation_booking_and_pitch`, `20261112161000_match_editor_rls_uses_private_helper`, and `20261112151205_phase_06_rls_perf_tuning`. Hosted Phase 06 transaction test returned all 18 assertions, covering four formats/capacities, guest reservation and free-space math, coordinates, private-detail isolation, cross-user update/cancel denial, incomplete-profile denial, owner update/publish/cancel. Final security advisor reports only three intentional warnings for authenticated execution of SECURITY DEFINER transactional RPCs; each verifies `auth.uid()`, completed profile and match ownership (for update/cancel), and corresponding authorization denial paths passed. Performance advisor reports no unindexed FKs or duplicate permissive SELECT policies; unused-index INFO entries are expected before real workload.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 5 files / 19 tests, exit 0; includes Cyprus DST gap handling and pitch-zone mapping
  - `npm run format:check` — PASS, exit 0 (initial generated-types formatting issue fixed)
  - `npm run build:web` — PASS, Expo server-rendered Web export created `dist`, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 27 passed / 1 intentionally skipped, exit 0; desktop/mobile signed-out create route gate included
  - Hosted Supabase Phase 06 pgTAP — PASS, 18/18 assertions in transaction
  - `npm run dev:web -- --port 8090 --clear --no-dev --minify` — PASS, Playwright started the web server and Chromium loaded the route
- **Browser verification:** Chromium opened `/create` at 375×812 and 1440×900; both correctly redirected to `/sign-in?returnTo=%2Fcreate`, no horizontal overflow. E2E repeated the gate on desktop/mobile. Authenticated editor, create/save success, coordinate tap and edit flow could not be exercised because OTP signup email is failing as logged in Phase 03. Screenshots: `docs/screenshots/phase-06/create-gate-{mobile,desktop}.png`. Console only showed the existing `/favicon.ico` 404, deferred to Phase 14.
- **Security verification:** Private booking notes/reference have organizer-only RLS; public discovery returns public notes and self-reported booking status only. Direct table writes remain revoked; RPC and cross-owner checks passed on hosted Postgres. No service-role or SMTP secret added to client.
- **Remaining issues:** Configure valid Resend SMTP password and finish the Phase 03 OTP template/inbox check before authenticated UI can be tested. Three SECURITY DEFINER RPC advisor warnings are intentional: they preserve atomic multi-table writes with direct table writes revoked; auth/profile/owner checks are covered by DB test. No match fixture was left in the project.
- **Next:** Phase 07 — Request to join and approval engine; ongoing by user instruction.

### 2026-11-12 — Phase 07: Request to join and approval engine

- **Status:** PARTIAL — hosted authorization and capacity logic, signed-out detail UI, and automated regression pass; authenticated player/organizer browser actions remain unverified because Phase 03 OTP delivery is blocked.
- **Summary:** Added authenticated player join requests and organizer request roster/approval/decline controls to match details. Pending is explicitly shown as pending and never increases player count; accepted requests increment exactly once. Added self-withdrawal, safe organizer-visible player names, position assignment upon approval, retry/loading/error/empty states, EN/EL toasts and copy. Duplicate pending request returns the existing request; active players cannot add another pending request. Created transactionally written server-only notification outbox records for request/review events.
- **Database:** Applied `20261112151736_phase_07_match_join_approval`, `20261112152838_phase_07_join_outbox_fk_indexes`, `20261112152955_phase_07_block_active_duplicate_requests` and `20261112153045_phase_07_outbox_client_deny_policy`. Hosted pgTAP transaction completed all 32 assertions: pending does not reserve a seat, duplicate requests, completed-profile and self-join guards, private roster isolation, organizer review, idempotent approval, role assignment, withdrawal/re-request, final-seat guard, outbox event counts and anon denial. Hosted parallel approval test ran two signed-in review RPCs concurrently on a single remaining place: one returned `active`, the other `match_full`; final count was one active and one pending. All three disposable auth users, match, participants and outbox entries were deleted; verification returned zero. The four FK-index findings were fixed. Performance advisor now reports only unused-index INFO before workload. Security advisor reports seven intentional SECURITY DEFINER endpoint warnings for atomic, ownership-checked RPCs; no service-role access is granted to clients, and authorization/capacity denial cases are covered by the hosted test. The server-only outbox has an explicit deny policy. [Supabase RLS guide](https://supabase.com/docs/guides/database/postgres/row-level-security) documents matching explicit RLS/role grants and view safety requirements.
- **Commands:**
  - `npm run lint` — PASS, exit 0
  - `npm run typecheck` — PASS, exit 0
  - `npm run test:run` — PASS, 5 files / 19 tests, exit 0
  - `npm run format:check` — PASS, exit 0
  - `npm run build:web` — PASS, server-rendered Expo Web export created `dist`, exit 0
  - `npm run test:e2e -- --workers=1` — PASS, 27 passed / 1 intentionally skipped, exit 0
  - Hosted Supabase Phase 07 pgTAP — PASS, 32 assertions in a rolled-back transaction
  - Hosted concurrent approval — PASS, one accepted / one refused at the final seat; fixtures cleaned up and confirmed zero rows
  - `npm run dev:web -- --port 8092 --clear --no-dev --minify` — PASS; Chromium opened the real hosted match detail and guest join gate
- **Browser verification:** Chromium viewed a real, temporary Supabase-backed upcoming match as anon at 1440×900 and 375×812. Confirmed details/position map load, self-reported booking disclosure, sign-in-only join action and no horizontal scroll. Switched to Greek and verified translated action/status/nav and the language-save toast. Screenshots: `docs/screenshots/phase-07/match-detail-{desktop,mobile,greek-mobile}.png`. Organizer and authenticated player controls could not be reached without OTP. Browser console only reported the existing favicon 404, deferred to Phase 14.
- **Security verification:** Join/review/withdraw/roster RPCs reject anon; player RLS reveals only the caller's participant rows; roster RPC reveals only safe names/status/positions to the match organizer; outbox is unreadable by anon or authenticated clients. Capacity checks serialize approvals on a locked match row. Direct table writes remain revoked. No disposable fixture remains.
- **Remaining issues:** Restore the Phase 03 OTP confirmation template and valid Resend SMTP password to unlock authenticated browser flow. SECURITY DEFINER warnings are intentional to keep mutations atomic while client table writes remain revoked; each function sets an empty search path and checks user/profile/ownership. Existing unused-index INFO findings are expected before real traffic.
- **Next:** Phase 08 — Waitlist and exclusive offers; continuing without waiting for a separate prompt.

### 2026-11-12 — Phase 08: Waitlist and exclusive offers

- **Status:** PARTIAL — hosted queue/offer lifecycle, scheduled expiry, web export and guest browser screens pass; signed-in player and organizer screens await working email OTP from Phase 03.
- **Summary:** Added a FIFO waitlist with an identity-backed queue number, a single active offer per match, explicit acceptance before roster confirmation, decline/expiry handoff, player withdrawal and match leave, and organizer cancellation cleanup. Offer duration defaults to 15 minutes and is configurable from 5–60 (UI choices 5/10/15/30). The countdown is display-only; the database enforces expiry and capacity. Added localized waitlist/offer controls, accept/decline/leave actions, status, toast messages and error/retry UI. Vacancy allocation now gives existing queued players the offer before a later join request or organizer approval can consume the place.
- **Database:** Applied `20261112153958_phase_08_waitlist_offers`, `20261112154918_phase_08_waitlist_fairness` and `20261112155335_phase_08_waitlist_queue_order`. Hosted pgTAP transaction passed 30 assertions: default/custom expiry, anon table denial, idempotent join, FIFO position, no auto-confirmation, one exclusive offer, explicit acceptance, decline/expiry handoff, accepted-player denial, notifications and cancellation. A concurrent double-accept test returned the same participant UUID for both callers and created exactly one active player. `pg_cron` job `one-more-process-waitlist-offers` is scheduled every minute; hosted job history reports `succeeded`. All test transactions rolled back; concurrent/browser fixtures were deleted and verified at zero.
- **Commands:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (5 files / 19 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (Expo Web export, exit 0); `npm run test:e2e -- --workers=1` PASS (27 passed / 1 intentionally skipped, exit 0); `npm run dev:web -- --port 8094 --clear --no-dev --minify` PASS (server started and served the page).
- **Browser verification:** Chromium opened a real hosted, full-capacity match as a guest at desktop and 375×812 mobile sizes; the sign-in gate appeared as expected. Greek labels and saved-language toast were checked. `scrollWidth` matched the 375px viewport. Screenshots: `docs/screenshots/phase-08/waitlist-guest-desktop.png`, `waitlist-guest-mobile.png`, `waitlist-guest-greek-mobile.png`. Authenticated waitlist actions could not be inspected without a valid OTP session. The only browser console error was the known `/favicon.ico` 404, deferred to Phase 14.
- **Security verification:** Waitlist tables have RLS enabled and no client grants; anonymous direct reads were denied. The outbox remains server-only. Public `match_discovery` exposes counts/free spots but no queue identity. Thirteen SECURITY DEFINER advisor warnings cover the intentional authenticated mutation/read RPCs (including earlier phases); these keep multi-table changes atomic and verify caller/profile/ownership in the functions. Advisor found no unindexed FK warnings; 13 unused-index INFO findings remain expected before workload.
- **Remaining issues:** Repair Phase 03 OTP email delivery to exercise signed-in waitlist, acceptance and organizer controls in the browser. Existing favicon 404 remains for Phase 14.
- **Next:** Phase 09 — Private match chat; continuing per the user's instruction.

### 2026-11-13 — Phase 09 regression verification

- **Status:** PARTIAL — signed-out access gate passes on desktop and mobile. Authenticated live messaging, realtime delivery, report/moderation and access revocation remain unverified in browser because OTP delivery is unavailable.
- **Summary:** Rechecked the private chat deep-link guard against the current app; it redirects to sign-in before loading chat content. No code changes were needed.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-09-chat.spec.ts` — PASS (2/2 desktop/mobile Chromium); prior lint, typecheck, unit, format and web export checks in this follow-up passed. The hosted Phase 09 test remains the earlier 32-assertion run and was not repeated due remote pgTAP consent.
- **Browser verification:** Chromium desktop and mobile confirmed `/chat/phase-09-test-match` redirects to sign-in. No authenticated match/session exists to test realtime.
- **Security verification:** Previously recorded hosted tests verify only organizer/accepted-player access, pending/former/unrelated denial, no direct client writes, plain-text safety, moderation ownership and revoked access after leaving/cancellation. No policy changes in this regression.
- **Remaining issues:** Restore Auth OTP and repeat two-browser live exchange, pending/former-member denial, reconnect, report and moderation checks; request consent before hosted pgTAP rerun.
- **Next:** Phase 10 — Teams and team challenges; continuing per the user's instruction.

### 2026-11-13 — Phase 10 regression verification

- **Status:** PARTIAL — the public team directory and protected detail route pass desktop/mobile browser checks. Authenticated invitation, member management and captain actions remain unverified because OTP delivery is blocked.
- **Summary:** Rechecked team directory layout and team-detail auth guard against the current source. No product changes were needed.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-10-teams.spec.ts` — PASS (4/4 desktop/mobile Chromium); current follow-up lint/typecheck/unit/format/export checks passed under Phase 05. Hosted Phase 10 pgTAP remains the earlier 40-assertion run and was not repeated due Supabase remote-test consent.
- **Browser verification:** Chromium desktop and mobile verified `/teams` loads without horizontal overflow and `/teams/private-team` redirects to sign-in.
- **Security verification:** Previously recorded hosted assertions cover anon denial, captain/member authorization, candidate search privacy, invitation acceptance, transfer/removal/leave rules, identifier privacy and team capacity. No database or policy changes in this regression.
- **Remaining issues:** Configure valid Auth OTP delivery and verify invite/accept, member changes and captain transfer in an authenticated browser; rerun hosted pgTAP after consent.
- **Next:** Phase 11 — Team challenges; continuing per the user's instruction.

### 2026-11-13 — Phase 11 regression verification

- **Status:** PARTIAL — challenge directory and protected detail gate pass desktop/mobile. Authenticated captain request, accept/decline, withdrawal and challenge-to-match creation remain unverified because OTP email delivery fails.
- **Summary:** Rechecked the current challenge directory empty state and detail auth gate after the latest profile changes. No code changes were needed.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-11-challenges.spec.ts` — PASS (4/4 desktop/mobile Chromium); earlier in this follow-up lint/typecheck/unit/format/export passed. The historical hosted challenge transaction has 41 passing assertions; it was not rerun due the Supabase pgTAP consent gate.
- **Browser verification:** Chromium desktop and mobile confirmed the localized guest directory empty state has no horizontal overflow and protected detail redirects to sign-in.
- **Security verification:** Previously recorded hosted checks cover captain authorization, RLS, city/window/field requirements, idempotency, lifecycle transitions and linked-match privacy. No database changes in this regression.
- **Remaining issues:** Configure working Auth OTP and verify captain lifecycle plus generated match in a signed-in browser; rerun hosted pgTAP after consent.
- **Next:** Phase 12 — Notifications; continuing per the user's instruction.

### 2026-11-13 — Phase 12 regression verification

- **Status:** PARTIAL — private inbox route and locale switch pass on desktop/mobile. Authenticated inbox state and real email delivery are not verified; Auth SMTP returns 535 and the notification worker reports `mail_provider_not_configured`.
- **Summary:** Rechecked the notification inbox sign-in gate, Greek locale switch and responsive width. No code changes were needed.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-12-notifications.spec.ts` — PASS (2/2 desktop/mobile Chromium); previous lint/typecheck/unit/format/export checks passed in this follow-up. Historical hosted notification test passed 25 assertions; not rerun because remote pgTAP requires consent.
- **Browser verification:** Chromium desktop and mobile verified private inbox redirects to sign-in, Greek copy appears after switching language, and no horizontal overflow.
- **Security verification:** Previously recorded hosted checks cover owner-only inbox rows, safe links, mark-read ownership, opt-out and service-role-only worker RPC. No schema or credential changes in this regression.
- **Remaining issues:** Configure Auth SMTP and Resend provider key/from address/app URL, then verify user-owned inbox interactions and actual email rendering; rerun pgTAP after consent.
- **Next:** Phase 13 — Match reminders; continuing per the user's instruction.

### 2026-11-13 — Phase 13 regression verification

- **Status:** PARTIAL — public reminder deep links and locale switching pass desktop/mobile. Authenticated inbox and real reminder email delivery remain unverified because OTP and Resend mail configuration are unavailable.
- **Summary:** Rechecked the public match link fallback and Greek localization; no code changes were required.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-13-reminders.spec.ts` — PASS (2/2 desktop/mobile Chromium); previous lint/typecheck/unit/format/export checks passed under Phase 05. Historical hosted reminder test passed 41 assertions; not rerun due remote pgTAP consent.
- **Browser verification:** Chromium desktop and mobile verified invalid/expired match link fallback, Greek translation and no horizontal overflow.
- **Security verification:** Previously tested hosted cases cover reminder scheduling only for authorized organizers/participants, UTC offsets/DST, dedupe, reschedule/cancel/leave and invalid worker token rejection. No schema or secret changes in this regression.
- **Remaining issues:** Configure Auth SMTP and Resend provider values, then verify authenticated inbox/reminder delivery; rerun hosted pgTAP after consent.
- **Next:** Phase 14 — Web quality and accessibility; continuing per the user's instruction.

### 2026-11-13 — Phase 14 regression verification

- **Status:** PARTIAL — the full guest UI/accessibility matrix passes. Authenticated screens remain limited by OTP delivery; hosted performance, compression and deployment checks are not measured in this local run.
- **Summary:** Re-ran the EN/EL × dark/light screenshot/accessibility review for landing, home, explore, match detail, teams, challenges, sign-in and signup, plus 320px layout and landing CLS. No product UI changes were needed. Reverted three incidental screenshot output differences so this review does not alter unrelated baselines.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-14-quality.spec.ts` — PASS (6 passed, 6 intentionally skipped; desktop Chromium runs the matrix, duplicate mobile-project cases are skipped); prior lint/typecheck/unit/format/export checks in this follow-up passed. Historical Lighthouse values and local limitations remain documented above.
- **Browser verification:** Chromium checked all eight guest routes at 375/768/1440px across EN/EL and dark/light, plus 320px layout and CLS threshold. Screenshots remain in `docs/screenshots/phase-14/{dark-en,dark-el,light-en,light-el}/`.
- **Security verification:** No product/security changes. Existing fixed-event error reporting continues to avoid exception content, route and user data.
- **Remaining issues:** Measure mobile performance on deployed HTTPS hosting, verify authenticated screens after OTP repair, and review current browser accessibility on the target deployment.
- **Next:** Phase 15 — Security/integration regression and full Web E2E; continuing per the user's instruction.

### 2026-11-13 — Phase 15 regression verification

- **Status:** PARTIAL — desktop Chromium, Firefox and WebKit public navigation smoke pass. Hosted RLS assertions were not rerun because Supabase requires explicit remote pgTAP consent; real authenticated flows and email remain blocked by provider configuration.
- **Summary:** Rechecked EN/EL navigation, mobile labels, create auth redirect, viewport overflow and page errors across browser engines. No product changes were required. The prior full E2E regression on the current source passed 61 tests with 9 intentional skips.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-15-crossbrowser.spec.ts` — PASS (3 passed: Chromium, Firefox, WebKit; 1 intentional mobile-Chromium duplicate skipped); prior lint/typecheck/unit/format/export checks passed under Phase 05. Hosted security tests for Phase 03–15 are recorded in the earlier log and were not rerun in this follow-up.
- **Browser verification:** Chromium, Firefox and WebKit checked desktop landing, 375px home/mobile navigation, Greek switching and sign-in redirect, with zero page errors.
- **Security verification:** Historical hosted tests cover owner-only account deletion requests, anon/direct-write denial, cross-user cancellation denial and idempotence. Existing no-secret-in-client check is recorded in the Phase 15 entry. No security code changed in this regression.
- **Remaining issues:** Request consent to rerun hosted pgTAP suites; configure Auth/Resend credentials and execute authenticated flows; fix pending notification worker provider health.
- **Next:** Phase 16 — Production-like Web preview deployment; continuing per the user's instruction.

### 2026-11-13 — Phase 16 regression verification

- **Status:** PARTIAL — local production export, bilingual legal placeholders and security headers pass. A shareable hosted deployment remains unavailable because Expo Hosting authentication is not configured (previous EAS CLI check: not logged in); SMTP/Resend provider configuration is also outstanding.
- **Summary:** Rechecked the local production-like preview's privacy/terms routes, explicit legal-review wording, response headers, EN/EL behavior and narrow layouts. No code changes were required.
- **Checks:** `npm run test:e2e -- --workers=1 e2e/phase-16-preview.spec.ts` — PASS (1 desktop Chromium; mobile duplicate intentionally skipped); earlier lint/typecheck/unit/format/export checks passed in this follow-up. The export and server startup were verified in the Phase 05 run.
- **Browser verification:** Chromium validated privacy and terms in English/Greek, security response headers, and 375px/320px layout. Screenshots remain under `docs/screenshots/phase-16/`.
- **Security verification:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict referrer policy and no-store were asserted by the browser test. No secret or deployment credential was added.
- **Remaining issues:** Sign into Expo Hosting to publish a staging preview, configure redirect allowlist and environment secrets, then verify HTTPS headers/deep links on the hosted URL. Legal text still needs qualified review; SMTP/Resend mail setup remains incomplete.
- **Next:** Phase 17 — Native readiness; continuing per the user's instruction.

### 2026-11-13 — Phase 17 regression verification

- **Status:** PARTIAL — Android debug APK exists and Expo configuration passes health checks. No Android device/ADB or iOS/macOS build environment is available for native UI smoke; release signing and package identity are still outstanding.
- **Summary:** Rechecked native project health and the previously built Android debug artifact. No native source changes were needed.
- **Checks:** `npx expo-doctor` — PASS (20/20); APK exists at `android/app/build/outputs/apk/debug/app-debug.apk` (88,451,766 bytes, generated 2026-11-12). `adb` is unavailable in the current shell. Android compilation and debug signature verification are recorded in the earlier Phase 17 entries.
- **Browser verification:** Native screens cannot be verified in a browser; prior Web UI suites passed. No connected Android device or iOS simulator was available.
- **Security verification:** Existing APK is debug-signed with temporary package `com.anonymous.onemore`; do not distribute it. No release keys or device permissions were added.
- **Remaining issues:** Set a production package identifier, configure secure release signing, test Android on a device, and build/test iOS on macOS with credentials; restore OTP for native authentication smoke.
- **Next:** Phase 18 — Beta sign-off and backlog; continuing per the user's instruction.

### 2026-11-12 — Phase 09: Private match chat

- **Status:** PARTIAL — database authorization, message lifecycle, Web export, guest protection and regression tests pass; live authenticated player/organizer conversations remain blocked by Phase 03 OTP email delivery.
- **Summary:** Replaced the chat placeholder with a private EN/EL conversation, paged history, accessible multiline composer, character limit, send/retry toasts, organizer removal and player report flows. Messages are plain text; removed content is redacted. The match details page links to chat only for its organizer or an active player. Realtime listens only to inserts/updates filtered by `match_id`; UI removes the subscription on unmount and checks membership every 15 seconds to clear history and close the channel after access is revoked.
- **Database:** Applied `20261112160435_phase_09_private_match_chat`, `20261112160626_phase_09_chat_role`, `20261112161132_phase_09_chat_moderation_queue` and `20261112161612_phase_09_chat_report_fk_index`. Hosted pgTAP transaction passed all 32 assertions: only organizer/active players can read/send; pending, former and unrelated users are denied; direct anonymous reads/writes and client updates are denied; blank and >1000-character messages fail; HTML-like text remains inert plain text; reports are idempotent; only organizers see report counts and moderate; removal redacts stored text; leaving and cancellation revoke chat access. `match_messages` is in `supabase_realtime`. Test fixtures rolled back; hosted checks found zero Phase 09 users, matches or messages. Security advisor reports 20 intentional SECURITY DEFINER endpoint warnings; each chat endpoint checks membership or organizer ownership. Performance advisor reports no unindexed FKs after adding the reporter index; 13 unused-index INFO findings remain before workload. The Realtime approach follows Supabase [Postgres Changes](https://supabase.com/docs/guides/realtime/postgres-changes) RLS behavior and filtered subscriptions.
- **Changed files:** `supabase/migrations/20261112160435_phase_09_private_match_chat.sql`, `20261112160626_phase_09_chat_role.sql`, `20261112161132_phase_09_chat_moderation_queue.sql`, `20261112161612_phase_09_chat_report_fk_index.sql`, `supabase/tests/phase_09_private_chat.test.sql`, `src/features/matches/match-chat-service.ts`, `src/app/(app)/chat/[id].tsx`, `src/app/(app)/matches/[id].tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `e2e/phase-09-chat.spec.ts`, and the screenshots below.
- **Commands:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (5 files / 19 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (Expo Web export, exit 0); `npm run test:e2e -- --workers=1` PASS (29 passed / 1 intentionally skipped, exit 0); hosted Supabase pgTAP PASS (32 assertions, rolled back); `npm run dev:web -- --port 8096 --clear --no-dev --minify` PASS and served the app.
- **Browser verification:** Chromium followed a chat deep link to sign-in at desktop and 375×812 mobile; verified the Greek labels and no horizontal overflow. Screenshots: `docs/screenshots/phase-09/chat-guest-desktop.png` and `docs/screenshots/phase-09/chat-guest-greek-mobile.png`. E2E covers the signed-out gate on desktop and mobile; the live messaging/realtime/organizer controls were not verified in browser because there is no OTP-authenticated session. Browser console only showed the known `/favicon.ico` 404, deferred to Phase 14.
- **Security verification:** Message SELECT is RLS-gated to the organizer or active participants; table INSERT/UPDATE/DELETE grants are revoked; server RPCs validate membership, ownership, message length and report reasons. Realtime change delivery is restricted by the message table's SELECT policy and match filter. Pending, former, unrelated and anonymous access cases passed hosted tests. Report tables are server-only and only a safe aggregate is exposed to the organizer. No service-role key or SMTP secret entered the client bundle.
- **Remaining issues:** Restore valid Resend SMTP credentials/template and verify signup OTP so the real signed-in two-browser chat flow can be exercised. Existing favicon 404 remains for Phase 14.
- **Next:** Phase 10 — Teams, invitations and management; continuing per the user's instruction.

### 2026-11-12 — Phase 10: Teams, invitations and management

- **Status:** PARTIAL — hosted schema, 40 database assertions, localized Web screens and guest browser flows pass. Signed-in create/invite/accept/captain controls still need browser verification because the project's email OTP delivery remains unavailable (SMTP rejected authentication).
- **Summary:** Added persistent teams, active/left memberships and expiring invitations with multi-team membership. Completed-profile players can create teams; captains can edit, search local players, invite/remove members, revoke invitations and transfer captaincy. Players can accept/decline invitations or leave after captaincy is transferred. Team pages provide public directory cards and protected member/management details, loading/error/empty states, accessible controls, EN/EL copy and action toasts. Candidate searches return names only; roster member IDs are returned only to the current captain for management actions.
- **Database:** Applied `20261112162130_phase_10_teams_and_invitations`, `20261112164400_phase_10_captain_roster_identifiers` and `20261112165000_phase_10_invite_actor_index`. Hosted pgTAP transaction passed 40 assertions covering RLS and anon denial, completed-profile create, captain/member authorization, safe candidate search, invitation acceptance, removal/leave rules, captain transfer, identifier privacy and joining two teams. All fixtures rolled back. Regenerated `src/lib/database.types.ts`. Performance advisor reports no unindexed FKs; 16 unused-index INFO notices remain ahead of real traffic. Security advisor lists 1 intentionally public SECURITY DEFINER directory RPC and 33 authenticated SECURITY DEFINER RPC endpoints; these use fixed search paths, restrict grants and validate caller/profile/ownership.
- **Commands:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (6 files / 22 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (Expo Web export, exit 0); `npm run test:e2e -- --workers=1` PASS (33 passed / 1 intentionally skipped, exit 0); hosted Supabase pgTAP PASS (40 assertions, rolled back). E2E started `npm run dev:web -- --port 8090 --clear --no-dev --minify` and exercised Chromium.
- **Browser verification:** Chromium checked `/teams` and the protected `/teams/:id` deep link at desktop 1440×900 and mobile 375×812. The directory rendered in both layouts, guest details redirected to sign-in, and the viewport had no horizontal overflow. Screenshots: `docs/screenshots/phase-10/teams-1440.png` and `docs/screenshots/phase-10/teams-375.png`. Authenticated management was not exercised in browser because OTP sign-in is blocked by SMTP 535 authentication failure.
- **Security verification:** Tables have RLS enabled; anonymous member/invitation reads and direct client writes are denied. Invite responses are recipient-only; captain RPCs check current ownership; captain transfer requires an active member; team captain membership and owner fields change atomically. The roster RPC hides member UUIDs from non-captains; profile email is never selected. Hosted tests rolled back and left no fixtures. No service-role key or mail password was put in the client bundle.
- **Remaining issues:** Repair the project's SMTP provider authentication/template so a verified account can sign in and exercise create/invite/accept/team-management screens end to end. The screenshots show the expected empty public directory because there are no production teams yet.
- **Next:** Phase 11 — Team challenge lifecycle; continuing per the user's instruction.

### 2026-11-12 — Phase 11: Team challenge lifecycle

- **Status:** PARTIAL — challenge rules, database permissions, guest Web routes and responsive screens pass; authenticated two-captain browser flow remains blocked by Supabase email OTP SMTP returning 535.
- **Summary:** Added challenge windows, opponent requests, captain acceptance/decline, request withdrawal, exact kickoff/field proposal and opponent confirmation. Match creation is atomic and idempotent per challenge; challenge and team screens use EN/EL copy and localized Cyprus time. Reviewed browser screenshots and corrected the challenge directory title and guest create-challenge prompt.
- **Database:** Applied `20261112164637_phase_11_team_challenge_lifecycle`, `20261112171000_phase_11_confirm_challenge_authorization`, `20261112171500_phase_11_minimum_challenge_window`, `20261112173000_phase_11_viewer_request_state`, and `20261112174500_phase_11_proposed_area_fk`. Hosted pgTAP passed 41 assertions with fixtures rolled back, including home/away captains, a competing challenger, RLS, city checks, window fit, exact field requirement, idempotent match creation, withdrawal/decline/cancel, and preventing an unrelated user from retrieving a linked match.
- **Changed files:** `supabase/migrations/20261112164637_phase_11_team_challenge_lifecycle.sql`, `20261112171000_phase_11_confirm_challenge_authorization.sql`, `20261112171500_phase_11_minimum_challenge_window.sql`, `20261112173000_phase_11_viewer_request_state.sql`, `20261112174500_phase_11_proposed_area_fk.sql`, `supabase/tests/phase_11_challenges.test.sql`, `src/features/teams/challenge-service.ts`, `src/features/teams/challenge-validation.ts`, `src/features/teams/challenge-validation.test.ts`, `src/app/(app)/challenges.tsx`, `src/app/(app)/challenges/[id].tsx`, `src/components/layout/AppShell.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `e2e/phase-11-challenges.spec.ts`, and screenshots below.
- **Commands:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (exit 0); `npm run test:e2e -- e2e/phase-11-challenges.spec.ts --workers=1` PASS (4 passed, exit 0); hosted Supabase pgTAP PASS (41 assertions, rolled back). E2E started the Web dev server and exercised Chromium.
- **Browser verification:** Chromium checked the public challenge directory and protected detail deep link at 1440×900 and 375×812; directory loaded, mobile had no horizontal overflow and detail redirected to sign-in. Screenshots: `docs/screenshots/phase-11/challenges-1440.png` and `docs/screenshots/phase-11/challenges-375.png`. The authenticated captain flow could not be browser-tested because OTP email delivery is rejected by the configured SMTP service (535).
- **Security verification:** Challenge tables enable RLS with direct client grants revoked; operations go through caller-checked RPCs. Hosted tests covered anon, authenticated captains, non-captains and unrelated users. Security advisor reports 2 intentional anon SECURITY DEFINER directory functions and 42 authenticated SECURITY DEFINER endpoints; these endpoints validate role, membership, city and lifecycle state. Performance advisor reports no unindexed foreign keys and 21 unused-index informational notices before representative production traffic.
- **Remaining issues:** Restore working SMTP OTP delivery to run authenticated two-captain browser scenarios. No service-role or email credential was placed in the app bundle.
- **Next:** Phase 12 — Notifications center and real email delivery; continuing per the user's instruction.

### 2026-11-12 — Phase 12: Notifications center and real email delivery

- **Status:** PARTIAL — private in-app inbox, event fan-out, bilingual templates, retry-safe worker and user controls are deployed. Real Resend delivery is not configured: the project has no usable `RESEND_API_KEY`, verified `RESEND_FROM_EMAIL`, or deployed `APP_BASE_URL`; the existing Auth SMTP still returns 535.
- **Summary:** Added an RLS-protected inbox populated from join, waitlist and team-challenge events. Users can mark one or all items read; links open the corresponding match or challenge. Added an in-app notification preference alongside the existing separate promotional/chat email controls. Added EN/EL email templates and a service-role worker protected by a random Vault token; `pg_net` dispatches it on new outbox rows and an active `pg_cron` job retries pending items. Resend idempotency keys and bounded exponential retries prevent duplicate sends and unbounded retries.
- **Database:** Applied `20261112180000_phase_12_notifications_inbox_delivery`, `20261112181000_phase_12_in_app_notification_preference`, `20261112181500_phase_12_allow_in_app_opt_out`, and `20261112181600_phase_12_notification_worker_batch`. Hosted pgTAP passed 25 assertions with fixtures rolled back: anonymous denial, user-owned inbox rows, localized event keys, challenge request/accept fan-out, safe deep links, mark-read ownership, in-app opt-out and service-role-only worker RPCs. `pg_cron` job `one-more-dispatch-notifications` is active. Internal dispatch verified the Vault token and reached the deployed Edge Function; it returned the expected `503 mail_provider_not_configured`, so no email was claimed or sent. Test fixtures verified at zero.
- **Changed files:** `supabase/migrations/20261112180000_phase_12_notifications_inbox_delivery.sql`, `20261112181000_phase_12_in_app_notification_preference.sql`, `20261112181500_phase_12_allow_in_app_opt_out.sql`, `20261112181600_phase_12_notification_worker_batch.sql`, `supabase/tests/phase_12_notifications.test.sql`, `supabase/functions/notification-outbox-worker/index.ts`, `supabase/config.toml`, `src/features/notifications/notification-service.ts`, `src/features/profile/profile-service.ts`, `src/app/(app)/notifications.tsx`, `src/app/(app)/settings.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `tsconfig.json`, `e2e/phase-12-notifications.spec.ts`, and screenshots below.
- **Commands:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (exit 0); `npm run test:e2e -- e2e/phase-12-notifications.spec.ts --workers=1` PASS (2 passed across desktop and mobile, exit 0); Supabase pgTAP PASS (25 assertions, rolled back); Edge Function deployed ACTIVE (version 2). Prettier check for the Deno function PASS. The Web E2E webserver started normally.
- **Browser verification:** Chromium checked `/notifications` at 1440×900 and 375×812. Both redirected unauthenticated visitors to sign-in, switching to Greek worked, and neither viewport overflowed horizontally. Screenshots: `docs/screenshots/phase-12/notifications-1440-el.png` and `docs/screenshots/phase-12/notifications-375-el.png`. Authenticated inbox interactions and actual delivered-email rendering remain unverified because OTP SMTP authentication is still rejected.
- **Security verification:** Inbox SELECT is restricted by RLS to `auth.uid() = recipient_id`; direct client writes are revoked and read-state changes use ownership-checking RPCs. The server-only outbox has no client grants. Worker dispatch verifies a Vault-held random token through a service-role-only RPC; the worker secret and mail provider key are absent from the client bundle. Security advisor reports 2 intentional anonymous directory SECURITY DEFINER endpoints, 44 authenticated SECURITY DEFINER endpoints, plus its `pg_net`-in-public warning (the catalog places pg_net HTTP functions in the `net` schema; extension itself is marked non-relocatable). Performance advisor reports no unindexed foreign keys and 22 unused-index informational findings before production workload.
- **Remaining issues:** Add `RESEND_API_KEY`, a sender address on a verified Resend domain, and the live app base URL to Supabase Edge Function secrets; then verify a real inbox delivery and the authenticated inbox in Chromium. The same credential issue continues to block Auth OTP.
- **Next:** Phase 13 — Scheduled 24h/2h reminders; continuing per the user's instruction.

### 2026-11-12 — Phase 13: Scheduled 24h/2h reminders

- **Status:** PARTIAL — UTC scheduling, fake-clock delivery fan-out, cancellation/rescheduling, RLS, browser routes and local checks pass. A real scheduled email smoke is blocked by the unavailable Resend API key/sender/base URL, and Supabase Auth SMTP still rejects OTP with 535.
- **Summary:** Added idempotent reminders for organizers and active players at T−24h/T−2h, with late-join behavior, cancellation when a match changes or a player leaves, rescheduling, and recovery when a player rejoins. Reminders use UTC instants and display through the existing `Asia/Nicosia` formatter. A minute cron processes due rows with `SKIP LOCKED`; resulting outbox events dispatch immediately and the deployed mail worker rechecks match state before delivery. Added localized inbox titles/bodies and explicit deny RLS policy for the server-only reminder table.
- **Database:** Applied `20261112182000_phase_13_scheduled_match_reminders`, `20261112182100_phase_13_immediate_outbox_dispatch`, `20261112182200_phase_13_rejoin_reminder_owner`, and `20261112182300_phase_13_explicit_reminder_deny_policy`. Hosted pgTAP passed 41 assertions in a rolled-back transaction, covering anon denial, explicit deny policy, organizer/participant scheduling, exact UTC offsets, T−24/T−2 fake clock, dedupe, late join, rejoin owner update, DST transition, reschedule, cancellation, participant leave, and no expired reminders. `one-more-process-match-reminders` and `one-more-dispatch-notifications` are both active every minute. Worker HTTP rejects an invalid token; cron dispatch reaches the deployed worker, which reports `503 mail_provider_not_configured` because valid mail configuration is absent. No test fixtures remain.
- **Changed files:** `supabase/migrations/20261112182000_phase_13_scheduled_match_reminders.sql`, `20261112182100_phase_13_immediate_outbox_dispatch.sql`, `20261112182200_phase_13_rejoin_reminder_owner.sql`, `20261112182300_phase_13_explicit_reminder_deny_policy.sql`, `supabase/tests/phase_13_match_reminders.test.sql`, `supabase/functions/notification-outbox-worker/index.ts`, `src/app/(app)/notifications.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `e2e/phase-13-reminders.spec.ts`, and the screenshots below.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run format:check` PASS (exit 0 after formatting generated types); `npm run build:web` PASS (Expo Web export, exit 0); `npm run test:e2e -- e2e/phase-13-reminders.spec.ts --workers=1` PASS (2 Chromium viewport cases, exit 0); hosted pgTAP PASS (41 assertions); Edge Function format PASS and deployed ACTIVE version 3.
- **Browser verification:** Chromium opened the guest match reminder deep link and verified the public match detail route, Greek language switch and no horizontal overflow at desktop and mobile. Screenshots: `docs/screenshots/phase-13/reminder-match-link-1440-el.png` and `docs/screenshots/phase-13/reminder-match-link-375-el.png`. Authenticated inbox and actual email rendering remain unverified because OTP delivery is blocked.
- **Security verification:** `match_reminders` has RLS, an explicit all-operations deny policy for `anon` and `authenticated`, and no client table grants. Worker uses the service role and random Vault-held token; service secrets are absent from the client bundle. Security advisor has no unindexed-FK finding and no remaining reminder-table policy finding; it reports the pre-existing non-relocatable `pg_net` extension-in-public warning, 2 intentionally public directory SECURITY DEFINER RPCs, and 44 caller-checked authenticated SECURITY DEFINER RPCs. Performance advisor reports 23 unused-index INFO notices before production workload.
- **Remaining issues:** Configure a valid Resend API key, verified sender and app base URL to test actual scheduled email; repair Auth SMTP to enable authenticated browser scenarios. No production delivery success is claimed.
- **Next:** Phase 14 — Polish and accessibility/performance; continuing per the user's instruction.

### 2026-11-12 — Phase 14: Polish and accessibility/performance

- **Status:** PARTIAL — responsive, bilingual, accessible guest screens and repeatable Web export pass. The old throttled Lighthouse report (generated before the layout reservation fix) recorded CLS 0.536; current browser and Lighthouse reports show CLS below 0.1, with a PerformanceObserver E2E regression guard at desktop, tablet and mobile widths. Web-only async route splitting reduced the landing-page entry bundle. Hosted performance and real authenticated routes remain unverified.
- **Summary:** Increased preference controls to 44px targets without mobile overflow or hydration mismatch; added compact EN/EL mobile navigation labels, a themed localized error boundary with privacy-safe fixed-event console reporting, accessible landing CTA contrast, and a placeholder SVG favicon. Kept the layout at 320px and added a full EN/EL × dark/light responsive screenshot matrix. Updated Expo to the patch version required by expo-doctor. Later CLS investigation added critical layout reservations; web-only Expo Router async routes split screen bundles; the SSR document now has an initial static title. Lighthouse reports preserve provided and simulated profiles separately.
- **Changed files:** `app.json`, `src/components/preferences-switchers.tsx`, `src/global.css`, `src/app/+html.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/components/layout/AppNavigation.tsx`, `src/components/layout/AppErrorBoundary.tsx`, `src/app/_layout.tsx`, `src/app/index.tsx`, `public/favicon.svg`, `e2e/phase-14-quality.spec.ts`, `package.json`, `package-lock.json`, `docs/screenshots/phase-14/`, and `docs/reports/phase-14/`.
- **Checks:** `npm run lint` PASS; `npm run typecheck` PASS; `npm run test:run` PASS (7 files / 25 tests); `npm run format:check` PASS; `npx expo-doctor` PASS (20/20); `npm run build:web` PASS. Phase 14 Chromium matrix PASS (8 routes at 375/768/1440 × EN/EL × dark/light; 320px narrow layout; no horizontal overflow, accessible names, title, focus indicator, and 44px controls). Current Lighthouse provided-mode scores: desktop 98 performance / 100 accessibility / 100 best practices, CLS 0.0913, LCP 331ms; mobile 100/100/100, CLS 0, LCP 109ms. Current simulated mobile: performance 54, CLS 0, LCP 14.149s. The local Expo export server sends the 1.12MB initial entry JavaScript without `Content-Encoding`; this simulated score does not represent an EAS-hosted build, which remains unmeasured.
- **Browser verification:** Actual Chromium via Playwright verified guest routes at 375, 768 and 1440px, English/Greek and dark/light. Screenshot evidence is in `docs/screenshots/phase-14/{dark-en,dark-el,light-en,light-el}/`. Authenticated state remains unverified because Auth SMTP returns 535. Lighthouse JSON reports are in `docs/reports/phase-14/`.
- **Security verification:** The error boundary logs a fixed event name only (no exception message, stack, route or user information); no external telemetry endpoint is configured. No server secrets were added to the client. Expo Doctor reports no configuration issues.
- **Remaining issues:** Measure mobile performance on the actual HTTPS EAS Hosting preview after deployment; local preview serves JavaScript uncompressed, so its simulated low-bandwidth result is not representative of the hosted response. Configure valid Supabase Auth/Resend email credentials for authenticated browser verification. Dependency advisories were triaged in Phase 15.
- **Next:** Phase 15 — Security/integration regression and full Web E2E; continuing per the user's instruction.

### 2026-11-12 — Phase 15: Security/integration regression and full Web E2E

- **Status:** PARTIAL — the full local Web regression and hosted RLS suites pass, including Chromium, Firefox and WebKit smoke. The hosted account still cannot deliver Auth OTP or notification email; authenticated feature flows, provider delivery and true concurrent-request stress therefore remain unverified. Phase 14's actual landing-page shift is now fixed and covered by a viewport-specific browser regression.
- **Summary:** Fixed the Phase 05 pgTAP fixture after schema evolution renamed the public match note and moved private booking notes to their own RLS-protected table; the test now seeds and checks the real private data. The full Playwright suite now serves the exported Expo Router app, avoiding Metro's 6GB heap exhaustion in long browser runs. Updated the mobile nav regression expectations to use the short accessible labels. Added an EN/EL account-deletion request panel with explicit confirmation, pending state, cancellation and success/error toasts. Requests are idempotent and user-owned; final deletion remains a support-admin operation. Added Firefox/WebKit coverage of EN/EL navigation at desktop and mobile widths. Scoped dependency overrides upgrade vulnerable `minimatch` instances without changing the Expo major version.
- **Database:** Applied `20261112184500_phase_15_account_deletion_requests`. Hosted pgTAP for Phase 03–13 passed 293 assertions across isolated anon/authenticated fixtures, all rolled back; the corrected Phase 05 discovery test passes 14 assertions. Phase 15 account-deletion test passes 24 assertions: owner-only read, anon/direct-write denial, idempotent submit, cross-user cancellation denial, owner cancellation and re-submission. Total hosted assertions in this regression run: 317. Test fixtures rolled back.
- **Changed files:** `supabase/migrations/20261112184500_phase_15_account_deletion_requests.sql`, `supabase/tests/phase_05_discovery.test.sql`, `supabase/tests/phase_15_account_deletion.test.sql`, `src/features/profile/profile-service.ts`, `src/app/(app)/settings.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `playwright.config.ts`, `e2e/phase-02.spec.ts`, and `e2e/phase-15-crossbrowser.spec.ts`.
- **Checks:** `npm run lint` PASS; `npm run typecheck` PASS; `npm run test:run` PASS (7 files / 25 tests); `npm run format:check` PASS; `npx expo-doctor` PASS (20/20); `npm audit` PASS (0 vulnerabilities); `npm run build:web` PASS; `npm run test:e2e -- --workers=1` PASS (49 passed / 7 intentionally skipped). The initial full E2E on Metro's development server hit its 6GB heap limit; running the same suite against the production export completed successfully. `git diff --check` PASS (line-ending warnings only).
- **Browser verification:** Full Web guest suite passed in desktop Chromium and mobile Chromium. EN/EL route smoke also passed in Firefox and WebKit. Screenshots: `docs/screenshots/phase-15/`; Phase 14 responsive screenshots remain under `docs/screenshots/phase-14/`. Authenticated UI and email delivery were not browser-tested because SMTP still returns 535 and the notification worker has no configured provider.
- **Security verification:** Account-deletion request rows expose only to their owner; client insert/update grants are absent; authenticated RPCs use fixed empty search paths and verify `auth.uid()`. Hosted tests verified anon denial, cross-user isolation and cancellation ownership. No service-role, SMTP or Resend private-key marker appears in `dist`. `npm audit` reports zero issues. Supabase advisors retain 2 intentionally public SECURITY DEFINER directory RPCs, 46 authenticated SECURITY DEFINER RPCs with caller checks, and the pre-existing public `pg_net` extension warning. The health advisor continues to flag the notification worker: 5/5 recent requests return 503 because a mail provider key/from address/app URL are missing.
- **Remaining issues:** Add valid Supabase Auth SMTP and Resend provider configuration to verify signup, authenticated workflows and real email. Add the support operation that reviews and completes deletion requests, then document retention and legal review in Phase 18. The QA matrix's true concurrent two-approval/waitlist stress was not run; existing hosted tests exercise locking/oversubscription rules sequentially. Measure Phase 14's mobile performance on the deployed host; the local preview does not compress assets.
- **Next:** Phase 16 — Production-like Web preview deployment; continuing per the user's instruction.

### 2026-11-12 — Phase 16: Production-like Web preview deployment

- **Status:** PARTIAL — exported SSR web app, local preview, security headers, deep links and legal placeholders pass. No shareable hosted URL or hosted auth allowlist was created because EAS CLI reports `Not logged in` and Vercel CLI reports `Logged out`; no deployment was placed on a temporary account. The real email provider remains unconfigured.
- **Summary:** Selected Expo Hosting because it supports this app's Expo Router `web.output: server` SSR output. Added an `npm run preview:web` local production-preview command, conservative HTML/API headers (`X-Frame-Options: DENY`, `nosniff`, strict referrer policy, no-store, no camera/microphone/geolocation), explicit no-store policies for protected deep-link pages, and EN/EL Privacy and Terms placeholder routes linked from the landing footer. Both legal pages clearly state pending qualified Cyprus/EU review; no analytics SDK is present. Added `docs/WEB_PREVIEW_SMOKE.md` with owner sign-in, staging environment, deployment, redirect allowlist, mail-secret, HTTPS/header, deep-link and release checks.
- **Deployment guidance:** Expo's [server-rendering guide](https://docs.expo.dev/router/web/server-rendering/) says SSR needs a compatible server adapter and documents Expo Hosting; [server headers](https://docs.expo.dev/router/web/server-headers/) documents the app-config header settings and that these apply to server responses; [Expo Hosting's default headers](https://docs.expo.dev/eas/hosting/reference/responses-and-headers/) states it adds HSTS. The `preview` Supabase environment must supply only the publishable URL/key in the client; the runbook keeps service-role, SMTP and Resend credentials out of Expo Hosting.
- **Changed files:** `app.json`, `package.json`, `src/app/index.tsx`, `src/app/privacy.tsx`, `src/app/terms.tsx`, `src/components/legal/LegalPlaceholder.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, `docs/WEB_PREVIEW_SMOKE.md`, generated screenshots under `docs/screenshots/phase-16/`, and this log.
- **Checks:** `npm run lint` PASS; `npm run typecheck` PASS; `npm run test:run` PASS (7 files / 25 tests); `npm run format:check` PASS; `npx expo-doctor` PASS (20/20); `npm audit` PASS (0 vulnerabilities); `npm run build:web` PASS; `npm run test:e2e -- --workers=1` PASS (50 passed / 8 intentionally skipped). The phase-specific legal/headers E2E confirms English/Greek pages, 320/375/1440 widths, and `DENY`, `nosniff`, strict referrer and `no-store` headers.
- **Browser verification:** Local production server opened by Playwright. Full guest route suite passed at desktop and mobile widths, and cross-engine routes pass in Chromium, Firefox and WebKit. Screenshots: `docs/screenshots/phase-16/`. Hosted/private-browser verification is not possible until Expo Hosting is authenticated and deployed.
- **Security verification:** Protected pages send `Cache-Control: no-store`; HTML replies send `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin`. Expo Hosting is documented to enforce HSTS. Client build contains no private service-role/SMTP/Resend key markers. The visible policy pages state they are drafts pending legal review; no compliance claim is made.
- **Remaining issues:** Owner must sign in to Expo, link the EAS project, create/configure the preview subdomain and preview environment, deploy and then add its URL to Supabase Auth's allowlist. Configure Auth SMTP plus Resend secrets and confirm real delivery. The preview URL/OTP/match across two hosted browsers has not been tested. Legal policy text and the account-deletion support process remain pending review/operations.
- **Next:** Phase 17 — Android/iOS readiness and native smoke; continuing per the user's instruction.

### 2026-11-12 — Phase 17: Android/iOS readiness and native smoke

- **Status:** PARTIAL — an arm64 debug APK now builds and verifies, but device smoke and iOS remain untested. Full-ABI Android build remains blocked by a 261-character generated path for `armeabi-v7a`.
- **Summary:** Installed a portable local Temurin JDK 17 without machine-wide PATH/JAVA_HOME changes. Expo prebuild succeeded. Rebuilt from a physically short copy at `C:\a`; `gradlew assembleDebug -PreactNativeArchitectures=arm64-v8a` succeeded, producing `android/app/build/outputs/apk/debug/app-debug.apk` (86 MB), copied into the ignored generated Android tree in the workspace. `aapt` verified package `com.anonymous.onemore`, min SDK 24 and target SDK 36; `apksigner verify` passed with the local debug signature. A full-ABI attempt reached `armeabi-v7a` then failed because the generated path measured 261 characters. Replace the temporary package identifier and use a release signing setup before distribution.
- **Changed files:** `docs/NATIVE_SMOKE.md` and this log. Expo's generated `android/` folder is ignored by Git. No native application code changed.
- **Checks:** `npm ci` in the short copy PASS (836 packages, 0 vulnerabilities); `npx expo prebuild --platform android --clean --no-install` PASS; full-ABI `assembleDebug` FAIL at `armeabi-v7a` (exit 1, 261-character generated path); `assembleDebug -PreactNativeArchitectures=arm64-v8a` PASS (exit 0); `aapt dump badging` PASS; `apksigner verify --verbose` PASS; `adb devices -l` shows no device. Shared source gates and full Web E2E were rerun in Phase 18. `git diff --check` PASS, with line-ending warnings only.
- **Browser verification:** Native screens were not available to inspect. Browser behavior is covered by the successful Phase 16 Playwright suite; no authenticated OTP flow could be performed because SMTP returns 535. Device screenshots: none.
- **Security verification:** No Android permission, signing identity or release ID was added. The debug signing configuration is Expo's generated local debug-only configuration. No private key was moved into client config. Native push remains unconfigured.
- **Remaining issues:** Install the debug APK on a connected Android device/emulator and run [`NATIVE_SMOKE.md`](NATIVE_SMOKE.md). Full-ABI APK still needs a shorter generated path or compatible long-path support. Build/test iOS on macOS/Xcode. Fix Auth SMTP before OTP device coverage.
- **Next:** Phase 18 — Beta sign-off and operational documentation; continuing per the user's instruction.

### 2026-11-12 — Phase 18: Beta sign-off and operational documentation

- **Status:** PARTIAL — README, schema diagram, support and operations runbook, backup/restore expectations, mail setup/rate-limit guidance, venue-booking boundaries, incident procedure, known issues and Phase 2 backlog are documented. Full beta sign-off is not achieved because hosted authenticated acceptance, real email delivery, deployment, legal approval and device smoke remain blocked.
- **Summary:** Replaced the starter README with reproducible Web/Supabase setup, commands, safety rules and readiness disclosure. Added a Mermaid schema overview consistent with the migrations, a native build/device smoke checklist, and an operations runbook covering owner support, account-deletion request handling, SMTP vs Resend configuration, monitoring, backup and restore, manual venue status and incident handling. Added official Supabase backup/CLI links and explicitly states that the actual plan/backup retention/PITR status must be checked in the Dashboard and no paid add-on was purchased. No support email, restore rehearsal, legal copy or external monitoring service was invented.
- **Changed files:** `README.md`, `docs/SCHEMA_OVERVIEW.md`, `docs/NATIVE_SMOKE.md`, `docs/OPERATIONS_RUNBOOK.md`, and this log.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests); `npm run format:check` PASS; `npx prettier --check README.md docs/SCHEMA_OVERVIEW.md docs/NATIVE_SMOKE.md docs/OPERATIONS_RUNBOOK.md` PASS; `npx expo-doctor` PASS (20/20); `npm audit` PASS (0 vulnerabilities); `npm run build:web` PASS; `npm run test:e2e -- --workers=1` PASS (50 passed / 8 expected skips); `git diff --check` PASS (line-ending warnings only). `npm run dev:web -- --port 8095 --clear --no-dev --minify` started and served pages; it was stopped intentionally with Ctrl+C after browser inspection.
- **Browser verification:** Playwright full suite passed on desktop Chromium, mobile Chromium and cross-engine smoke in Firefox and WebKit. Direct `dev:web` check opened the landing page at 375×812 and 1440×900, verified `h1`/document title, `scrollWidth === viewport width` on both widths, and zero browser console errors/warnings. No new screenshot was captured for the docs-only Phase 18.
- **Security verification:** Docs consistently confine client config to Supabase publishable URL/key, keep service-role/SMTP/Resend credentials server-side, warn against PII/token logging, and mark Terms/Privacy drafts pending legal review. The account-deletion request does not claim to erase data. No database migration, production secret, role, project billing or account setting was changed in this phase.
- **Acceptance walkthrough:** Public guest route, localization, responsive layout and auth error toasts are browser tested. Sign-up → email OTP → authenticated match/team challenge cannot be completed because the hosted SMTP returns 535 and the notification worker lacks provider secrets (503). No hosted HTTPS preview exists. An arm64 Android debug APK is built and signature-verified, but not installed or smoke-tested; full ABI build is blocked by Windows path length. iOS is not tested on Windows. Therefore Web local readiness is testable but beta/production readiness is **not approved**.
- **Remaining issues:** Fix SMTP; configure verified Resend sender and the worker's `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `APP_BASE_URL`; authenticate and deploy the Expo Hosting preview; add its HTTPS URL to Auth redirects; run two-user hosted acceptance; obtain legal review and a real support contact; confirm plan/backup retention and rehearse restore; measure Phase 14 mobile performance on the deployed host; install the arm64 Android debug APK on a device, build/test iOS on macOS, and exercise true concurrent-load tests.
- **Next:** Phase plan complete at 18. Beta sign-off remains pending the listed external and device gates; Phase 2 backlog is documented but not started.

### 2026-11-12 — Phase 03 OTP gate continuation

- **Status:** PARTIAL / BLOCKED — local auth UI and mocked response scenarios pass, but hosted six-digit signup OTP still cannot be delivered or verified.
- **Summary:** Replaced the hosted confirmation body with a simple bilingual OTP template using `{{ .Token }}` and confirmed the dashboard preview renders it. The existing SMTP configuration was unchanged; saved fields still use the Resend host and port, but a live Auth log records `535 Authentication credentials invalid`. No new auth user was created. The current masked SMTP password was never read or copied. A fallback-to-built-in-SMTP change was not saved because Supabase warned it resets custom templates and returns email quota to two per hour.
- **Changed files:** `docs/IMPLEMENTATION_LOG.md` only.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run build:web` PASS (exit 0); `npm run test:e2e -- --workers=1 e2e/phase-03-auth.spec.ts` PASS (12 tests, desktop + mobile, exit 0). Expo Web dev server started on port 8096 and served `/sign-up`; Metro recovered from an unreadable cache by doing a full crawl. No source-code changes were made, so no format check was needed.
- **Browser verification:** In the local app, `/sign-up` rendered at desktop size; EN→EL language switching and theme switching both showed saved-preference toasts. Auth E2E covered signup validation, wrong-password and existing-account toasts, a failed-save toast, signed-out route guard, and dark/light responsive views on desktop and mobile. These tests mock auth responses and do not prove live OTP delivery. Screenshot files from the E2E auth suite remain under `docs/screenshots/phase-03/`; the hosted signup OTP/inbox path remains unverified.
- **Security verification:** No SMTP/API secret was displayed, read, copied, or placed in the client. The bilingual OTP template was the only hosted Auth setting changed; SMTP credentials and the provider toggle were not changed, and the hosted user count remains zero.
- **Remaining issue:** Supabase Auth cannot authenticate to the configured SMTP provider. The dashboard requires a valid Resend API key in the SMTP password field; that credential must be entered and saved by the user. After that, verify a real six-digit inbox code, invalid code rejection, login/logout/refresh and reset flow in the browser, then re-run affected authenticated acceptance across later phases. No phase is upgraded to PASS by mocked tests.
- **Next:** Resume Phase 03 OTP verification after the user enters and saves the valid SMTP credential in the open Supabase tab; then re-run signed-in acceptance for dependent phases 04–16. Phase 03 remains PARTIAL.

### 2026-11-12 — Phase 17 continuation: short-path Android build

- **Status:** PARTIAL — produced and verified an arm64 debug APK; full-ABI build, device smoke, iOS, and native OTP remain unverified.
- **Summary:** A physical checkout and dependency tree at `C:\a` reduced generated React Native paths enough for `arm64-v8a`. Limiting `reactNativeArchitectures` to arm64 avoids the remaining 261-character `armeabi-v7a` path. The debug APK is copied to `android/app/build/outputs/apk/debug/app-debug.apk` in the workspace's ignored generated Android tree. Its package ID remains the temporary `com.anonymous.onemore`; it is not a release build.
- **Changed files/artifacts:** `docs/NATIVE_SMOKE.md`, `docs/IMPLEMENTATION_LOG.md`, and generated ignored APK at `android/app/build/outputs/apk/debug/app-debug.apk` (86 MB). Source application code is unchanged.
- **Checks:** `npm ci` — PASS (836 packages, 0 vulnerabilities); `npx expo prebuild --platform android --clean --no-install` — PASS; `gradlew assembleDebug` full ABI — FAIL at `armeabi-v7a` (exit 1, path length 261); `gradlew assembleDebug -PreactNativeArchitectures=arm64-v8a` — PASS (exit 0); `aapt dump badging` — PASS (SDK 24–36); `apksigner verify --verbose` — PASS (debug signature); `adb devices -l` — no connected device.
- **Browser verification:** No native device/emulator was available, so Android UI was not inspected. Web behavior remains covered by Phase 03 and Phase 18 browser suites. No native screenshots.
- **Security verification:** Build used the existing `EXPO_PUBLIC_SUPABASE_URL` and publishable client key only; no server key was copied to the build copy. Local `JAVA_HOME`, `ANDROID_HOME`, and `ANDROID_SDK_ROOT` were set for build processes only; no machine-wide setting changed.
- **Remaining issues:** Connect an Android test device or configure an emulator to run the native checklist. Build iOS on macOS/Xcode. Configure the real application ID before release. Resolve SMTP/API credentials to test OTP.
- **Next:** Phase 03 OTP remains blocked pending owner-entered SMTP credential; afterward rerun authenticated acceptance across dependent phases. Beta sign-off remains PARTIAL.

### 2026-11-12 — Phase 14 continuation: landing-page CLS correction

- **Phase target:** Reproduce the landing-page cumulative layout shift in a real browser, fix the initial layout jump, and add a regression guard before continuing the remaining phase work.
- **Summary:** The shift was caused by the landing hero, copy and match preview receiving their layout dimensions only after React hydration. The critical inline styles in `src/app/+html.tsx` now reserve those dimensions before hydration and match the responsive rules in `src/global.css`. Added a Playwright `PerformanceObserver` regression asserting CLS below 0.1 at 1440×900, 768×1024 and 375×812.
- **Changed files:** `src/app/+html.tsx`, `src/global.css`, `e2e/phase-14-quality.spec.ts`, `docs/reports/phase-14/lighthouse-desktop-fixed.report.json`, `docs/reports/phase-14/lighthouse-mobile-fixed.report.json`, `docs/reports/phase-14/lighthouse-mobile-unthrottled-fixed.report.json`, and this log. Existing responsive screenshots were refreshed under `docs/screenshots/phase-14/`.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run build:web` PASS (exit 0); `npm run test:e2e -- --workers=1 e2e/phase-14-quality.spec.ts` PASS (6 passed, 6 intentionally skipped for duplicate mobile-project runs, exit 0). The CLS E2E passed its <0.1 threshold at all three viewports. `npx --yes lighthouse@12` on the production export, served at `localhost:8097`, produced desktop/mobile provided-mode scores 100/100/100 with CLS 0 in both; simulated mobile was performance 53, CLS 0, LCP 14.18s. Formatter check PASS; `git diff --check` PASS (line-ending warnings only).
- **Browser verification:** Real Chromium completed the Phase 14 screen/accessibility matrix: 8 routes at 375, 768 and 1440px in EN/EL × dark/light, plus 320px narrow layout. The CLS observer passed at desktop, tablet and mobile. The Expo Web dev server on port 8096 and production export preview on port 8097 both served the landing page. Exact screens and matrix screenshots are under `docs/screenshots/phase-14/`; refreshed Lighthouse reports are under `docs/reports/phase-14/`.
- **Security verification:** No auth/provider settings or credentials changed; only layout CSS and browser regression coverage changed.
- **Remaining issues:** Investigate simulated mobile Lighthouse LCP of 14.18s against the provided-mode 101ms result. Phase 03 OTP/SMTP still prevents authenticated live-browser scenarios; Phase 14 remains PARTIAL until this is triaged and dependent authenticated coverage is complete.
- **Next:** Continue the user's requested remaining work through Phase 18; the next outstanding blockers are owner-configured SMTP/provider credentials and production hosting access.

### 2026-11-12 — Phase 17 continuation: full-ABI path workaround

- **Status:** PARTIAL — the previously built arm64 APK remains verified; the full-ABI build still stops on Windows-generated path length, with no device available for install smoke.
- **Summary:** Tested a temporary drive mapping and a reversible short `node_modules` junction against an identical lockfile. Gradle canonicalized the mapped project path; the junction changed Expo composite-build paths and the Expo Gradle plugin could not resolve. Restored the original `C:\a\node_modules` dependency tree from its preserved backup. The already verified arm64 APK and the main repository were not modified by these failed build attempts.
- **Checks:** `gradlew assembleDebug` on the original short checkout — FAIL (exit 1, `armeabi-v7a` generated path length 261, from the earlier recorded run); `gradlew assembleDebug -PreactNativeArchitectures=arm64-v8a` — PASS (exit 0, recorded above); full-ABI retry through mapped drive — FAIL (exit 1, Expo autolinking process could not run from the virtual drive); full-ABI retry through junction — FAIL (exit 1, `expo-module-gradle-plugin` not found after Gradle resolved the dependency junction); dependency tree restored and Expo package presence verified. No persistent PATH/JAVA_HOME or machine settings changed.
- **Browser verification:** Not applicable to native build attempts; no Android device/emulator is connected and no native screen was opened.
- **Security verification:** Temporary build used local public client configuration only; no credentials were read or altered.
- **Remaining issues:** Install the arm64 debug APK on a device/emulator, resolve the Windows full-ABI build path or run it on a supported environment, and build/test iOS on macOS/Xcode.
- **Next:** Continue Phase 18 beta-readiness work; external email, hosting, legal and device gates remain unverified.

### 2026-11-12 — Phase 03 OTP diagnosis: Resend SMTP username

- **Status:** PARTIAL / awaiting owner input — the current OTP test remains blocked; no auth user or successful email delivery is recorded.
- **Finding:** The user-provided screenshot of the other project's Resend SMTP setup displayed a Gmail address as the username. Resend's official SMTP instructions specify the literal username `resend` and an API key as the password ([Resend SMTP setup](https://resend.com/changelog/smtp-service)). That mismatch is a likely cause of the earlier `535 Authentication credentials invalid`, though the API key's validity and sender authorization are still unverified. The active ONE MORE Supabase page still shows a hidden stored password; it was not viewed or changed. No SMTP settings were changed in this continuation.
- **External state check:** Supabase project `ejlyaerurkjgsylrsthl` reports `ACTIVE_HEALTHY`; its current health advisor returns no lints. This does not prove Auth SMTP delivery.
- **Checks:** Read-only Supabase project/advisor state — PASS; Resend's published SMTP credential format checked against its official documentation. Full Web E2E rerun `npm run test:e2e -- --workers=1` — PASS (51 passed, 9 intentional project skips, exit 0), including mocked auth responses and the Phase 14 CLS gate. OTP resend/inbox verification — NOT RUN because the SMTP username change requires user entry and save in the open dashboard.
- **Browser verification:** The active Supabase SMTP dashboard is open in the user's Chrome window. The Resend username field must be changed to `resend` by the user; leave the hidden password untouched, save, then report back so live OTP delivery can be retried.
- **Security verification:** No credential value was read, copied, transmitted or changed. No Auth provider setting was saved.
- **Remaining issues:** Have the user set the SMTP Username to `resend` and save; then re-test OTP delivery and code verification. If 535 persists, a valid Resend API key and authorized sender will need owner verification.
- **Next:** Re-run Phase 03 live OTP immediately after the owner saves the username. Continue authenticated acceptance in dependent phases only after a real OTP session is available.

### 2026-11-12 — Phase 14 continuation: route splitting and initial title

- **Status:** PARTIAL — browser matrix and regression checks pass; production hosting remains unmeasured, and the SMTP gate still blocks authenticated acceptance.
- **Summary:** Enabled Expo Router async routes on Web only (`asyncRoutes.web: true`), keeping native production behavior unchanged. Added a static initial document title and a Phase 14 assertion that all reviewed routes have a non-empty title. The production export now emits route chunks; Lighthouse's entry JavaScript fell from 1.73MB to 1.12MB. Reproduced that the local `expo serve` preview does not set `Content-Encoding`, explaining the slow simulated-network LCP result on the uncompressed export; this needs verification on the deployed host.
- **Changed files:** `app.json`, `src/app/+html.tsx`, `e2e/phase-14-quality.spec.ts`, `docs/reports/phase-14/lighthouse-desktop-final.report.json`, `docs/reports/phase-14/lighthouse-mobile-final.report.json`, `docs/reports/phase-14/lighthouse-mobile-provided-final.report.json`, `docs/IMPLEMENTATION_LOG.md`.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run build:web` PASS (exit 0); full Web suite after route splitting PASS (51 passed, 9 intentional skips, exit 0); post-title Phase 14 suite PASS (6 passed, 6 intentional mobile-project skips, exit 0); `npx prettier --check` and `git diff --check` PASS (CRLF warnings only). Current Lighthouse provided-mode: desktop 98/100/100, CLS 0.0913, LCP 331ms; mobile 100/100/100, CLS 0, LCP 109ms. Simulated mobile: 54 performance, CLS 0, LCP 14.149s, with no console errors. Local JS response was 1,120,955 bytes with no content encoding.
- **Browser verification:** Playwright passed the 8-route EN/EL × dark/light matrix at 375/768/1440px plus 320px layout; production preview `/` at 375×812 rendered the static document title and hero, `scrollWidth` stayed 375, and no layout shifts or console errors were observed. Lighthouse fresh restart reports zero console errors. Its one browser warning is a deprecated Performance API entry type from the measurement tooling.
- **Security verification:** Async splitting is web-only; no credentials, Auth settings, database policies or secrets changed.
- **Remaining issues:** Deploy an HTTPS Expo Hosting preview and measure compressed/real-host mobile performance; verify authenticated Web acceptance after SMTP works. Phase 14 and overall beta readiness remain PARTIAL.
- **Next:** Resume Phase 03 live OTP after the owner updates the SMTP username in Supabase; then rerun authenticated acceptance through dependent phases.

### 2026-11-12 — Phase 03 follow-up: Auth configuration reloaded

- **Status:** PARTIAL — no live signup or six-digit OTP has been verified after the latest Auth configuration reload.
- **Summary:** Supabase Auth logs show a configuration reload within the last two hours. This confirms the Auth service restarted with some updated configuration, but does not identify which setting changed or prove mail delivery. The SMTP page still has custom SMTP enabled with `smtp.resend.com:465`; the dashboard redacts sender address, username and stored password. The Save button is disabled. No SMTP values were changed during this check.
- **Checks:** Read-only Auth log query — 4 service events, including one configuration reload and no `535` SMTP error in the observed two-hour window; Auth audit log — no events in that window; hosted `auth.users` count — 0. These results do not prove a successful email was delivered. No signup was submitted and no OTP was sent in this check.
- **Browser verification:** Supabase Auth > Emails > SMTP Settings was inspected. User-specific sender and credential values were redacted by the dashboard accessibility layer.
- **Security verification:** Did not reveal, read, copy, replace, or transmit the stored SMTP password or any API key. Did not create an Auth user or change provider settings.
- **Remaining issues:** A real test signup still needs an email-delivery check and code verification. The current app signup flow also requires a password for the test account; no new authentication credential was entered. Phase 03 and authenticated acceptance in dependent phases remain PARTIAL.
- **Next:** Continue deployment-independent checks and publish completed source changes; resume live OTP verification after a test-account credential is entered by the owner and SMTP delivery can be confirmed.

### 2026-11-12 — Phase 16/18 continuation: source push and hosted gates

- **Status:** PARTIAL — source is pushed to the private GitHub repository; hosted preview and remote CI remain unverified.
- **Summary:** Committed the completed phase work and implementation log as `1bc1aeb` and pushed it to `hasan-99/one-more` on `main`. Verified the remote branch points to the same commit. GitHub reports the repository is private and Pages is disabled; its Actions feature and the CI workflow are enabled. The push-triggered run is associated with a deleted `BuildFailed` workflow and ends immediately with `startup_failure`, zero jobs and no logs. Added a manual dispatch to the active CI workflow (`415825331`); that run also fails before creating jobs, so the cause is not established. The repository was not made public. Expo Hosting requires EAS CLI; `npx --yes eas-cli whoami` runs but reports `Not logged in`, `eas.json` is absent, and the Expo app config has no owner/project ID. No authenticated EAS deployment or Vercel deployment was attempted.
- **Checks:** `git push origin main` — PASS; remote SHA verification — PASS; candidate-secret scan across changed source/docs — 0 matches; `git diff --cached --check` — PASS; implementation log Prettier check — PASS. Previously recorded local lint, typecheck, unit, export and Web E2E checks remain PASS for the code in this commit. Both automatic and manual GitHub Actions runs — FAIL before job creation (`startup_failure`); no runner logs available. `npx --yes eas-cli whoami` — `Not logged in`.
- **Browser verification:** Local Web routes and responsive browser checks are recorded in the Phase 14 entry. No hosted URL exists to verify. Authenticated live-browser acceptance remains blocked by Phase 03 SMTP/test-account setup.
- **Security verification:** Repository remains private; no visibility or access settings changed. No credential values were read or committed; temporary `.playwright-mcp/` artifacts were excluded.
- **Remaining issues:** Diagnose why GitHub Actions cannot start; obtain a configured staging host; finish SMTP delivery and authenticated acceptance; complete legal, backup/restore, native device and load-test gates already listed in Phase 18.
- **Next:** Continue on independent local checks; retry hosted CI/deploy and authenticated acceptance only when their external gates are available.

### 2026-11-12 — Phase 03/14/15/16/17 continuation: rerun gates and inspect hosted failures

- **Status:** PARTIAL — local Web and regression gates pass; real OTP, remote CI, hosted preview, and native device gates remain incomplete.
- **Summary:** Added `workflow_dispatch` to the active CI workflow and launched it directly to separate the current workflow from the deleted `BuildFailed` workflow that owned prior push failures. The manual run also ended with `startup_failure` before creating any jobs; no job logs exist, so the cause is not established. Re-ran local release and browser checks. During screenshot review, found that Phase 14 matrix screenshots could be captured while Explore was still loading. Updated Phase 05 and 14 browser checks to wait for match loading to finish before recording screenshots; the refreshed screenshots now show the resolved honest empty state.
- **Changed files:** `.github/workflows/ci.yml`, `e2e/phase-05-discovery.spec.ts`, `e2e/phase-14-quality.spec.ts`, refreshed Explore screenshots under `docs/screenshots/phase-05/` and `docs/screenshots/phase-14/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files, 25 tests); `npm run build:web` — PASS; `npm run test:e2e -- --workers=1` — PASS (51 passed, 9 intentional skips); targeted `npm run test:e2e -- --workers=1 e2e/phase-05-discovery.spec.ts e2e/phase-14-quality.spec.ts` after the screenshot-wait change — PASS (12 passed, 6 intentional skips); Prettier and `git diff --check` — PASS. GitHub manual dispatch on the active CI workflow — FAIL before job creation (`startup_failure`, 0 jobs, no logs). Supabase read-only state — project `ACTIVE_HEALTHY`, 0 Auth users, two prior SMTP `535` events at 13:42 and 13:53 before the later Auth configuration reload at 19:37; no delivery test was sent after that reload. `adb` is not installed and Java is not on PATH in the current environment; the prior verified arm64 APK remains available.
- **Browser verification:** Playwright exercised Web with Chromium at mobile and desktop sizes, plus Firefox and WebKit cross-browser smoke. Phase 14 screenshots were refreshed after async Explore queries resolved; visual review confirms the localized empty results state appears rather than a transient loading state. The Supabase dashboard has no direct SMTP test-send control on the inspected SMTP/template pages. No hosted URL or authenticated OTP session was available.
- **Security verification:** No SMTP/API credentials were revealed, replaced or transmitted; no test Auth account was created. The signup form requires a password, and computer-use policy requires owner handoff before entering a new authentication credential. Repository remains private; no access or visibility settings were changed.
- **Remaining issues:** The owner must enter a usable test-account password in the signup flow and verify the Resend SMTP password if the prior `535` still applies, then live code receipt and verification must be completed. GitHub Actions startup failure needs GitHub-side diagnosis; EAS/hosting setup, native device smoke, and Phase 18 legal/backup/load gates remain outstanding.
- **Next:** Resume real OTP delivery and authenticated acceptance after the owner handles the credential entry; continue other hosting/native/beta gates as their external capabilities become available.

### 2026-11-12 — Phase 03 implementation continuation: OTP resend cooldown

- **Status:** PARTIAL — signup, verification UI and retry behavior are covered in Web with mocked provider responses; real inbox delivery and code confirmation remain unverified.
- **Summary:** Added a localized 60-second resend cooldown immediately after signup, after a successful resend, and after Supabase reports its email-send rate limit. The expiration is carried through the signup-to-verification route so the button stays disabled after navigation; repeated requests remain protected by Supabase server limits. Added explicit browser coverage for invalid/expired OTP rejection without session creation, signup navigation into verification, successful resend and cooldown, and provider rate-limit feedback. This matches Supabase's documented default signup-confirmation and passwordless-send window; the project dashboard remains authoritative if customized ([Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits)).
- **Changed files:** `src/app/(auth)/sign-up.tsx`, `src/app/(auth)/verify-email.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-03-auth.spec.ts`, `docs/OPERATIONS_RUNBOOK.md`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files, 25 tests); `npm run build:web` — PASS; `npm run test:e2e -- --workers=1 e2e/phase-03-auth.spec.ts` — PASS (20 passed across desktop and mobile Chromium); full `npm run test:e2e -- --workers=1` on the current source — PASS (59 passed, 9 intentional skips); Prettier — PASS. The Phase 05/14 screenshot settling changes also passed their targeted suite (12 passed, 6 intentional skips).
- **Browser verification:** Real Playwright Web browsers exercised desktop and mobile Chromium. Signup navigation, expired code, resend delay, resend success and 429 rate-limit response passed. No email was sent by these mocked tests.
- **Security verification:** Test requests used invalid example addresses and intercepted requests. No Supabase password/API key was read, changed or transmitted; no live Auth user was created.
- **Remaining issues:** The hosted SMTP configuration has prior `535` failures. A live test still needs the owner to enter a test-account password and confirm the saved Resend SMTP password is valid, then verify real code receipt and acceptance. This phase is not PASS until that occurs.
- **Next:** Complete live OTP after owner credential entry, then continue authenticated two-user acceptance through the dependent phases.

### 2026-11-12 — Phase 03 implementation continuation: OTP session routing

- **Status:** PARTIAL — the mocked signup verification flow now routes an authenticated OTP session into profile onboarding; real provider email delivery and live code acceptance remain unverified.
- **Summary:** Fixed the successful signup OTP path. Supabase `verifyOtp` can return an authenticated session; the verification screen now refreshes the auth context and proceeds directly to `/onboarding` when a session is present, while preserving the sign-in fallback for providers that return no session. Updated the EN/EL success toast and added browser coverage using a mocked Supabase verification response and profile APIs.
- **Changed files:** `src/app/(auth)/verify-email.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-03-auth.spec.ts`, and this log.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 25 tests, exit 0); `npm run build:web` PASS (exit 0); targeted `npx playwright test e2e/phase-03-auth.spec.ts` PASS (22 passed across desktop and mobile Chromium); full `npm run test:e2e -- --workers=1` PASS (61 passed, 9 intentional skips, exit 0); `npm run format:check` PASS (exit 0); `git diff --check` PASS. `npm run dev:web -- --port 8081` started and served the app. The live app remains running at localhost:8081.
- **Browser verification:** Playwright verified the success-session redirect and onboarding heading on desktop and mobile Chromium. The local dev homepage was opened at 1440×900; title and main landing content rendered and browser console had 0 errors. Full E2E also covered Firefox and WebKit public navigation; mobile-only quality matrix cases were intentionally skipped by project configuration.
- **Security verification:** All Auth test requests were intercepted and used an `example.invalid` address. No real email was sent, no live Auth user was created, and no SMTP password/API key was read or changed.
- **Remaining issues:** Live OTP remains pending SMTP delivery and owner-entered test-account credentials. Hosted CI still fails before job creation, Expo Hosting has no authenticated EAS setup, and native device / Phase 18 operational gates remain outstanding as recorded above.
- **Next:** Continue local phase work and retry live OTP/hosting gates when the required external credentials and service access are available.

- **Remote CI follow-up:** The push of `40ff7d277d3b80f92473058f6164ca369c6c2d2a` triggered run `43315015192`, which again ended as `startup_failure` with 0 jobs. GitHub Actions exposes no job steps or runner logs, so the failure source is still undiagnosed. Local workflow structure remains valid on inspection; no speculative workflow edits were made.

### 2026-11-13 — Phase 12/18 follow-up: notification worker health

- **Status:** PARTIAL — the scheduled mail worker is deployed but its latest production health check is failing; email delivery is not verified.
- **Summary:** The Supabase health advisor reports the `notification-outbox-worker` returned HTTP 5xx for all 5 requests in the two observed five-minute windows. Read-only logs show periodic `pg_net` POST calls returning 503 and an invalid authorization-key diagnostic. The deployed handler returns 503 when its mail-provider or app-base-url settings are absent; logs do not expose the response body or identify which check failed, so the precise runtime cause is not claimed. Did not read or change secret values, alter the cron schedule, or send email.
- **Checks:** Supabase project status — `ACTIVE_HEALTHY`; security advisor reports public-schema `pg_net` plus existing `SECURITY DEFINER` RPC warnings (to be reviewed against the intentional RPC access model); health advisor reports one high-error-rate worker finding. Read-only logs for 2026-11-12 21:45–22:00 UTC show repeated worker 503 responses, initiated by `pg_net`, and invalid authorization diagnostics. No production configuration was changed.
- **Browser verification:** No new browser flow was run for this diagnosis; Phase 03 Web verification remains recorded above.
- **Security verification:** No credentials or secret values were read, exposed, or changed. The cron job and database state were left unchanged.
- **Remaining issues:** Verify the worker token passed from Vault and confirm the required Edge Function settings (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `APP_BASE_URL`) are configured, then run a controlled delivery smoke and confirm the advisor clears. Live Auth OTP, hosted Web, native device, legal and restore/load gates also remain open.
- **Next:** Resume worker delivery verification after authorized secret configuration; continue remaining release gates without marking email delivery or beta readiness PASS.
- **Exact worker response confirmation:** A read-only query of `net._http_response` at 2026-11-12 22:02 UTC found the latest ten worker responses all returned `{"error":"mail_provider_not_configured"}`. This confirms the worker reaches its own configuration guard; it does not identify which of the three settings is missing. No email was delivered by these calls.

### 2026-11-13 — Phase 18 backup access check

- **Status:** PARTIAL — backup expectations are documented, but no off-site database dump or restore rehearsal could be executed.
- **Summary:** Supabase organization inspection confirms the project is on the Free plan. Current official guidance says Free projects do not receive automatic daily backups and recommends regular CLI exports kept off-site ([Supabase backup guide](https://supabase.com/docs/guides/platform/backups), [Free-plan backup FAQ](https://supabase.com/kb/faqs/platform/free-plan-backups)). Supabase CLI 3.1.0 is available through `npx`; `supabase db dump --help` confirmed remote dump options. `supabase projects list` returned `Invalid access token`, so this machine cannot link or dump the remote project. No plan upgrade, DB password entry, backup, or restore was attempted.
- **Checks:** Supabase org plan — `free`; CLI help — PASS; CLI project access — FAIL (`Invalid access token`); no data or schema changes.
- **Browser verification:** Not applicable to a database backup access check; no browser backup/restore was performed.
- **Security verification:** Did not retrieve credentials or dump personal data. Kept all data and plan settings unchanged.
- **Remaining issues:** Authenticate the Supabase CLI using the owner's account, link the correct project, obtain the database password through the secure dashboard flow, export schema/data off-repo with encryption, and schedule a restore rehearsal before beta. Free plan has no automatic daily backups.
- **Next:** Perform the documented remote backup and restore rehearsal after secure CLI authentication; overall Phase 18 remains PARTIAL.

### 2026-11-13 — Phase 03 follow-up: align email OTP length

- **Status:** PARTIAL — the app now accepts the deployed eight-digit email OTP; live email delivery and end-to-end confirmation remain unverified.
- **Summary:** Compared the deployed Supabase Auth configuration with the local app and found the remote email OTP length is 8 while the verification screen accepted only 6. Added a shared `emailOtpLength` constant, aligned the verification input/button and local Supabase email configuration to 8, replaced the numeric length in the EN/EL accessible labels, and updated Playwright coverage to assert that 7 digits cannot submit and 8 digits can. Supabase CLI login is now authenticated through the owner’s signed-in browser device flow. Read-only config inspection confirmed ONE MORE custom SMTP is enabled (`smtp.resend.com`, port 465, sender `onboarding@resend.dev`, user `resend`). The SMTP password is intentionally not returned by config pull. The Resend account page requires sign-in, and neither project exposes a `RESEND_API_KEY` Edge Function secret; no email was sent and no test user was created.
- **Changed files:** `src/features/auth/auth-validation.ts`, `src/app/(auth)/verify-email.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `supabase/config.toml`, `e2e/phase-03-auth.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files, 25 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-03-auth.spec.ts` — PASS (22 desktop/mobile Chromium tests); `npm run format:check` — PASS; Prettier check on the E2E file — PASS after formatting; `git diff --check` — PASS. `npm run dev:web -- --port 8081` — started successfully.
- **Browser verification:** Playwright opened `http://localhost:8081/verify-email?email=player%40example.invalid`; 7 digits kept Verify disabled, 8 digits enabled it, and browser console showed 0 errors. Supabase dashboard SMTP settings were inspected while signed in. Resend dashboard redirected to its sign-in page; no login was automated. Browser snapshots are transient under `.playwright-mcp/`; no screenshot was saved under `docs/screenshots/`.
- **Security verification:** CLI token and SMTP password were not printed or added to repository files. No project secrets, SMTP settings, Auth users, or production data were changed. The existing `SUPABASE_ACCESS_TOKEN` environment value remains invalid; CLI commands were run with that inherited value removed for the process.
- **Remaining issues:** Perform one real signup/OTP delivery check. Restore `notification-outbox-worker` delivery by configuring the missing `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `APP_BASE_URL`; its deployed 503 guard remains unchanged. Hosted CI, native-device, backup/restore, legal, and load gates remain outstanding as noted above.
- **Next:** Continue Phase 03 live OTP delivery verification, then proceed only after the phase gate is complete.

### 2026-11-13 — Phase 03 live OTP delivery attempt

- **Status:** PARTIAL — the real signup path reaches Supabase, but SMTP authentication is rejected.
- **Summary:** Submitted one live signup from the local web app using the owner's mailbox. Supabase returned HTTP 500 `unexpected_failure` / `Error sending confirmation email`. The matching `auth_logs` entry at 2026-11-13 07:13 UTC reports SMTP `535 "Authentication credentials invalid"`. The target's SMTP settings show Resend host, port 465, and username `resend`; the stored password is not readable through the dashboard or config pull. The local LABBAYK project uses Gmail SMTP and has no Resend Edge Function secret, so it does not supply a usable Resend key. Resend redirects to sign-in. No user was created (`auth.users` remains empty); no credential was retrieved or changed.
- **Checks:** Real signup request — FAIL (HTTP 500); Supabase Auth log — confirms SMTP 535; post-attempt user count — 0; Phase 03 lint/typecheck/unit/E2E/export remain PASS as recorded above.
- **Browser verification:** Local web signup page submitted successfully to the Auth endpoint, but stayed on signup after the provider failure; browser reports one 500 response. No verification email arrived because SMTP rejected authentication.
- **Security verification:** The temporary test password was random and not saved. No stored SMTP password or API key was read, printed, or modified. No test Auth user remains.
- **Remaining issues:** Replace the invalid Resend SMTP credential with a valid credential, set the notification worker secrets, then repeat live signup and verify the OTP in the app.
- **Next:** Continue Phase 03 after the Resend credential is available; do not mark real OTP delivery PASS until the code is received and verified.

### 2026-11-13 — Phase 03 follow-up: collect English name and phone at signup

- **Status:** PARTIAL — signup now collects and persists the English display name and private phone number; real OTP delivery remains blocked by the existing SMTP `535 Authentication credentials invalid` failure.
- **Summary:** Added required signup fields for name in English and phone. English names accept 2–40 Latin letters with spaces, periods, apostrophes or hyphens; phone accepts 7–15 digits with common international formatting. Signup sends trimmed values as Auth metadata; the profile trigger validates and stores them in `profiles.display_name` and `profiles.phone`. Onboarding uses the existing display-name field, prefilled from the profile. Added database constraints and profile-only phone RLS-backed storage. Updated product, database, QA and phase docs.
- **Changed files:** `src/app/(auth)/sign-up.tsx`, `src/components/auth/AuthPage.tsx`, `src/features/auth/auth-service.ts`, `src/features/auth/auth-validation.ts`, `src/features/auth/auth-validation.test.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/lib/database.types.ts`, `e2e/phase-03-auth.spec.ts`, `supabase/migrations/20261113073004_signup_contact_details.sql`, `docs/01_PRODUCT_REQUIREMENTS.md`, `docs/03_ARCHITECTURE_DATABASE.md`, `docs/04_MASTER_EXECUTION_PLAN.md`, `docs/05_QA_TEST_MATRIX.md`, `docs/SCHEMA_OVERVIEW.md`, and signup screenshots in `docs/screenshots/phase-03/`.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 26 tests, exit 0); `npm run build:web` PASS (exit 0); `npx playwright test e2e/phase-03-auth.spec.ts --workers=1` PASS (22 tests across desktop and mobile Chromium, exit 0); `npm run format:check` PASS (exit 0); `git diff --check` PASS (exit 0). `npm run dev:web -- --port 8081` found the existing server already using port 8081; `http://localhost:8081/sign-up` returned HTTP 200.
- **Browser verification:** Desktop and mobile Chromium E2E verified signup fields, validation, metadata submission and onboarding. Manual browser check at `http://localhost:8081/sign-up` confirmed the name and phone fields render; a Greek-script name shows the localized English-letter validation toast and does not submit. Browser console: 0 errors.
- **Database/security verification:** Applied Supabase migration `20261113073004_signup_contact_details`; SQL confirmed `profiles.phone`, both constraints, and the owner-only profile read policy. `anon` has no SELECT privilege on `phone`; authenticated profile access remains limited by `auth.uid() = id` RLS. No public-schema RPC currently references `phone`. The project had zero users/profiles before migration, so no existing data needed backfill. Supabase security advisor still reports its existing public `pg_net` and exposed SECURITY DEFINER RPC warnings; this migration introduced no exposed RPC.
- **Remaining issues:** Real signup/OTP still cannot pass until SMTP credentials are corrected; no email was sent or account created in this check. Existing Supabase advisor findings and unrelated release gates remain as previously logged.
- **Next phase:** Phase 04 — not started; wait for the user's next phase instruction.

### 2026-11-13 — Phase 04 follow-up: English profile names and onboarding save regression

- **Status:** PARTIAL — profile name validation and onboarding saves are verified in local browser tests; the refreshed hosted pgTAP run is waiting for Supabase's explicit hosted-test confirmation.
- **Summary:** Kept profile edits consistent with signup by rejecting non-English display names in EN/EL validation. Extended the verified-signup E2E flow to complete onboarding, save the signup name, Nicosia/Strovolos selection and preferences, and verify the update payloads and success toast on desktop and mobile Chromium. Updated Auth user fixtures in the Phase 03–15 pgTAP files with valid English names and phone metadata required by the new Auth profile trigger. Expanded the Phase 04 SQL suite from 16 to 19 assertions to check signup name/phone persistence and cross-user phone privacy. Refreshed the Phase 14 signup screenshots for the added signup fields.
- **Changed files:** `src/features/profile/profile-validation.ts`, `src/features/profile/profile-validation.test.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-03-auth.spec.ts`, `supabase/tests/phase_03_profiles.test.sql` through `phase_13_match_reminders.test.sql` plus `phase_15_account_deletion.test.sql`, and the 12 signup screenshots under `docs/screenshots/phase-14/`.
- **Checks:** `npm run lint` PASS (exit 0); `npm run typecheck` PASS (exit 0); `npm run test:run` PASS (7 files / 27 tests, exit 0); `npm run format:check` PASS (exit 0); `npm run build:web` PASS (exit 0); `npm run test:e2e -- --workers=1` PASS (61 passed, 9 intentional skips, exit 0); targeted verified-signup/onboarding E2E PASS on desktop and mobile Chromium (2/2); `git diff --check` PASS (exit 0). Local `/sign-up` served HTTP 200 at `localhost:8081`.
- **Browser verification:** Desktop and mobile Chromium completed mocked email verification, saw the signup name prefilled, saved the profile/preferences, and showed the localized success toast. Browser behavior used mocked Auth/PostgREST responses; no live account or email was created.
- **Database/security verification:** Existing Phase 04 hosted RLS test had previously passed 16 assertions. The expanded 19-assertion test was not run: `npx supabase test db --remote=ejlyaerurkjgsylrsthl` returned `HostedMutationConsentRequiredError` and instructed the agent to ask before retrying with `--yes`; nothing was changed by that attempt. Local Docker/Podman is unavailable. The migration already deployed in the prior step enforces English names and phone format; existing owner-only profile RLS remains in place.
- **Remaining issues:** Obtain the requested hosted-test confirmation, then run the expanded pgTAP test. Real Auth verification and live authenticated browser testing remain blocked by SMTP `535` as recorded under Phase 03.
- **Next:** Phase 05 — discovery, already implemented and previously passed its hosted/browser gates; not started in this follow-up.

### 2026-11-13 — Phase 05 regression verification

- **Status:** PARTIAL — local web discovery and responsive browser checks pass. The hosted Phase 05 pgTAP suite was not rerun after the signup-fixture updates because Supabase CLI requires explicit consent for remote pgTAP execution; no remote changes were made by that rejected attempt. The previous Phase 05 hosted run is recorded above (14 assertions in the later regression run).
- **Summary:** Rechecked discovery filters, invalid date/price handling, match deep links and responsive layout against the current source after the Phase 04 signup fixture updates. No product changes were needed.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS (Expo cache deserialization warning recovered through a full crawl); `npm run test:e2e -- --workers=1 e2e/phase-05-discovery.spec.ts` — PASS (6/6 on desktop and mobile Chromium); `npm run dev:web -- --port 8094 --clear` — PASS; HTTP GET `http://localhost:8094/explore` — 200. A first start attempt included unsupported `--no-interactive`; the supported command then started successfully.
- **Browser verification:** Playwright Chromium desktop (1440px) and mobile (375px) verified discovery filters, clearing filters, validation errors, no horizontal overflow and deep-link fallback. Screenshots: `docs/screenshots/phase-05/discovery-{1440,375}.png`.
- **Security verification:** No schema, RLS, or client credential changes in this regression. Existing Phase 05 public-view/RLS assertions remain documented in the earlier hosted test entry; updated remote fixtures still require a fresh consented run.
- **Remaining issues:** Repeat hosted Phase 05 pgTAP after user authorizes the remote test; this is the only Phase 05 gate not revalidated in this turn. Existing SMTP 535 continues to block live authenticated browser verification.
- **Next:** Phase 06 — Match creation/editing and booking tracker; not started in this follow-up.

### 2026-11-13 — Phase 06 regression verification

- **Status:** PARTIAL — the signed-out verified-profile gate passes on desktop and mobile. Authenticated create/edit/save and pitch interaction remain unverified because live OTP email delivery is blocked by SMTP 535.
- **Summary:** Rechecked the current create route after signup profile changes. It correctly redirects signed-out players to sign-in with a return path; no product changes were needed.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- --workers=1 e2e/phase-06-creation.spec.ts` — PASS (2/2 desktop and mobile Chromium); `npm run dev:web -- --port 8094 --clear` — PASS; HTTP GET `/explore` — 200. The prior hosted Phase 06 database run remains recorded above (18 assertions); not rerun in this follow-up.
- **Browser verification:** Chromium at 375×812 and 1440×900 confirmed redirect to `/sign-in?returnTo=%2Fcreate` and no horizontal overflow. Authenticated editor controls are still inaccessible without successful OTP login.
- **Security verification:** No schema or RLS changes in this regression. The previously recorded hosted tests cover RPC ownership, incomplete-profile denial, private booking details and organizer update/cancel authorization.
- **Remaining issues:** Configure working Auth SMTP and verify the authenticated form, pitch selection, create/update/cancel and success/error toast flows.
- **Next:** Phase 07 — Request to join and approval engine; continuing per the user's instruction.

### 2026-11-13 — Phase 07 regression verification

- **Status:** PARTIAL — historical hosted authorization and concurrency tests pass, and the current hosted browse page resolves to its honest empty state. Real player request and organizer approval browser flow remains unverified because Auth OTP delivery is unavailable.
- **Summary:** Confirmed the current hosted match discovery view loads through Supabase and resolves to the localized empty state when no matches are published. No test match was created. Earlier Phase 07 hosted tests include 32 assertions and a parallel final-seat approval race (one accepted, one rejected), as recorded above.
- **Checks:** Current production-mode Web server on port 8094 served `/explore`; live Supabase city/area/discovery requests returned HTTP 200; Playwright confirmed the loading state resolves to the honest empty state. Local lint/typecheck/unit/format/export checks and full E2E were run earlier in this same follow-up under Phases 05/06. The hosted Phase 07 pgTAP suite was not rerun due Supabase's remote-test consent gate.
- **Browser verification:** Chromium opened `/explore` against current hosted Supabase; Greek guest navigation and empty state rendered. No published match exists, so request/approval detail controls could not be exercised without creating a hosted fixture.
- **Security verification:** No schema or policy changes in this regression. Previously tested: anon denial, private roster isolation, organizer-only review, locked-row capacity race and server-only outbox.
- **Remaining issues:** Repeat hosted pgTAP only after consent; configure working OTP delivery and add/run two-independent-user browser flows for request, organizer approval, count refresh and withdrawal.
- **Next:** Phase 08 — Waitlist and exclusive offers; continuing per the user's instruction.

### 2026-11-13 — Phase 08 regression verification

- **Status:** PARTIAL — the existing hosted waitlist/offer suite and concurrency check passed in the earlier run. Current signed-in waitlist and offer interactions cannot be reverified because OTP delivery is unavailable; no published match or test fixture is available in the project now.
- **Summary:** Reviewed the implemented FIFO queue, exclusive offer, explicit acceptance, expiration handoff, leave/withdraw and organizer cancellation paths against the phase gate. No code changes were required in this follow-up. The current hosted discovery view has no published matches, so no hosted test match was created.
- **Checks:** Existing local lint/typecheck/unit/format/export checks and targeted browser checks passed earlier in this follow-up; the Phase 08 hosted run remains the previously recorded 30 pgTAP assertions plus concurrent double-accept test. The hosted database suite was not rerun because the Supabase consent gate requires explicit approval.
- **Browser verification:** Current web app loads and resolves the discovery query to an honest empty state. Historical Phase 08 guest detail screens passed desktop/mobile and Greek labels; authenticated waitlist controls remain unavailable without OTP.
- **Security verification:** Previously recorded: waitlist direct table access denied, RPC ownership and capacity checks, no auto-confirmation, and outbox privacy. No schema or grant changes in this regression.
- **Remaining issues:** Obtain working Auth OTP delivery and Supabase pgTAP consent, then verify queue ordering, exclusive offer, acceptance/decline/expiry and organizer cleanup in browser.
- **Next:** Phase 09 — Private match chat; continuing per the user's instruction.

### 2026-11-13 — Phase 18 final local release gate

- **Status:** PARTIAL — all available local release gates pass, but beta sign-off is blocked by external access/configuration and real-device/legal requirements listed below.
- **Summary:** Revalidated the project after Phases 04–17 follow-up. Full web E2E passed; docs formatting revealed and fixed alignment in the QA matrix. No application source, schema, or credential changes were made.
- **Changed files:** `docs/05_QA_TEST_MATRIX.md` (Prettier table alignment) and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npx prettier --check README.md docs/SCHEMA_OVERVIEW.md docs/NATIVE_SMOKE.md docs/OPERATIONS_RUNBOOK.md docs/WEB_PREVIEW_SMOKE.md docs/05_QA_TEST_MATRIX.md` — PASS after formatting; `npx expo-doctor` — PASS (20/20); `npm audit --omit=dev` — PASS (0 vulnerabilities); `npm run test:e2e -- --workers=1` — PASS (61 passed, 9 intentional skips; built/exported the Web app as part of Playwright startup); `git diff --check` — PASS. Local Web production preview served on port 8094 and rendered the live discovery empty state. Standard Metro dev mode showed a transient `Requiring unknown module "60"`; the `--no-dev --minify` preview loaded successfully.
- **Browser verification:** Full desktop/mobile Chromium suite and Chromium/Firefox/WebKit smoke passed. Phase 14 EN/EL × dark/light matrix, 320px layout, legal routes and security headers passed. Authenticated workflows remain unverified because live OTP is blocked.
- **Security verification:** No secrets in client bundle per prior Phase 15 audit; `npm audit --omit=dev` reports zero vulnerabilities; local Phase 16 headers pass. Hosted RLS/security suites passed historically, but no remote pgTAP was run during this follow-up because Supabase explicitly requires user approval before retrying with `--yes`.
- **Remaining issues:** (1) Supabase remote pgTAP consent gate, (2) valid Auth SMTP/Resend credentials and real OTP, (3) Expo Hosting sign-in/deployment and Auth redirect allowlist, (4) legal review/support contact, (5) backup/restore rehearsal, (6) Android device smoke/release signing and iOS build on macOS, (7) true authenticated two-user and concurrent-load acceptance. Beta is not approved until these are closed.
- **Next:** Phase plan 00–18 implementation is complete; beta sign-off remains PARTIAL pending the external and device gates above.

### 2026-11-13 — UI preference controls refinement

- **Status:** PASS — the language selector remains in the app header as an English/Greek two-option switch; Dark/Light/System selection is now available in a dedicated Appearance card under Settings.
- **Summary:** Split the shared preference controls, removed the theme toggle from auth pages and the global header, added the bilingual Appearance settings card and intro, and updated responsive screenshot coverage. Theme persistence and success/failure toasts remain covered.
- **Changed files:** Preference switcher, app shell, landing/design-review header, auth page, Settings, EN/EL strings, E2E specs for shell/auth/accessibility, and refreshed Phase 03/14 screenshots plus `docs/screenshots/phase-02/settings-appearance-{375,1440}.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- --workers=1 e2e/phase-02.spec.ts` — PASS (7 passed, 1 intentional skip; rechecked Appearance settings on desktop and mobile); `e2e/phase-03-auth.spec.ts` — PASS (22/22 desktop/mobile); `e2e/phase-14-quality.spec.ts` — PASS (6 passed, 6 intentional mobile-project skips); `git diff --check` — PASS.
- **Browser verification:** Chromium verified language selection in the app header and auth pages, Appearance choices/persistence in Settings at 375×812 and 1440×900, 320px layout, EN/EL and dark/light screenshots. Screenshots: `docs/screenshots/phase-02/`, `phase-03/`, and the Phase 14 locale/theme matrix.
- **Security verification:** No backend, auth, or secret changes. Settings test uses mocked Auth/PostgREST; no live user or database row was created.
- **Remaining issues:** None for this UI request.
- **Next:** Continue the previously documented external beta gates when credentials/device access are available.

### 2026-11-13 — Hosted pgTAP regression after signup fixture updates

- **Phase:** 04 follow-up; regression coverage for Phases 03–13 and 15.
- **Status:** PASS for the hosted database regression (320/320 assertions); the overall beta remains PARTIAL.
- **Summary:** Re-ran every SQL test file after the Auth profile trigger and signup fixtures were updated. The Supabase CLI direct connection failed before execution because the network does not support IPv6. Ran the same test SQL against the linked project through the connected Supabase database tool; assertion capture was added only to the in-memory test queries so each TAP result could be inspected. Every file completed and its transaction rolled back.
- **Changed files:** `docs/IMPLEMENTATION_LOG.md` only.
- **Checks:** `npx supabase test db --remote=ejlyaerurkjgsylrsthl --yes supabase/tests` — BLOCKED before test execution (IPv6 unsupported; CLI recommends a pooler URL). Supabase MCP hosted SQL regression — PASS: Phase 03 4/4, Phase 04 19/19, Phase 05 14/14, Phase 06 18/18, Phase 07 32/32, Phase 08 30/30, Phase 09 32/32, Phase 10 40/40, Phase 11 41/41, Phase 12 25/25, Phase 13 41/41, Phase 15 24/24; total 320/320, zero `not ok` results. Each SQL test is wrapped in `BEGIN`/`ROLLBACK`; no test data or schema change persisted. `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files/27 tests); `npm run build:web` — PASS. `npm run test:e2e -- --workers=1 e2e/phase-02.spec.ts` — PASS (7 passed, 1 intentional skip). `npx eas-cli whoami` — FAIL (`Not logged in`). `git diff --check` — PASS. Prettier check on the implementation log reports formatting differences in both the pre-existing committed version and the updated file; no whole-file reformat was applied.
- **Browser verification:** Playwright opened local Web at `http://localhost:8094`; the Phase 02 desktop/mobile suite verified language switching and the Appearance card under Settings. The page console had zero errors. No hosted URL exists to inspect.
- **Security verification:** Re-read Supabase Security, Performance and Health Advisors. Existing findings remain: `pg_net` is installed in `public`; two guest-callable team-listing SECURITY DEFINER functions and 46 authenticated SECURITY DEFINER RPCs are reported by the advisor; 22 unused-index INFO notices; `notification-outbox-worker` currently has a 100% error rate (5/5 requests) across the latest two five-minute windows. Reviewed both guest-list function definitions: they expose only bounded (up to 100 rows) active-team/open-challenge summaries, with no member identities, contact details or private requests; guest access matches the public directory/challenge screens and existing tests. A catalog audit confirmed all SECURITY DEFINER functions pin `search_path` to the empty path; all 46 authenticated-executable functions reference `auth.uid()`, the two guest-callable functions are read-only public summaries, and four worker functions execute only for `service_role`. Existing pgTAP authorization tests passed. The advisor warnings remain because these functions intentionally use SECURITY DEFINER. Worker configuration was not modified during this test-only regression.
- **Remaining issues:** Auth SMTP still rejects credentials with 535; notification email worker still returns 503 until its server secrets are configured; Expo Hosting is not authenticated; database direct CLI testing needs a working IPv4 pooler connection (the MCP regression itself passed); no backup/restore rehearsal, Android device smoke or iOS build, legal review, monitored support contact, or real two-user authenticated browser acceptance is available yet. Overall Phase 18/beta sign-off remains PARTIAL.
- **Next:** Resume the external beta gates when the required provider access, hosting session and device/legal inputs are available; do not mark beta ready based on these database results alone.

### 2026-11-13 — Phase 16 hosted staging deployment

- **Phase:** 16 — Production-like Web preview deployment.
- **Status:** PARTIAL — the public guest preview, HTTPS/security headers, redirects and Supabase Auth URL configuration are deployed and verified; real OTP/email and authenticated two-user acceptance remain blocked by SMTP configuration.
- **Summary:** Linked Expo project `ONE MORE` (`one-more`, project ID `21afe9e8-5fec-4af0-baa0-3d0c4a8c2835`) under `hasan-jahouse` with Developer access limited to that Expo account. Added only the public Supabase URL and publishable key to the EAS `preview` environment and deployed the staging alias. Set Supabase Auth Site URL to the staging alias and allowed `https://one-more--staging.expo.app/**` plus the app's `one-more://**` native redirect. The first hosted 320px inspection caught the language switcher extending beyond the viewport; made the landing header responsive on compact web widths, added a focused browser regression, and redeployed. Updated the README and preview runbook with the live URL and Expo Hosting header behavior. Expo Hosting converts `X-Frame-Options: DENY` to `Content-Security-Policy: frame-ancestors 'none'`.
- **Changed files:** `app.json`, `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, `README.md`, `docs/WEB_PREVIEW_SMOKE.md`, this log, and screenshots `docs/screenshots/phase-16/hosted-staging-320.png` and `hosted-staging-375.png`.
- **Deployment:** Alias <https://one-more--staging.expo.app>; latest immutable deployment <https://one-more--l81iulnx4q.expo.app>. `npx eas-cli@latest init --id 21afe9e8-5fec-4af0-baa0-3d0c4a8c2835 --non-interactive` — exit 0; preview variables uploaded — both exit 0; `npm run build:web` — exit 0; `npx --yes eas-cli@latest deploy --environment preview --alias staging --dev-domain one-more --non-interactive` — exit 0 (initial deployment `pr74w2n7zc`; responsive fix deployment `l81iulnx4q`). `npx eas-cli@latest whoami` confirmed `hasan-jahouse`, Developer role.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- --workers=1 e2e/phase-16-preview.spec.ts` — PASS (3 passed, 1 intentional desktop-only duplicate skip); `git diff --check` — PASS.
- **Browser verification:** Playwright checked hosted `/`, `/privacy`, `/terms`, `/explore`, `/sign-in`, `/sign-up`, `/matches/demo`, `/teams/demo`, and `/challenges/demo` by direct URL/refresh. At 375px, routes rendered without horizontal overflow; protected team/challenge routes redirected guests to sign-in. On the latest deployment, verified both language buttons fully visible within the viewport at 320px (switcher right edge 158.4px), and no horizontal overflow at 320px, 375px or 1440px. Verified Greek locale and terms page at 1440px and saved the 320px and 375px hosted screenshots. `/`, legal pages, discovery and auth routes returned HTTP 200 with `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`, `Content-Security-Policy: frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Cache-Control: no-store`. App browser console had zero errors. Supabase URL configuration was reloaded and the Site URL and both redirect patterns persisted.
- **Security verification:** Expo permission limited to the owner's `hasan-jahouse` account as Developer. EAS contains the public Supabase URL/publishable key only; no service-role, SMTP or Resend secret was added. Public routes enforce no framing and the other headers above. Hosted discovery requests returned HTTP 200. Supabase dashboard displayed an expired free-plan grace-period banner; the project is currently serving requests, but quota may stop them if exhausted.
- **Remaining issues:** Supabase Auth SMTP still returns 535, so no fresh OTP, password reset, authenticated session, or real mail delivery was tested. Two-user match approval/chat/challenge acceptance remains unverified. The Supabase free-plan grace-period warning requires the account owner to resolve billing before quota exhaustion. Privacy/Terms still await qualified Cyprus/EU review; production domain and release approval are not established. Overall Phase 18/beta readiness remains PARTIAL.
- **Next phase:** 17 — Android/iOS readiness and native smoke; not started.

### 2026-11-13 — Phase 16 SMTP and signup follow-up

- **Phase:** 16 — Production-like Web preview deployment.
- **Status:** PARTIAL — hosted SMTP delivery to the verified account owner works, but the real signup OTP could not be entered and general-recipient delivery needs a verified sender domain.
- **Summary:** Created a send-only Resend API key and saved it only in Supabase Auth SMTP. Configured `smtp.resend.com`, port `465`, username `resend`, and sender `onboarding@resend.dev` with sender name `ONE MORE`. A TLS SMTP transaction was accepted and queued by Resend; Gmail confirmed the message arrived. A staging signup also reached the email verification screen and generated a confirmation email. The connected Gmail tool withheld the one-time code, so did not attempt to extract or bypass that protection. Deleted the temporary unverified QA user (`ONE MORE QA`, `hasan.cy99@gmail.com`) through Supabase Auth dashboard and confirmed the project user list is empty.
- **Changed files:** `README.md`, `docs/OPERATIONS_RUNBOOK.md`, `docs/WEB_PREVIEW_SMOKE.md`, and this log. No app source or client configuration changed. No secret value, password, or OTP is recorded.
- **Checks:** The Phase 16 lint, typecheck, unit tests (27/27), formatting, web export, and targeted E2E (3 passed, 1 intentional duplicate skip) remain PASS from the immediately preceding deployment verification. This documentation follow-up: `npx prettier --check README.md docs/OPERATIONS_RUNBOOK.md docs/WEB_PREVIEW_SMOKE.md` — PASS; adding the historical log makes `npx prettier --check ... docs/IMPLEMENTATION_LOG.md` report pre-existing formatting differences in that file, so it was not globally reformatted. `git diff --check` — PASS (exit 0).
- **Browser verification:** Resend dashboard showed the send-only key entry; Supabase Auth SMTP showed the saved host/port and masked credential. A delivered SMTP test email was confirmed in Gmail. Staging signup reached `/verify-email`; the inbox tool redacted its code. Supabase Auth Users then showed “No users in your project” after deleting the temporary QA account. No OTP login, password reset or authenticated two-user workflow was completed.
- **Security verification:** Resend key is stored in Supabase Auth SMTP only and was not read back, printed, committed or placed in Expo variables. Test user was removed. The temporary signup used a reserved fictional-format phone number; no profile was created.
- **Remaining issues:** Verify a custom sender domain before sending to arbitrary recipients; complete signup OTP and password-reset flows using a code/link that can be read by the account owner; configure the separate notification worker's secrets; resolve Supabase free-plan grace-period/billing warning; finish two-user acceptance and legal/device release gates. Overall beta remains PARTIAL.
- **Next phase:** 17 — Android/iOS readiness and native smoke; not started.

### 2026-11-13 — Phase 17 EAS builds and native readiness

- **Phase:** 17 — Android/iOS readiness and native smoke.
- **Status:** PARTIAL — EAS produced an internal Android APK and an iOS Simulator build; device installation and native interaction remain untested because no Android device/emulator or macOS/Xcode runtime is available.
- **Summary:** Added an EAS `preview` profile for an internally distributed Android APK and iOS Simulator build, and ignored `.playwright-mcp/` so browser automation artifacts are not included in source uploads. Added the temporary iOS bundle ID to match Android's generated `com.anonymous.onemore`. The first remote build check revealed the EAS `preview` environment had no variables, so canceled the first iOS build and configured only `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from `.env.local` as public project variables. Rebuilt both platforms successfully. Android's keystore is stored remotely by EAS; no signing credential was downloaded. iOS build emitted a non-blocking warning that `ITSAppUsesNonExemptEncryption` needs App Store Connect review.
- **Changed files:** `.gitignore`, `app.json`, `eas.json`, `README.md`, `docs/NATIVE_SMOKE.md`, and this log.
- **Builds:** Android internal APK — PASS, build `e6c7a28b-30bc-484e-b4cb-4cd41881a71a`: <https://expo.dev/accounts/hasan-jahouse/projects/one-more/builds/e6c7a28b-30bc-484e-b4cb-4cd41881a71a>. iOS Simulator — PASS, build `c197b894-d75a-44d0-bad5-c0eba8e34d31`: <https://expo.dev/accounts/hasan-jahouse/projects/one-more/builds/c197b894-d75a-44d0-bad5-c0eba8e34d31>. Both builds loaded the two public Supabase variables and report an artifact available. No store submission was attempted.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npx expo-doctor` — PASS (20/20); `npm run build:web` — PASS; `npm run test:e2e -- --workers=1` — PASS (65 passed, 9 expected project skips; 74 total); Expo Android EAS internal APK — PASS; Expo iOS Simulator EAS build — PASS; `git diff --check` — PASS (exit 0).
- **Browser verification:** Playwright full Web suite exercised Chromium desktop/mobile and Firefox/WebKit smoke. It started the local Web app through its configured web server; 65 tests passed. Native apps were built but not opened: Android ADB reports no connected devices, and iOS Simulator cannot run on this Windows host.
- **Security verification:** EAS received only the public Supabase URL and publishable key; no service-role, SMTP or Resend secret was uploaded. EAS generated/stored the Android signing keystore remotely. App identifiers remain temporary; no signing key or private credential was committed.
- **Remaining issues:** Install and smoke-test Android on a real device/emulator; launch iOS on macOS/Xcode or a device; obtain and enter a real OTP in the app; choose permanent store identifiers; review Apple's export-compliance declaration before App Store submission; configure native push only if required for beta.
- **Next phase:** 18 — beta acceptance/sign-off; not started.

### 2026-11-13 — Phase 17 Expo Simulators access check

- **Status:** PARTIAL — the Android APK and iOS Simulator build are ready, but Expo has not enabled cloud simulator sessions for `hasan-jahouse`.
- **Summary:** Followed the current Expo Simulators setup path requested by the owner. Read-only `npx eas-cli@latest simulator:availability --json` returned `available: false` and the account billing URL. Expo's current documentation says to check availability before starting and not to start a session when access is false; the service page also describes access as a limited beta/waitlist. Therefore no simulator session was started and no billing plan was changed. Added the exact start commands for the two finished build IDs to `docs/NATIVE_SMOKE.md`, and ignored `.env.eas-simulator` because it contains session controller credentials.
- **Changed files:** `.gitignore`, `README.md`, `docs/NATIVE_SMOKE.md`, and this log.
- **Checks:** Read-only Expo availability check — BLOCKED (`available: false`); no session resources were started or billed. `npx prettier --check README.md docs/NATIVE_SMOKE.md` — PASS; `git diff --check` — PASS (exit 0).
- **Browser verification:** Inspected Expo's simulator product page and account dashboard session; no running simulator session exists. Native app screenshots/interaction remain unavailable until account access is enabled.
- **Security verification:** No session token/config file was created. `.env.eas-simulator` is ignored before any future simulator command. No billing upgrade or external waitlist/contact submission was made.
- **Remaining issues:** Request/receive Expo Simulators access for `hasan-jahouse` (the current product page advertises a limited beta/waitlist); the Expo contact form requires accurate last name, company and work email, so no request was sent with guessed details. Then start the documented Android and iOS sessions and run the native smoke flows.
- **Next:** Continue Phase 17 native smoke when Expo enables simulator access; Phase 18 not started.

### 2026-11-13 — Phase 17 iPhone install path

- **Status:** PARTIAL — confirmed why the project does not open from the shown Expo Go screen; the current iPhone has no registered device build.
- **Summary:** The screenshot is Expo Go's home screen with no development server active. This project uses SDK 58, while the current Expo Go App Store build supports SDK 54, so the project cannot launch from that app even when a server is started. The finished iOS artifact is an iOS Simulator build, not an iPhone `.ipa`. `eas device:list` returned `No Apple teams found for account hasan-jahouse`. Added an internal `preview-device` profile for a future physical-device build and documented the Apple Developer/device registration requirements. No iOS device build was started because there is no Apple team or registered device available in EAS.
- **Changed files:** `eas.json`, `README.md`, `docs/NATIVE_SMOKE.md`, and this log.
- **Checks:** Expo Go compatibility confirmed against current Expo docs; `eas device:list` — BLOCKED (no Apple teams found); Prettier checks for `eas.json`, README and native smoke guide — PASS; `git diff --check` — PASS (exit 0).
- **Browser verification:** Interpreted the supplied Expo Go screenshot; no local development server is running. Expo Go would still reject SDK 58 on the physical iPhone.
- **Security verification:** No Apple credentials, device UDID, or provisioning profile was read or stored.
- **Remaining issues:** Register the user's iPhone with an Apple Developer team, then build/install using the documented `preview-device` profile. For quick web access, use the hosted preview; for native iOS, the Simulator artifact must run in an iOS Simulator.
- **Next:** Continue Phase 17 iPhone install after device registration; Phase 18 not started.

### 2026-11-13 — Phase 17 mobile landing header follow-up

- **Phase:** 17 — Mobile landing page usability follow-up; no new phase started.
- **Status:** PARTIAL — the updated public landing is deployed and visually verified on staging; targeted UI checks pass, while the full E2E suite still reports two unrelated Phase 15 cross-browser page errors on the sign-in navigation route.
- **Summary:** Simplified the mobile header into a single aligned row with the ONE MORE wordmark, sign-in link, and compact EN/EL language buttons. Removed the oversized LANGUAGE label and full language names from the mobile header; retained full language names and the label in wider layouts. Reduced mobile hero spacing so the purpose and primary Find a game action appear sooner. Added matching short language labels in both English and Greek and a responsive E2E check for 320px and 375px, no horizontal overflow, and locale switching.
- **Changed files:** src/app/index.tsx, src/components/preferences-switchers.tsx, src/i18n/en.ts, src/i18n/el.ts, e2e/phase-16-preview.spec.ts, screenshots in docs/screenshots/phase-16/, and this log.
- **Checks:** npm run lint — PASS; npm run typecheck — PASS; npm run test:run — PASS (7 files / 27 tests); npm run format:check — PASS; npm run build:web — PASS; targeted npm run test:e2e -- --workers=1 e2e/phase-16-preview.spec.ts — PASS (3 passed, 1 intentional skip); full npm run test:e2e -- --workers=1 — PARTIAL (63 passed, 9 expected skips, 2 failures in e2e/phase-15-crossbrowser.spec.ts, where Chromium and Firefox recorded a generic page Error during the authenticated-route navigation flow); git diff --check — PASS (exit 0).
- **Browser verification:** Started the local web app and used Playwright at 320px and 375px. Staging preview: https://one-more--staging.expo.app. Confirmed the EN/EL buttons appear on one row, the Greek switch updates all page copy, and document.documentElement.scrollWidth equals the 320px viewport. Screenshots: docs/screenshots/phase-16/landing-mobile-320.png, landing-mobile-375.png, and hosted Greek 320px capture landing-staging-mobile-320-el.png.
- **Security verification:** No auth, Supabase, or secret configuration changed. EAS deployment used the existing preview environment and existing staging alias; only the already-configured public Supabase client variables were present during the web export.
- **Remaining issues:** Investigate the two Phase 15 cross-browser pageerror failures separately; they occur after landing navigation when opening /sign-in?returnTo=%2Fcreate and were outside this UI change. Native installation/device smoke from Phase 17 is still pending as documented above.
- **Next phase:** Continue Phase 17 native smoke when an eligible device or simulator is available; Phase 18 not started.

### 2026-11-13 — Phase 17 single-button language toggle

- **Phase:** 17 — Mobile landing language switch follow-up; no later phase started.
- **Status:** PARTIAL — the requested one-button toggle is deployed and verified; a React hydration error remains on a fresh staging load and should be investigated separately.
- **Summary:** Replaced the mobile landing two-option EN/EL segment with one 44px button. It displays only the active two-letter code and switches to the other language on tap. Kept the full two-option language control on wider layouts and retained accessible labels for assistive technology. Updated responsive navigation/localization E2E expectations.
- **Changed files:** src/components/preferences-switchers.tsx, e2e/phase-02.spec.ts, e2e/phase-16-preview.spec.ts, docs/screenshots/phase-16/ and this log. Existing source changes from the preceding landing redesign remain in src/app/index.tsx and src/i18n/.
- **Checks:** npm run lint — PASS; npm run typecheck — PASS; npm run test:run — PASS (7 files / 27 tests); npm run format:check — PASS; npm run build:web — PASS (Metro cache deserialization warning recovered by a full crawl); focused Playwright run for phase-02, phase-13 and phase-16 — PASS (12 passed, 2 expected skips); git diff --check — PASS (exit 0). Full E2E was not rerun for this follow-up; its preceding full run had two Phase 15 cross-browser page-error failures.
- **Browser verification:** Deployed as staging deployment https://one-more--b5d4htwt89.expo.app and assigned https://one-more--staging.expo.app. On a fresh isolated browser context, checked 375px and 320px widths: exactly one visible code button (EN/EL), tap changes the code and Greek/English page copy, and document width equals viewport width. Screenshots: landing-mobile-320.png, landing-mobile-375.png, landing-staging-mobile-320-el.png, landing-staging-mobile-375-el.png under docs/screenshots/phase-16/.
- **Security verification:** No auth, database, or secret settings changed. The existing preview environment and staging alias were used.
- **Remaining issues:** A fresh staging load logged React minified hydration error #418; the page still renders and the language toggle works. Investigate this and the existing Phase 15 browser errors separately.
- **Next phase:** Continue Phase 17 native smoke when an eligible device or simulator is available; Phase 18 not started.

### 2026-11-13 — Phase 17 landing hierarchy and footer

- **Phase:** 17 — Landing page UI follow-up; no later phase started.
- **Status:** PARTIAL — the clearer responsive layout and footer are deployed and browser-verified; the existing React hydration error on a fresh web load remains for separate investigation.
- **Summary:** Promoted the ONE MORE text wordmark in the header and footer as the replaceable brand placeholder. Removed the repeated oversized brand name from the hero so Your game starts here is the single page headline. Aligned the responsive breakpoint with the CSS layout: hero and footer use horizontal rows on wide screens, while the hero, steps, and footer stack into one column on phones. Made the footer a bordered surface card with readable brand tagline, city, and legal links; improved link contrast and spacing.
- **Changed files:** src/app/index.tsx, src/app/+html.tsx, src/global.css, src/components/brand-mark.tsx, src/i18n/en.ts, src/i18n/el.ts, e2e/phase-16-preview.spec.ts, screenshots under docs/screenshots/phase-16/, and this log.
- **Checks:** npm run lint — PASS; npm run typecheck — PASS; npm run test:run — PASS (7 files / 27 tests); npm run format:check — PASS; npm run build:web — PASS; focused Playwright phase-02 and phase-16 run — PASS (10 passed, 2 expected skips); git diff --check — PASS (exit 0).
- **Browser verification:** Deployed to https://one-more--staging.expo.app. On fresh staging context, verified the mobile header contains one EN/EL button, the main heading is Your game starts here, footer card stacks on mobile, the document has no horizontal overflow at 375px, and the wide-screen layout assertions confirm hero and footer rows at 1280px. Footer screenshots: landing-footer-mobile-320.png, landing-footer-mobile-375.png, landing-footer-desktop.png.
- **Security verification:** No authentication, database, or secret configuration changed; deployment used the existing preview environment and staging alias.
- **Remaining issues:** Fresh web load continues to log React minified hydration error #418, although the rendered page and controls work. The full E2E cross-browser suite previously reported Phase 15 page errors; this follow-up ran its focused affected tests rather than the whole suite.
- **Next phase:** Continue Phase 17 native smoke when an eligible device or simulator is available; Phase 18 not started.

### 2026-11-13 — Phase 17 pitch-line backdrop

- **Phase:** 17 — Landing and signup background treatment; no later phase started.
- **Status:** PASS — subtle pitch-line backgrounds are deployed on the landing and create-account screens, with slow motion disabled under reduced-motion settings.
- **Summary:** Added a reusable decorative pitch outline using theme pitch colors: touchline, halfway line, center circle/spot, and penalty/goal boxes. Added a very slow 28-second drift/pulse for Web and a native Animated loop; both honor reduced-motion settings. Native motion reads AccessibilityInfo and stays static if the preference cannot be read. Placed the backdrop behind landing content and the signup card only, leaving sign-in and other authentication flows unchanged. The backdrop is hidden from assistive technology and ignores pointer input.
- **Changed files:** src/components/pitch-backdrop.tsx, src/app/index.tsx, src/components/auth/AuthPage.tsx, src/app/(auth)/sign-up.tsx, src/global.css, e2e/phase-16-preview.spec.ts, screenshots under docs/screenshots/phase-16/, and this log.
- **Checks:** npm run lint — PASS; npm run typecheck — PASS; npm run test:run — PASS (7 files / 27 tests); npm run format:check — PASS; npm run build:web — PASS; focused Playwright phase-16 — PASS (5 passed, 1 expected skip), including landing/signup backdrop presence, 320/375 layout, and reduced-motion behavior; git diff --check — PASS (exit 0).
- **Browser verification:** Deployed as https://one-more--3q4bptjfd9.expo.app and assigned to https://one-more--staging.expo.app. Fresh browser checked landing and /sign-up at 375px and 1280px; both show the pitch pattern and motion, signup fields remain visible, and the page has no horizontal overflow. Focused Playwright also checked the landing at 320px. Screenshot: signup-pitch-staging-mobile-375.png; local signup capture: signup-pitch-mobile-375.png.
- **Security verification:** No auth or database behavior changed. Background is decorative, hidden from accessibility navigation, and cannot intercept taps.
- **Remaining issues:** The previously recorded React hydration error #418 still appears on a fresh public landing load and is outside this decorative background change. Native animation was not smoke-tested on a device because no eligible device or simulator is available.
- **Next phase:** Continue Phase 17 native smoke when an eligible device or simulator is available; Phase 18 not started.

### 2026-11-13 — Phase 17 iPhone development-client setup

- **Phase:** 17 — Android/iOS readiness and native smoke; no later phase started.
- **Status:** PARTIAL — configured an SDK 58 iPhone development-client profile and passed local project checks, but EAS could not create the physical-device build without Apple Developer credentials and device provisioning. The requested Expo `expogo` project deletion is also pending its required account email verification.
- **Summary:** Installed the SDK-compatible `expo-dev-client` 58.0.20, added an EAS `development-device` profile inheriting the internal iPhone profile, and documented how to build/install the app and start Metro in dev-client mode. Declared `ITSAppUsesNonExemptEncryption: false` for standard/exempt encryption. Confirmed the Expo account project list identifies `@hasan-jahouse/expogo`; its delete flow requested identity verification and the connected email tool withheld the one-time code, so the deletion was not completed.
- **Changed files:** `package.json`, `package-lock.json`, `eas.json`, `app.json`, `README.md`, `docs/NATIVE_SMOKE.md`, and this log.
- **Checks:** `npx expo-doctor@latest` — PASS (20/20); `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npx prettier --check README.md docs/NATIVE_SMOKE.md package.json eas.json app.json` — PASS; `npm run build:web` — PASS; `git diff --check` — PASS (exit 0). `npx eas-cli@latest build --profile development-device --platform ios --non-interactive` — BLOCKED: EAS has no credentials suitable for internal iOS distribution. Interactive build requires Apple Developer sign-in. `npx eas-cli@latest device:list --json` — BLOCKED: no Apple teams found for `hasan-jahouse`.
- **Browser verification:** Started the local web app at `http://localhost:8083` and checked the landing page in Playwright; the page rendered and the console had no errors. Expo's deletion dialog confirmed the target `@hasan-jahouse/expogo` and required email re-authentication. No native app could be launched on this Windows host.
- **Security verification:** EAS loaded only the two public Supabase client variables from the `preview` environment. No Apple password, signing file, device UDID, or verification code was recorded. The deletion action remains pending verification.
- **Remaining issues:** Finish the Expo deletion by entering the verification code in the open Expo dialog. Connect an active Apple Developer team, register the iPhone, then run `npx eas-cli@latest build --platform ios --profile development-device`, install its artifact, and launch `npx expo start --dev-client --tunnel` to open the app in the custom ONE MORE development app. This custom app differs from Expo Go, which cannot open SDK 58 from the App Store build.
- **Next phase:** Continue Phase 17 after account verification and Apple device provisioning; Phase 18 not started.

### 2026-11-13 — Phase 17 Expo Go preview setup

- **Phase:** 17 — iPhone Expo Go preview; no later phase started.
- **Status:** PARTIAL — linked and published the iOS preview update, confirmed Expo Go compatibility by the project analyzer, and verified the web app; direct launch inside the user's iPhone Projects list was not observable from this workstation.
- **Summary:** Kept the existing EAS project `@hasan-jahouse/one-more` and project ID `21afe9e8-5fec-4af0-baa0-3d0c4a8c2835`; no duplicate project was created. Configured EAS Update URL and app-version runtime policy, mapped the `preview` build profile to channel `preview`, and published iOS update group `55e42f1d-66f8-43ed-976d-7c210dbcb514` (update `01a1d575-7e46-7b1a-bb1e-17144aa10f97`) with runtime `1.0.0`. Removed the unused `expo-dev-client` package and development-device profile for the requested Expo Go workflow. Expo Go compatibility now reports compatible, with no source imports of custom native modules. Added the direct `exp://` launch link and owner/update references to the native smoke guide. The `expogo` project deletion described as pending in an earlier entry was completed in the later account session; this task verified the surviving `one-more` project link.
- **Changed files:** `app.json`, `eas.json`, `package.json`, `package-lock.json`, `README.md`, `docs/NATIVE_SMOKE.md`, and this log.
- **Checks:** `npx eas-cli@latest whoami` — PASS (`hasan-jahouse`); `npx eas-cli@latest project:info --json` — PASS (existing `@hasan-jahouse/one-more`); `npx eas-cli@latest update:configure` — PASS; `npx eas-cli@latest update --channel preview --message "ONE MORE Expo Go iPhone preview" --environment preview --platform ios` — PASS; `npx eas-cli@latest update:list --branch preview --json --limit 5` — PASS; `npx eas-cli@latest channel:list` — PASS (active `preview` channel, `preview` branch, iOS platform); `npx expo-doctor@latest` — PASS (20/20); `npx @expo/agent-cli@latest status` — Expo Go compatible; `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run build:web` — PASS; `npx expo export --platform ios` — PASS; `npm run format:check` — PASS; `npx prettier --check README.md docs/NATIVE_SMOKE.md docs/IMPLEMENTATION_LOG.md package.json eas.json app.json` — PASS; `npm run test:e2e -- --workers=1` — PARTIAL (65 passed, 9 skipped, 2 failed in the existing Phase 15 cross-browser navigation case: Chromium and Firefox capture a generic page `Error`; WebKit passes); `git diff --check` — PASS (exit 0).
- **Browser verification:** Started `npm run dev:web -- --port 8083` and inspected the landing page in Playwright at 375×812 and 1440×900. Both rendered `ONE MORE. · Find your game`, had no horizontal overflow, and reported zero console errors. Expo Go itself and its Projects list were not opened on the physical iPhone.
- **Security verification:** EAS used only the configured `preview` environment and its public Supabase client variables. Project owner and link target are `hasan-jahouse`; no Apple credentials or device identifiers were accessed. No store build or submission was made.
- **Remaining issues:** Open the direct Expo Go link once on the iPhone while signed in as Expo user `hasan-jahouse`, then confirm `ONE MORE` appears under Projects. The two Phase 15 browser errors are unrelated to the Expo setup and remain tracked separately. The app-version runtime policy does not fingerprint every native-surface change; no compatible native build exists yet, and Expo Go is the only requested target here.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 focused landing and auth screens

- **Phase:** 17 — Landing and authentication UI polish; no later phase started.
- **Status:** PASS — simplified the landing and added the shared animated pitch treatment to sign-in; latest iOS preview update is published on the Expo Go SDK runtime.
- **Summary:** Added top breathing room, retained the logo and compact EN/EL toggle, and reduced the landing to its hero, match preview, and one “Sign in or create account” action. Removed the how-it-works section and landing footer; sign-in links to account creation. Reused `PitchBackdrop` behind sign-in as well as sign-up. Changed the update runtime policy to `sdkVersion` so the published update targets Expo Go's SDK runtime. EAS CLI temporarily installed `expo-updates` while publishing; removed that unused dependency afterward, and the Expo Go compatibility analyzer returned compatible.
- **Changed files:** `src/app/index.tsx`, `src/app/(auth)/sign-in.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, `app.json`, screenshots `docs/screenshots/phase-17/landing-focused-375.png`, `landing-focused-1440.png`, `sign-in-pitch-375.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests, exit 0); `npm run format:check` — PASS (exit 0); `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (5 passed, 1 expected skip, exit 0); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update --channel preview --message "Phase 17 landing UI, Expo Go SDK runtime" --environment preview --platform ios` — PASS (exit 0; update group `1a0cf8d2-f66d-4b9b-b22a-90f4eb7ee093`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 3` — PASS (confirms the new update is first on preview); `npx prettier --check docs/IMPLEMENTATION_LOG.md` — PASS; `git diff --check` — PASS (exit 0).
- **Browser verification:** `npm run dev:web -- --port 8084` — PASS; inspected the landing at 375×812 and 1440×900, and sign-in at 375×812. Verified one primary action, no landing footer or explainer steps, compact language control, no horizontal overflow in E2E at 320px and 375px, and the pitch backdrop on sign-in and sign-up. Browser console: 0 errors (1 warning). Screenshots are in `docs/screenshots/phase-17/`.
- **Security verification:** No auth or database logic changed. No secrets were added to source; publishing used only the existing EAS `preview` environment's public Supabase client variables. No store build or submission was made.
- **Remaining issues:** The update is published but has not yet been opened on the physical iPhone. Expo Go's Projects list still needs confirmation on Hasan's device. The analyzer reports no finished EAS build for this fingerprint, which is expected for the Expo Go target.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 remove unused secondary CTA copy

- **Phase:** 17 — Landing page cleanup; no later phase started.
- **Status:** PASS — removed the unused “See how it works” translations and published the refreshed iOS preview.
- **Summary:** Confirmed the secondary action was already absent from the landing markup, removed its unused English and Greek localization keys, and published a fresh update so Expo Go refreshes to the current bundle.
- **Changed files:** `src/i18n/en.ts`, `src/i18n/el.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (5 passed, 1 expected skip); `npx eas-cli@latest update --channel preview --message "Remove unused See how it works copy" --environment preview --platform ios` — PASS (update group `e5f2f62e-f9d3-409a-85d7-6afd699c50bf`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest update on preview.
- **Browser verification:** Focused Playwright suite opened the landing at desktop and mobile sizes and verified a single landing action, no explainer section/footer, and working sign-in/sign-up routes. Browser build/export succeeded.
- **Security verification:** No auth, database, or secrets changed. Update used the existing preview environment; no store submission.
- **Remaining issues:** Physical iPhone refresh and view remain for Hasan to confirm.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 mobile landing top spacing

- **Phase:** 17 — Mobile landing layout adjustment; no later phase started.
- **Status:** PASS — added 16 px above the compact landing header and published the iOS preview update.
- **Summary:** Increased mobile landing shell top padding from 24 px to 40 px so the header and hero sit lower below the iPhone status area. Tightened the focused Playwright assertion to require at least 36 px of header top space.
- **Changed files:** `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, `docs/screenshots/phase-17/landing-top-margin-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (5 passed, 1 expected skip); `npx eas-cli@latest update --channel preview --message "Increase landing top spacing on mobile" --environment preview --platform ios` — PASS (update group `26153238-e3c3-4b93-9a59-0b62736c041a`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms the update is latest on preview.
- **Browser verification:** Playwright checked the landing at 320 px and 375 px, desktop and mobile, and sign-in/sign-up routes. The mobile header now starts at least 36 CSS px below the page shell top. Screenshot: `docs/screenshots/phase-17/landing-top-margin-375.png`.
- **Security verification:** No auth, database, or secret behavior changed. Used only the existing EAS preview environment; no store build or submission.
- **Remaining issues:** Physical iPhone refresh and appearance remain for Hasan to confirm.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 animated demo player positions

- **Phase:** 17 — Landing demo animation; no later phase started.
- **Status:** PASS — the demo player loops through defender, midfielder, and forward positions and the iOS preview update is published.
- **Summary:** Added a localized player marker that travels across the pitch while its role label changes at each position. The loop respects reduced-motion settings on Web and native. Kept the animation decorative for accessibility.
- **Changed files:** `src/components/demo-player-movement.tsx`, `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, `docs/screenshots/phase-16/landing-mobile-375.png`, `docs/screenshots/phase-17/landing-demo-player-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (6 passed, 2 expected skips), including defender → midfielder → forward cycle and reduced-motion reset; `npx eas-cli@latest update --channel preview --message "Animate demo player moving through positions" --environment preview --platform ios` — PASS (update group `1de10382-e7e9-4255-9b32-4414810efc56`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms update is latest on preview.
- **Browser verification:** Playwright checked mobile and desktop landing layouts, sign-in/sign-up pitch backdrops, the full position cycle, and reduced-motion behavior. Mobile screenshot: `docs/screenshots/phase-17/landing-demo-player-375.png`.
- **Security verification:** No auth, database, or secret behavior changed. Used existing EAS preview environment; no store build or submission.
- **Remaining issues:** Physical iPhone refresh and animation remain for Hasan to confirm.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 official ONE MORE logo

- **Phase:** 17 — Brand asset integration; no later phase started.
- **Status:** PASS — the owner-supplied logo is now used by the shared in-app brand mark, landing and authentication headers, web favicon, and configured as the app icon and native splash image. The iOS Expo Go preview update is published.
- **Summary:** Preserved the supplied JPG and converted it to a 1024px PNG for cross-platform UI/native config. Updated `BrandMark` so all its app-shell, landing, auth, and design-review uses display the official image with an accessible name. Added rounded image clipping for the compact mark, set the Expo app icon and splash config, and replaced the web favicon reference.
- **Changed files:** `.gitignore`, `assets/branding/one-more-logo-source.jpg`, `assets/images/one-more-logo.png`, `assets/branding/README.md`, `src/components/brand-mark.tsx`, `src/app/index.tsx`, `src/components/auth/AuthPage.tsx`, `src/app/+html.tsx`, `public/favicon.png`, `app.json`, `e2e/phase-16-preview.spec.ts`, screenshots `docs/screenshots/phase-17/logo-landing-mobile-375.png` and `logo-landing-desktop-1440.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (6 passed, 2 expected skips, desktop and mobile); `npx expo-doctor@latest` — PASS (20/20); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update --channel preview --message "Apply official ONE MORE logo" --environment preview --platform ios` — PASS (update group `48fa9a7a-c6d2-43d7-a3ea-cc3a24bc02da`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest update; `git diff --check` — PASS.
- **Browser verification:** Started `npm run dev:web -- --port 8087`; Playwright inspected the landing at 375×812, 1024×768, and 1440×900. Confirmed the logo is visible, title and preview layout remain intact, there is no horizontal overflow in the focused suite at 320/375px, and the console has zero errors. Screenshots: `docs/screenshots/phase-17/logo-landing-mobile-375.png` and `logo-landing-desktop-1440.png`.
- **Security verification:** No auth, database, or secret configuration changed. No store build or submission was made. The update was published only to EAS `preview` using the existing public client environment.
- **Remaining issues:** Expo Go’s own launcher icon/splash cannot be changed by an OTA update; the native icon/splash settings take effect in a future standalone build. No physical iPhone was attached for direct-device confirmation.
- **Next phase:** Continue Phase 17 after the phone launch check; Phase 18 not started.

### 2026-11-13 — Phase 17 5v5 passing network animation

- **Phase:** 17 — Landing demo formation and motion; no later phase started.
- **Status:** PASS — the demo pitch shows both five-player formations, connected passing lines, and a glowing oval moving from player to player across the field. Reduced-motion preference keeps the formation visible and the pulse still.
- **Summary:** Replaced the single labeled player marker with ten numbered player spots, fourteen passing links, and a continuous light path that visits both teams. Kept the demo decorative for screen readers and used the existing React Native Animated implementation without adding dependencies.
- **Changed files:** `src/components/demo-player-movement.tsx`, `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, screenshots `docs/screenshots/phase-17/landing-5v5-pass-network-375.png`, `landing-5v5-pass-network-375-dark.png`, and `landing-5v5-pass-network-1440.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npx prettier --write e2e/phase-16-preview.spec.ts` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (7 passed, 1 expected skip across desktop and mobile); `npx eas-cli@latest update --channel preview --message "Show connected 5v5 passing formation" --environment preview --platform ios` — PASS (update group `13c214bf-b5a1-4d5a-84a4-77ddd2f73ef9`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest update; `git diff --check` — PASS.
- **Browser verification:** Started `npm run dev:web -- --port 8087`; Playwright inspected the live landing at 375×812 in light and dark appearance and at 1440×900. Verified 10 player spots, connected lines, the moving light, reduced-motion stop, no horizontal overflow in mobile E2E, and zero browser console errors. Screenshots are under `docs/screenshots/phase-17/`.
- **Security verification:** No auth, database, or secrets changed. EAS used the existing preview environment; the temporary `expo-updates` dependency was removed afterward. No store build or submission was made.
- **Remaining issues:** The updated animation has not yet been checked on the physical iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 compact header logo

- **Phase:** 17 — Landing/auth brand sizing; no later phase started.
- **Status:** PASS — compact brand logo now matches the 44px EN/EL control in landing and auth headers; the iOS Expo Go preview is published.
- **Summary:** Reduced the prominent logo from 72×72 to 44×44 and added a Playwright geometry assertion that its height matches the language control at 320px and 375px viewport widths.
- **Changed files:** `src/components/brand-mark.tsx`, `e2e/phase-16-preview.spec.ts`, screenshot `docs/screenshots/phase-17/logo-en-match-mobile-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npx prettier --check e2e/phase-16-preview.spec.ts` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (7 passed, 1 expected skip, including logo/language height checks at 320px and 375px); `npx eas-cli@latest update --channel preview --message "Match header logo size to language control" --environment preview --platform ios` — PASS (update group `ac358509-2ebc-42eb-b22d-336b3087e983`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest update; `git diff --check` — PASS.
- **Browser verification:** Started `npm run dev:web -- --port 8087`; Playwright checked the landing at 375×812 and confirmed both logo and language control measure 44×44px. No console errors. Screenshot: `docs/screenshots/phase-17/logo-en-match-mobile-375.png`.
- **Security verification:** No auth, database, or secret configuration changed. The temporary `expo-updates` dependency added by EAS CLI was removed. No store build or submission was made.
- **Remaining issues:** No physical iPhone attached for direct confirmation.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 Home HTML animation adaptation

- **Phase:** 17 — Home landing animation adaptation; no later phase started.
- **Status:** PASS — adapted the provided HTML reference animation to the existing cross-platform Home screen and published the refreshed iOS Expo Go preview.
- **Summary:** Recreated the staggered logo/heading/CTA reveal, animated pitch markings, connected 5v5 player formation, moving ball and pass, open-slot fill, goal moment, and CTA shine/arrow. Added localized English/Greek demo labels and respected reduced-motion preferences. Kept the existing compact logo/language header and app navigation. Fixed contrast for the opposing players and “Place taken” chip in the light theme.
- **Changed files:** `src/app/index.tsx`, `src/components/demo-player-movement.tsx`, `src/components/pitch-backdrop.tsx`, `src/global.css`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, screenshots `docs/screenshots/phase-17/home-html-animation-375.png`, `home-html-animation-1440.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS (exit 0); `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (7 passed, 1 expected skip; desktop and mobile Chromium); `npx eas-cli@latest update --channel preview --message "Improve Home 5v5 animation contrast" --environment preview --platform ios` — PASS (update group `086b0a10-95e5-48c0-845f-67a3401ee4b0`, runtime `exposdk:58.0.0`); `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms this is the latest preview update; `npm ls expo-updates` — empty after publishing; `npx prettier --check docs/IMPLEMENTATION_LOG.md` — PASS; `git diff --check` — PASS.
- **Browser verification:** Playwright checked and captured the landing at 375×812 and 1440×900. Verified compact header alignment, single sign-in/create-account action, connected 5v5 formation, moving ball, open-place count, readable opponent labels in light theme, and reduced-motion behavior. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone display not available for direct inspection.
- **Security verification:** No authentication, database, or secret handling changed. Publishing used the existing EAS `preview` environment; EAS CLI's temporary `expo-updates` dependency was removed afterward. No app-store build or submission was made.
- **Remaining issues:** Hasan still needs to open/refresh the preview on the iPhone to confirm the device view.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 phone-fit check in English and Greek

- **Phase:** 17 — Mobile landing fit and localization; no later phase started.
- **Status:** PASS — the landing now fits within an 812px phone viewport in both languages, and the Greek primary button stays inside narrow screens.
- **Summary:** Removed duplicate mobile overrides from the landing CSS and server-rendered HTML that forced large vertical gaps and a tall preview. Tightened the compact layout and allowed the translated CTA to wrap within the viewport. Added Playwright checks for English and Greek at 320px and 375px widths.
- **Changed files:** `src/app/index.tsx`, `src/app/+html.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, screenshot `docs/screenshots/phase-17/home-fit-375-el.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts -g "landing stays focused" --workers=1` — PASS (2 desktop/mobile tests; both languages at widths 320 and 375); `npx eas-cli@latest update --channel preview --message "Fit Home on phone in English and Greek" --environment preview --platform ios` — PASS (update group `11bcbfdd-8a52-4d66-9e4a-d7757f7151c6`, runtime `exposdk:58.0.0`); Expo Go compatibility analyzer — compatible; `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest preview; `npx prettier --check docs/IMPLEMENTATION_LOG.md` — PASS; `git diff --check` — PASS.
- **Browser verification:** Inspected English and Greek at 320×812 and 375×812; the full landing content fits within the viewport and there is no horizontal overflow. Captured Greek at 375×812 in `docs/screenshots/phase-17/home-fit-375-el.png`; Playwright also captured English and desktop layouts. Physical iPhone display remains unverified.
- **Security verification:** No authentication, database, or secret configuration changed. The OTA was published to the existing preview channel only. The temporary `expo-updates` dependency used by EAS CLI was removed afterward; no store build or submission was made.
- **Remaining issues:** Hasan still needs to refresh and confirm the preview on the physical iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 soccer emoji in moving ball

- **Phase:** 17 — Landing animation detail; no later phase started.
- **Status:** PASS — replaced the custom dot ball with the requested ⚽️ emoji while preserving the animated pass and goal sequence.
- **Changed files:** `src/components/demo-player-movement.tsx`, `e2e/phase-16-preview.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts -g "landing choreography" --workers=1` — PASS (2 tests: desktop and mobile; asserts the soccer emoji and animated movement); EAS Expo Go compatibility — compatible; `npx eas-cli@latest update --channel preview --message "Use soccer emoji for animated pitch ball" --environment preview --platform ios` — PASS (update group `e80c08fc-579e-4f38-aad8-21e2f95056e7`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest preview; temporary `expo-updates` dependency removed after publish.
- **Browser verification:** Playwright confirmed the pitch ball renders as ⚽️ and continues moving through the passing sequence at desktop and mobile widths.
- **Security verification:** No auth, database, or secret configuration changed. Update went to preview only; no store submission.
- **Remaining issues:** Direct physical iPhone check remains with Hasan.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 animated authentication screens

- **Phase:** 17 — Sign-in and create-account animation adaptation; no later phase started.
- **Status:** PASS — adapted the supplied sign-in HTML reference across both auth screens, kept the existing EN/EL switch, ONE MORE logo, form fields, theme preference and auth actions, then published the iOS Expo Go preview.
- **Summary:** Added a staggered auth card, logo and form entrance; animated pitch lighting and a moving ⚽️ behind the form; a subtle CTA sheen; native Animated equivalents for reduced-motion-aware entrances, ball travel and CTA sheen; and focus styling using the existing global keyboard ring. The create-account form remains scrollable when its extra fields exceed the viewport. No auth service behavior or dependencies changed.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/components/pitch-backdrop.tsx`, `src/app/(auth)/sign-in.tsx`, `src/app/(auth)/sign-up.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, screenshots in `docs/screenshots/phase-17/auth-{sign-in,sign-up}-{375,1440}-{en,el}.png`, `docs/screenshots/phase-17/auth-live-mobile-375.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` and `npx prettier --check` on changed UI/E2E files — PASS; `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (9 passed, 1 existing desktop-only skip, desktop Chromium 1440×900 and mobile Chromium 375×812); `npm run dev:web -- --port 8091` — PASS; browser console errors — 0; `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npx eas-cli@latest update --channel preview --message "Match animated sign-in and account creation design" --environment preview --platform ios` — PASS (update group `d5806e01-c9c7-46c1-a9fb-8032b211208f`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms this group is latest; `npm ls expo-updates` — empty after removing EAS CLI's temporary install; `git diff --check` — PASS (exit 0).
- **Browser verification:** Inspected live sign-in at 375×812 in dark mode and Greek, confirmed the auth card, pitch markings, light beams, language control, fields and CTA display without horizontal overflow; Playwright also verified English and Greek on sign-in and create-account at 375×812 and 1440×900, the moving ball and auth animations, reduced-motion behavior, and create-account scrolling. Screenshots are under `docs/screenshots/phase-17/`. Physical iPhone was not attached for direct device inspection.
- **Security verification:** Auth services, database access and client-visible configuration were unchanged. The OTA went to the existing iOS `preview` channel only; no store build or submission was made. Expo CLI's temporary `expo-updates` dependency was removed.
- **Remaining issues:** Hasan still needs to open/refresh the preview in Expo Go on the physical iPhone to confirm the device appearance.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-13 — Phase 17 landing page fills the phone viewport

- **Phase:** 17 — Mobile landing layout; no later phase started.
- **Status:** PASS — the compact landing shell now fills the available screen height, distributing unused vertical room between the CTA and match preview so the preview sits closer to the bottom edge with a small bottom inset. The existing content order and headline sizing remain intact.
- **Summary:** Added a viewport-height minimum on compact layouts for Web and native, let the hero/foreground fill that height, and used space-between with 24px vertical padding to distribute the room. Updated the pre-hydration responsive shell to match. Added E2E checks for a full-height shell, a 24–120px CTA-to-preview gap, 320/375px widths, Greek and English, and no horizontal overflow.
- **Changed files:** `src/app/index.tsx`, `src/app/+html.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, screenshots `docs/screenshots/phase-17/home-html-animation-375.png` and `docs/screenshots/phase-17/home-html-animation-1440.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` and `npx prettier --check` on changed files — PASS; `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts -g "landing stays focused" --workers=1` — PASS (2 tests, desktop Chromium and mobile Chromium; each checks English and Greek at 320px and 375px); `npm run dev:web -- --port 8092` — started; `npx eas-cli@latest update --channel preview --message "Fill mobile landing viewport with balanced pitch preview spacing" --environment preview --platform ios` — PASS (update group `1921fed4-b133-4b7f-a7bf-600f3603824f`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms this group is latest; `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible; `npm ls expo-updates` — empty after removing EAS CLI's temporary install; `git diff --check` — PASS (exit 0).
- **Browser verification:** Playwright checked desktop and 375×812 mobile Chromium, including 320px width, both locales, bottom inset, no horizontal overflow and animation. Screenshots are in `docs/screenshots/phase-17/`. No physical iPhone was attached for direct confirmation.
- **Security verification:** No auth, backend, or secrets changed. OTA published to iOS `preview` only; no store build or submission.
- **Remaining issues:** Hasan still needs to refresh the landing in Expo Go on the iPhone to check the device-specific safe area.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 tighten CTA-to-pitch spacing

- **Phase:** 17 — Landing layout correction; no later phase started.
- **Status:** PASS — removed the large expanding gap between the CTA and match preview. The gap now stays between 24px and 48px, with remaining tall-screen space absorbed by the preview card and pitch up to a 210px cap.
- **Summary:** Replaced the compact hero's `space-between` with a fixed 24px gap; let the preview wrapper and card grow and capped the pitch height to retain a wide football-field shape. E2E now checks the bottom inset as well as the middle gap and covers 812px and 932px mobile heights in both locales.
- **Changed files:** `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, screenshot `docs/screenshots/phase-17/home-html-animation-375.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` and focused `npx prettier --check` — PASS; `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts -g "landing stays focused" --workers=1` — PASS (2 projects; desktop/mobile Chromium, English/Greek, widths 320/375px, heights 812/932px); `npx eas-cli@latest update --channel preview --message "Reduce landing gap and balance tall phone layout" --environment preview --platform ios` — PASS (update group `144ea3bf-d12d-4377-84de-e56190ed2461`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms latest update; Expo Go compatibility — compatible; `npm ls expo-updates` — empty after removing EAS CLI's temporary install; `git diff --check` — PASS.
- **Browser verification:** Playwright confirmed the CTA-to-preview and bottom gaps remain small on desktop and mobile dimensions; no horizontal overflow. Refreshed screenshot is `docs/screenshots/phase-17/home-html-animation-375.png`. No physical iPhone was attached for direct confirmation.
- **Security verification:** No auth, backend, or secret handling changed. Published only to iOS `preview`; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go on the iPhone to verify its specific safe-area sizing.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 sign-in background motion match

- **Phase:** 17 — Sign-in and create-account background animation; no later phase started.
- **Status:** PASS — matched the supplied Sign-in HTML's background motions, including the previously missing paired light trails behind the ball; the final iOS Preview update is published.
- **Summary:** Recreated the rolling perspective pitch, 8s/10s floodlight sweeps, offset lamp pulses, floating glow and lights, and the 9s ball arc with the reference's 2s start delay and two offset light trails. The dark auth card uses the reference's translucent surface so background motion remains visible through it. Matched the timing and separate horizontal/vertical motion on native iOS, respected reduced motion, and left the Home backdrop unchanged.
- **Changed files:** `src/components/pitch-backdrop.tsx`, `src/components/auth/AuthPage.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, screenshots `docs/screenshots/phase-17/auth-sign-in-375-en.png`, `auth-sign-in-375-el.png`, and `auth-ball-trail-mobile.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); focused Prettier check — PASS; `npm run build:web` — PASS; `npx playwright test e2e/phase-16-preview.spec.ts -g "sign-in and create-account share"` — PASS (2 desktop/mobile tests, English/Greek; asserts ball and trails' 9s cycles and delays, floor/beams/lights and reduced motion); `npm run dev:web -- --port 8087` — PASS; browser console — 0 errors; `npx eas-cli@latest update --channel preview --message "Add reference ball bounce light trails on auth" --environment preview --platform ios` — PASS (group `4802257f-61e3-41a2-89ad-9440c9788250`, runtime `exposdk:58.0.0`); latest `preview` iOS update confirmed; Expo Go compatibility analyzer — compatible; `npm ls expo-updates` — empty after removing EAS CLI's temporary installation.
- **Browser verification:** Playwright checked sign-in and account creation at 375px mobile and 1440px desktop. Confirmed dark card translucency and computed trail animation timings in the browser; no console errors. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone not directly inspected.
- **Security verification:** No auth, database, or secrets changed. Published to the existing iOS `preview` channel only. The temporary `expo-updates` dependency used by EAS CLI was removed; no store build or submission was made.
- **Remaining issues:** Hasan should refresh the preview on the physical iPhone to check the ball trail appearance and native animation timing directly.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 compact 5v5 preview

- **Phase:** 17 — Landing match preview sizing; no later phase started.
- **Status:** PASS — reduced the 5v5 badge and slightly narrowed and shortened the mobile pitch preview; the iOS Expo Go update is published.
- **Summary:** Reduced the badge to about 52×28px; set the mobile pitch to 96% of its previous inner width and capped its height at 195px, retaining a minimum of 150px. Kept desktop sizing and the formation animations intact.
- **Changed files:** `src/app/index.tsx`, `e2e/phase-16-preview.spec.ts`, refreshed screenshot `docs/screenshots/phase-16/landing-mobile-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); Prettier — PASS; `npm run build:web` — PASS; `npx playwright test e2e/phase-16-preview.spec.ts -g "landing stays focused"` — PASS (2 mobile/desktop test runs, English and Greek, widths 320/375px; confirms preview and badge bounds and no overflow); `npm run dev:web -- --port 8087` — started; `npx eas-cli@latest update --channel preview --message "Slightly reduce landing 5v5 pitch preview" --environment preview --platform ios` — PASS (group `2ead9d7c-d68c-4900-946a-04ed6ab90c23`, runtime `exposdk:58.0.0`); latest preview update confirmed; Expo Go compatibility analyzer — compatible; `npm ls expo-updates` — empty after removing EAS CLI's temporary installation.
- **Browser verification:** Playwright checked mobile widths 320/375px and desktop, both languages; confirmed 5v5 badge bounds, pitch max height/width, fit, and unchanged preview animation. Screenshot: `docs/screenshots/phase-16/landing-mobile-375.png`. Physical iPhone not directly inspected.
- **Security verification:** No auth, database, or secrets changed. Published to the existing iOS `preview` channel only; no store build or submission.
- **Remaining issues:** Hasan should refresh the landing in Expo Go on iPhone to confirm the revised pitch size.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 match supplied Home and auth ball effects

- **Phase:** 17 — Landing and authentication animation fidelity; no later phase started.
- **Status:** PASS — replaced the Home and auth emoji balls with the supplied SVG football drawings, restored the Home ball rotation and light trails, and brought native auth lighting closer to the supplied reference using gradient beams, a gradient sky/glow, and a perspective pitch grid. Sign-in and create-account continue to share the same auth backdrop.
- **Summary:** Added the Expo Go-compatible `react-native-svg` package at the Expo-recommended SDK 58 version. Created a shared football drawing with the reference's panel polygons and seam geometry, including the distinct Home and auth ball proportions. The Home ball now follows the reference spin and scale keyframes with centered translucent trails. The auth ball starts at the reference's delayed entry without an extra fade; native light beams, sky, glow, floor lines, and ball trails use SVG gradients and shapes. Web keeps the reference CSS effects. No auth behavior, copy, page layout, or sizing changed.
- **Changed files:** `src/components/football-ball.tsx`, `src/components/demo-player-movement.tsx`, `src/components/pitch-backdrop.tsx`, `e2e/phase-16-preview.spec.ts`, `package.json`, `package-lock.json`, and this log. Auth screenshots refreshed by the E2E suite under `docs/screenshots/phase-17/`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); focused Prettier — PASS; `npm run build:web` — PASS; `npx playwright test e2e/phase-16-preview.spec.ts --workers=1` — PASS (9 tests, 1 desktop-only skip; Chromium desktop and 375px mobile, Home/auth EN+EL, ball SVG structure, movement, reduced motion and responsive bounds); rerun `npx playwright test e2e/phase-16-preview.spec.ts -g 'sign-in and create-account share the animated' --workers=1` — PASS (2 desktop/mobile tests, including CSS beam gradient/blur); `npm run dev:web -- --port 8093` — started; browser tool could not connect to that server, while local Playwright browser checks passed; Expo Go compatibility analyzer — compatible; final iOS OTA `npx eas-cli@latest update --channel preview --message "Polish reference gradients and motion across Home and auth" --environment preview --platform ios` — PASS (latest update group `e6755422-1cc4-4387-a639-6410a2fd3bb2`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms this group is latest; temporary `expo-updates` dependency removed after publish; `git diff --check` — PASS (only line-ending conversion warnings).
- **Browser verification:** Playwright inspected Home, sign-in, and create-account at desktop and 375×812 mobile widths. Confirmed both locales, pitch ball SVG panel shapes and rotation, passing/goal choreography, auth ball/trails, responsive bounds, and reduced-motion behavior. The standalone browser connector timed out on local `localhost:8093`, so local Playwright supplied the browser evidence. Physical iPhone was not connected for direct native visual inspection.
- **Security verification:** No authentication, Supabase schema, or secret settings changed. Published the iOS OTA to the existing `preview` channel only; no store build or submission. `react-native-svg` is listed as included in Expo Go for the matching SDK.
- **Remaining issues:** Hasan should refresh Expo Go on the iPhone to confirm the native lighting and ball appearance directly.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 use the supplied auth background code directly

- **Phase:** 17 — Sign-in and create-account background fidelity; no later phase started.
- **Status:** PASS — replaced the approximate native auth background with the supplied Sign-in HTML/CSS animation itself, shared by both authentication screens; published the iOS Preview update.
- **Summary:** Added one shared `AuthPitchReference` WebView background for native sign-in and create-account. Its inline HTML/CSS carries the reference's floor perspective and scroll, beam/light movement, floating glow and ten lights, ball bounce/rotation, two offset blurred trails, and reduced-motion behavior. This avoids recreating animation timing with native approximations. The existing web background remains driven by the same reference keyframe names and timing. Form layout and auth behavior were not changed.
- **Changed files:** `src/components/auth/AuthPitchReference.tsx`, `src/components/pitch-backdrop.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, `package.json`, `package-lock.json`, regenerated auth screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (9 passed, 1 expected desktop-only skip; includes sign-in and account creation on desktop/mobile, English/Greek, and reduced motion); `npm run dev:web -- --port 8094` — started; `npx @expo/agent-cli@latest status --no-fingerprint-cache` — Expo Go compatible, SDK 58; `npx eas-cli@latest update --channel preview --message "Use exact supplied sign-in background on both auth screens" --environment preview --platform ios` — PASS (group `0712c8c4-5019-4dc8-82aa-d85409c20e44`, runtime `exposdk:58.0.0`); `npx eas-cli@latest update:list --branch preview --platform ios --json --limit 1` — confirms this group is latest; EAS temporary `expo-updates` removed after publishing (`npm ls expo-updates` reports empty); `npx prettier --check` on changed files — PASS; `git diff --check` — PASS (line-ending conversion warnings only).
- **Browser verification:** Playwright checked sign-in and create-account at mobile Chromium 375×812 and desktop Chromium 1440×900, in English and Greek; confirmed the animation keyframes, timing, ball/trails, and reduced-motion handling. Physical iPhone was not directly inspected.
- **Security verification:** No auth behavior, database, or secrets changed. `react-native-webview` 14.0.1 is Expo Go-compatible with the project's SDK 58. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go on iPhone to verify the native display directly.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 copy the supplied SignIn background verbatim

- **Phase:** 17 — Sign-in and create-account reference fidelity; no later phase started.
- **Status:** PASS — replaced the manually transcribed native backdrop with the CSS and background markup extracted directly from the supplied `SignIn.dc.html`; the same component serves both auth screens.
- **Summary:** The native iOS WebView now receives the original source stylesheet and `.si-root`/`.bg-all` markup, including the exact pitch lines, sweeping beams, pulsing lamps, glow, ten rising dots, bouncing/spinning ball and two blurred ball trails. Added only `id="auth-bg-all"` for existing app instrumentation and kept the original wrapper dimensions/styles. No auth form or product behavior changed.
- **Changed files:** `src/components/auth/AuthPitchReference.tsx`, verification screenshot `docs/screenshots/phase-17/auth-reference-html-390.png`, and this log. Auth screenshots were regenerated by the existing browser test under `docs/screenshots/phase-17/`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); `npm run build:web` — PASS (Metro cache warning recovered with a full crawl); `npm run test:e2e -- e2e/phase-16-preview.spec.ts -g "sign-in and create-account share" --workers=1` — PASS (2 tests, desktop and mobile); focused Prettier — PASS; `git diff --check` — PASS (line-ending conversion warnings only); Expo Go compatibility analyzer — compatible, SDK 58; `npx eas-cli@latest update --channel preview --message "Copy supplied SignIn background code verbatim" --environment preview --platform ios` — PASS (group `ef050d00-c3a7-4fdd-8161-78c6aefe41df`, runtime `exposdk:58.0.0`); latest iOS Preview group confirmed; temporary `expo-updates` removed after publishing.
- **Browser verification:** Playwright checked the shared sign-in/create-account flow at 1440px desktop and 375px mobile; both passed. A second Playwright check loaded the exact embedded reference HTML at 390×844, confirmed the reference animation names/durations/delays, and captured `docs/screenshots/phase-17/auth-reference-html-390.png`. Physical iPhone rendering was not directly inspected.
- **Security verification:** No auth, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** The exact native rendering still needs visual confirmation when Hasan refreshes Expo Go on iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 use the latest ZIP Sign-in reference

- **Phase:** 17 — Sign-in reference viewport and backdrop; no later phase started.
- **Status:** PASS — switched the shared native auth backdrop to the `signin.html` page from the latest `onemore-code.zip`, including its safe viewport metadata and dynamic viewport height.
- **Summary:** Re-extracted the stylesheet, root wrapper, and background markup directly from the latest ZIP's `signin.html`. Sign-in and account creation both use this shared background; only the `auth-bg-all` id is added for app checks. The Home page continues to use the existing `index.html`-based implementation.
- **Changed files:** `src/components/auth/AuthPitchReference.tsx` and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (7 files / 27 tests); focused Playwright auth tests — PASS (desktop and mobile); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending conversion warnings only); Expo Go compatibility analyzer — compatible, SDK 58; `npx eas-cli@latest update --channel preview --message "Use exact latest ZIP sign-in background on auth screens" --environment preview --platform ios` — PASS (group `46d6ecc7-b4a9-4183-beff-1aed64caadbc`, runtime `exposdk:58.0.0`); latest iOS Preview group confirmed; EAS temporary `expo-updates` removed after publishing.
- **Browser verification:** Playwright checked the sign-in and account-creation flows at 1440px desktop and 375px mobile. A separate browser render of the embedded source confirmed the original beam, pitch, lights, glow, and ball animation timings. Physical iPhone rendering was not directly inspected.
- **Security verification:** No auth, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should reopen Expo Go on iPhone and visually confirm the final native screens.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 align the Home header and demo spacing

- **Phase:** 17 — Home spacing refinement; no later phase started.
- **Status:** PASS — kept the logo and language control aligned at the top and moved the demo card 8px lower relative to the sign-in CTA; published the iOS Preview update.
- **Summary:** Added 8px top margin to the demo card wrapper, preserving the reference logo's 60px top alignment and the language switch's centered position in the header. No copy, animation timing, navigation, or other screen behavior changed.
- **Changed files:** `src/components/landing/home-reference-html.ts`, `e2e/phase-16-preview.spec.ts`, refreshed `docs/screenshots/phase-17/home-reference-html-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright reference check — PASS (2 desktop/mobile Chromium cases; header y=14px, language y=22px, CTA-to-demo gap ≥21px); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `ad74fe8b-8920-49d3-8ea5-d7b1ed3fc62f`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing.
- **Browser verification:** Playwright checked the 375×812 reference render and verified the header and CTA/demo spacing; refreshed screenshot saved at `docs/screenshots/phase-17/home-reference-html-375.png`. Physical iPhone was not directly inspected.
- **Security verification:** No auth, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go on iPhone to verify the native logo/header overlay and final spacing directly.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 match Home to the supplied HTML reference

- **Phase:** 17 — Home reference fidelity; no later phase started.
- **Status:** PASS — native Home now renders the supplied `index.html` layout and animations in Expo Go, with app navigation and language switching bridged to the existing app; published the iOS Preview update.
- **Summary:** Embedded the supplied Home HTML/CSS and its coordinated 10-second player/ball animation. Preserved the original 44px display heading, 14px top spacing, pitch/card sizing, copy hierarchy, and footer. English and Greek use the app's translations. The original logo is supplied as a native overlay and retains the reference pop animation. The sign-in CTA opens the existing sign-in route; the language switch updates the saved app locale.
- **Changed files:** `src/app/index.tsx`, `src/components/landing/home-reference-html.ts`, `src/components/landing/ReferenceLandingNative.tsx`, `src/components/landing/home-reference-html.test.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, `docs/screenshots/phase-17/home-reference-html-375.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright source-reference check — PASS (2 desktop/mobile Chromium cases); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending warnings only); `npm run dev:web -- --port 8094` — could not start because port 8094 is already occupied; Expo Go compatibility analyzer — compatible, SDK 58; EAS iOS Preview update — PASS (group `4b043f7b-2b1b-4a6f-9fc7-16c15c7e8554`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing (`npm ls expo-updates` — empty).
- **Browser verification:** Playwright rendered the exact generated HTML at 375×812, checked heading/CTA/card visibility, horizontal overflow, 44px title, 14px top inset, and ball/field animation timing; screenshot saved at `docs/screenshots/phase-17/home-reference-html-375.png`. Physical iPhone was not directly inspected.
- **Security verification:** No authentication, database, or secret settings changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go on iPhone and visually check the actual native overlay and touch behavior. Web still uses the existing React Native landing renderer.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 remove the sign-in form card

- **Phase:** 17 — Sign-in and account-creation presentation; no later phase started.
- **Status:** PASS — removed the outer card frame, surface, and blur from sign-in and create-account while preserving the animated pitch backdrop; published the iOS Preview update.
- **Summary:** The two pitch-backed auth screens now present the form directly over the existing background animation, with comfortable horizontal spacing and centered content. The input controls remain distinct. Other auth pages keep their original card styling.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, regenerated English/Greek sign-in and sign-up screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright sign-in/create-account check — PASS (2 Chromium cases; English and Greek, desktop and mobile); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS (group `89f10c8d-b838-48d8-ab07-4c88a0585d53`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing.
- **Browser verification:** Playwright confirmed the card background is transparent, border is removed, and the pitch backdrop animations remain active. It checked sign-in and account creation in English and Greek at mobile and desktop sizes. Physical iPhone was not directly inspected.
- **Security verification:** No authentication logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go and confirm the centered, card-free form on the iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 match auth card to supplied reference

- **Phase:** 17 — Sign-in and account-creation visual refinement; no later phase started.
- **Status:** PASS — restored the dark glass form card shown in the reference and aligned the sign-in footer links; published the corrected iOS Preview update.
- **Summary:** Sign-in and create-account retain the animated pitch backdrop and now use a centered, softly bordered dark card with subtle blur. Typography, labels, inputs, language control, and links use high contrast against the dark scene. The sign-in prompt and create-account link share one row like the supplied image. Non-pitch auth screens retain their original card appearance.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/app/(auth)/sign-in.tsx`, `src/global.css`, `e2e/phase-16-preview.spec.ts`, refreshed auth screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright sign-in/create-account check — PASS (2 Chromium cases, English/Greek, desktop/mobile; card surface, text contrast, and animated backdrop checked); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS (group `ff8527a0-b40b-40bf-80a4-28e7fdc3d9ec`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing.
- **Browser verification:** Playwright checked the updated form at 375×812 and desktop size in English and Greek. Visual screenshot: `docs/screenshots/phase-17/auth-sign-in-375-en.png`. Physical iPhone was not directly inspected.
- **Security verification:** No auth logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go on iPhone and confirm the card matches the reference.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 center sign-in without manual scrolling

- **Phase:** 17 — Sign-in viewport fit; no later phase started.
- **Status:** PASS — the sign-in card is now centered in the available screen without manual scrolling; keyboard appearance adjusts the view so fields stay accessible; published the iOS Preview update.
- **Summary:** Sign-in uses a centered, non-scrollable layout while the keyboard is closed. When the iOS keyboard opens, `KeyboardAvoidingView` shifts the form. Sign-up keeps its scroll view for its longer form. Added explicit no-inset behavior to auth scroll views so iOS safe-area adjustment does not push form content down.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/app/(auth)/sign-in.tsx`, `e2e/phase-16-preview.spec.ts`, refreshed sign-in screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright auth test — PASS (2 Chromium cases, English/Greek, desktop/mobile; sign-in card center checked after entrance animation); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `ef7620d2-ea09-4094-b34c-9c655943ab3e`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing.
- **Browser verification:** Playwright confirmed the full sign-in card stays centered at mobile and desktop sizes, while sign-up remains responsive and scrollable. Screenshot: `docs/screenshots/phase-17/auth-sign-in-375-en.png`. Physical iPhone was not directly inspected.
- **Security verification:** No authentication logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go and confirm the card position on iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 compact forms at current iPhone dimensions

- **Phase:** 17 — Auth layout correction for iPhone viewport; no later phase started.
- **Status:** PARTIAL — responsive mobile preview passes, but native iPhone smoke could not be run in this environment.
- **Summary:** The previous compact breakpoint missed common iPhones around 393×852, leaving the auth card too tall for the screen. Expanded the compact layout breakpoint to cover screens under 900 points high or up to 430 points wide. This reduces form padding, gaps, title, and input sizes so both forms fit and center while the pitch remains full-screen.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `e2e/phase-16-preview.spec.ts`, `docs/screenshots/phase-17/auth-sign-in-393-en.png`, `docs/screenshots/phase-17/auth-sign-up-393-en.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright iPhone viewport check — PASS (393×852; both routes fully inside viewport and centered); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `5a083810-b12f-4a24-82f9-168a8da4515a`, runtime `exposdk:58.0.0`); `update:list` — PASS, confirms this is latest iOS preview group; temporary `expo-updates` installed by EAS was removed after publishing.
- **Browser verification:** Chromium mobile emulation checked 393×852 and captured the full sign-in and signup screens. Screenshots: `docs/screenshots/phase-17/auth-sign-in-393-en.png`, `docs/screenshots/phase-17/auth-sign-up-393-en.png`. No iPhone is connected to this computer; EAS Simulator reports that it is not enabled on the `hasan-jahouse` plan, so native iPhone behavior remains unverified.
- **Security verification:** No authentication logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should reload ONE MORE in Expo Go to get the update and verify it on the physical iPhone.
- **Next phase:** Continue Phase 17 after a native phone smoke check; Phase 18 not started.

### 2026-11-14 — Phase 17 show a visible preview update marker

- **Phase:** 17 — Preview build identification; no later phase started.
- **Status:** PARTIAL — the visible marker and mobile layout pass browser emulation; native iPhone verification is still unavailable.
- **Summary:** Added a small lime `PHONE PREVIEW LIVE` badge to the auth card (Greek-localized on Greek screens) so Hasan can confirm that Expo Go loaded the newly published bundle. Kept the compact iPhone layout and card centering changes.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, refreshed iPhone-size auth screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; focused Playwright test at 393×852 — PASS (badge visible, both cards fit and center); EAS iOS Preview update — PASS (group `cb364d8d-3c0c-4b8d-9725-f40734b98be2`, runtime `exposdk:58.0.0`); `update:list` — PASS, confirms this is latest iOS preview group; temporary `expo-updates` installed by EAS removed after publishing.
- **Browser verification:** Mobile Chromium at 393×852 checked both auth routes and showed the badge. Screenshot: `docs/screenshots/phase-17/auth-sign-in-393-en.png`. EAS Simulator unavailable on the current Expo plan and no physical iPhone is connected; native rendering not directly verified.
- **Security verification:** No auth logic, database, or secrets changed. Published only to the existing iOS `preview` channel.
- **Remaining issues:** Reload ONE MORE in Expo Go; the `PHONE PREVIEW LIVE` badge should appear if this update is loaded. If it does not, Expo Go is still showing a cached/older bundle.
- **Next phase:** Continue Phase 17 after the phone smoke check; Phase 18 not started.

### 2026-11-14 — Phase 17 center auth card in the native viewport

- **Phase:** 17 — iOS auth card placement correction; no later phase started.
- **Status:** PARTIAL — card centering and fit pass mobile browser checks; awaiting physical iPhone confirmation.
- **Summary:** Removed the temporary preview badge after it disrupted the design. With the keyboard closed, pitch auth screens now use a full-height centered `View` instead of a `ScrollView` content container, which had positioned the card too low on the phone. The keyboard switches the screen to a scroll view so fields remain reachable. Kept compact spacing for 393×852 screens.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `e2e/phase-16-preview.spec.ts`, refreshed auth screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright iPhone viewport check — PASS (393×852; sign-in/signup cards inside the viewport and centered); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `c9375a34-da16-433f-b18a-16abb9dc3135`, runtime `exposdk:58.0.0`); `update:list` — PASS and confirms latest iOS preview group; temporary `expo-updates` removed after publishing.
- **Browser verification:** Chromium mobile viewport at 393×852 checked both forms and captured the sign-in screen at `docs/screenshots/phase-17/auth-sign-in-393-en.png`. EAS Simulator is not enabled on this Expo plan; no physical iPhone is connected to this computer.
- **Security verification:** No auth logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** The updated card must still be visually confirmed on Hasan's iPhone.
- **Next phase:** Continue Phase 17 after the physical phone check; Phase 18 not started.

### 2026-11-14 — Phase 17 anchor auth layout to the full screen

- **Phase:** 17 — Final auth placement correction; no later phase started.
- **Status:** PARTIAL — tested at iPhone viewport in browser; waiting for physical iPhone screenshot to confirm native placement.
- **Summary:** Removed the preview badge. The pitch auth card now sits in an absolute-fill screen container with centered alignment, rather than inheriting a measured content height. The closed-keyboard path avoids ScrollView layout; opening the keyboard switches back to a scroll view.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `e2e/phase-16-preview.spec.ts`, refreshed sign-in/sign-up screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright auth test — PASS at 393×852 for both forms; `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `c3cda310-158a-4d7d-9e6e-cc758fdaccd7`, runtime `exposdk:58.0.0`); `update:list` — PASS and confirms latest iOS preview group; temporary `expo-updates` removed after publish.
- **Browser verification:** Mobile Chromium at 393×852 confirms the whole card is within and centered in the viewport; screenshot `docs/screenshots/phase-17/auth-sign-in-393-en.png`. Native iPhone is not connected, and EAS Simulator is not enabled on the current plan.
- **Security verification:** No authentication logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Need one screenshot from the current physical iPhone update to verify native layout before marking complete.
- **Next phase:** Continue Phase 17 after the physical phone verification; Phase 18 not started.

### 2026-11-14 — Phase 17 respect safe area on native landing page

- **Phase:** 17 — Landing page top inset and vertical balance; no later phase started.
- **Status:** PARTIAL — tested in a mobile browser with iPhone safe-area values; physical iPhone not connected.
- **Summary:** The native landing screen is HTML rendered inside a full-screen WebView, with a second React Native logo overlay. The HTML root and overlay logo both started 14px from the view top, causing overlap with iOS status content. Passed safe-area insets into the WebView HTML and shifted the native logo below the status bar. Increased the CTA-to-demo gap from 8px to 18px and heading from 44px to 48px.
- **Changed files:** `src/components/landing/home-reference-html.ts`, `src/components/landing/ReferenceLandingNative.tsx`, `e2e/phase-16-preview.spec.ts`, screenshot `docs/screenshots/phase-17/home-reference-html-393-safe.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run test:e2e -- e2e/phase-16-preview.spec.ts --workers=1` — PASS (13 passed, 1 skipped); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `0518c323-2b65-4111-a1a0-dc8afbe1f459`, runtime `exposdk:58.0.0`); `update:list` — PASS, confirms latest iOS preview group; temporary `expo-updates` removed after publishing.
- **Browser verification:** 393×852 mobile viewport with top inset 59px and bottom inset 34px. Header starts at 73px, language control at 81px, CTA-to-demo gap exceeds 31px; heading is 48px. Screenshot: `docs/screenshots/phase-17/home-reference-html-393-safe.png`.
- **Security verification:** No authentication logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Native rendering still needs a physical iPhone check; EAS Simulator is not enabled on the current plan.
- **Next phase:** Continue Phase 17 after the physical iPhone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 fit both auth forms on one phone screen

- **Phase:** 17 — Mobile sign-in and account-creation fit; no later phase started.
- **Status:** PASS — both auth forms fit one 375×812 mobile screen with the same animated pitch background; scrolling is disabled until the keyboard opens; published iOS Preview update.
- **Summary:** Sign-in and sign-up use the centered form layout. Compact mobile spacing reduces title, field, and form gaps only on short/narrow screens. The scroll view remains available while the keyboard is open so users can reach focused inputs. Background pitch animation and card treatment are unchanged.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/app/(auth)/sign-up.tsx`, `e2e/phase-16-preview.spec.ts`, refreshed English/Greek auth screenshots under `docs/screenshots/phase-17/`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright auth test — PASS (2 Chromium cases, English/Greek, desktop/mobile; card boundaries verified fully inside viewport); `npm run build:web` — PASS; focused Prettier — PASS; EAS iOS Preview update — PASS (group `7088664e-c331-492d-9f5e-c81210719ea5`, runtime `exposdk:58.0.0`); `update:list` confirms this is the latest preview iOS group; removed temporary `expo-updates` after publishing.
- **Browser verification:** Playwright verified sign-in and sign-up cards fully fit at mobile 375×812 and desktop 1440×900 in English and Greek. Screenshots: `docs/screenshots/phase-17/auth-sign-in-375-en.png`, `docs/screenshots/phase-17/auth-sign-up-375-en.png`. Physical iPhone was not directly inspected.
- **Security verification:** No auth logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go and confirm both forms on the iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 keep auth card centered over full-screen pitch

- **Phase:** 17 — Auth viewport positioning correction; no later phase started.
- **Status:** PASS — both forms are centered in the available screen while the animated pitch remains full-screen; manual scrolling is enabled only while the keyboard is open.
- **Summary:** Removed the keyboard-avoiding wrapper that was shifting the card down on iPhone. Kept the full-screen pitch backdrop and centered content layout. The direct scroll view stays centered and does not scroll with the keyboard closed; it becomes scrollable on keyboard appearance so focused fields remain reachable.
- **Changed files:** `src/components/auth/AuthPage.tsx`, refreshed screenshots `docs/screenshots/phase-17/auth-sign-in-375-en.png` and `docs/screenshots/phase-17/auth-sign-up-375-en.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright auth check — PASS (2 cases, English/Greek on desktop/mobile); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending warnings only); `npm run dev:web -- --host localhost` — started on port 8083; EAS iOS Preview update — PASS (group `38581695-62d5-4332-a0b2-7c2f450e4fec`, runtime `exposdk:58.0.0`); `update:list` — PASS, confirms this is the latest iOS preview group; temporary `expo-updates` installed by EAS was removed after publishing.
- **Browser verification:** Playwright visually and geometrically checked the auth cards at 375×812 and desktop size in English and Greek. Both mobile cards fit within the viewport; sign-in card is centered. Screenshots: `docs/screenshots/phase-17/auth-sign-in-375-en.png`, `docs/screenshots/phase-17/auth-sign-up-375-en.png`. Physical iPhone was not directly inspected.
- **Security verification:** No auth logic, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should refresh Expo Go and confirm the card position on iPhone.
- **Next phase:** Continue Phase 17 after the phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 match password recovery to sign-in theme

- **Phase:** 17 — Auth route visual consistency; Phase 18 not started.
- **Status:** PARTIAL — Web mobile/desktop verification passed and the iOS Expo Go preview was published; waiting for the owner to inspect on the physical iPhone.
- **Summary:** Forgot-password now uses the same full-screen pitch background, dark glass form, language control colors, and staged form entrance as sign-in. Password-reset fields, copy, and behavior remain specific to recovery.
- **Changed files:** `src/app/(auth)/forgot-password.tsx`, `e2e/phase-16-preview.spec.ts`, screenshot `docs/screenshots/phase-17/forgot-password-pitch-393.png`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (8 files / 29 tests, exit 0); `npm run build:web` — PASS (exit 0); `npx prettier --check "src/app/(auth)/forgot-password.tsx" e2e/phase-16-preview.spec.ts` — PASS (exit 0); focused Playwright test — PASS (2 passed, desktop 1440×900 and mobile 393×852); `git diff --check` — PASS (line-ending warnings only); `npx eas-cli@latest update --channel preview --message "Match password recovery page to sign-in pitch theme" --environment preview --platform ios` — PASS; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, latest group `303fc120-faf8-469b-9050-e7fa277759ff`; temporary `expo-updates` dependency removed after publishing.
- **Browser verification:** Playwright compared root/card colors directly with `/sign-in`, confirmed pitch animation DOM and recovery controls, and captured `docs/screenshots/phase-17/forgot-password-pitch-393.png`. The test's web server exported and served the app on port 8090. Physical iPhone was not inspected by Codex.
- **Security verification:** No auth service, database, secrets, or account behavior changed. Published only an iOS update to the existing `preview` channel; no store build or submission.
- **Remaining issues:** Owner should reload ONE MORE in Expo Go and confirm the recovery page visually on iPhone.
- **Next phase:** Continue Phase 17 after phone preview check; Phase 18 not started.

### 2026-11-14 — Phase 17 email-code password recovery

- **Phase:** 17 — Auth recovery flow; Phase 18 not started.
- **Status:** PARTIAL — implementation and mocked browser flow pass; live email delivery and a real iPhone recovery remain unverified.
- **Summary:** Normal sign-in remains email plus password, with no OTP on each login. Forgot-password now sends a Supabase recovery code, verifies it in-app, then accepts and saves a new password before signing out. Both success and send-failure copy are generic and do not reveal whether an email belongs to an account. Updated the hosted Supabase Reset password template from a confirmation link to `{{ .Token }}`; project OTP length is 8. The template was saved and reloaded to confirm persistence.
- **Changed files:** `src/features/auth/auth-service.ts`, `src/app/(auth)/forgot-password.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-16-preview.spec.ts`, `docs/05_QA_TEST_MATRIX.md`, `docs/OPERATIONS_RUNBOOK.md`, `README.md`, screenshot `docs/screenshots/phase-17/forgot-password-pitch-393.png`, and this log. Hosted Supabase Auth reset email template was also updated.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS (exit 0); `npm run test:e2e -- e2e/phase-16-preview.spec.ts --grep "password recovery verifies|forgot-password uses" --workers=1` — PASS (4/4 desktop/mobile cases); `npm run dev:web -- --host localhost` — PASS, server started on port 8083 because 8081 was occupied; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, confirms latest iOS Preview group `fda77e7f-10d6-4a35-b895-1ebbf010d2e5`; temporary `expo-updates` dependency removed after publication and confirmed absent.
- **Browser verification:** Playwright checked desktop Chromium 1440×900 and mobile Chromium 393×852, confirmed recovery styling matches sign-in, and exercised the staged recovery flow against mocked Supabase Auth endpoints, including rejection of an invalid/expired code and acceptance of the recovery code before password update. Screenshot: `docs/screenshots/phase-17/forgot-password-pitch-393.png`. This does not verify real mailbox delivery or native iPhone rendering.
- **Security verification:** No database schema or secret values changed. Normal login still uses password authentication. Reset responses do not expose account existence; the hosted email template contains only the recovery token placeholder. Published only an iOS update on the existing `preview` channel; no store build/submission.
- **Remaining issues:** The real email/OTP delivery path has not been tested with a verified registered mailbox, and Hasan still needs to confirm the flow on the physical iPhone. Supabase template and configured 8-digit OTP length are in place.
- **Next phase:** Continue Phase 17 after real mailbox/iPhone smoke confirmation; Phase 18 not started.

### 2026-11-14 — Phase 17 one-time signup verification and duplicate-email guidance

- **Phase:** 17 — Email/password signup and confirmation; Phase 18 not started.
- **Status:** PARTIAL — browser flow and preview publish pass; real email delivery/OTP acceptance on a physical iPhone is not verified.
- **Summary:** Preserved signup fields (English name, private phone, email, password, confirmation and terms) and the 8-character minimum. New signups continue to the 8-digit email verification step, then onboarding after verification; normal sign-in remains email/password. The form now detects Supabase's obfuscated duplicate response (`identities: []`) and shows “This email is already registered. Sign in instead.” Supabase already-confirmed email errors continue to map to the same localized hint. Updated the hosted Confirm signup email template to a single bilingual EN/EL OTP message using `{{ .Token }}`; confirmed email verification is enabled and reloaded the template to confirm it persisted.
- **Changed files:** `src/app/(auth)/sign-up.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-03-auth.spec.ts`, `docs/05_QA_TEST_MATRIX.md`, `docs/OPERATIONS_RUNBOOK.md`, `README.md`, and this log. Hosted Supabase Auth Confirm signup template was also corrected.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS (exit 0); `npx prettier --check` on changed files — PASS; `npm run test:e2e -- e2e/phase-03-auth.spec.ts --grep "successful signup|existing account|obfuscated duplicate|expired signup code" --workers=1` — PASS (8/8 desktop/mobile cases); `npm run dev:web -- --host localhost --port 8091` — started; EAS iOS Preview update — PASS, group `a9e34f5a-8ac0-4b7b-903a-ad5086a9ee04`, runtime `exposdk:58.0.0`; `update:list` — PASS, confirms this is latest iOS Preview group; removed temporary `expo-updates` package after publishing; `git diff --check` — PASS (line-ending warnings only).
- **Browser verification:** Playwright E2E tested successful signup metadata (English name and phone), resend cooldown, expired code, duplicate error response, and Supabase's obfuscated empty-identities duplicate response on desktop Chromium and mobile Chromium. The live dev route `/sign-up` also loaded at `http://localhost:8091/sign-up`; screen showed name, phone, email, password, confirmation, terms and create-account controls. Two React Native Web warnings appeared for native accessibility props on the decorative auth background; no signup-flow failures observed.
- **Security verification:** No schema or secret values changed. Confirm Email remains enabled. Duplicate response is detected from Supabase's signup response; no admin API/service key or account enumeration query was added. Published only to iOS `preview`; no store build/submission.
- **Remaining issues:** Real signup email delivery and OTP acceptance are still unverified with a registered test mailbox, and native iPhone rendering is not directly inspected. Supabase's dashboard shows a billing grace-period notice, so confirm project quota/service availability if live signup requests fail.
- **Next phase:** Continue Phase 17 after a real mailbox/iPhone signup smoke test; Phase 18 not started.

### 2026-11-14 — Phase 17 keep credential fields mounted while keyboard opens

- **Phase:** 17 — Auth input focus; Phase 18 not started.
- **Status:** PARTIAL — the shared keyboard/focus bug was corrected and browser checks pass; physical iPhone typing still needs owner confirmation.
- **Summary:** Sign-in, signup, recovery and verification fields share `AuthPage`. Its native keyboard handler previously replaced the centered `View` subtree with a `ScrollView` as soon as the keyboard appeared, which remounted the active `TextInput` and could drop focus. `AuthPage` now keeps the `ScrollView` and all fields mounted from first render; it only enables scrolling when the keyboard is visible. Its flex-growing content container preserves centering when the keyboard is closed.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `e2e/phase-03-auth.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS (exit 0); focused Prettier — PASS; Playwright auth input tap/type test — PASS (2/2 mobile + desktop); Playwright auth layout/fit tests — PASS (4/4 mobile + desktop); `npm run dev:web -- --host localhost --port 8091` — started; EAS iOS Preview update — PASS, group `cf71eb3a-a347-4bbc-8c3b-e5c3bfaa485c`, runtime `exposdk:58.0.0`; `update:list` — PASS, confirms this is the latest iOS Preview group; removed temporary `expo-updates` package after publishing; `git diff --check` — PASS (line-ending warnings only).
- **Browser verification:** Playwright typed into sign-in email/password, signup name/phone, reset email and verification code on a mobile viewport; all values updated. Desktop and mobile viewport checks confirmed auth cards still fit and center. Web browser checks cannot reproduce the native iOS keyboard lifecycle.
- **Security verification:** No auth requests, credentials, schema or secret values changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Hasan should reload ONE MORE in Expo Go and tap/type in a sign-in field and signup field on the iPhone to confirm keyboard focus is retained natively.
- **Next phase:** Continue Phase 17 after physical iPhone input check; Phase 18 not started.

### 2026-11-14 — Phase 17 restore centered auth forms after focus fix

- **Phase:** 17 — Auth layout and input focus correction; Phase 18 not started.
- **Status:** PARTIAL — mobile and desktop browser checks pass and the fix is on Expo Go Preview; direct physical iPhone confirmation remains outstanding.
- **Summary:** The prior focus fix preserved inputs but let the form card shift below the center on mobile. `AuthPage` now keeps a full-screen centered wrapper and the same scroll view mounted; scroll is enabled only while the keyboard is visible. This restores centered sign-in/signup placement without remounting the focused fields.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `e2e/phase-03-auth.spec.ts`, refreshed screenshots `docs/screenshots/phase-17/auth-sign-in-393-en.png` and `docs/screenshots/phase-17/auth-sign-up-393-en.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); focused Playwright auth input and layout checks — PASS (6/6); `npm run build:web` — PASS; focused Prettier — PASS; `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS, group `fd9436cb-3105-4c3d-ba53-c8cef6ccbe5c`, runtime `exposdk:58.0.0`; `update:list` confirms it is latest; removed temporary `expo-updates` dependency after publishing.
- **Browser verification:** Playwright confirmed sign-in and signup card centering and typed into auth fields on mobile and desktop. Screenshots: `docs/screenshots/phase-17/auth-sign-in-393-en.png`, `docs/screenshots/phase-17/auth-sign-up-393-en.png`. Browser simulation cannot fully reproduce iOS keyboard behavior; no physical iPhone was directly inspected.
- **Security verification:** No auth logic, database, or secrets changed. Published only to existing iOS `preview`; no store build or submission.
- **Remaining issues:** Hasan should reload Expo Go and confirm the forms are centered and fields accept typing on iPhone.
- **Next phase:** Continue Phase 17 after iPhone confirmation; Phase 18 not started.

### 2026-11-14 — Phase 17 shared app visual redesign

- **Phase:** 17 — Shared in-app design system and navigation polish; Phase 18 not started.
- **Status:** PARTIAL — shared mobile/desktop UI and focused navigation checks pass; full screenshot matrix exceeded its 8-minute test limit, and a physical iPhone check is still outstanding.
- **Summary:** Unified app pages around the ONE MORE pitch palette, Barlow display and Inter interface typography, clearer title hierarchy, calmer card surfaces, lime actions, empty-state pitch marks, and a compact five-item icon navigation. Added Greek-safe font fallback and responsive shell breakpoints. Updated the landing navigation test to cover the language toggle and current sign-in CTA. Hid native-only decorative accessibility props on Web to remove React warnings.
- **Changed files:** `src/app/_layout.tsx`, `src/components/layout/AppPage.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/AppNavigation.tsx`, `src/components/auth/AuthPage.tsx`, `src/components/pitch-backdrop.tsx`, `src/components/football-ball.tsx`, `src/app/index.tsx`, `e2e/phase-02.spec.ts`, `package.json`, `package-lock.json`, screenshots `docs/screenshots/phase-17/home-redesign-393.png`, `docs/screenshots/phase-17/home-redesign-393-el.png`, `docs/screenshots/phase-17/explore-mobile-greek-final.png`, `docs/screenshots/phase-17/sign-in-app-redesign-393.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS; `npm run dev:web -- --port 8092` — started and browser inspected; `npm run test:e2e -- e2e/phase-02.spec.ts --grep "main navigation" --workers=1` — PASS (2 Chromium cases); full `phase-14-quality` visual matrix — PARTIAL, did not finish before its 8-minute limit and was stopped; `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS, group `ae9d8496-0f64-410f-a5f8-84aa606b4f27`, runtime `exposdk:58.0.0`; `update:list --branch preview --limit 1` — PASS, confirms the published group. EAS added `expo-updates`, retained for the configured OTA update flow.
- **Browser verification:** Inspected sign-in and home at 393×852, and Greek explore at 375×812. Confirmed centered sign-in card, responsive shell/navigation, Greek typography, no horizontal overflow, and no visible React warning toast after the web-only accessibility fix. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone was not directly inspected.
- **Security verification:** No auth service, database, or secret values changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Run the complete visual matrix with a larger timeout when practical; owner should refresh Expo Go to inspect the published update on iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Onboarding keyboard visibility and dismissal

- **Phase:** 17 — onboarding form interaction; Phase 18 not started.
- **Status:** PARTIAL — responsive keyboard behavior is implemented and validated by lint/typecheck/export; Expo Preview is published, physical iPhone review remains pending.
- **Summary:** Wrapped the onboarding form in a platform-aware `KeyboardAvoidingView`, made the controls scrollable while the keyboard is open, preserved taps on form controls, and dismisses the keyboard when tapping outside. No profile data flow or backend behavior changed.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx` and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run build:web` — PASS; `git diff --check` — PASS; automated tests were not run in this session; `npm run dev:web -- --host localhost` — PASS (localhost:8083); Playwright sign-in page opened with zero browser errors.
- **Expo Preview:** Published to `preview` for iOS and Android, runtime `exposdk:58.0.0`, update group `cd89cdee-d23f-48b5-b824-1d14b127446f` (iOS `01a1db4f-d237-719d-b827-90f42074edae`, Android `01a1db4f-d237-7001-ad99-6a5eb0ffd383`); [EAS update](https://expo.dev/accounts/hasan-jahouse/projects/one-more/updates/cd89cdee-d23f-48b5-b824-1d14b127446f).
- **Browser verification:** Web sign-in rendered as expected at localhost:8083 with zero console errors. Native keyboard interaction is not available to verify on this Windows host; the user must confirm it in Expo Go on iPhone.
- **Security verification:** No database, auth, permissions, secrets, or account flows changed. No migration required.
- **Remaining issues:** Confirm the name field remains visible while typing and tapping outside dismisses the keyboard on iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Keep onboarding name visible while typing

- **Phase:** 17 — onboarding keyboard behavior; Phase 18 not started.
- **Status:** PARTIAL — automatic keyboard layout and preview restoration are implemented and published; iPhone interaction still needs the user's device review.
- **Summary:** When the keyboard opens, the player-card preview compacts so the name field moves into the available viewport; iOS keyboard insets are adjusted, and the form scroll resets to its top when the keyboard closes. The preview returns to its original flexible size after dismissal. The outside-tap keyboard dismissal remains enabled.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx` and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run build:web` — PASS; `git diff --check` — PASS; automated tests not run; native keyboard behavior not testable on this Windows host.
- **Expo Preview:** Published to `preview` for iOS and Android at runtime `exposdk:58.0.0`, update group `5cb17dff-346d-45f3-b798-4bd297707361` (iOS `01a1db55-7823-7713-84b7-40d102cc062a`, Android `01a1db55-7823-7b21-b45d-dd2b032c2085`); [EAS update](https://expo.dev/accounts/hasan-jahouse/projects/one-more/updates/5cb17dff-346d-45f3-b798-4bd297707361).
- **Security verification:** No auth, database, permissions, or secrets changed; no migration required.
- **Remaining issues:** Confirm on iPhone that the name stays visible during typing, then the original layout returns after closing the keyboard.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 04 Cyprus-wide city and area choices

- **Phase:** 04 — profile location catalog; Phase 18 not started.
- **Status:** PARTIAL — Supabase data and app changes are verified and the Expo Preview update is published; physical iPhone review is pending.
- **Summary:** Expanded the location catalog from Nicosia only to Nicosia, Limassol, Larnaca, Paphos, Famagusta and Kyrenia, each with selectable areas. Kept existing Nicosia rows and added an idempotent location-data migration. City choices now wrap across three columns on onboarding; the copy now describes the football community as Cyprus-wide in English and Greek. The profile, Explore and creation screens load cities/areas from Supabase, so no other picker data is hardcoded.
- **Changed files:** `supabase/migrations/20261114184303_cyprus_city_areas.sql`, `supabase/tests/phase_04_profile_preferences.test.sql`, `src/features/profile/PlayerOnboarding.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `README.md`, `docs/01_PRODUCT_REQUIREMENTS.md`, `docs/04_MASTER_EXECUTION_PLAN.md`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (38/38); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-onboarding-steps.spec.ts --project=mobile-chromium --workers=1` — PASS (2/2); `git diff --check` — PASS; `npx eas-cli@latest update --channel preview --environment preview --message "Add Cyprus cities and areas"` — PASS, group `f985c218-377d-4c22-8570-35a146fb3d45`, iOS update `01a1db65-72ba-79af-afef-0052a65c1426`, Android update `01a1db65-72ba-7594-9dba-a19d464d726d`.
- **Supabase:** Applied migration `cyprus_city_areas` to ONE MORE (`ejlyaerurkjgsylrsthl`), recorded remotely as `20261114184303`. Verified six city rows and their area counts (8 Nicosia, 9 Limassol, 9 Larnaca, 10 Paphos, 8 Famagusta, 4 Kyrenia). Verified public client access to `cities` with nested areas via the publishable key; RLS/grants were not changed.
- **Browser verification:** Web signup inspected at 393×852 in English and Greek; Cyprus-wide copy is present and there are zero console errors. Mobile Chromium onboarding verified all six city options, Famagusta → Paralimni area filtering, full four-step flow, and optional skip path. The physical iPhone was not inspected.
- **Security verification:** Additive location catalog only; existing RLS, grants, and user data were unchanged. No secret values were exposed. No store build or submission.
- **Remaining issues:** Ask the user to confirm the city and area selectors on iPhone Expo Go.
- **Next phase:** Continue Phase 17 after Expo Go review; Phase 18 not started.

### 2026-11-14 — Phase 17 Persist Supabase sessions across app reloads

- **Phase:** 17 — Authentication session persistence; Phase 18 not started.
- **Status:** PARTIAL — native persistence fix is implemented, verified by unit/build/browser checks, and published to Expo Go preview. Physical iPhone session restore remains to be confirmed by the user.
- **Summary:** Replaced the custom native SecureStore write path with Supabase's supported AsyncStorage-backed session storage. Existing SecureStore sessions are read and migrated on first launch, preserving signed-in users when possible; sign-out clears both stores. Native app-state handling starts token refresh when foregrounded and stops it in the background. Supabase `persistSession` and `autoRefreshToken` remain enabled, so sessions survive reloads and refresh until Supabase expiry/revocation or sign-out.
- **Changed files:** `src/lib/supabase.ts`, `src/lib/native-auth-session-storage.ts`, `src/lib/auth-session-storage.ts`, `src/lib/auth-session-storage.test.ts`, and this log.
- **Checks:** `npm run lint` — PASS (0 warnings); `npm run typecheck` — PASS; `npm run test:run` — PASS (10 files / 35 tests); `npm run build:web` — PASS; `npx expo install --check` — PASS; `npx playwright test e2e/phase-03-auth.spec.ts --project=desktop-chromium --project=mobile-chromium --workers=1` — PASS (26/26); `npm run dev:web -- --port 8098` — PASS, served sign-in screen; Playwright sign-in snapshot and browser console — PASS (0 errors); `git diff --check` — PASS (line-ending warnings only); EAS update — PASS, group `473b1c61-1a8c-43a0-83e3-99b999bd0c48`, iOS update `01a1da6b-ab87-7812-b53c-66061de76654`, Android update `01a1da6b-ab87-772a-83f7-f334c1541cda`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, confirmed latest group.
- **Browser verification:** Opened local `/sign-in` on the Expo web app and confirmed the logo, language switch, email/password fields, and sign-in action render with no console errors. Auth flow suite passed at desktop and mobile viewport sizes. Physical iPhone/Expo Go session restore was not directly inspected.
- **Security verification:** No database, RLS, credentials, or Supabase expiry settings changed. Session data stays in device-local AsyncStorage; prior SecureStore session data is migrated locally. Published only to the existing Expo `preview` branch; no store build or submission.
- **Remaining issues:** Refresh/reopen ONE MORE in Expo Go on iPhone, sign in once if the old session could not be migrated, then close/reopen the app to confirm it remains signed in. Session lifetime continues to follow the Supabase project policy.
- **Next phase:** Continue Phase 17 after user confirms iPhone session restore; Phase 18 not started.

### 2026-11-14 — Phase 17 floating Create navigation button

- **Phase:** 17 — App navigation refinement; Phase 18 not started.
- **Status:** PASS — the bottom bar now follows the supplied floating-center-button reference across English/Greek and light/dark browser views; the update is on iOS Preview.
- **Summary:** Raised the center Create action in a lime circular button with a clear plus, increased the icon and label sizing, softened inactive destinations, kept the active destination highlighted, and changed the Teams glyph to a shield. The large floating action is limited to the mobile bottom bar; tablet and desktop navigation keep their horizontal/sidebar forms.
- **Changed files:** `src/components/layout/AppNavigation.tsx`, screenshots `docs/screenshots/phase-17/navigation-concept-mobile-dark.png`, `docs/screenshots/phase-17/navigation-tablet.png`, `docs/screenshots/phase-17/navigation-desktop.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS; `npm run dev:web -- --port 8092` — started and inspected; `npm run test:e2e -- e2e/phase-02.spec.ts --grep "main navigation" --workers=1` — PASS (2/2 desktop/mobile); `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS, group `4465fbcb-80b8-4478-9b9b-57dae3eabbf6`, runtime `exposdk:58.0.0`; `update:list --branch preview --limit 1` — PASS.
- **Browser verification:** Inspected the new navigation at 393×852 mobile, 768×1024 tablet, and 1440×900 desktop; checked the mobile bar in dark Greek and light Greek. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone was not directly inspected.
- **Security verification:** No auth, database, or secret values changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Owner should refresh Expo Go to review on the iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Explore games redesign

- **Phase:** 17 — Authenticated Explore experience; Phase 18 not started.
- **Status:** PARTIAL — responsive Explore UI and filters passed Web checks and the iOS Preview update is published. A physical iPhone check is outstanding, and the hosted project currently has no upcoming matches to render real match cards during browser review.
- **Summary:** Rebuilt Explore around the supplied discovery layout: compact brand/language header, format selector, area and more-filter selectors, result count, and accessible bottom sheets for area and additional filters. Filters are staged until applied; invalid date/price input blocks applying and preserves the existing Supabase query behavior. Restyled match cards with a pitch-format tile, price, real capacity/player indicators, open spots and a details link that leads to the existing organizer-approval join flow. Kept English and Greek copy. Stabilized the responsive app shell's first client render to prevent the development browser's responsive hydration mismatch.
- **Changed files:** `src/app/(app)/explore.tsx`, `src/features/matches/MatchCard.tsx`, `src/components/layout/AppShell.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-05-discovery.spec.ts`, screenshots `docs/screenshots/phase-05/discovery-375.png`, `docs/screenshots/phase-05/discovery-1440.png`, `docs/screenshots/phase-17/explore-more-filters-375.png`, `docs/screenshots/phase-17/explore-more-filters-1440.png`, `docs/screenshots/phase-17/explore-area-picker-375.png`, `docs/screenshots/phase-17/explore-area-picker-1440.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run format:check` — PASS; `npm run build:web` — PASS; `npm run dev:web -- --port 8092` — PASS; `npm run test:e2e -- --workers=1 e2e/phase-05-discovery.spec.ts` — PASS (8/8, desktop and mobile); `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS, group `928ef818-2aa8-4c77-a42a-01c82ef2c4b9`, runtime `exposdk:58.0.0`; `eas update:list --branch preview --limit 1` — PASS, confirmed the published group.
- **Browser verification:** Inspected Explore at 390×844 in Greek, opened both filter sheets, and confirmed zero browser console errors. E2E covered 375×812 mobile and 1440×900 desktop, including the EN sheet controls, invalid filter input, area selection and deep links. Screenshots are listed above. No upcoming games are currently published, so real match-card data could not be inspected in the browser. Physical iPhone was not directly inspected.
- **Security verification:** No auth behavior, database schema, RLS, or secrets changed. Match listing continues to use the existing Supabase discovery service; join approval behavior is unchanged. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Refresh Expo Go to review the update on iPhone. Review a populated match card after an upcoming real match is available.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Create team wizard

- **Phase:** 17 — Create team flow from the supplied HTML reference; Phase 18 not started.
- **Status:** PARTIAL — responsive flow, persistence wiring, role checks, and iOS Preview publication completed. Physical iPhone review remains with the user.
- **Summary:** Added a three-step team wizard with animated pitch lighting, floating crest preview, team name and Nicosia area, crest shape/color/pattern, preferred game format, and player-recruiting preference. The center Create nav item and Teams page CTA open this wizard. Team choices are persisted via a validated authenticated RPC; the creator is recorded as captain. Copy is localized in English and Greek, and animation respects reduced-motion preferences.
- **Changed files:** `src/app/(app)/teams/create.tsx`, `src/app/(app)/teams.tsx`, `src/components/layout/AppNavigation.tsx`, `src/components/layout/AppShell.tsx`, `src/features/teams/team-service.ts`, `src/lib/database.types.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `src/global.css`, `supabase/migrations/20261114115843_teams_create_design.sql`, `e2e/phase-17-create-team.spec.ts`, screenshots `docs/screenshots/phase-17/create-team-mobile.png`, `docs/screenshots/phase-17/create-team-desktop.png`, `docs/screenshots/phase-17/create-team-step1-mobile.png`, and `docs/screenshots/phase-17/create-team-step1-desktop.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS (run by the Playwright web server); `npm run dev:web -- --port 8092` — PASS (started); `npx playwright test e2e/phase-17-create-team.spec.ts` — PASS (6/6 desktop/mobile cases); Supabase migration — applied; DB role check — PASS (`anon_can_execute=false`, `authenticated_can_execute=true`); iOS EAS Update — PASS, group `37e8be37-3bd0-4d40-af67-a074f6b9b0b5`, update `01a1d9f5-0906-769d-8c73-e2a7f614282e`, runtime `exposdk:58.0.0`.
- **Browser verification:** Inspected the latest dark mobile (393 px) and desktop (1440 px) wizard screenshots. Development browser route correctly redirects a guest to sign-in. E2E tests authenticated flow with a mocked user, verifies the saved design payload and success state, verifies retryable save errors, and verifies guest navigation. Physical Expo Go on iPhone was not inspected.
- **Security verification:** The SECURITY DEFINER RPC checks `auth.uid()` and completed profile, validates all design fields and area, revokes public/anon execute, and grants only authenticated execute. Applied to the ONE MORE Supabase project. No service credentials were added to client code. Published to iOS `preview` only; no store build/submission.
- **Remaining issues:** Open Expo Go on iPhone to review the published update and create a team with the signed-in account. No real-user write was submitted by the automated browser.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 scope correction: authenticated pages only

- **Phase:** 17 — In-app page redesign, scoped to the authenticated app; Phase 18 not started.
- **Status:** PARTIAL — the in-app shell and navigation checks pass; pre-login visuals were restored; full screenshot matrix and physical iPhone review remain outstanding.
- **Summary:** Limited the design refresh to the app pages: shared page headings/cards/actions, responsive shell, and bottom navigation. Moved custom-font loading into `AppShell`, so the standalone landing and auth routes do not inherit the app redesign. Restored the auth typography after the previous preview changed it. Kept the existing landing and pitch/auth artwork intact.
- **Changed files:** `src/components/layout/AppPage.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/AppNavigation.tsx`, `src/app/_layout.tsx`, `src/components/auth/AuthPage.tsx` (restore prior typography), `src/components/pitch-backdrop.tsx`, `src/components/football-ball.tsx`, `src/app/index.tsx` (web-only decorative accessibility props), `e2e/phase-02.spec.ts`, `package.json`, `package-lock.json`, screenshots `docs/screenshots/phase-17/home-redesign-393-el.png`, `docs/screenshots/phase-17/explore-mobile-greek-final.png`, `docs/screenshots/phase-17/auth-unchanged-393.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 29 tests); `npm run build:web` — PASS; `npm run dev:web -- --port 8092` — PASS, served and inspected; `npm run test:e2e -- e2e/phase-02.spec.ts --grep "main navigation" --workers=1` — PASS (2/2 desktop/mobile); full `phase-14-quality` screenshot matrix — PARTIAL, stopped after exceeding its 8-minute test limit; `git diff --check` — PASS (line-ending warnings only); EAS iOS Preview update — PASS, group `af083044-01ab-4641-b6d5-85277face2ed`, runtime `exposdk:58.0.0`; `update:list --branch preview --limit 1` — PASS.
- **Browser verification:** Inspected sign-in at 393×852 and confirmed its prior visual treatment; inspected authenticated app Home at 393×852 and Explore in Greek at 375×812. Confirmed responsive navigation, Greek fallback typography, and no horizontal overflow. Screenshots: `docs/screenshots/phase-17/auth-unchanged-393.png`, `docs/screenshots/phase-17/home-redesign-393-el.png`, `docs/screenshots/phase-17/explore-mobile-greek-final.png`. Physical iPhone was not directly inspected.
- **Security verification:** No auth behavior, database, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Owner should refresh Expo Go and review the in-app pages on iPhone. The full screenshot matrix still needs a rerun with an increased timeout.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Profile reference redesign

- **Phase:** 17 — Authenticated player profile; Phase 18 not started.
- **Status:** PARTIAL — profile UI, persistence, browser checks, and iOS Preview publication are complete. Physical iPhone review remains outstanding.
- **Summary:** Replaced the authenticated Profile screen with the supplied football profile concept: animated stadium beams and particles, branded player shirt with adjustable number, player identity and position, selectable pitch map, skill/strong-foot controls, profile details, team list, availability/format preferences, reminder control, and account actions. Reused live profile, team, and notification services; added persisted shirt number and strong foot. Kept English and Greek translations and reduced-motion behavior.
- **Changed files:** `src/features/profile/PlayerProfile.tsx`, `src/app/(app)/profile.tsx`, `src/components/layout/AppShell.tsx`, `src/features/profile/profile-validation.ts`, `src/features/profile/profile-validation.test.ts`, `src/features/profile/profile-service.ts`, `src/features/profile/ProfileEditor.tsx`, `src/lib/database.types.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `supabase/migrations/20261114121336_profile_jersey_and_foot.sql`, `e2e/phase-17-profile-reference.spec.ts`, screenshots `docs/screenshots/phase-17/profile-mobile.png`, `profile-desktop.png`, `profile-mobile-el.png`, and `profile-desktop-el.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (8 files / 30 tests); `npm run build:web` — PASS; `npm run dev:web -- --port 8092` — PASS, server started; `npx playwright test e2e/phase-17-profile-reference.spec.ts` — PASS (2/2 mobile and desktop, including profile saves, notification toggle, Greek locale, and width checks); `git diff --check` — PASS (line-ending warnings only); Supabase migration — applied; role check — PASS (anon cannot update jersey field; authenticated user can update jersey and strong foot; both checks constrained); iOS EAS Update — PASS, group `76357077-f27a-4036-a665-289edeee049f`, update `01a1da10-de10-777a-aff9-fbf09106f61a`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, confirmed the group.
- **Browser verification:** E2E inspected the authenticated Profile flow at 393×852 mobile and 1440×900 desktop in English and Greek and verified there is no horizontal overflow. The live development browser was opened at `/profile`; its isolated guest session could not access authenticated profile data, so the authenticated result is established by the mocked-user browser tests rather than a real-user browser session. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone was not directly inspected.
- **Security verification:** Added only constrained `profiles.shirt_number` (1–99) and `profiles.strong_foot` (left/right/both) columns. Database checks prevent invalid values; update column privileges are granted to authenticated users only, not anon. No service credentials were introduced. Published only to iOS `preview`; no store build or submission.
- **Remaining issues:** Refresh Expo Go on iPhone and inspect the new Profile screen using the signed-in account.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Keep Supabase session alive on app resume

- **Phase:** 17 — Authentication session continuity; Phase 18 not started.
- **Status:** PARTIAL — lifecycle behavior is implemented, unit-tested, exported, and published to iOS Preview. Physical iPhone relaunch verification remains outstanding.
- **Summary:** Kept Supabase's existing secure persisted session and added native app lifecycle handling: token auto-refresh starts on app launch/resume and stops while backgrounded. This prevents a long background period from leaving the app with an expired access token. Session duration remains governed by Supabase Auth settings; ordinary sign-in does not require a code each time.
- **Changed files:** `src/lib/supabase.ts`, `src/auth/session-lifecycle.ts`, `src/auth/session-lifecycle.test.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (9 files / 32 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-profile-reference.spec.ts` — PASS (2/2 mobile and desktop, profile remained authenticated after page reload); `git diff --check` — PASS (line-ending warnings only); iOS EAS Update — PASS, group `566e26b0-6c03-493a-9c6a-47a55c3542da`, update `01a1da16-b166-7970-b727-1d17fb7527a3`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, group confirmed.
- **Browser verification:** Confirmed persisted web auth survives a reload in the authenticated browser scenario. Native iPhone background/resume and cold-launch behavior were not physically exercised.
- **Security verification:** No token is written to app logs or non-secure native storage. Supabase Auth keeps using its existing secure session store and refresh-token handling. Published only to iOS `preview`; no store build or submission.
- **Remaining issues:** Refresh Expo Go on iPhone and close/reopen the app to confirm the signed-in account opens directly. If the app still requests login, capture the screen and note whether it was backgrounded or fully closed; that distinguishes a session restore issue from server session expiry.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Share player profile card

- **Phase:** 17 — Authenticated Profile player card sharing; Phase 18 not started.
- **Status:** PARTIAL — sharing card UI, web export, native system share/save integration, web/mobile browser checks, and iOS Preview publication are complete. Physical iPhone share sheet and Photos permission flow remain unverified.
- **Summary:** Added a localized share action to the authenticated Profile player section. The share sheet renders a branded lime ONE MORE player card with jersey number, position, player name, location, foot, level, formats, and availability. The app exports the card as a PNG for system sharing or saving to Photos; web fallback downloads the PNG. Logo is placed at the upper-right of the card. Reused Expo Sharing, Media Library, and SVG already in the project.
- **Changed files:** `src/features/profile/PlayerProfile.tsx`, `src/features/profile/PlayerCardShareModal.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `app.json`, `package.json`, `package-lock.json`, `e2e/phase-17-profile-reference.spec.ts`, screenshots `docs/screenshots/phase-17/profile-share-card-mobile.png`, `profile-share-card-desktop.png`, `profile-share-card-mobile-el.png`, `profile-share-card-desktop-el.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (9 files / 32 tests); `npm run build:web` — PASS; `npx expo install --check` — PASS; `npx expo config --type public` — PASS; `npx playwright test e2e/phase-17-profile-reference.spec.ts --workers=1` — PASS (2/2 desktop and mobile including EN/EL modal, card logo, PNG download, and close); `git diff --check` — PASS (Git reported only existing LF-to-CRLF working-tree warnings); `npm run dev:web -- --port 8093` — PASS, served after Metro recovered from an unreadable disk cache and full-crawled; EAS iOS Preview update — PASS, group `c604d51e-3452-4ccd-9014-99989245c305`, update `01a1da28-d5c8-72e7-8946-63ab0ab4fd2d`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, confirmed group.
- **Browser verification:** Authenticated player Profile and share card inspected at desktop Chromium and mobile Chromium, including English and Greek. Verified the displayed logo placement, card layout, controls, PNG download fallback, and close behavior. Screenshots are in `docs/screenshots/phase-17/`. Physical iPhone system share and Photos save were not directly exercised.
- **Security verification:** Card only renders the current signed-in player's existing profile fields. No backend schema, RLS, credentials, or account permissions changed. iOS update was published only to the existing `preview` channel; no store build or submission.
- **Remaining issues:** Refresh Expo Go on iPhone and try Share and Save image once to confirm the native sheet and Photos permission experience on device.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Brand colors unified across screens

- **Phase:** 17 — Shared app color system; Phase 18 not started.
- **Status:** PARTIAL — shared palette and affected screen fixes pass code, unit, build, Expo, and targeted browser checks. The broader all-route theme matrix was stopped after a long wait without completing; iPhone visual review remains outstanding.
- **Summary:** Matched the shared dark palette to the supplied ONE MORE references (pitch-black green, lime, warm white, soft sage, dark green surfaces and field markings). Kept the existing persisted light/dark/system preference and adjusted its lime/green accent and focus colors to the same brand. Updated the profile stadium backdrop, pitch markings, share-card modal, match-format label, and central navigation glow to consume semantic tokens instead of conflicting fixed colors. Team crest personalization colors remain content choices rather than interface theme colors.
- **Changed files:** `src/theme/tokens.ts`, `src/global.css`, `src/features/profile/PlayerProfile.tsx`, `src/features/profile/PlayerCardShareModal.tsx`, `src/features/matches/MatchCard.tsx`, `src/components/layout/AppNavigation.tsx`, and this log. Screenshots refreshed: `docs/screenshots/phase-17/profile-mobile.png`, `profile-desktop.png`, `profile-mobile-el.png`, `profile-desktop-el.png`, `profile-share-card-mobile.png`, `profile-share-card-desktop.png`, `profile-share-card-mobile-el.png`, `profile-share-card-desktop-el.png`, `create-team-mobile.png`, and `create-team-desktop.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (9 files / 32 tests, including theme contrast); `npm run build:web` — PASS; `npx expo-doctor` — PASS (20/20); `git diff --check` — PASS (existing LF-to-CRLF warnings only); E2E `phase-17-profile-reference` and `phase-17-create-team` — PASS (8/8 across desktop and mobile); `npm run dev:web -- --port 8093` — started and served; `phase-14-quality` dark-English/light-Greek full route viewport matrix — NOT COMPLETED, stopped after a long wait without progress output; EAS iOS Preview update — PASS, group `6e4caf39-f900-41e1-98b4-d754c2aa57da`, update `01a1da38-6418-7527-82c4-d72a4e4ef1f7`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, group confirmed.
- **Browser verification:** Playwright inspected the authenticated Profile, share-card modal, and team wizard at desktop Chromium and mobile Chromium in dark theme, including Greek profile/card copy. Verified share/download controls, team flow, and the lime/sage palette; screenshots are in `docs/screenshots/phase-17/`. The broad `phase-14-quality` route matrix did not finish. Physical iPhone was not inspected.
- **Security verification:** No auth, backend data, RLS, permissions, or secrets changed. Published only to the existing iOS `preview` channel; no store build or submission.
- **Remaining issues:** Refresh Expo Go and review the app on iPhone. Rerun the broad all-route dark/light + EN/EL matrix with a longer test window.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Sign-in reference correction

- **Phase:** 17 — Supplied sign-in reference fidelity; Phase 18 not started.
- **Status:** PARTIAL — the sign-in card now uses the supplied reference dimensions, typography, fields, spacing, logo, language control, and translucent pitch card. Physical iPhone verification remains outstanding; other authenticated pages still need direct device review.
- **Summary:** Compared the supplied `Sign in-html.zip` source with the rendered app. Removed the duplicate 20 px outer inset that narrowed the card, restored reference sizing on normal phones, matched pitch card and control colors, aligned form/input/button/link spacing, and grouped footer links like the reference. Compact sizing is now limited to short viewports. Added optional logo sizing to `BrandMark` for the auth header.
- **Changed files:** `src/components/auth/AuthPage.tsx`, `src/components/brand-mark.tsx`, `src/app/(auth)/sign-in.tsx`, and `docs/screenshots/phase-17/signin-reference-fix-mobile-390.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (9 files / 32 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-03-auth.spec.ts --project=mobile-chromium --project=desktop-chromium --workers=1` — PASS (26/26); EAS iOS Preview publish — PASS, group `62c874ad-e077-4dcc-8aaa-d8fa9389db43`, update `01a1da4f-5252-7b20-90fa-3718a051ace6`, runtime `exposdk:58.0.0`.
- **Browser verification:** Inspected `/sign-in` at 390×844. Card is centered, spans the intended mobile width, shows the logo and EN control, and fits without scrolling. Screenshot: `docs/screenshots/phase-17/signin-reference-fix-mobile-390.png`. Physical iPhone was not directly inspected.
- **Security verification:** No authentication or database logic changed. Published only to iOS `preview`; no store build or submission.
- **Remaining issues:** User reported the earlier Expo Go preview did not load. EAS reports zero launches for that group; this publication is now the latest update on the persistent `preview` branch. The user should open the stable Expo Go branch link once to enter the updated app.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Apply supplied profile and team reference details

- **Phase:** 17 — Authenticated Profile and Create Team visual fidelity; Phase 18 not started.
- **Status:** PARTIAL — profile/team references were corrected and verified in browser tests; physical iPhone review remains outstanding.
- **Summary:** Compared the current app against the user's supplied `profile.html` and `create-team.html`. Restored the profile's dark stadium backdrop, softer radial pitch lighting, player jersey `DEMO` label, and reference shirt drop/sway timing. Matched Create Team spotlight sweep durations, particle timing/positions, and removed the extra page-wide blue halo/floor that obscured the crest and text. Kept profile data, team setup steps, and save behavior intact.
- **Changed files:** `src/features/profile/PlayerProfile.tsx`, `src/app/(app)/teams/create.tsx`, screenshots `docs/screenshots/phase-17/profile-mobile.png`, `profile-desktop.png`, `create-team-mobile.png`, `create-team-desktop.png`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (9 files / 32 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-profile-reference.spec.ts e2e/phase-17-create-team.spec.ts --project=mobile-chromium --project=desktop-chromium --workers=1` — PASS (8/8); `git diff --check` — PASS (Git emitted only existing LF-to-CRLF warnings); `npm run dev:web -- --port 8098` — PASS, sign-in route opened in Playwright; iOS/Android EAS Preview update — PASS, group `21748b1e-fe97-42ee-a40b-1235c3dfce26`, update `01a1da61-5ef5-7ba9-be94-d05e60de1500`, runtime `exposdk:58.0.0`; `npx eas-cli update:list --branch preview --limit 1` — PASS, confirmed latest group.
- **Browser verification:** Mocked signed-in profile and all three Create Team steps inspected at mobile Chromium (375×812) and desktop Chromium (1440×900). Browser confirmed the player and team flows and recreated screenshots in `docs/screenshots/phase-17/`. Started local Expo web app at port 8098 and opened `/sign-in`. Physical iPhone remains uninspected.
- **Security verification:** No auth, database, permissions, or account flows changed. Published the JavaScript update to existing `preview` for iOS and Android; no store build or submission.
- **Remaining issues:** The user should refresh/reopen the project in Expo Go and check the updated in-app Profile and Create Team screens on their iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Home screen update

- **Phase:** 17 — Authenticated Home screen; Phase 18 not started.
- **Status:** PARTIAL — the old Home route has been replaced and the Expo Go preview was updated. Browser coverage passed on mobile/desktop with English/Greek and light/dark checks; physical iPhone review is still pending.
- **Summary:** Replaced the old generic guest-style Home content with an authenticated football dashboard: 5v5 pitch illustration, clear Explore/Create actions, Upcoming games and Team challenges sections, and useful empty states. Kept theme and locale preferences intact. Fixed three `Link asChild` buttons to flatten their styles; the style arrays had triggered Expo Router's Slot error boundary, causing the route to show the stale-looking fallback.
- **Changed files:** `src/app/(app)/home.tsx`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/phase-17-home.spec.ts`, `docs/NATIVE_SMOKE.md`, and screenshots `docs/screenshots/phase-17/home-mobile-375-light.png`, `home-desktop-1440-light.png`, `home-375-dark.png`, `home-desktop-dark.png`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (10 files / 35 tests); `npm run build:web` — PASS (Metro reported an unreadable cache and rebuilt it; export completed with exit 0); `npx playwright test e2e/phase-17-home.spec.ts --project=desktop-chromium --project=mobile-chromium --workers=1` — PASS (2/2); `npx eas-cli@latest update --branch preview --environment preview --message "Redesign authenticated home screen"` — PASS, update group `41491f59-e08d-4045-92b4-b270902cb8b7`, runtime `exposdk:58.0.0`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, latest group confirmed; `git diff --check` — PASS (only existing line-ending warnings).
- **Browser verification:** The local app was opened in Playwright at 375×812 and 1440×1000. The E2E checks verified the Home heading and actions, Upcoming games and Team challenges, no horizontal overflow, light/dark rendering, and Greek copy. Screenshots are in `docs/screenshots/phase-17/`. The physical iPhone and real signed-in account were not directly inspected.
- **Security verification:** No auth, database, permissions, RLS, or secrets changed. Published only a JavaScript EAS Update to the existing `preview` channel for iOS and Android; no store build or submission.
- **Remaining issues:** Refresh/reopen `ONE MORE` in Expo Go and review the Home screen on the iPhone. If Expo Go still shows stale content, fully close and reopen the project once while signed into `hasan-jahouse`.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Apply supplied Explore, Create Team and Profile designs

- **Phase:** 17 — visual fidelity to the user's `explore.html`, `create-team.html` and `profile.html`; Phase 18 not started.
- **Status:** PARTIAL — screens match the references in side-by-side browser comparison at 393×852 and the mocked E2E specs pass; the new migration was not applied to a database and the push to GitHub was refused (no GitHub App access).
- **Summary:** Added Barlow (OFL) body fonts and Barlow Condensed ExtraBold; flat tab bar with pulsing Create button; shared `SegmentedControl` (sliding thumb), `motion` helpers (rise, loops, entrances honoring reduce-motion) and `StageBackdrop` (floodlight beams, sparks). Explore: lime-accent heading, picker buttons with icons, live result dot, gradient game cards with staggered entrance, pulsing open slots, inline "Request to join" (real `request_match_join` / withdraw RPCs, guests sent to sign-in), bouncing-ball empty state, slide-up filter sheet with live filters. Create Team: rebuilt to the reference (stage under header, crest float/halo/3D flip on design change, progress glow, slide-in steps, dashed disabled CTA, shine/nudge Next, success overlay with rays, confetti and crest spin; no preselected area). Profile: reference layout with ghost number, swaying jersey (surname label), pitch zone bands with gliding shirt-number marker, foot/level segmented controls, weekday availability with "Any day", format cards with ticks, teams and account rows; choices autosave (600 ms debounce), name/city/area/radius move to an Edit sheet; share-card button kept in the header.
- **Decisions:** Kept Date-through and Level filters (PRD requires date range and skill) styled like the reference. Kept Settings and Notifications rows in Account so those routes stay reachable. Skill values stay `beginner/intermediate/advanced`, labelled Casual/Regular/Competitive. Greek body text keeps Inter because Barlow has no Greek glyphs.
- **Database:** `20261114160000_profile_availability_days.sql` widens `user_preferences.availability_slots` to accept `mon`..`sun` alongside the legacy day parts; pgTAP `phase_18_profile_availability_days.test.sql` covers anon, owner, invalid value and cross-user cases. Not executed: no local Supabase stack and the hosted project is unreachable from this environment.
- **Changed files:** `src/app/(app)/explore.tsx`, `src/app/(app)/teams/create.tsx`, `src/features/matches/MatchCard.tsx`, `src/features/profile/PlayerProfile.tsx`, `ProfileEditor.tsx`, `profile-validation.ts(+test)`, `src/components/{motion,segmented-control,stage-backdrop}.tsx`, `layout/AppNavigation.tsx`, `layout/AppShell.tsx`, `brand-mark.tsx`, `preferences-switchers.tsx`, `src/theme/{tokens,typography}.ts`, `src/i18n/{en,el,format}.ts`, `src/i18n/format.test.ts`, `assets/fonts/*`, the migration and pgTAP test, `e2e/phase-17-*.spec.ts`, `docs/screenshots/phase-17/*`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (11 files / 38 tests); `npm run build:web` — PASS; `npx expo serve` — PASS (served export); `npx playwright test e2e/phase-17-create-team.spec.ts e2e/phase-17-profile-reference.spec.ts` (mobile + desktop Chromium) — PASS 8/8. `phase-05-discovery`, `phase-02` Greek and `phase-14` specs call the live Supabase project, which the environment proxy blocks (HTTP 403), so they fail/time out here; `phase-02` "main navigation" already expected the old `Create a game → /create` link before this change.
- **Browser verification:** Design files and app rendered side by side in Chromium at 393×852: Explore (list, 7v7 filter, request sent, area sheet, more-filters sheet), Create Team (all 3 steps and success) and Profile (hero, pitch, play style, days, formats, teams, account, Edit sheet). No page errors. Physical iPhone not inspected.
- **Security verification:** Join requests use existing RLS-protected RPCs; no new client secrets; migration only widens an allowed-values check.
- **Next phase:** Apply the migration to the hosted project and run pgTAP; device review in Expo Go. Phase 18 not started.

### 2026-11-14 — Phase 17 Navigation fix, compact header and profile card/theme

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL (push to GitHub still refused, device not inspected).
- **Summary:** Fixed tab-bar taps on protected routes (Create `+` → team wizard, Profile) doing nothing: `(app)/_layout.tsx` replaced `<Slot />` with the auth/profile gate while checking, which made Expo Router drop the pending navigation; the gate now overlays a still-mounted, hidden `<Slot />`. Header shows only the logo and a small `EN`/`ΕΛ` button on every page (no section name). Profile shows a prominent "Share my player card" button under the player chips (opens the card with Share / Save image) and an Appearance row in Account that switches Dark/Light.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 create-team + profile PASS (8/8, mobile + desktop Chromium).
- **Browser verification:** 393×852 Chromium with mocked session: Home → `+` opens "Name your team"; Explore → Profile opens the profile; player card modal opened; Appearance row switched to Light. No page errors.

### 2026-11-14 — Phase 17 Player card redesign

- **Summary:** Redesigned the shareable player card (original artwork): dark floodlit pitch card with lime holo edge, ghost shirt number, jersey with surname and number, position badge, name and location, Foot / Level / Position tiles (foot glyph, level bars, mini pitch marker), weekday availability dots, format pills and a lime "Find me on ONE MORE" strip. The modal adds a stadium backdrop, a 3D reveal and a moving sheen (on screen only). Web export now inlines fonts and the logo and renders a sharp 1080×1920 PNG; native keeps `toDataURL` + Sharing/MediaLibrary.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile + create-team PASS (8/8).
- **Browser verification:** 393×852 Chromium (2x): card modal opened and "Save image" downloaded a 1080×1920 PNG with correct fonts and logo. Native share/save not tested on a device.

### 2026-11-14 — Phase 17 Player card v3 (poster style)

- **Summary:** Replaced the card artwork with an original matchday-poster design meant to be shared: colourway by level (Casual mint, Regular lime, Competitive gold) with 1–3 star tier badge, giant double-printed shirt number, diagonal speed slashes, halftone dots and a per-player shard pattern seeded from name + number, vertical position strip, stacked first name / huge surname with auto-fit, and a perforated ticket stub with Foot, Position, a unique Player ID and a mini pitch heat spot. Formats and availability removed from the card per user request.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile PASS (mobile + desktop Chromium).
- **Browser verification:** Exported 1080×1920 PNGs for all three level colourways in Chromium; fonts, logo and layout correct. Native share not device-tested.
- **Blockers:** GitHub push still 403 (Claude GitHub App access); Supabase and Expo hosts denied by this environment's network policy.

### 2026-11-14 — Phase 17 Player card v4 (user mockup)

- **Summary:** Rebuilt the share card from the user's supplied mockup using only real profile data: stadium night scene (floodlights, light cones, stands), glowing jersey with surname and number, italic name, position pill, location, Foot / Level / Position panel, availability days, chosen formats, "Find me on ONE MORE" call to action and Player ID; glowing frame. Accent colour still follows level. The mockup's AI photo, goals/assists/rating, heatmap and "LVL" were not used (no such data/feature in V1).
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile PASS (mobile + desktop Chromium). Exported 1080×1920 PNG inspected.

### 2026-11-14 — Phase 17 merge of `claude/app-clone-9xhzm1` into `main`

- **Phase:** 17 — Integrate the user's recent Explore, Create Team and Profile work.
- **Status:** PARTIAL — code merged and all app checks passed; physical-device review remains pending.
- **Summary:** Fast-forwarded `main` by six commits from `claude/app-clone-9xhzm1` (latest source commit `edae940`). Includes the latest Explore, Create Team, Profile and player-card UI, navigation fixes, motion/typography utilities, and an availability-days migration plus pgTAP test. Removed only trailing whitespace from the bundled Barlow font license.
- **Changed files:** Branch changes across 42 files, including the screens, shared components, translations, font assets, tests, screenshots, migration, and pgTAP test; `assets/fonts/Barlow-OFL.txt` whitespace cleanup; this log.
- **Checks:** `git merge --ff-only origin/claude/app-clone-9xhzm1` — PASS; `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (11 files / 38 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-create-team.spec.ts e2e/phase-17-profile-reference.spec.ts --project=mobile-chromium --project=desktop-chromium --workers=1` — PASS (8/8); `git diff --check` — PASS after license whitespace cleanup.
- **Browser verification:** Playwright verified Create Team's three-step flow, retryable save failure, guest navigation, and Profile rendering/editing at mobile and desktop Chromium. Physical iPhone was not inspected.
- **Security verification:** Migration only widens the accepted values for `user_preferences.availability_slots`; it does not change RLS or grants. The migration and pgTAP tests were not applied/run because there is no connected Supabase test database. No Expo publish or database deployment was performed.
- **Remaining issues:** Apply and test the migration separately in an approved Supabase environment. Publish the merged app to Expo preview when requested; physical-device review remains open.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Player card v5 (user's own design as template)

- **Summary:** The user's supplied card design image is now the card background (`assets/images/player-card-template.jpg`, 1024×1536). Its demo text, jersey print, position pill, location, stat labels, level bars, foot icon, days, formats and the Share/Save buttons were removed with OpenCV inpainting; the app draws each player's real data in the same positions (surname and number on the jersey, italic name, position pill, location, foot/level/position, availability days, chosen formats, Player ID). Added Barlow ExtraBold Italic (OFL). Exports a 1024×1536 PNG on web (fonts/images inlined) and via `toDataURL` on native.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile PASS (mobile + desktop Chromium).
- **Browser verification:** Compared the export side by side with the supplied design; checked short and long names and two levels. Native share not device-tested.

### 2026-11-14 — Phase 17 Player card: jersey creases and level colourways

- **Summary:** Restored the jersey's fabric creases under the removed demo print (fold map from the original fabric/ink, glyph edges inpainted to avoid ghosting) and added a soft, feathered crease-highlight overlay above the printed surname/number so the print reads as part of the shirt. Added three recoloured templates by level (Casual teal, Regular lime, Competitive gold) with matching accents for pill, location pin, stats, days and formats. Fixed `.gitignore`: card assets under `assets/images/` were being ignored, so the previously pushed template image was missing from git.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile PASS (mobile + desktop Chromium). Exported all three colourways in Chromium and compared the jersey close-up with the supplied design.

### 2026-11-14 — Phase 17 Player card: actions outside the card

- **Summary:** Share and Save image are app buttons below the card, not part of the artwork. Removed the empty band they left inside the template so the frame closes under "Find me on ONE MORE" (all three colourways now 1024×1469). Exported images contain only the card.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile + create-team PASS (mobile + desktop Chromium).

### 2026-11-14 — Phase 17 merge into `main` (card template, colourways, actions outside card)

- **Summary:** Merged `origin/main` (`652cc52`, the user's earlier integration plus OFL whitespace fix) into `claude/app-clone-9xhzm1`, resolving the log conflict by keeping both entries, then fast-forwarded `main` to the branch. Brings the template-based player card, jersey creases, Casual/Regular/Competitive colourways, Share/Save outside the card, and the `.gitignore` fix that tracks card images.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 profile + create-team PASS (8/8, mobile + desktop Chromium).
- **Remaining issues:** Migration `20261114160000_profile_availability_days.sql` still to be applied to Supabase; Expo preview not published (hosts blocked here); physical-device review pending.

### 2026-11-14 — Phase 17 Protected-tab navigation hardening

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL (device not inspected; Expo preview not republished).
- **Summary:** User reported Profile and the centre + doing nothing. Current `main` navigated correctly in Chromium, but when Supabase was slow or unreachable the protected-route gate replaced the whole shell, hid the tab bar and waited forever. The gate now renders inside `AppShell` (tab bar stays usable, route `<Slot />` stays mounted), the profile-completion check runs once per user (and again after onboarding) instead of on every protected tap, and it times out after 12 s with a retry. The user's device most likely runs the earlier Expo preview, which predates the first navigation fix; a new preview publish is needed for the phone to receive these fixes.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-17 create-team + profile and phase-02 private-routes/appearance PASS (11/11). Navigation script on mobile/desktop: guest → sign-in redirect; signed in → `/profile` and `/teams/create`; Supabase hanging/failing → tab bar remains usable and gate shows loading then retry.
- **Branches:** every commit from this session is on `main`; `claude/app-clone-9xhzm1` and `main` point to the same commit.

### 2026-11-14 — Phase 17 First-run profile redesigned like the player profile

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL (device not inspected; Expo preview not republished).
- **Summary:** The first-run "Build your player profile" form (flat list of chips) was replaced by `PlayerOnboarding`, in the same visual language as the player profile: floodlit stage with a live shirt that shows the typed name, then cards — "Who are you?" (name + home area), "Where you play" (tappable pitch), "Play style" (foot, level), "When you can play" (days), "Formats you play". Only name and home area are required (no area preselected); everything else is optional and marked as such. The bottom action bar reads "Add your name and home area" until the card can be created, then "Create my card". The bar reserves room for the floating tab bar and its centre "+". Profile components were exported from `PlayerProfile.tsx` and reused. Removed the unused `ProfileEditor`. `AppShell` route area gets `minHeight: 0` so bottom action bars are not pushed under the tab bar. Fixed a stale assertion in the home e2e (language button label).
- **Rule kept:** creating a match or team still requires a completed profile (name, city, area), per product rules; the gate sends users here.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (38/38); build:web PASS; e2e phase-03 auth (incl. onboarding save), phase-17 profile, create-team and home PASS on mobile + desktop Chromium. Browser walkthrough at 393×852 with an incomplete profile: Create Team redirects to onboarding, area selection enables "Create my card", save sends name/city/area.

### 2026-11-14 — Phase 17 First-run profile as a step-by-step player card flow

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL (device not inspected; Expo preview not republished).
- **Summary:** The single-scroll first-run form was replaced by a four-step flow with one question per screen and the player card filling in live above it, built from designs the user approved step by step as interactive examples. Step 1: name, shirt number (− / + and quick 7 to 11, 1 to 99) with a pop on the card, city, then area (areas appear after a city is chosen). Step 2: position as a list (ST/MF/DF/GK), Skip. Step 3: strong foot (Left / Both / Right) and level (Casual / Regular / Competitive) in one row each, Skip; the level recolours the card. Step 4: days and formats, each with an inline All / Any option, Skip. After saving, a "Card ready" screen shows the full card with confetti and "Create my team" / "See my profile". Required: name (2+ letters), city and area; everything else is optional and the Skip steps save without it. The card is the real template, cropped to what each step has filled in, and the flow fills the screen with no scrolling (verified at 393×852, 360×680, desktop).
- **Card changes:** `PlayerCardArt` and `cardThemes` are exported and reused. Competitive is now electric blue (new `player-card-competitive.jpg`, accent `#3db8ff`) instead of gold. Choosing all seven days draws one "Every day" pill and all four formats one "Any format" pill, on the shared card too. `hidePill` hides the position pill until a position is chosen.
- **Other:** `/onboarding` renders without the app chrome (like the team wizard). New EN/EL keys (`wiz*`, `profileCardEveryDay`, `profileCardAnyFormat`). Greek headings and buttons use Inter because Barlow Condensed has no Greek glyphs. Radios and checkboxes expose `aria-checked`.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS; build:web PASS; e2e `phase-17-onboarding-steps` (full flow with saved payload, no-scroll checks per step, skip path) and `phase-03-auth` (onboarding save) PASS on mobile + desktop Chromium; profile-reference, home and create-team re-run PASS.
- **Browser verification:** Playwright at 393×852 and desktop for all steps and the done screen; Greek checked at 360×680. Screenshots in `docs/screenshots/phase-17/onboarding-*`. Physical device not inspected.
- **Remaining issues:** The card template's "Available" and "Formats" captions are baked into the image and stay English in Greek. Apply migration `20261114160000_profile_availability_days.sql` and publish the Expo preview when the environment allows.

### 2026-11-14 — Phase 17 Native session restore entry routing

- **Phase:** 17 — native session restoration; Phase 18 not started.
- **Status:** PARTIAL — auth-aware routing is implemented and the Expo preview update is published; physical iPhone reload verification remains pending.
- **Summary:** Kept the existing Supabase persistence and token refresh setup. On native launch, the root route now waits for session restoration, sends a restored signed-in user to `/home`, leaves guests on the landing page, and offers retry if session restoration fails. `/home` now uses the existing authenticated/profile-completion gate. Reloading the sign-in route with a valid session also redirects to `/home` rather than asking for credentials again.
- **Changed files:** `src/app/index.tsx`, `src/app/(app)/_layout.tsx`, `src/app/(auth)/sign-in.tsx`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run build:web` — PASS; automated tests were not run in this session; `npm run format:check` — FAIL (29 repository files report formatting differences; no mass reformat was applied); `git diff --check` — PASS; `npm run dev:web -- --host localhost` — PASS (localhost:8083; 8081 was already occupied); Playwright landing-screen inspection — PASS, expected heading present and zero browser errors; `npx eas-cli@latest update --channel preview --environment preview --message "Fix session restore on app launch"` — PASS, group `f6d33c3e-b6ec-4963-b914-3b9f4fef0c0d`, iOS update `01a1db27-372f-78fa-8098-8f18f9fa5328`, Android update `01a1db27-372f-7a47-8f27-d2a83cf20118`; `npx eas-cli@latest update:list --branch preview --limit 1` — PASS, confirmed the group on iOS and Android at runtime `exposdk:58.0.0`.
- **Browser verification:** Web root `/` opened in Playwright and displayed the expected guest landing heading; zero console errors. Native session restore cannot be validated on this Windows host without the user's physical iPhone; check the published preview in Expo Go.
- **Security verification:** No session lifetime, database, RLS, secret, or Supabase Auth settings were changed. Existing `AsyncStorage` persistence and Supabase automatic refresh remain in place. No store build or submission.
- **Remaining issues:** User should reopen/reload ONE MORE in Expo Go and confirm a saved session takes them to Home without signing in again; then check sign-out still returns to the guest landing/sign-in flow. `format:check` remains failing across 29 source files.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Onboarding Continue button bottom spacing

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS for 393×852 mobile Chromium; physical iPhone review remains pending.
- **Summary:** Raised the first-step Continue button to leave at least 40 px below it by reserving safe-area space and allocating more vertical room to the controls. Reduced the preview card's share of the first-step layout so all Limassol areas, the profile fields, and Continue fit without scrolling.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (39 tests); `npm run build:web` — PASS; `npx playwright test e2e/phase-17-onboarding-steps.spec.ts --project=mobile-chromium --workers=1` — PASS (2/2); test confirmed no controls overflow, Continue is within the 393×852 viewport with at least 40 px below it; `npm run dev:web -- --port 8097` — PASS; `git diff --check` — PASS; Expo preview update — PASS, group `8f0a8735-9c4f-4c40-86cb-bfbd4f982151`, iOS update `01a1db94-7668-787d-8df5-1349ff5ed0ef`, Android update `01a1db94-7668-71e2-90d2-886120182de9`.
- **Browser verification:** Playwright E2E on mobile Chromium at 393×852; screenshot in `docs/screenshots/phase-17/onboarding-step-1-mobile.png`. Local web app started at `http://localhost:8097`; browser opened `/onboarding` and showed session check because this browser had no authenticated user. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** User to reopen the preview on iPhone Expo Go and confirm the button appears fully above the screen edge.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-14 — Phase 17 Raise onboarding Continue button further

- **Phase:** 17 — onboarding layout; Phase 18 not started.
- **Status:** PASS in mobile Chromium; physical iPhone review remains pending.
- **Summary:** User's iPhone screenshot showed the Continue button still clipped. Increased the first-step bottom safe spacing by 44 px, reduced the player-card preview's flex share, and gave the controls more room. The button now clears the viewport edge by at least 80 px, and all nine Limassol areas remain visible without scrolling.
- **Changed files:** `src/features/profile/PlayerOnboarding.tsx`, `e2e/phase-17-onboarding-steps.spec.ts`, and this log.
- **Checks:** lint PASS; typecheck PASS; unit tests PASS (39/39); web export PASS; E2E `phase-17-onboarding-steps` mobile Chromium PASS (2/2), including >=80 px below Continue and no internal control overflow; `git diff --check` PASS; Expo preview update PASS, group `dbb73989-f0b5-4a35-b0e7-5759cbf2ac79`, iOS update `01a1db9d-3795-7071-8887-42659bbf2bee`, Android update `01a1db9d-3795-7b34-8170-9a9d89483860`.
- **Browser verification:** Mobile Chromium 393×852, screenshot `docs/screenshots/phase-17/onboarding-step-1-mobile.png`; button fully visible with generous space beneath. Physical iPhone not inspected.
- **Security verification:** No auth, database, RLS, secrets, or store distribution settings changed.
- **Remaining issues:** Have user verify the published preview on iPhone.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

## Phase 17 — Profile shows the player card; editing moves to the card steps

- Profile now shows the player card itself under the header with a "Share my player card" button that exports/shares the PNG directly (no separate card page). The in-place controls (shirt number, pitch position, play style, days, formats) and the old edit sheet were removed.
- "Edit" opens `/profile-edit`: the same step-by-step card flow as first-run, filled with the saved profile; skipping only moves on, the last step is "Save changes" and returns to the profile. Route is protected and immersive like `/onboarding`.
- Card export logic extracted to `usePlayerCardActions` (shared by the profile and the share modal).
- The first-run Nicosia preselect was tried and reverted at the user's request (city and area are chosen by the player).
- Checks: tsc, eslint (0 warnings), vitest 39 passed, Playwright profile/onboarding/auth/create-team 38 passed.

## Phase 17 — Teams page content redesign

- Teams content now has clear sections with counters: Create team button, My teams (crest initials, city, player count, Captain/Member badge), Team invitations (highlighted card, full-width Accept/Decline, green counter when pending) and Teams near you (city filter chips + cards). Empty sections are compact dashed rows.
- Only the page content changed; the top bar (logo, language) and bottom navigation are untouched.
- Added en/el keys for the empty rows, filter and player count.
- Checks: tsc, eslint (0 warnings), vitest, Playwright teams/nav/create-team; browser screenshots at 393 px (empty and with data).

## Phase 17 — Open challenges on the Teams page (captains only)

- Teams page shows an "Open challenges" section only when the signed-in user captains a team: up to three open challenges from other teams (team, city, first time window, format/level/area tags) linking to the challenge details, "See all" to /challenges and a "Post a challenge" button. Own teams' challenges are hidden; a challenge load failure does not hide the teams.
- Added en/el keys `teamSeeAll`, `teamChallengeHint`. Checked in the browser at 393 px with mocked data (tsc, eslint, vitest pass).

## Phase 17 — Captain challenge section made competitive

- "Post a challenge" is now a large lime banner at the top of the captains' section ("Throw down a challenge"); each open challenge card has a VS badge and a bold orange "Challenge them" button (it still sends a request the other captain must approve). New en/el keys `teamChallengeKicker/HeroTitle/HeroCopy/Them`. Checked in the browser at 393 px; tsc and eslint pass.

## Phase 17 — Fix: choices replayed the step animation; shorter empty text

- Bug: in the create-team steps (and anywhere using `useEntrance`/`useLoop`), every state change replayed the slide-in because callers pass a new easing function each render and the hooks restarted on it. The hooks now keep the first easing (`components/motion.tsx`). Regression test: "choosing an option does not replay the step animation" (failed before with opacity 0.25 after a tap, passes now).
- Teams page: empty directory text shortened to "No teams listed yet" + "Create one to get started."
- Checks: tsc, eslint, vitest 39, Playwright create-team/onboarding/profile/auth 40 passed.

## Phase 17 — Crest step: Surprise me, Undo, Quick looks, Emblem

- Create-team crest step now has a "Surprise me" dice button and an Undo button beside the preview, a "Quick looks" row of six ready crests, and a one-row Emblem picker (initials, ball, bolt, star, crown). Colors stay in one row.
- Migration `20261114200000_team_crest_emblem.sql` adds `teams.crest_emblem` and replaces `create_team_with_design` with a 9th defaulted argument `p_crest_emblem`. The client omits that argument for plain initials, so creating a team keeps working on a database that does not have the migration yet; picking an icon needs the migration applied (otherwise the save shows the usual retryable error). Migration NOT applied from this environment.
- Checks: tsc, eslint, vitest 39, Playwright create-team 10 passed (new test for looks/undo/surprise/emblem). Screenshot: docs/screenshots/phase-17/create-team-crest-mobile.png. Step 2 now scrolls slightly on a 393x852 screen.

## Phase 17 — Crest step: no full spin on every choice

- The crest no longer does a 360° flip on each option; it gives a short in-place pop (scale only) so choosing an option never looks like a page refresh. Create-team Playwright specs pass.

## Phase 17 — Crest step: the dice plays the full flip

- "Surprise me" (dice) plays the original 360° crest flip; ordinary option taps only give the short in-place pop. Create-team Playwright specs pass (10).

## Phase 17 — Crest step: no random roll, small style score, compact options

- Removed the dice ("Surprise me") and the Quick looks row from the crest step. Kept Undo, the emblem row, and the stage background (beams, dots), the floating crest and halo.
- Added a small animated Style score chip (top-left of the stage): 40 base, +10 shape, +10 color, +20 pattern, +20 emblem; count-up, floating +N, filling bar, tiers Rookie/Club/Pro/Legend (en/el).
- Options are smaller (shape/pattern rows 44-46 px, 42 px swatches and emblems) so the whole step fits a 393x852 screen without scrolling. The crest only gets a short pop on a change (the full flip is gone with the dice).
- Checks: tsc, eslint, vitest 39, Playwright create-team 10 passed (new test for score, undo, no dice/looks, no scroll, emblem saved).

## Phase 17 — Team page redesign (crest hero, quick actions, folded editor)

- `/teams/[id]` now opens with the team's crest, name, city · format · recruiting status, chips (role, player count, style tier/score) and quick actions: Invite (scrolls to the search), Challenge (captains, opens /challenges) and Share (system share sheet). Players are cards with avatar, role badge and compact Make captain / Remove buttons; invite search and pending invites keep their features; "Edit team details" is folded until opened; members get a quiet Leave link.
- Crest drawing and style score moved to `features/teams/TeamCrest.tsx`, shared by the create wizard and the team page. `TeamDetails` gained `crest`, `format`, `openToPlayers` (parsed defensively: without them the page shows a default shield).
- Migration `20261114210000_team_details_crest.sql` makes `get_team_details` return the crest design, format and recruiting flag (emblem read via `to_jsonb` so it works before the emblem migration). NOT applied from this environment; until applied the team page shows the default crest.
- Singular "1 player" copy on Teams and the team page.
- Checks: tsc, eslint, vitest 39, Playwright create-team 12 (new team-page test), onboarding/profile/auth passed.

## Phase 17 — Compact Teams header and a layout audit

- Teams page: the large title block is replaced by one row (title + "Create team") and summary tiles (my teams, invitations, open challenges for captains). `AppPage` gained an optional `heading` slot; the top bar and bottom navigation are unchanged apart from the item below.
- Greek fit fixes found by the new audit: bottom-nav labels are 11 px in Greek (the Create label was cut at 360 px) and the create-team Shape/Pattern options now stack icon over label with a 14 px label, so no Greek name is clipped.
- New `phase-17-layout-audit.spec.ts` (phone widths 360/393/430, en + el): teams (empty/captain), team page, profile and the three create-team steps are checked for sideways scroll, controls outside the screen, controls under 30 px high and clipped text. All clean.
- Checks: tsc, eslint (0 warnings), vitest 39, Playwright 50 passed (6 desktop skips of the audit).

## Phase 17 — Teams page: crests on cards, captain badge, no Create button

- Removed the "Create team" button from the Teams header (the centre Create button in the bottom navigation already starts the wizard).
- Team cards (My teams and Teams near you) draw the team's real crest instead of two letters; captains get a round "C" armband badge instead of the word. The team page's player list uses the same captain badge.
- Migration `20261114220000_team_lists_crest.sql` makes `list_team_directory` and `get_my_teams` return the crest design (drop + recreate with grants). NOT applied from this environment; until applied the cards fall back to the coloured initials tile (the app parses the fields defensively).
- Layout audit mocks now include crests; tsc, eslint, vitest 39, Playwright layout audit + create-team 18 passed.

## Phase 17 — Teams header: title and Create team on one row

- Teams header is one row again: "Teams" on the left and a pill "Create team" (round plus badge) on the right, shown when the signed-in player has a completed profile. The summary tiles were removed; the sections below (My teams, invitations, captain challenge banner, Teams near you) are unchanged. Layout audit and create-team specs pass.
- The header button uses a short label (`teamCreateShort`: "Create team" / "Νέα ομάδα") so the Greek header fits at 360 px; the layout audit caught the long label and passes now (18 passed).
- Teams header "Create team" button: no plus icon and the same rounded-rectangle corners (14 px) as the other buttons instead of a pill. Layout audit and create-team specs pass (18).

## Phase 17 — Centre navigation button opens "Create a game"

- The big centre button in the bottom navigation (and the Create item of the side/tablet navigation) now opens `/create` (create a game) instead of the team wizard; its label is "Create a game" / "Create" (el: "Δημιουργία αγώνα" / "Δημιουργία"). Team creation starts from the Teams page. The Teams tab no longer treats `/teams/create` as the Create tab: it highlights Teams. Updated the guest test (sign-in with returnTo `/create`).
- Checks: tsc, eslint; Playwright create-team + layout audit pass. Pre-existing failures that need the real backend or old copy and are not caused by this change: phase-02 (main navigation / Greek screens) and phase-15 desktop (expects 'ONE MORE.' text on the landing page).

## Phase 17 — Team page: clearer settings block

- The bottom of the team page is now a "Team settings" section: one card with an "Edit team details" row (pencil tile, "Name, description and city", chevron) that opens the form inside the card with a "Save changes" button; the captaincy rule is a framed note with an info icon; "Back to teams" became a small "‹ All teams" link. New en/el keys (`teamSettingsTitle`, `teamEditHint`, `teamSaveChanges`, `teamCaptainTip`, `teamAllTeams`). Create-team and layout-audit specs pass (18); screenshots `team-settings-closed/open-mobile.png`.

## Phase 17 — Create a game as five simple steps (ticket card)

- The centre Create button opens `/create`; creating a game is now a full-screen five-step flow (`features/matches/CreateGameWizard.tsx`), editing an existing game (`/create?matchId=…`) keeps the full form. `AppShell` hides the top bar and bottom navigation while a game is being created.
- Steps: 1 The game (random suggested name, editable; formats 5v5 / 8v8 / 11v11 — 7v7 is not offered), 2 When (month calendar with past days disabled, two time cards Hour/Minutes that open a bottom sheet — hours 6 PM to midnight, minutes 00/15/30/45 — and length 60/90/120), 3 Where (city, area, optional venue; the player's profile city/area are used as a start and Next asks for an area), 4 Players (how many players are needed, price chips Free/€5/€10/€15/€20, €10 by default; no positions and no player level), 5 Publish (the footer button becomes "Publish game" in the same place as Next; "Save as draft" below).
- A live "match day" ticket card shows format, name, place, length, price, line-up dots with "Need N" and a tear-off stub with the date and kick-off time; it shrinks to a slim strip on the calendar step. Midnight (hour 00) is saved as 00:xx on the following date.
- Saved values: `reserved_guest_slots = total places − needed`, `open positions = needed` (position "any"), `skill_level = null`, venue name defaults to the area name, notes/booking empty, waitlist offer 15 min.
- Saved design alternatives (not built): ticket (built), live pitch card and matchday poster are kept as artifacts for later.
- Checks: tsc, eslint (0 warnings), vitest 39, Playwright: new `phase-17-create-game.spec.ts` (all five steps, no scrolling, publish button in Next's place, saved payload), create-team, layout audit and the create gate spec pass (22).

## Phase 17 — Publish celebration and "new game" notifications

- Publishing a game shows a celebration: the ticket drops in with a bounce, a PUBLISHED stamp lands on it, confetti falls, a "N players notified" pill and View game / Share game buttons. Saving a draft keeps the old flow (toast, then the match page).
- Migration `20261115090000_match_published_notifications.sql` (NOT applied from this environment): `inbox_notifications.outbox_id` becomes optional and gains `details jsonb`; a trigger on `matches` (insert or event_status change to published) calls `private.notify_match_published`, which writes in-app notifications (no outbox row, so no email and no per-player HTTP call) for players with a completed profile who are in the game's city, are free that Cyprus-time weekday (profile day keys, or the legacy weekday/weekend evening slots when the game starts at 17:00 or later), whose preferred formats are empty or include the game's format, who have in-app notifications on, excluding the organizer, once per game, capped at 200 players. `count_match_published_notifications` lets only the organizer read the count shown on the celebration.
- Notifications screen: `match_published` items show a "NEW GAME" badge and format, day · time, area, "N needed" and price badges plus the game name. New en/el copy. The notification opens the match.
- Checks: tsc, eslint, vitest 39, Playwright create-game (flow, celebration, notification badges), layout audit and create-team pass.

## Phase 17 — Fix: saving changes unpublished the game

- Bug: on the edit form "Save changes" always saved with `event_status = 'draft'`, so editing a published game turned it into a draft and it disappeared from Explore. Now "Save changes" keeps the game's current status, and the separate Publish button only shows for new games and drafts. Regression test in `phase-17-create-game.spec.ts` (the update payload keeps `event_status: 'published'`). Games already unpublished by this bug stay drafts until republished by their organizer.

## Phase 17 — Game page and edit page redesign, pitch booking in the create flow

- New `features/matches/MatchHero.tsx`: the match ticket (format, name, venue, area, pitch-booking badge "Pitch confirmed / pending / not booked", tear-off stub with date and time), three fact cards (duration, open spots, price) and a Players card with a big number ("9 / 10 players"), a "N spots left" badge and a segment bar (no names, no avatars). Used on the game page (`/matches/[id]`) and, with a Published/Draft badge, at the top of the edit form (`/create?matchId=…`).
- Game page: the old "Game details" and "Open positions" cards were replaced by the hero plus a short venue/notes card with the booking disclosure; the join, requests, chat and organizer cards below are unchanged. NOT done: the fixed bottom "Ask to join" bar and the separate chat button; the join card keeps its place in the page.
- Edit page: hero on top, the existing sections below (not yet turned into tap-to-edit cards).
- Create flow step 3 has a Pitch booking row (Not booked / Pending / Confirmed, default Not booked) saved as `booking_status`; step 3 uses the slim ticket so it fits one screen.
- Checks: tsc, eslint, vitest 39; Playwright create-game (flow, notification badges, edit keeps published, game page), layout audit, chat and creation gate pass. `phase-05-discovery` fails in this sandbox with and without these changes (needs the real backend).

## Phase 17 — Profile "Your teams" row fix

- The team row on the profile lost its layout (crest above the name, no padding) because a style function was passed through `Link asChild`. It now uses a plain Pressable with `router.push`, shows the team's real crest (shield outline fallback until the team-list migration is applied), the real name, "City · N players", a captain badge for captains and a chevron. Profile spec asserts the row.
- Game page: the empty heading slot no longer leaves a gap above the ticket.
- Celebration: the "N players notified" pill is shown only when at least one player was notified; with 0 it is hidden and the text says the game is live in Explore (the count is real: players in the city, free that day, matching format).
- Game page: the organizer's request list, the player's own join state and the waitlist state load independently, so a failure of the player-side lookups no longer shows "Player requests could not be loaded" for the organizer (only a failure of `get_match_join_requests` does).

## Phase 17 — Edit game via wizard + fixed action bar

- Edit game now opens the same step wizard (`/create?matchId=…`), preloaded; status, notes, booking, positions kept; step bars jump between steps; old MatchForm removed; 7v7/skill level not editable.
- Game page: fixed bottom bar (Request to join / Edit game / Chat).
- Checks: tsc, eslint, prettier, vitest 39/39, Playwright create-game + create-team + layout-audit 26/26 (mocked Supabase). Browser: desktop + mobile via Playwright.
- Not verified: bar join button against live backend (mock lacks join-state route).
- Next: publish OTA, apply migrations.

## Phase 17 — Explore game card (scoreboard design)

- `MatchCard` redesigned: format + game name + price, venue/area + pitch status, scoreboard (day and kick-off time), places bar (joined / held by organizer / open), one button. Status stickers: YOUR GAME, LAST PLACE, FULL; card colour follows the sticker. Full games offer the waitlist (opens the game page).
- Fixes the missing kick-off time ("Mon 16 Nov, :") by building the time with separate Intl formats (`matchTicketParts` in `src/i18n/format.ts`).
- New EN/EL keys: matchSticker*, matchKickoff, matchJoinedOf, matchHeldByOrganizer, matchViewDetails, matchFullWaitlistOpen.
- Checks: tsc, eslint, prettier clean; vitest 39/39; Playwright create-game (incl. new explore test), layout-audit pass. phase-17-home fails on a heading ("Find your next game.") that is not in the source: pre-existing, not touched.
- Browser: mobile 393px screenshot `docs/screenshots/phase-17/explore-card-mobile.png` (mock data). Not verified against live backend or Greek on device.
- Next: publish OTA.

## Phase 17 — Challenges redesign

- `/challenges`: title row with "+ Challenge", format chips (All, 5v5, 8v8, 11v11 — 7v7 removed), face-off cards (`ChallengeCard`: home crest vs dashed open spot, area, time slots, note, request count, stickers YOUR CHALLENGE / NEW), designed empty state.
- `/challenges/create`: four steps (team, area + format, day + from/until slots up to 5, review with preview + note) and a success screen. No typed dates, no skill level (RPC called with null). Slot helpers in `challenge-slots.ts` (Cyprus dates, ≥90 min, tested).
- Team page: new "Challenges" section listing the team's open challenges; captain's ⚔ button opens the new flow.
- Formats stay 5/8/11 to match the existing DB check; no migration needed.
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges (list, filter, empty, 4-step create incl. payload, Greek 360 overflow), create-game, create-team, layout-audit: all pass (mocked Supabase).
- Not verified: live backend, `/challenges/[id]` page (not redesigned), team-page block on device.

## Phase 17 — Challenges inside Teams

- Challenge pages (`/challenges`, `/challenges/[id]`) now open with a back button (new `BackButton`, `AppPage backHref`) and keep the Teams tab highlighted.
- Teams page: the captain banner and three small cards are replaced by one challenge card, "See all ›" and a "Post a challenge" button (opens `/challenges/create`).
- Card team names wrap to two lines (fixes the Greek 360px cut-text audit).
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges (incl. teams page + back button), layout-audit, create-game pass (mocked Supabase). Not verified on device or live backend.

## Phase 17 — Challenge details redesign

- `/challenges/[id]` rebuilt: back button, face-off card (`FaceOff`, shared with the list card) with status sticker, four-stage progress (Posted, Opponent, Time & pitch, Match ready) and one panel per stage/viewer: requests with accept/decline and cancel (home captain); play-as + request (other captain); waiting + withdraw; propose exact kick-off (day chips from the slots, ±30 min stepper clamped to the slot, area chips, pitch name and address); confirm proposal; match ready with link; closed states.
- All existing RPC calls unchanged; kick-off is sent as an instant inside the chosen slot. No "decline proposal" (no backend for it).
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges (details as home captain incl. accept payload, as other captain incl. confirm view), layout-audit, create-game pass (mocked Supabase). Not verified on device or live backend; propose/confirm submit paths not exercised in e2e.

## Phase 17 — Game page cleanup

- Removed the venue/booking-disclosure card, the Match chat card and the Organizer controls card from the game page. Edit and chat stay in the fixed bottom bar; notes show as a plain line when present; organizer "Cancel match" stays as a text button at the bottom with its confirm step.
- Checks: tsc, eslint, prettier clean; Playwright create-game + layout-audit pass (mocked Supabase).

## Phase 17 — Challenge creation: three steps

- Steps "your team" and "where and what" merged into one ("Team, area and format"). Creation is now 3 steps: team + area + format, when, review and publish.
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges (3-step create with payload, step one screenshot, Greek 360), layout-audit pass (mocked Supabase).

## Phase 17 — Teams page post-a-challenge banner

- The lime "FOR CAPTAINS / Throw down a challenge" banner is back on the Teams page (captains), above the challenges section; its button opens `/challenges/create`. Copy now says "a day, a format, an area" (no level).
- Checks: tsc, eslint, prettier clean; Playwright challenges + layout-audit 22/22 (mocked Supabase).

## Phase 17 — Challenge creation: city then area

- Step one is now team, then city, then the areas of that city (area clears when the city changes; Next stays off until an area is chosen), then format. The chosen city is sent as `p_city_id`.
- New migration `20261116090000_challenge_any_city.sql` (not applied from the sandbox): `create_team_challenge` no longer requires the challenge city to equal the team's city (area must still belong to the city), and `request_team_challenge` no longer requires the asking team to be in the challenge's city. Until it is applied, posting in a city other than the team's own fails with the generic error toast; the team's own city keeps working.
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges + layout-audit 22/22 (mocked Supabase; only one city in the fixture, so switching city was not exercised in e2e).

## Phase 17 — Challenges header: one row

- `/challenges` header is one row: back button, title, square "+" button (aria-label "Post a challenge", captains only). Greek uses the short title "Προκλήσεις" (`challengeHeaderTitle`) so it never cuts at 360px.
- Checks: tsc, eslint, prettier, vitest 42/42; Playwright challenges (row alignment asserted) + layout-audit 22/22 (mocked Supabase).

## Security hardening

- Headers (HSTS, CSP, COOP, CORP) in `app.json`; HTTPS-only Supabase URL guard; password policy 8+ with letter and digit (client + `config.toml`); Auth rate limits and OTP expiry 30 min in `config.toml`; migration `20261117090000_security_hardening.sql` (per-user insert rate limits, match price 0-500; not applied from the sandbox); six unused packages removed; full report in `docs/reports/security-audit-2026-11.md`.
- Checks: tsc, eslint, vitest 42/42; Playwright auth + security-headers (30/30 desktop+mobile) and challenges/create-game/layout-audit (mobile) pass; `npm audit` 0 vulnerabilities; web build OK; migration tested on scratch PostgreSQL 16 only; pgTAP not run.

## Performance and navigation

- Measured 7 key pages before/after (`scripts/perf/measure.mjs`, `docs/reports/performance-2026-11.md`): page weight about -52%, full load on throttled 4G -27%, no duplicate API calls on Create game. Changes: 256 px logo and favicon, subset fonts, in-memory request cache for cities/areas, web stub for native-only landing, two unused components removed, skip link + main landmark, prefetch on main nav.
- Checks: tsc, eslint, vitest 46/46, Playwright mobile (navigation, security headers, auth, challenges, create game, onboarding, profile, layout audit). JS bundle not reduced (remaining issue).

## Store compliance audit

- Real in-app account deletion (`delete_my_account`), user blocking (`block_user` and friends), full Privacy/Terms/Support/Deletion/Licences pages (EN+GL) with links on landing, sign-up and Settings, Android permissions reduced to INTERNET + VIBRATE, iOS Face ID string removed, privacy manifest, opaque/adaptive icons, production EAS profile, store docs (`docs/store/`), report `docs/reports/store-compliance-2026-11.md`.
- Checks: tsc, eslint, vitest 50/50, Playwright store-compliance 20/20, regression 47 pass / 4 pre-existing failures (same on the earlier build), expo prebuild android+ios inspected. New migrations not applied; SQL tested on scratch PostgreSQL only. No real-device or store-console verification.

## Stale e2e tests updated

- `landing.spec`, `phase-02` (main navigation, Greek) and `phase-10-teams` updated to current behaviour and a mocked backend; all pass (desktop + mobile). No app code changed.

## Bundle and font follow-ups

- Greek copy (`el.ts`, about 150 KB) loads on demand via `loadLocale` (English users never download it); legal texts load only on legal pages; native landing fonts are embedded (no Google Fonts request, verified in Chromium with zero external requests). Shared JS chunk 860 KB -> 639 KB raw; entry unchanged.
- Checks: tsc, eslint, vitest 50/50; Playwright mobile 55 passed / 1 skipped (navigation, Greek, legal pages, auth, challenges, create game, layout audit, onboarding, notifications). Not tested on a device.

## Startup loader and game page footer

- App launch: returning users no longer wait on the profile check (saved answer per user, re-verified in the background; incomplete profile still redirects to onboarding); first launch shows a spinner instead of a full card. Tests: `e2e/startup.spec.ts`.
- Game page: "Back to games" and "Cancel match" share one row with the same button design (cancel in the error colour); confirm step shows "Keep match" / "Cancel match" in the same row. Tests: `phase-17-create-game.spec.ts` (equal row, height and width), screenshot `docs/screenshots/phase-17/game-footer-row.png`.
- Ball loader: three designs shown as an Artifact, awaiting the user's choice; not built.
- Cancel match now asks in a small popup (Keep match / Cancel match in one row); tests in phase-17-create-game.spec.ts cover open, keep, and confirm (cancel_match payload, redirect).

## Football loader

- The profile wait on launch now shows a bouncing football (squash on landing, spin, shadow, grass puff) with a changing line after 0.8 s, a 'taking longer' message after 6 s and the existing retry after 12 s (`BallLoader`, `WaitScreen`, EN+GL copy). Respects reduce-motion. Tests: `e2e/startup.spec.ts`; regression 62 passed / 1 skipped (mobile). Screenshot `docs/screenshots/phase-17/startup-ball-loader.png`. Not tested on a device.

## Notification bell

- Top bar (signed-in, all pages with the bar): bell box beside the language switch (both 40 px high) with a red unread badge (99+ above 99), lime bell when there is something unread, rings once when the count grows. Count = unread rows of `inbox_notifications` (head count), refreshed on sign-in, page change, app resume and every 60 s; the Notifications page keeps it in sync and now has a back button. Hidden when signed out. Tests: `e2e/notification-bell.spec.ts`; regression 67 passed + 9 desktop. Not tested on a device; no realtime push (polling only).

### 2026-11-16 — Store readiness fixes, batch 1

- **Change:** encrypted auth session storage (AES-256-GCM, key in SecureStore), iPhone-only iOS target, local data cleared on sign-out/deletion, EAS remote versioning + production iOS image, 44 px tap targets, Android R8 + resource shrinking via `expo-build-properties`. New deps: `@noble/ciphers`, `expo-crypto`, `expo-build-properties`.
- **Checks:** tsc PASS, eslint PASS, vitest 55 PASS, `expo prebuild` (temp copy) PASS: iPhone-only family, minify and shrink true. Browser regression: see next entry.
- **Not verified:** real device sign-in after the OTA (encrypted storage needs a device test; web uses Supabase's own storage).

### 2026-11-16 — Store readiness batch 2 (audit of perf items + static legal files)

- **Change:** added `scripts/export-legal.mjs` (`npm run legal:export`) and the generated `legal/` files. FlatList, expo-image and native-driver items were checked and intentionally not changed (see FIX_PLAN.md).
- **Checks:** script run PASS; no app code changed.

### 2026-11-16 — Final bundle id

- **Change:** `ios.bundleIdentifier` and `android.package` set to `com.onemore.app` (was the placeholder `com.anonymous.onemore`). Old id remains only in historical docs.
- **Checks:** `expo config` shows the new values. Expo Go and OTA are unaffected (they do not use the app's bundle id).

### 2026-11-16 — Profile loading timeout + skeleton loading everywhere

- **Change:** Profile load has a 15 s timeout with Retry and shows a skeleton; stalled in-flight requests are no longer shared (20 s). New `SkeletonList` (card, row, profile, detail, chat) replaces blank/text loading on Explore, Teams, Challenges, Notifications, Profile, match/team/challenge details and chat. Honours Reduce Motion.
- **Checks:** tsc PASS, eslint PASS, vitest 58 PASS, build:web PASS, Playwright mobile 70 passed/1 skipped, desktop 9 passed (new `skeleton-loading.spec.ts`, light + dark).
- **Not verified:** real device; skeleton of every page was seen only for Explore on web.

### 2026-11-16 — Home page redesign ("matchday")

- **Approved design:** artifact "Matchday Home", quick access style B (simple tiles).
- **Change:** new home: greeting with a rotating line of real facts, next-game hero with a ticking countdown scoreboard, ball rolling to kick-off and squad bar, one "needs you" line (join requests waiting, team invite, or a load error with retry), six shortcut tiles, a sideways rail of open games, the player's teams. Without a game: "Find your next game" hero with a pitch where the ball is passed and a count of open games. Skeleton while loading, 15 s timeout, EN + EL copy. No new SQL: uses `match_discovery`, `match_participants`, `get_my_teams`, `get_my_team_invites`, `get_match_join_requests`.
- **New files:** `src/features/home/{home-logic,home-service,use-now,HomeNextGame,HomeParts,PressLink}`; `mapDiscoveryRow` exported.
- **Deviation from the mock:** the mock's "My games" and "Chats" shortcuts have no list page in the app, so the tiles are Find a game, Create a game, Challenges, My teams, Notifications, Settings. "Squad chat" on the hero opens the chat of the next game. No unread-chat badge (no data source).
- **Found while building:** `Link asChild` drops function and animated styles on web; `PressLink` puts the press animation on a wrapper.
- **Checks:** tsc PASS, eslint PASS, vitest 64 PASS (6 new), build:web PASS, `e2e/phase-17-home.spec.ts` 5 PASS on mobile (rewritten: the old signed-out test was stale because /home requires sign-in). Full regression: see next entry.
- **Not verified:** real device (animation smoothness, countdown on native).

### 2026-11-16 — Home redesign regression

- **Checks:** full run: mobile 74 passed / 1 skipped / 1 failed, desktop 12 passed / 2 failed. All 3 failures were test locators made ambiguous by the new page (the "99+" badge now also appears on the Notifications tile; "Explore games" also exists in the desktop navigation). Locators scoped; `phase-17-home` + `notification-bell` re-run: 8/8 on mobile and 8/8 on desktop. The other specs were not re-run after this locator-only change.
- **Next:** a second, bolder home proposal ("Floodlit Home" artifact) is with the owner for a decision; nothing of it is built.

### 2026-11-16 — Home hero rebuilt as a night stadium

- **Approved design:** artifact "Floodlit Home" (owner: "Build it").
- **Change:** the home hero is now `HomeStadium`: floodlights that flicker on and sway, a scoreboard countdown, and a pitch tilted in perspective where every player who is in stands on a position (drop-in entrance) and free places pulse. Without a game the same stadium shows an empty pitch ("The pitch is waiting."). Open games in the rail are now tickets with a tear-off stub. The stadium is night in both themes. `HomeNextGame` and the small flat pitch were removed; `pitchPositions` and `projectOnPitch` (pure, tested) place the markers with the same perspective maths as the tilted view.
- **Honest limits:** markers show how full the squad is, not real positions; the "YOU" tag is on the first marker. On native the pitch tilt uses `perspective` + `rotateX` with `transformOrigin`, and marker positions are computed separately, so alignment on a real device is unverified.
- **Checks:** tsc PASS, eslint PASS, vitest 65 PASS, build:web PASS, `phase-17-home` 5/5 on mobile (15 markers + 1 free place; 10 free places when empty). Full regression: next entry.

### 2026-11-16 — Stadium home: full regression

- **Checks:** Playwright mobile 75 passed / 1 skipped, desktop 14 passed, 0 failed (includes `phase-17-home` and `notification-bell` on both).
- **Not verified:** real device.

### 2026-11-16 — Original home restored; Greek fixes; final regression

- **Change:** the home page is the original again (the night-stadium redesign and its strings/files were removed at the owner's request). Kept: skeleton loading, Greek button fixes (+ `e2e/greek-buttons.spec.ts`), light-mode contrast fixes, profile loading timeout. Fixed a race where account deletion could land on the sign-in page; lazy legal pages test now waits for the text; home e2e rewritten with a mocked sign-in.
- **Checks:** tsc PASS, eslint PASS, vitest 58 PASS, build:web PASS, Playwright mobile 74 passed / 1 skipped, desktop 10 passed, 0 failed.
- **Not verified:** real device.

### 2026-11-16 — Night-stadium home restored (owner had approved it)

- **Change:** restored the approved "Floodlit Home" (`HomeStadium`, `HomeParts`, `home-service`, `home-logic`, `use-now`, `PressLink`, EN/EL strings, home e2e) from the commit before the revert. Kept all later fixes (skeleton, Greek buttons, delete-account race, profile timeout).
- **Checks:** tsc PASS, eslint PASS, vitest 65 PASS, build:web PASS, `phase-17-home` mobile 5/5 PASS (run with the installed Chromium; full regression not re-run).
- **Not verified:** real device; full Playwright regression; desktop.

### 2026-11-17 — Profile "Account" section redesigned

- **Change:** Account is now grouped cards: preferences (reminders, language, appearance, settings, notifications) with icon + hint per row; "Policies and help" card (privacy, terms, support, linking to the existing pages); a red "Request account deletion" card (opens Settings, where deletion lives); outlined Sign out. New EN + EL strings (`profile*Hint`, `profilePolicies*`, `profileDeleteAccount*`).
- **Checks:** tsc PASS, eslint PASS, vitest 65 PASS, build:web PASS, Playwright (profile-reference, phase-02, greek-buttons, store-compliance, layout-audit) 38 passed / 10 skipped / 0 failed.
- **Not verified:** the new layout was not looked at in a browser or on a device; Greek row text wrapping only covered by the existing button audit.

### 2026-11-17 — Dedicated account-deletion page

- **Change:** new private page `/account-deletion` (`src/app/(app)/account-deletion.tsx`): what is deleted, what happens to teams and challenges, what happens after, policy links (Privacy, Support), then a checkbox ("I understand…") that enables the red "Confirm and delete my account" button. Profile's red card and Settings' "Delete my account" now open this page; the in-page confirm logic moved out of Settings. A pending legacy deletion request can still be cancelled there. EN + EL strings (`deleteAcct*`). Texts match what `delete_my_account()` does (see its migration).
- **Checks:** tsc PASS, eslint PASS, vitest 65 PASS, build:web PASS, Playwright store-compliance + profile-reference + phase-02 + greek-buttons 32 passed / 4 skipped / 0 failed (deletion e2e updated: page, disabled button until checkbox, immediate delete + sign-out).
- **Not verified:** the page was not looked at in a browser or on a device; Greek text length/wrapping unchecked visually; real deletion against the live database not run.

### 2026-11-17 — Account and deletion pages: text fit in both languages and themes

- **Change:** shorter row hints so nothing wraps awkwardly at 360 px: reminders hint ("Before each game" / "Πριν από κάθε αγώνα"), Greek reminders title ("Υπενθυμίσεις"), Greek terms hint, Greek deletion card title ("Διαγραφή λογαριασμού"), confirm buttons ("Confirm deletion" / "Επιβεβαίωση διαγραφής"). Looked at screenshots of Profile and the deletion page in EN + EL, dark + light, 360 px.
- **Checks:** tsc PASS, eslint PASS, vitest 65 PASS, build:web PASS. Full Playwright (all projects): 166 passed, 18 skipped, 26 failed. The failures are guest/public pages (discovery, challenges directory, reminders, phase-14/15/16 landing and auth) that need Supabase, which this sandbox blocks. The same 9 specs checked on mobile also fail on the previous commit (445d69f), so they are not caused by these changes. Account/profile/deletion/Greek-button specs pass.
- **Not verified:** real device. Test screenshots from the failing run were not committed.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to remote commit `33d213ce71433a4956b0d2711c276d990d66bede` (`Keep the logo and Edit clear of the status bar on profile and top bars`). Preserved and reapplied the existing uncommitted deleted-profile session recovery work. Published the app to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `0501bcd4-6ff7-4d2a-82ba-0773e8fe0017` (iOS `01a1dc1d-4aef-7e0b-ac3e-b4985b698ca1`; Android `01a1dc1d-4aef-7ec1-a289-74a6f95a1fed`).
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (13 files, 41 tests; exit 0); `npm run build:web` — PASS (exit 0); EAS OTA export/upload/publish — PASS (exit 0); `npx eas-cli update:list --branch preview --limit 1` — PASS, confirms the new iOS + Android group and `exposdk:58.0.0`; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish-only task. User should fully close and reopen ONE MORE in Expo Go to load the update.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. The OTA was built from `main` plus the preserved local session-recovery changes; those local changes are not committed or pushed to GitHub.
- **Remaining issues:** Physical-device confirmation pending. Local session-recovery changes remain uncommitted.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA (repeat)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to remote commit `65209ef403ed6b99f7311f2868028dbd391354eb` (`Make the captain challenge banner and challenge buttons more competitive`). Preserved the existing local deleted-profile session recovery changes. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `67501003-f41e-4eec-a47d-d9c54f874c25` (iOS `01a1dc30-92c6-74b9-b643-077665829603`; Android `01a1dc30-92c6-71f2-818f-6d1e0043f5bc`).
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (13 files, 41 tests; exit 0); EAS OTA export/upload/publish — PASS (exit 0); `npx eas-cli update:list --branch preview --limit 1` — PASS, confirms iOS + Android group at `exposdk:58.0.0`; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish-only task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes remote `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone confirmation pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA (repeat)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; typecheck has an upstream E2E typing error; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `e3869622bb200ffe57a4df8c113c73a931009f9d` (`Stop option taps from replaying step animations; shorten the empty teams text`). Preserved local deleted-profile session recovery changes. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `a57390a5-edd9-4bc4-adc1-0e42ac54bec6` (iOS `01a1dc39-d90a-73cc-9f1a-cd35864844cc`; Android `01a1dc39-d90a-778d-bdcc-520c5bf0ed0f`).
- **Checks:** `npm run lint` — PASS (exit 0); `npm run test:run` — PASS (13 files, 41 tests; exit 0); `npm run typecheck` — FAIL (remote E2E test `e2e/phase-17-create-team.spec.ts:159`: `SVGElement` is not assignable to `HTMLElement`); EAS OTA export/upload/publish — PASS (exit 0); `npx eas-cli update:list --branch preview --limit 1` — PASS, confirms iOS + Android group at `exposdk:58.0.0`; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish-only task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes remote `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Upstream E2E TypeScript error remains; physical iPhone confirmation pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync, team crest migration and Expo OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and OTA applied; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `d54e1f0b75021135dfd63a54125022f807945933` (`Replace the crest flip with a small in-place pop on each choice`). Applied `20261114200000_team_crest_emblem.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`); Supabase recorded migration `20261114225117 team_crest_emblem`. Verification confirmed the `crest_emblem` column and 9-argument RPC exist, anonymous execute is false and authenticated execute is true. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `db8b508f-d7a3-4974-98a6-3d21d41b0dcb` (iOS `01a1dc43-eab6-70da-b756-28714e1baca1`; Android `01a1dc43-eab6-7ed8-a512-96c893999c23`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; Supabase migration and schema/execute-privilege query — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. RPC execution remains unavailable to `anon` and enabled for `authenticated`. No RLS policies changed.
- **Remaining issues:** Physical iPhone review pending; local deleted-profile session recovery remains uncommitted and was included in the OTA.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA (repeat)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `414be35351052225c8475b2fc88eb6ed933d37ea` (`Play the full crest flip only for the dice`). This commit adds no database migration; the preceding team crest migration is already applied on Supabase. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `56380174-fdd0-4882-9b67-adb35155bedf` (iOS `01a1dc4b-9360-7962-8525-05ae1222184e`; Android `01a1dc4b-9360-76fa-a773-2123fad757a5`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed during this sync. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA (repeat)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `22f15c1eb6c21394b01ecbbd168dae5d89a239c7` (`Crest step: remove the dice and quick looks, add a small style score, compact options`). No new migration file was introduced in this commit. Supabase migration history still includes `team_crest_emblem`, applied in the previous publish, and its `crest_emblem` schema/RPC checks passed. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `d051f232-f54b-4435-a378-4add40a81a3d` (iOS `01a1dc57-71bd-7734-a57d-f6bc3b28f644`; Android `01a1dc57-71bd-7d16-89c4-61a7e56f96b7`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; remote Supabase migration history checked; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed during this sync. OTA includes remote `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync, team details migration and Expo OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and preview OTA applied; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `8db600dc9abe544dd7c323f1f208c3da35c0b237` (`Redesign the team page with the crest, quick actions and a folded editor`). Applied `20261114210000_team_details_crest.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`); recorded as `20261114232936 team_details_crest`. Verified `get_team_details(uuid)` exists and returns crest emblem; anon cannot execute, authenticated can. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `8bbcabca-b788-43e8-bdc5-b85d191008a1` (iOS `01a1dc66-d4a2-7401-a537-60b313f4f3eb`; Android `01a1dc66-d4a2-76a6-a976-d62566ed5f66`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); Supabase migration and RPC permission query — PASS; EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. RPC execution remains denied to `anon` and allowed for `authenticated`. No RLS policies changed.
- **Remaining issues:** Physical iPhone review pending; local deleted-profile session recovery is still uncommitted and was included in the OTA.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync, team lists migration and Expo OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and preview OTA applied; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `96501d6c66398837a5d251777127139bdbd0cb5c` (`Short Create team label so the Greek Teams header fits at 360 px` plus latest team layout follow-up). Applied `20261114220000_team_lists_crest.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`). Verified `list_team_directory()` and `get_my_teams()` return crest fields; directory is executable by anon/authenticated, while `get_my_teams()` is authenticated-only. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `10696957-6b03-4b3c-b85c-e5449f68a997` (iOS `01a1dc80-aa1c-733f-932d-ac1f18d63063`; Android `01a1dc80-aa1c-795c-92c2-fd988a0178af`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); Supabase migration and RPC privilege checks — PASS; EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. Team directory RPC is public; personal team list RPC is restricted to authenticated users. No RLS policies changed.
- **Remaining issues:** Physical iPhone review pending; local deleted-profile session recovery remains uncommitted and was included in the OTA.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Expo preview OTA (repeat)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `92b94f69bb3775379f0dd17563a8fffa8371954d` (`Create a game in five simple steps with a live ticket card`). No migration file was added in this update. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `a8909925-9c81-492d-a739-3eb2c9617915` (iOS `01a1ddfd-4dc4-7568-8126-ea96900ddf39`; Android `01a1ddfd-4dc4-7bda-abaf-56e22cafffe9`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync, published-game notifications migration and OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and preview OTA applied; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `fac92b877c924f5f50814ad30aaa85eaddd29be0` (`Keep a published game published when its changes are saved`). Applied `20261115090000_match_published_notifications.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`). Verified nullable inbox `outbox_id`, JSONB notification details, published-game trigger, and expected RPC/helper privileges. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `438c177a-b11f-4bf4-b38c-b6449cfa744e` (iOS `01a1de0c-e337-7b0c-9a06-212dadec9a39`; Android `01a1de0c-e337-70db-9607-0ea6e4d17a14`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); Supabase migration and privilege checks — PASS; EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. Private trigger helpers are not executable by authenticated clients; notification count is restricted to authenticated; no RLS policies changed.
- **Remaining issues:** Physical iPhone review pending; local deleted-profile session recovery remains uncommitted and was included in the OTA.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and game detail Expo OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `cbc10ee289a88dad45982dafbe3c57da87b1735f` (`Redesign the game page with the ticket and players bar; pitch booking in create; hero on edit`). No new migration file was added in this commit. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `8442e122-86bf-4bce-9422-beb13bd008dc` (iOS `01a1de18-bce9-7287-b16e-a6467878dd8c`; Android `01a1de18-bce9-737c-b737-df0e051a8573`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and game-edit OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `919360655c99111a642007a735b34fbb28992c8b` (`Edit game through the step wizard and add fixed action bar on game page`). No migration file was added in this update. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `8f157f29-e6be-4306-a2c6-78033eb4d16d` (iOS `01a1de33-cb76-7357-b4e6-c5e8835614e9`; Android `01a1de33-cb76-704b-93b6-818d8ed42fa3`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and Explore scoreboard card OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `c7dca58c1f383a3a8d07545e770ebdc44a42a706` (`Redesign the Explore game card as a scoreboard with status stickers`). No migration file was added in this update. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `67138ab6-f071-42a0-86e7-308e0dc1656f` (iOS `01a1dffb-6e77-7d91-a1b7-1c49512b4787`; Android `01a1dffb-6e77-72f1-b838-77419c898055`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (13 files, 41 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and team challenge details OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `56a0f061b209ebad0818845a329ac15a2ecf6976` (`Redesign the challenge details page with stages, face-off card and one panel per step`). No migration file was added in this update. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `4384fb7d-1d0c-487b-bc75-3953efc7d918` (iOS `01a1e0a1-9017-7925-a268-ff65c54feec7`; Android `01a1e0a1-9017-7c8c-a9d6-423a1d01a598`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (14 files, 44 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync, cross-city challenges migration and OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and preview OTA applied; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `8683b0344773fa4307cf01c9c50dcd020f229988` (`Choose the city before the area when creating a challenge`). Applied `20261116090000_challenge_any_city.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`). Verified create still validates the selected city/area and requires authentication; challenge requests no longer require the away team to share the challenge city. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `d6da089d-7af4-4997-b4cd-feaf5940c772` (iOS `01a1e0bb-6b35-79dc-8026-cda910926c65`; Android `01a1e0bb-6b35-7eee-9be2-4911107823d6`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (14 files, 44 tests); Supabase migration/function privilege checks — PASS; EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. Challenge creation is authenticated-only; no RLS policies changed.
- **Remaining issues:** Physical iPhone review pending; local deleted-profile session recovery remains uncommitted and was included in the OTA.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-15 — Phase 17 Latest main sync and challenges header OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical iPhone review pending.
- **Summary:** Fast-forwarded local `main` to `04f2c9b461193b1ac867319828a890100636da66` (`Put back, title and add button in one row on the challenges page`). No migration file was added in this update; the cross-city challenge migration from the prior sync remains applied. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `bb6e46ad-4b31-4b2e-9d9e-ac5596aaa6a1` (iOS `01a1e0d0-25d9-7aab-8668-a9886667cb5e`; Android `01a1e0d0-25d9-712b-98b0-c6965c7dc27f`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (14 files, 44 tests); EAS OTA export/upload/publish — PASS; `npx eas-cli update:list --branch preview --limit 1` — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema, RLS, secrets or auth settings changed. OTA includes `main` plus the preserved local session-recovery changes; local changes remain uncommitted and are not pushed to GitHub.
- **Remaining issues:** Physical iPhone review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync, security hardening migration and OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migration and preview OTA applied; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `cb29028fd437e966491d2f051b5d3c609d0e78c9` (`Security hardening: headers, password policy, rate limits, audit report`). Applied `20261117090000_security_hardening.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`); Supabase records it as `20261116072458 security_hardening`. Verified eight insert-rate-limit triggers, the validated matches price constraint, and helper-function execute permissions. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `5bd06e35-43b3-4a29-8e7e-576e1791fc37` (iOS `01a1e341-537c-7c84-a198-b211b1261d69`; Android `01a1e341-537c-7952-b60f-9ead3f5b3ca4`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (14 files, 44 tests); Supabase migration/trigger/constraint/privilege verification — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** Migration hardens authenticated insert rates and match prices; no secrets changed. Existing local session-recovery work remains uncommitted and was included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and performance/navigation OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `f2dc861bbb16c5ad8086eb682a72776367a66366` (`Performance and navigation improvements with before/after report`). No migration was added between `cb29028` and this commit; no database migration was needed. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `6af87268-8dde-48d3-8edf-2f2cf0975ed6` (iOS `01a1e36a-1f5b-76ec-b75b-4574b36b60b6`; Android `01a1e36a-1f5b-717d-b5a6-2fd5c663e19c`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (15 files, 48 tests); EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No database migration, secrets, or auth settings changed. Existing local session-recovery changes remain uncommitted and were included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync, account deletion/blocking migrations and OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — migrations and preview OTA applied; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `ba01f18800d7b7cd727230833442750edf585bdf` (account deletion, user blocking, store compliance, legal content, bundle/font follow-ups). Applied `20261118090000_delete_my_account.sql` and `20261118091000_block_users.sql` to Supabase ONE MORE (`ejlyaerurkjgsylrsthl`); Supabase records `delete_my_account` and `block_users`. Verified the block table has RLS and its owner-only read policy, four authenticated RPC grants, and no anon/public execution grants. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `750fbc88-ba64-42db-8ed9-6d54cd9c692a` (iOS `01a1e3a2-da61-7b6e-be90-047cb86c5914`; Android `01a1e3a2-da61-7735-a827-d4ee1ff8914f`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (16 files, 52 tests); Supabase migration/RLS/grant verification — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No secrets changed. Account deletion runs only when the authenticated user invokes the security-definer RPC; the migration itself did not delete any account data. iOS/Android manifest and icon configuration changes in `app.json` need a new native build to take effect; OTA delivers compatible JS/assets only. Existing local session-recovery work remains uncommitted and was included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Native app configuration changes await a build; physical device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and football loader/game footer OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `83072699bb2f86a2da76d10ae975c6c298c0c257` (`Log football loader; refresh test screenshots`). This update adds the animated football wait screen and updates the game details action row. No migration was added; the account-deletion and block-user migrations from the previous sync remain applied. Preserved the local deleted-profile recovery and cached-profile behavior while integrating the upstream startup loader. Published to EAS Update `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `3f53e375-369d-4f19-b043-bf0165e093ac` (iOS `01a1e3c6-3ee7-76be-a7da-dfa52d361f83`; Android `01a1e3c6-3ee7-7382-9819-9a1867f931c2`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (16 files, 52 tests); EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No schema or secrets changed. Local session-recovery changes remain uncommitted and were included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending; native manifest/icon changes from earlier main commits still require a new build.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and notification bell OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `13d9ada681ce13e597f41c06975bee5c414aad8c` (`Log notification bell; refresh test screenshots`). Added the notification bell and unread-count store updates. No migration was added; previous account-deletion and user-blocking migrations remain applied. Published to EAS Update `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `6b420c0d-1cdb-4b33-a96f-3c900e00d2af` (iOS `01a1e3d6-1b32-7ecf-b8b4-6a03d6886aef`; Android `01a1e3d6-1b32-781a-b5ce-be758badacf5`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (16 files, 52 tests); EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected in this publish task. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No schema or secrets changed. Local session-recovery changes remain uncommitted and were included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending; native manifest/icon changes from earlier main commits still require a new build.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Repeat preview OTA publish (no new main changes)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA republished; physical device review pending.
- **Summary:** Checked remote `main`; it remains at `13d9ada681ce13e597f41c06975bee5c414aad8c`, matching local `main`. No new migration or code changes were present. Republished the same build to EAS Update `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `986976f0-4ebf-418b-9286-19f530643ba0` (iOS `01a1e3e6-9e45-7c42-9c97-cddd68e263ad`; Android `01a1e3e6-9e45-7583-b73c-419872c5dcf4`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (16 files, 52 tests); EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No schema or secrets changed. Existing local session-recovery work remains uncommitted and was included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Repeat preview OTA publish (main unchanged)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA republished; physical device review pending.
- **Summary:** Verified remote `main` remains `13d9ada681ce13e597f41c06975bee5c414aad8c`, matching local `main`; no new code or migration was present. Republished to EAS Update `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `35113094-16f0-46bd-93a3-c08dcedcac5d` (iOS `01a1e3eb-3ab2-7372-9e56-b50cab41243b`; Android `01a1e3eb-3ab2-793b-9138-888912ce7ac9`).
- **Checks:** EAS OTA export/upload/publish — PASS; `git diff --check` — PASS. Existing lint, typecheck, and unit checks remain green from the same unchanged commit.
- **Browser verification:** Browser/device not inspected. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No schema or secrets changed. Local session-recovery work remains uncommitted and was included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Physical device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync, encrypted session OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical device review pending.
- **Summary:** Fast-forwarded local `main` to `8047dfece0683f2f424d99e77d290f741fb075cd` (`Log light-mode fixes and batch 1 regression`). No database migration was added. Main adds light-mode fixes and encrypts persisted auth sessions using an Expo Crypto random key protected by SecureStore; the encrypted storage migrates legacy plaintext sessions on read. Published to EAS Update `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `f5a6a20a-47e1-443c-be93-d64619bdacf0` (iOS `01a1e3f0-b909-7587-b181-9effcd40920b`; Android `01a1e3f0-b909-722e-b39d-ce68391883b1`).
- **Checks:** `npm ci` — PASS (0 vulnerabilities); `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (17 files, 57 tests); EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Browser/device not inspected. User should fully close and reopen ONE MORE in Expo Go.
- **Security verification:** No Supabase schema or secrets changed. `expo-crypto` is now used by native session storage; installed standalone binaries need to include this native module, so a new build may be required. Existing local session-recovery changes were preserved and included in the OTA; nothing was pushed to GitHub.
- **Remaining issues:** Confirm session persistence on device; native build may be needed for the encrypted storage on standalone preview binary.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and preview OTA

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; device review pending.
- **Summary:** Fast-forwarded local `main` to `b06a359` (`Set final bundle id com.onemore.app`). No new Supabase migration files were present, so none were applied. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `f90e7acf-078d-487e-9c1d-b8280dea7454` for Android and iOS. Changes include final iOS bundle identifier and Android package name plus localized legal pages.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (17 files, 57 tests); EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Not inspected; Expo Go device review pending.
- **Security verification:** No database schema or secrets changed. Existing local session-recovery work was preserved and included in the OTA; no changes were pushed to GitHub. Bundle identifier/package name are native configuration and require a new EAS build to take effect; OTA does not change installed app IDs.
- **Remaining issues:** Confirm update on device; create a native build if the new bundle identifier/package name is required.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Main sync and preview OTA (profile loading)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical-device review pending.
- **Summary:** Fast-forwarded local `main` to `723088b0d9914f24e74fa8afd52f4b1ef2bd760e` (`Log skeleton loading regression`). Main adds skeleton loading across data screens, a profile-load timeout/retry, and request-cache fixes. No Supabase migration files were added; no migration was applied. Preserved the existing uncommitted local session-recovery changes and merged them with the upstream profile-load gate. Published to EAS Update branch `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `7a11e041-76eb-4c35-b42c-9fa9332c5d99` (iOS `01a1e459-0c06-7d14-931c-8532a3c76424`; Android `01a1e459-0c06-76fc-942f-71c7648bfc7f`).
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (18 files, 60 tests); `npm run build:web` — PASS; `npm run dev:web` — started at `http://localhost:8083`; browser opened the page with 0 console errors; EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Local desktop browser inspected on the home route only; no physical device inspection.
- **Security verification:** No schema or secrets changed. OTA includes upstream `main` plus existing local session-recovery changes; no changes were pushed to GitHub.
- **Remaining issues:** Physical-device review pending.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Main sync and Expo preview OTA (stadium home)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; physical-device review pending.
- **Summary:** Fast-forwarded local `main` to `ffdd4fff9f533a04cb47129a60a5d08e2eaffded` (`Log stadium home regression`). The new home page redesign was published to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `d2dfbff6-e211-490d-908f-388aaba2c27e` (iOS `01a1e487-b402-71c0-9bf8-21c771a891e8`; Android `01a1e487-b402-7a8f-a387-7b5f829e7614`). No migration files changed, so none were applied. Preserved the existing uncommitted local session-recovery changes; they are included in the OTA.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (19 files, 67 tests); `npm run build:web` — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Local home route opened. Dev browser reported CSP `unsafe-eval` and hydration recovery errors; physical device not inspected.
- **Security verification:** No database schema or secrets changed. No changes pushed to GitHub.
- **Remaining issues:** Investigate local development CSP/hydration errors; confirm the OTA on device.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Repeat preview OTA (main unchanged)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA republished; physical-device review pending.
- **Summary:** Fetched `origin/main`; local `main` already matched remote at `ffdd4fff9f533a04cb47129a60a5d08e2eaffded`. No new commits or Supabase migration files were present, so nothing was pulled or applied to Supabase. Republished current app code to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `1fabe62c-95bf-435d-92d5-77b93e6cfe23` (iOS `01a1e49a-3fa3-717a-99bf-15de1fdf8429`; Android `01a1e49a-3fa3-772b-9530-ec10c1003830`). Existing uncommitted session-recovery changes remain included; no changes were pushed to GitHub.
- **Checks:** EAS OTA export/upload/publish — PASS; earlier lint, typecheck, 67 unit tests and web export passed on the same app code; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Not inspected during this repeat; local development browser had previously shown CSP/hydration errors. Physical device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm the update on device; investigate local development CSP/hydration errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and preview OTA (restore original home)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; device review pending.
- **Summary:** Fast-forwarded local `main` to `445d69f5e3f3553585fafd6b0bcf737aacf0f224` (`Log original home restore and final regression`). Main restores the original home implementation and includes the account-deletion redirect fix. No new Supabase migration files were present; none were applied. Preserved existing uncommitted session-recovery changes and included them in EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `44f12a66-2d9b-4bdf-bb7b-a5f005f3ff32` (iOS `01a1e5a2-b121-7ab0-9646-f8551c1f2b82`; Android `01a1e5a2-b121-7106-be9b-322db01ac6dd`). Nothing was pushed to GitHub.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (18 files, 60 tests); `npm run build:web` — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Local home route opened. Dev browser still reports CSP `unsafe-eval` and hydration recovery errors; device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm the update on device; investigate the local development CSP/hydration errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Repeat preview OTA (main unchanged)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA republished; device review pending.
- **Summary:** Fetched `origin/main`; local `main` already matched at `445d69f5e3f3553585fafd6b0bcf737aacf0f224`. No newer commits or migration files were present, so no pull or Supabase migration was needed. Republished the current app to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `afd55782-1188-4bb0-b557-0c85168b4976` (iOS `01a1e5d8-bec2-7fc5-80d6-7a634085fed3`; Android `01a1e5d8-bec2-7e6f-8efc-4b583619b83c`). Existing local session-recovery changes remain included; nothing was pushed to GitHub.
- **Checks:** EAS OTA export/upload/publish — PASS; previous lint/typecheck/unit/web-export results are from unchanged app code; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Not inspected this repeat; the latest local web preview showed CSP/hydration errors. Physical device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm the OTA on device; investigate the development-browser CSP/hydration errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-16 — Phase 17 Latest main sync and preview OTA (restore night-stadium home)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; device review pending.
- **Summary:** Fast-forwarded local `main` to `e9a4368f16a17596c097b967517c388210de88f3`, restoring the approved night-stadium home. No new Supabase migration files were present; none were applied. Preserved local session-recovery changes and published to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `0f8147b5-75c0-4281-9891-e0e18785b66c` (iOS `01a1e640-c861-7d81-a6a3-b77f2d5c7bb7`; Android `01a1e640-c861-740f-9c6e-605e88b77aa9`). Nothing was pushed to GitHub.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (19 files, 67 tests); `npm run build:web` — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Local home route opened. Development browser still reports CSP `unsafe-eval` and hydration recovery errors; physical device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm OTA on device; investigate local development CSP/hydration errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-17 — Phase 17 Repeat preview OTA (main unchanged)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA republished; device review pending.
- **Summary:** Fetched `origin/main`; local `main` already matched remote at `e9a4368f16a17596c097b967517c388210de88f3`. No newer commit or migration file was present, so no pull or Supabase migration was needed. Republished to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `5e218201-2632-4b35-b32a-cc1939ec8407` (iOS `01a1e82c-fe4c-73d5-b4ab-93fd03912f26`; Android `01a1e82c-fe4c-7433-a8ff-a7eeca3c82c2`). Existing local session-recovery changes remain included; no GitHub push.
- **Checks:** EAS OTA export/upload/publish — PASS; app source is unchanged from the prior passing lint, typecheck, unit and web export checks; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Not inspected in this repeat; local development previously showed CSP/hydration errors. Physical device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm update on device; investigate the development-browser errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-17 — Phase 17 Latest main sync and preview OTA (profile and account deletion)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; device review pending.
- **Summary:** Fast-forwarded local `main` to `9ff71b2941a06bd9b0f3fede6dfcfb95bd72f73e` (profile/account-deletion updates). No new Supabase migration files were present; none were applied. Preserved local session-recovery changes and published to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `d8570b23-aa0a-4401-bbec-1f31ee9fb71d` (iOS `01a1e866-208a-71e1-a0b3-cf47f5d68abf`; Android `01a1e866-208a-732b-affb-288173c534b2`). Nothing was pushed to GitHub.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (19 files, 67 tests); `npm run build:web` — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` and `git diff --cached --check` — PASS.
- **Browser verification:** Local home route opened. Development browser still reports CSP `unsafe-eval` and hydration recovery errors; physical device not inspected.
- **Security verification:** No schema or secrets changed.
- **Remaining issues:** Confirm OTA on device; investigate local development CSP/hydration errors separately.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-28 — Phase 17 iOS App Store readiness review

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — server-side moderation and public pages are deployed; iOS/TestFlight review gates remain open.
- **Target / expected files:** Chat send filter, report-review queue and block workflow; privacy inventory/policy/manifest; public legal pages; iOS review checklist. No store submission was requested or made.
- **Summary:** Implemented and applied the server-side chat filter and moderator review queue migrations to the existing production Supabase project. Production read checks confirm `send_match_message` uses the filter and direct authenticated/anonymous message inserts are denied. Published the source, docs, SQL migrations, and generated static pages to GitHub `main` at `335ac26` (`Prepare ONE MORE Phase 17 for iOS review`). GitHub Pages is configured from the `main` root; the public Privacy, Support, and Delete Account pages return HTTP 200 without signing in and Support displays the owner-confirmed monitored email. Added the owner-confirmed publisher name/address and support email to the policy and EAS production environment. Prepared the privacy and age-rating answers and documented remaining provider-IP uncertainty.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (19 files, 67 tests); targeted deleted-account session E2E — PASS (1/1); `npm run build:web` — PASS; PGlite migration checks — PASS for allowed/rejected/bypass messages, organizer report restrictions, moderator actions/audit, and blocking. `npx supabase test db --local` — BLOCKED (Postgres at 127.0.0.1:54322 refused connection; Docker unavailable). `npm run format:check` — FAIL (104 repository files differ from formatter baseline; no mass-format performed). Public GitHub Pages checks — PASS (all three URLs HTTP 200, Support contains `hasan.cy99@gmail.com`). `git push origin main` — PASS.
- **Browser verification:** Public static page requests succeeded after switching Pages source to `main`; direct page refresh had previously been checked on the same files. The local Expo web route still showed CSP `unsafe-eval` and hydration recovery errors, so app-rendered web routes were not verified. No real iPhone was available or tested. No screenshots were captured.
- **Security verification:** Production migration definitions and privileges were read back after application. Authenticated clients can send only through the filtered RPC; raw reports are not readable to anon/authenticated clients, and review is via the protected queue RPC. PGlite checks cover report review for organizers and moderators, including reports about organizers, and block/unblock behavior. No production disposable account was provided, so account deletion was not tested; no user account was deleted.
- **Release gates / blockers:** EAS reports no iOS signing credentials and no production iOS build. Apple Developer membership/session is unverified. EAS lists only expired iOS simulator preview builds with the older `com.anonymous.onemore` identifier; no production update branch exists. Billing access is denied to the current EAS credential, so current plan/usage cannot be confirmed and OTA updates were not published under the no-spending constraint. The privacy policy/answers still need owner confirmation that city/area is only preferred play area; provider IP App Privacy mapping and some retention remain unconfirmed. No trusted moderator account has been assigned. App Review phone, real reviewer account credentials, safe disposable production account, real iPhone testing/screenshots, App Store Connect form entry, and TestFlight invite to `ghareeb.cy99@icloud.com` remain outstanding.
- **Screenshots:** None; only real device/store screenshots are acceptable and none were captured.
- **Next phase:** Continue Phase 17 after Apple signing access, EAS billing visibility, a moderator account, reviewer details, and a disposable test account are available; Phase 18 not started.

### 2026-11-28 — Phase 17 Local web CSP and hydration fix

- **Phase:** 17; Phase 18 not started. **Status:** PASS for the local web startup defect; App Store release gates remain open.
- **Changed files:** `app.json`, `app.config.js`, `package.json`, `scripts/start-web-dev.mjs`, `README.md`, `src/app/index.tsx`, `src/preferences/AppPreferencesProvider.tsx`, this log. The ignored local `.env.local` was filled with the owner-confirmed publisher/support details so local legal routes display the same information as release builds.
- **Summary:** Kept Expo Router async web routes enabled for lazy loading. The `dev:web` launcher now explicitly starts with `NODE_ENV=development`; the dynamic app config permits `unsafe-eval` only in that development CSP, while the production policy stays strict. Made the landing page's compact-layout snapshot stable across SSR and hydration using `useSyncExternalStore`. New installs now default to dark mode while saved user theme choices remain respected. The local launcher uses port 8091 by default because 8081 is already occupied by another Expo server.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (19 files, 67 tests); `npm run build:web` — PASS (exit 0; 41 split web bundles). Production CSP is verified by direct app-config resolution: no `unsafe-eval` under `NODE_ENV=production`; development includes it for Expo Router's lazy loader. A subsequent Playwright E2E attempt failed before tests due Windows `EPERM` removing `dist`; rerun after stale local Metro process shutdown is pending.
- **Browser verification:** Clean Playwright contexts opened `/privacy`, `/support`, and `/delete-account` directly on `http://localhost:8091`; each rendered without signing in, displayed the confirmed email/publisher, and reported zero console errors after clean restart. The delete page initially returned 500 with stale concurrent Metro caches; a single clean Metro restart fixed it. A warmed landing request completed in about 1.3 seconds; the first cold build after `--clear` took longer. Dark default was verified in a clean browser profile (`colorScheme=dark`, dark background). Directly refreshed desktop/mobile checks and the strict-production-CSP E2E remain to rerun.
- **Security verification:** Production CSP retains the strict `script-src 'self' 'unsafe-inline'` policy; only the local development CSP adds `unsafe-eval` for Expo's development async-route loader. No backend, account, or secret changes.
- **Remaining issues:** No Expo OTA, iOS build, TestFlight, or App Store deployment was performed. Do not infer that App Store or TestFlight blockers are resolved.
- **Next phase:** Phase 17 remains open for iOS signing, TestFlight, real-device checks, and App Store Connect materials; Phase 18 not started.

### 2026-11-28 — Phase 17 Main sync and Expo preview OTA (CSP/startup)

- **Phase:** 17; Phase 18 not started. **Status:** PARTIAL — preview OTA published; device review pending.
- **Summary:** The requested remote `master` branch does not exist; `origin/main` is the available branch and was already current at `54132e59d4c343868e6b6b3155a4b4aa0f3fb468`. No new migration files were present. Published current main plus the existing local web config changes to EAS Update channel `preview`, environment `preview`, runtime `exposdk:58.0.0`, group `67360549-00a0-41a0-9cd1-be3550d1e8a2` (iOS `01a22428-4c53-7ba0-af91-71700727d10f`; Android `01a22428-4c53-7655-8b4d-04d889174433`). No GitHub push.
- **Checks:** lint — PASS; typecheck — PASS; unit tests — PASS (19 files, 67 tests); web export — PASS; public Expo config validation — PASS; EAS OTA export/upload/publish — PASS; `git diff --check` — PASS.
- **Browser verification:** Not verified; Playwright reported its browser profile was already in use.
- **Security verification:** No database schema or secrets changed.
- **Remaining issues:** Check the update on a device; browser inspection was unavailable.
- **Next phase:** Continue Phase 17 after device review; Phase 18 not started.

### 2026-11-29 — Phase 14 Performance and navigation audit

- **Phase:** 14 — Polish and accessibility/performance. **Status:** PARTIAL — client fixes and requested local checks pass; sign-in paint metrics, production-host behavior, and real-device metrics remain unverified.
- **Target / expected areas:** Launch/auth/tab navigation, Home/Teams loading, Explore list, unread-count refresh/cache, profile image/export path. No dependency, schema, RLS, or Labbayk changes.
- **Summary:** Traced and measured 12 routes before/after. Removed duplicate unread-count refreshes; scoped counts to user IDs and clear them on logout. Loaded Home discovery and personal data concurrently and isolated its countdown render. Parallelized Teams primary data, deferred optional challenge preview, and applied a short invalidated TTL to the public team directory. Virtualized Explore and deferred profile save/share dependencies. Removed the whole-app font-ready blank-screen gate, loaded locale/modal-specific fonts only when needed, and moved profile/onboarding helpers out of the shared entry path; onboarding is a separate async chunk. Made the measurement harness use configurable slow/fast network profiles and Playwright's platform Chromium path. Corrected the Phase 14 quality matrix's stale locale/guest-navigation expectations. See [audit](reports/performance-audit-2026-11.md) and adjacent perf JSON captures.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (20 files, 71 tests); `npm run build:web` — PASS (45 bundles); `npm run dev:web -- --clear` — running at localhost:8091, HTTP 200 verified. Performance harness: all 12 routes baseline/after, key-route three-run slow profile, three-run fast profile. Mobile/desktop performance-navigation E2E — PASS (10/10); Phase 14 desktop visual/accessibility matrix — PASS (6/6, including narrow 320 px, theme/locale matrix, and CLS); targeted Home/Profile/Onboarding E2E runs also passed earlier in this phase. `git diff --check` — PASS. Changed-file Prettier check remains FAIL due existing repository formatting drift (14 checked files, repo-wide 104 previously recorded); no mass format.
- **Browser verification:** Chromium desktop/mobile: direct routes, back/forward/reload/deep-link, keyboard navigation, font-independent shell render, Explore pagination/virtualization. Desktop visual matrix covered 375/768/1440 px in dark/light and English/Greek; 320 px overflow and landing CLS < 0.1 passed. App is available at localhost:8091. Static export route checks passed. A rapid sequence of development SSR deep-links once hit Metro's stale-module error after canceled bundle fetches; after `--clear`, isolated Explore and core routes returned HTTP 200. No physical iPhone/tablet or production host was available.
- **Security verification:** Unread counts are keyed by user, stale inflight results are invalidated on logout. Only the public team directory is shared/cached, for 20 seconds, and mutations invalidate it; private data is not placed in a cross-user cache. No SQL/RLS/auth policy changes. Performance API responses were mocked; production DB plans and production host headers were not tested.
- **Performance results:** Slow-profile final medians (4× CPU, 1.6 Mbps, 150 ms): Home FCP/LCP 856/1,908 ms; Explore 892/924 ms; Teams 836/836 ms; Profile 876/1,936 ms. Explore LCP improved from the 12,412 ms baseline median to 924 ms; Profile from 13,688 ms to 1,936 ms. Duplicate API calls are now zero on measured routes. Fast profile (50 Mbps down, 10 Mbps up, 20 ms, normal CPU): Home 252/748 ms, Explore 256/612 ms, Teams 236/612 ms, Profile 240/844 ms FCP/LCP. Sign-in FCP/load were 500/446 ms fast and 9,732/9,330 ms slow; LCP was unavailable in both profiles.
- **Remaining issues:** Shared entry/common JS totals about 1.7 MiB uncompressed; sign-in slow-profile FCP remains 9.7 seconds, although fast-connection FCP is 500 ms. Player-card assets are 315 KiB on Profile. Production cache/compression headers depend on an unspecified host; database query plans, field INP, physical devices, and production network have not been verified. Full checklist dispositions and recommendations are in the audit report.
- **Next phase:** 15 (not started).

### 2026-11-29 — Phase 15 Security and cross-browser regression

- **Phase:** 15 — Security/integration regression and full Web E2E. **Status:** PARTIAL — full client/browser matrix is green; production database-role, concurrency, and notification delivery gates remain blocked.
- **Target / expected files:** Regression tests and stale E2E expectations; missing hosted foreign-key indexes; implementation log. No Labbayk changes or new app dependencies.
- **Summary:** Updated stale E2E selectors/copy after comparing them with current UI. Made the test export use a local-HTTP-only CSP override, retaining strict production CSP. Added indexes for `teams(home_area_id, city_id)` and `match_message_reports(reviewed_by)` with a pgTAP check. Anonymous REST probes for private team-members/report tables return 401; the hosted catalog shows RLS enabled on all public tables, and the two public anon-executable directory RPCs are bounded/stable with empty search path. Hosted signed-out deep-link testing exposed Team/Challenge detail components issuing private RPCs before the parent auth redirect; those screens now wait for a session, clear private detail state on load, and regression tests assert that guests make no private detail RPCs. The refreshed deployment has no 401 for these guest routes. Full Playwright matrix passed twice: 200 passed, 18 intentionally skipped each run across desktop Chromium, mobile Chromium, Firefox, and WebKit. Initial failures were resolved: fractional browser rounding (the 2 px tolerance accounts for subpixel noise) and a transient Windows screenshot file-open error; targeted rerun passed 2/2 and full rerun passed.
- **Checks:** `npm run lint` — PASS (exit 0 including auth-guard fix); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (20 files, 71 tests); `npm run build:web` — PASS (45 web bundles); `npm run test:e2e -- --workers=4` — PASS twice (200 passed, 18 skipped each run); `npx expo-doctor` — PASS (20/20); `npm audit` — PASS (0 vulnerabilities reported during dependency alignment); `git diff --check` — PASS. `npx supabase test db --local` — BLOCKED (Docker unavailable/Postgres not listening); pgTAP not run. `npm run format:check` remains FAIL from existing repository-wide formatter drift; no mass formatting performed.
- **Browser verification:** Local desktop/mobile Chromium plus Firefox and WebKit cross-browser public navigation passed. Full regression includes auth, tabs/secondary pages, deep links, back/forward/reload, Home retry/skeleton, Explore virtualization/pagination, onboarding, responsive/legal pages, and security headers. Phase 16 hosted check below documents the current alias run.
- **Security verification:** No private values were placed in shared cache; no RLS changes. Anonymous private-table REST probes denied. Full authenticated/organizer/unauthorized role matrix and two-user private-chat checks were not run because no disposable test identities were available. SQL index migration was not applied: all 52 local/remote migration names match, but 48 remote version timestamps differ from local; `db push` risks replaying applied migrations until history is reconciled. Worker delivery is not verified: five calls returned `503 mail_provider_not_configured` because Resend sender/API/base URL secrets are absent.
- **Remaining issues:** Run pgTAP/RLS and concurrency tests in a Docker-enabled isolated database; reconcile migration history safely before applying the two indexes; configure notification-provider secrets through the approved Supabase secret workflow, then test delivery. No production SQL was executed.
- **Next phase:** 16.

### 2026-11-29 — Phase 16 Refresh hosted Web preview

- **Phase:** 16 — Production-like Web preview deployment. **Status:** PARTIAL — current build is hosted and basic public routes/security headers are verified; authenticated email and two-user gates remain open.
- **Target / expected files:** Production web export, Expo Hosting staging alias, preview smoke documentation. No production deployment or secrets exposure.
- **Summary:** Rebuilt with the production CSP and deployed current `dist` twice to the existing Expo `preview` environment and `staging` alias; final deployment: `https://one-more--37ik1ayd4v.expo.app`; stable alias: `https://one-more--staging.expo.app`. A clean hosted browser opened landing, `/privacy`, `/explore`, and `/teams` directly. HTML HEAD returned 200 with Brotli and no-store; deployed CSP includes frame-ancestors none and strict scripts; HSTS/nosniff/referrer/permissions headers were present. One Teams navigation measured TTFB/FCP/load 426/476/606 ms, HTML transfer 9,084 bytes, 16 resources; this is one connected-browser observation, not a repeat median. No console errors on public or protected guest deep-link routes; React Native Web logs the expected unsupported `useNativeDriver` warning and falls back to JS animation. Signed-out Team/Challenge detail paths redirect without private detail RPC calls. Exact evidence is in `docs/WEB_PREVIEW_SMOKE.md`.
- **Checks:** `npm run build:web` — PASS (exit 0; 45 bundles); `npx eas-cli deploy --environment preview --alias staging --export-dir dist --non-interactive` — PASS; hosted direct route refresh and response headers — PASS; hosted `GET/HEAD /` — 200. Auth OTP completion, reset email, two-authenticated-browser match/chat/challenge/reminder workflows — NOT VERIFIED; notification worker currently returns 503 without provider secrets.
- **Browser verification:** Hosted landing, privacy, Explore, and Teams checked using Playwright. Local full desktop/mobile browser matrix passed in Phase 15. Hosted theme/language toggle matrix and authenticated workflows remain unverified.
- **Security verification:** No service-role or mail-provider secret included in the static web build. Verified current CSP and standard headers on actual HTTPS hosting; HTML uses Brotli and `Cache-Control: no-store`.
- **Remaining issues:** Preview remains guest-facing and not beta-ready; auth mail end-to-end and two-user flows need real disposable accounts and configured sender/worker secrets. Privacy and Terms still need qualified Cyprus/EU legal review and owner approval.
- **Next phase:** 17.

### 2026-11-29 — Phase 17 Native readiness review

- **Phase:** 17 — Android/iOS readiness and native smoke. **Status:** PARTIAL — dependency/config health passes, but neither platform has a current installable build or real-device smoke.
- **Target / expected files:** Existing Expo dependencies/config and readiness report. No new native package or paid EAS build was started.
- **Summary:** Aligned installed Expo package versions with SDK 58 using `expo install --fix`; no app dependency was added. Doctor now reports 20/20 checks. EAS account/build inspection shows latest Android production build canceled and prior internal preview artifact expired; iOS latest build errored during build-configuration resolution, and the older simulator preview is expired. Available iOS signing credentials and physical Android/iOS devices were not present in this host/session.
- **Checks:** `npx expo-doctor` — PASS (20/20); `npm run lint`, `npm run typecheck`, `npm run test:run`, and web export — PASS (see Phase 15/16). Native EAS build/install/device smoke — NOT RUN (no current artifact/credentials/devices; no paid build initiated).
- **Browser verification:** Web desktop/mobile smoke is covered by Phases 15–16; no native browser is applicable.
- **Security verification:** No secret or auth changes. `EXPO_PUBLIC_*` publishable variables remain the client-side configuration; no server key was added to the export.
- **Remaining issues:** Provide signing/build access and test devices; build/install Android and iOS; verify deep links, OTP, keyboard/safe-area behavior and permissions on devices. iOS must remain marked not tested until then.
- **Next phase:** 18.

### 2026-11-29 — Phase 18 Beta readiness and remaining gates

- **Phase:** 18 — Beta sign-off & backlog. **Status:** PARTIAL — operational state and blockers documented; beta sign-off cannot pass until security, mail, legal, and device gates close.
- **Target / expected files:** Beta readiness report, preview smoke guide, implementation log. No feature expansion.
- **Summary:** Added a concise release-readiness report separating verified Web preview, app-code checks, backend/security gaps, native status, and the remaining human/provider gates. The existing README/phase plan and support/legal pages were checked against current preview behavior.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (20 files, 71 tests); `npm run test:e2e -- --workers=4` — PASS (200 passed, 18 skipped); `npm run build:web` — PASS; Expo Doctor — PASS (20/20); hosted HTTPS smoke — PASS for public routes/headers; `git diff --check` — PASS. Local pgTAP/RLS/concurrency, end-to-end email OTP, two-user production walkthrough, and native install/device checks remain blocked/unverified as described above.
- **Browser verification:** Desktop/mobile Chromium plus Firefox/WebKit local matrix; hosted staging landing/privacy/Explore/Teams checked on the current deployment. No physical phone/tablet tested.
- **Security verification:** No secrets leaked in browser export; public RLS posture read checks and anonymous denial probes passed. No full authenticated-role matrix because a disposable identity was unavailable; pending index migration not applied due timestamp divergence.
- **Remaining issues:** Follow `docs/reports/beta-readiness-2026-11.md`; key release blockers are no real two-user walkthrough, notification delivery secret/config, legal approval, migration-history reconciliation and SQL testing, and Android/iOS device builds.
- **Next phase:** None in the current plan; beta sign-off remains open and is not claimed.

### 2026-11-29 — Phase 14 performance follow-up

- **Phase:** 14 follow-up — startup/auth chunk and challenge request regression. **Status:** PASS for the web performance follow-up; platform/backend release gates remain open under Phases 15–18.
- **Target / expected files:** Lazy Supabase module/client call sites, auth startup UI, challenge loading, performance harness, performance audit, implementation log. No Labbayk changes or new dependencies.
- **Summary:** Supabase now initializes through a shared lazy async client; sign-in content renders before restoration completes while submit remains disabled. The built shared JS chunk is 279 KiB (previously 615 KiB), with the 289 KiB Supabase module in a separate chunk. The final three-run Cyprus-like sweep covers 12 routes and measured zero duplicate API calls. It exposed one challenge list RPC duplicated when session restoration changed during focus loading; public challenge/directory data and per-user captain checks now load separately. Challenges now measures five calls and zero duplicates, down from six and one.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (20 files, 71 tests); `npm run build:web` — PASS (46 bundles); `npm run test:e2e -- --workers=4` — PASS (202 passed, 18 skipped; 0 failed); challenge-focused E2E — PASS (8 tests); dev web server — PASS (HTTP 200 on port 8092); staging deploy — PASS (`https://one-more--l6oxx0bl8l.expo.app`, alias `https://one-more--staging.expo.app`); GitGuardian — PASS. GitHub `verify` — FAIL before any job steps/logs started, consistent with the account billing/runner lock recorded in the prior phase; local gates above passed.
- **Browser verification:** Hosted Playwright checked `/`, `/sign-in`, `/privacy`, `/explore`, `/teams`, and `/challenges`: all GETs returned 200 and page errors were zero. Hosted sign-in GET security headers verified. Local full desktop/mobile Chromium plus Firefox/WebKit matrix passed; deferred-client sign-in regression passed on desktop and mobile. Three-run final 50/10 Mbps, 20 ms sweep covers all 12 routes; detailed values in `docs/reports/perf-final-cyprus-all.json`.
- **Security verification:** Auth client remains a single singleton; private service calls still await the configured client. Challenge private response commits are discarded if a newer user/focus request supersedes them.
- **Remaining issues:** Hosted sign-in is verified only as a guest page; real OTP completion and two-user workflows remain unverified. Earlier native, production DB/RLS, mail, legal, and owner-identity gates are documented in the beta-readiness report and remain outside what this web-code change can verify. GitHub CI remains unavailable until the account billing/runner restriction is resolved.
- **Next phase:** None; follow-up verification only.

### 2026-11-29 — Phase 14 review hardening

- **Phase:** 14 follow-up — auth/client failure recovery and user-scoped challenge state. **Status:** PASS for code, browser, staging, and main merge (PR #7; merge `4faa981`).
- **Target / expected files:** AuthProvider, async Supabase client initialization, account deletion, Challenges private-load state/retry, performance metric aggregation, and regression tests. No Labbayk changes or added dependencies.
- **Summary:** Addressed six review findings: an auth event now supersedes a failed initial session read; local sign-out is awaited before user data cleanup; challenge captain controls clear on account changes and stale responses are ignored; private challenge failures show an in-page retry; a stalled client import becomes a retryable auth error after 15 seconds; duplicate RPC routes aggregate across all benchmark runs.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (20 files, 71 tests); `node --test scripts/perf/metrics.test.mjs` — PASS (2 tests); `npm run build:web` — PASS (46 bundles); `npm run test:e2e -- --workers=4` — PASS (206 passed, 18 skipped; 0 failed); dev web server — PASS (HTTP 200 on port 8092); Expo staging deploy — PASS (`https://one-more--f6kquo85ky.expo.app`, alias `https://one-more--staging.expo.app`); GitGuardian — PASS. GitHub `verify` — FAIL before job steps/logs started, consistent with the account billing/runner lock recorded in the prior phase; local gates above passed.
- **Browser verification:** Full desktop/mobile Chromium, Firefox, and WebKit matrix completed. The 15-second deadline was exercised with browser-controlled time; the test released the client chunk, retried, signed in, and reached Home. Hosted Playwright loaded `/`, `/sign-in`, `/privacy`, `/explore`, `/teams`, `/challenges`: six GETs returned 200 with zero page errors. Hosted sign-in response included no-store, CSP, HSTS, and nosniff.
- **Security verification:** Auth subscription is attached once and is available after client retry. Private challenge state resets on user change; late responses cannot replace current-user state. Account deletion awaits local session sign-out and always clears local per-user data afterward.
- **Remaining issues:** Production OTP/two-user workflows, native builds/devices, DB/RLS migration testing, mail-provider secrets, legal review, and field performance remain the previously documented external release gates. GitHub CI cannot start while the account billing/runner restriction remains.
- **Next phase:** None; follow-up verification only.

### 2026-11-29 — Phase 14 performance follow-up: page cache and pull refresh

- **Phase:** 14 follow-up — page caching and refresh. **Status:** PASS for the requested six-page client flows; one unrelated existing account-deletion E2E expectation remains failing.
- **Target / expected areas:** Home, Explore, Teams, Challenges, Notifications, Profile; shared screen resource cache, refresh interaction, mutation invalidation, logout/account-switch clearing, focused E2E coverage. No dependencies, SQL/RLS, Labbayk, production deployment, or store submission.
- **Summary:** Added an in-memory stale-while-revalidate resource cache with request deduplication, 30-second screen freshness, 15-second request deadline, private-key clearing on logout/account changes, and bounded cache size. All six pages now keep their loaded content when revisited and expose pull-to-refresh; on web the gesture uses one pointer path, with native RefreshControl on iOS/Android. Refresh failures keep cached content and show translated errors. Manual Teams refresh now bypasses the service's short-lived directory cache. Match/team/challenge/profile/notification mutations invalidate affected screen caches.
- **Changed files:** `src/lib/screen-cache.ts`, `src/lib/screen-cache.test.ts`, `src/components/layout/AppPage.tsx`, `src/app/(app)/home.tsx`, `explore.tsx`, `teams.tsx`, `challenges.tsx`, `notifications.tsx`, `src/features/profile/PlayerProfile.tsx`, `src/features/auth/auth-service.ts`, `src/auth/AuthProvider.tsx`, `src/features/home/home-service.ts`, `src/features/matches/match-join-service.ts`, `src/features/teams/team-service.ts`, `challenge-service.ts`, `src/features/profile/profile-service.ts`, `src/features/notifications/notification-service.ts`, `src/i18n/en.ts`, `src/i18n/el.ts`, `e2e/page-cache-refresh.spec.ts`.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (21 files, 73 tests); `npm run build:web` — PASS (46 bundles); focused Playwright cache/refresh suite — PASS (6/6 on desktop + mobile Chromium); `git diff --check` — PASS. `npm run dev:web -- --clear --port 8092` — PASS after a hot-reload unknown-module error was resolved by the clean restart. Browser opened `/sign-in` on localhost:8092; title/form rendered and browser console had 0 errors. No screenshot artifacts retained.
- **Browser verification:** Desktop Chromium and 375px mobile Chromium tested all six routes; pull-refresh caused a new REST request on each. Explore navigation-away/back returned the cached match with no additional match-discovery request. A 250ms mocked response and sustained 503 refresh verified cached content stays visible and the error state appears. Browser back from Challenges to Home was checked. Native iOS/Android gestures were not run on physical devices.
- **Performance results:** Revisit check: Explore match-discovery request count stayed unchanged after leaving and returning (0 additional requests). Pull tests observed a REST request for each page. No new FCP/LCP/TTFB/CLS/INP sweep was run; prior Phase 14 route metrics remain in `docs/reports/performance-audit-2026-11.md` and `docs/reports/perf-final-cyprus-all.json`.
- **Security verification:** Cached private resources use user-ID-scoped keys, are never persisted, and are cleared on logout/account switch; late in-flight cache writes are discarded. Mutation invalidation is covered in the resource flows. No backend authorization/schema changed.
- **Remaining issues:** Targeted existing `store-compliance.spec.ts` account-deletion E2E still expects `/` but currently redirects to `/sign-in?returnTo=%2Faccount-deletion`; this was already present in the prior full-suite results and is outside page-cache scope. Physical-device pull gestures and a fresh field-web-vitals sweep remain unverified. Nothing was deployed or submitted.
- **Next instruction:** No next phase started; proceed only with the user's next requested work.

### 2026-11-29 — Phase 18 distribution follow-up: OTA updates and TestFlight readiness

- **Phase:** 18 — Beta sign-off & backlog. **Status:** PARTIAL — preview and production OTA updates published; TestFlight upload blocked by missing Apple signing credentials/access.
- **Target / expected areas:** EAS Update channels for iOS/Android from current `main` app code (`01cd543`); verify production channel mapping; inspect iOS build credentials. No App Store public release.
- **Summary:** Published the same runtime-compatible update (`exposdk:58.0.0`) to EAS `preview` and `production`. Preview group `92227b0e-1cc7-4b6c-b9ca-c5f5af83fe0e`; production group `94d6c61f-e22a-47ce-bd1b-bbb58e374bcb`. Created the production update branch and mapped the production channel to it, so installed builds on that channel can receive the update. Production EAS variables were loaded by EAS; values were not printed. Excluded the unrelated local `.tmp-perf-map/` from both update archives using a temporary `.easignore`, then removed that file.
- **Checks:** EAS update publish — PASS for iOS and Android on both channels; `eas channel:list` and `eas update:list` — PASS, both channels point to the expected branches and groups. `eas credentials --platform ios` — BLOCKED: confirmed no credentials set up for `com.onemore.app`; no Apple login/API session was available. No paid iOS build or Apple upload was started.
- **Browser verification:** Not applicable to OTA distribution; app/browser page checks are recorded in the preceding Phase 14 entry.
- **Security verification:** No Apple credentials or private values were supplied or logged. Updates are limited to the configured EAS channels; no App Store public release was made.
- **Remaining issues:** Configure Apple Developer/App Store Connect access and iOS distribution signing credentials in EAS, and confirm the App Store Connect app record. Then build with the production iOS profile and upload to TestFlight. Reviewer phone, real reviewer accounts, store metadata, and device smoke are still open for broader beta/external review as documented in `docs/store/IOS_SUBMISSION_CHECKLIST.md`.
- **Next instruction:** Resume Phase 18 TestFlight build/upload after Apple signing access is configured; no public App Store submission started.

### 2026-11-29 — Account deletion exit fixed (store-compliance E2E)

- **Cause:** after the auth/cache changes, ending the local session after deletion reached the private layout before the move to `/` had landed, so the player was sent to `/sign-in?returnTo=%2Faccount-deletion`.
- **Change:** `src/auth/account-deletion-exit.ts` (small flag set by the deletion page before it leaves; cleared once a session exists). The private layout sends a signed-out visitor to `/` when the flag is set, and to sign-in otherwise (unchanged for normal sign-out).
- **Checks:** tsc PASS, eslint PASS, vitest 73 PASS, `store-compliance.spec.ts` PASS on desktop + mobile (including the deletion test), phase-02, phase-03-auth, page-cache-refresh, profile-reference, home and greek-buttons: 56 passed, 4 skipped, 0 failed.
- **Not verified:** real device; real deletion against the live database.

### 2026-11-29 — Store compliance audit (Phase 18 follow-up)

- **Report:** `docs/reports/store-compliance-audit-2026-11-29.md` (issues, fixes, manual steps, checklist).
- **Fixed:** deletion steps in policy/terms/public deletion page now match the in-app flow (EN + EL; pages and `legal/*` regenerated, stale `legal/*.md` refreshed); Play Data safety table made consistent with Apple labels (approximate location, diagnostics, device IDs); export-compliance note corrected (session encrypted with AES-GCM; owner decision); policy date bumped.
- **Checked, no change:** `npm audit` 0, no secrets tracked, permissions, Android target 36, icons, fonts (OFL, subsetted), UGC safeguards, no payments/ads.
- **Tried and reverted:** Inter for Greek display text (made Home text cut in the Greek audit); `expo-status-bar` removal (expo-router imports it).
- **Checks:** tsc PASS, eslint PASS, vitest 73 PASS, build:web PASS, store-compliance + greek-buttons + phase-02 + profile-reference 32 passed / 4 skipped / 0 failed; earlier run of the other app specs 165 passed (3 greek-buttons failures were from the reverted font change).
- **Not verified:** real devices, console forms, live GitHub Pages (blocked here). Public pages must be pushed to go live.

### 2026-11-29 — Audit follow-up: Greek heading font, 16 KB check, feature graphic

- **Greek display font:** added `FiraSansCondensed-Bold.ttf` (SIL OFL 1.1, subset to Latin + Greek, 55 KB; OFL text + notices added) and used it for Greek headings (`displayFont('el')`, loaded lazily with the Greek body font). Fixes the web serif fallback without widening text. New unit test `src/theme/typography.test.ts`.
- **16 KB:** statically verified every native C++ module opts in (see the audit report); real AAB check still needed.
- **Tap targets:** language switch and bell are already 44 px.
- **Feature graphic:** draft EN + EL in `docs/store/assets/`.
- **Checks:** tsc PASS, eslint PASS, vitest 75 PASS, Playwright (all specs except the Supabase-dependent ones) 168 passed / 10 skipped / 0 failed; greek-buttons audit passes at 360/393/430.
- **Not verified:** real devices; Greek headings on a native build.

### 2026-11-29 — Phase 18 latest-main sync, migration, and OTA review

- **Phase:** 18 — Beta sign-off & backlog. **Status:** PARTIAL — latest main and production schema are synced; OTA refresh held by the no-spending constraint and inaccessible EAS billing status.
- **Summary:** Fast-forwarded `main` from `origin/main` to `7c17d84` (PR #12 merged). Reviewed `20261129100000_phase_15_missing_fk_indexes.sql`; production lacked both indexes and the two foreign keys were confirmed. Tested the migration twice using a disposable local PGlite schema, applied it to Supabase production, and verified migration ledger entry `20261129163053 / phase_15_missing_fk_indexes` plus both indexes via `pg_indexes`.
- **Checks:** `npm run lint` — PASS; `npm run typecheck` — PASS; `npm run test:run` — PASS (22 files, 75 tests); `npm run build:web` — PASS; `npx playwright test e2e/security-headers.spec.ts --project=desktop-chromium --workers=1` — PASS (1 test); PGlite migration repeatability — PASS. `npm run format:check` — FAIL (114 existing formatter-baseline files; no bulk reformat). Supabase performance advisor read after migration; new indexes are currently unused because update activity is zero.
- **Browser verification:** GitHub Pages build for commit `7c17d84` is built. `/privacy`, `/support`, `/delete-account` all return HTTPS 200 and Support contains the monitored email.
- **OTA / device status:** Expo `preview` and `production` branches exist; their latest updates remain at commit `01cd543` (preview group `92227b0e-1cc7-4b6c-b9ca-c5f5af83fe0e`; production group `94d6c61f-e22a-47ce-bd1b-bbb58e374bcb`). Both have zero installs/unique users in the last 30 days. No update for `7c17d84` was published: `eas billing:manage` is denied by the current EAS credential, so plan and remaining quota cannot be verified under the owner's no-spending instruction. EAS build history has no successful production device build (iOS production errored; Android production canceled); previous preview iOS builds are simulator-only and use `com.anonymous.onemore`. No iPhone/TestFlight test or App Store submission occurred.
- **Next action:** Owner must restore EAS billing-view permission or confirm the Expo account is on Free with quota available before publishing the current main code to both OTA branches. A signed production binary is still needed for installable iOS/Android production releases.

### 2026-11-29 — Explore layout fix on iOS/Android (narrow card, overflowing header)

- **Report:** on a real iPhone, Explore showed the header shifted left and cut ("our next game") and the game card very narrow.
- **Cause:** the performance commit `d3154e8` moved Explore from a ScrollView to a FlatList and kept `alignItems: 'center'` on the list's content container. FlatList wraps every row in its own View; in a centred column those wrappers shrink to their content on native, so `width: '100%'` rows and the header lose their width. Web CSS hid it, so the web tests passed.
- **Fix:** `src/app/(app)/explore.tsx` — removed `alignItems: 'center'` from the list container; header, rows, empty state and footer now centre themselves with `alignSelf: 'center'` + `maxWidth` (same look on web).
- **Checks:** tsc PASS, eslint PASS; Explore, cache/refresh, navigation, layout-audit, Greek-button and skeleton specs 27 passed / 9 skipped / 0 failed; screenshots at 390 and 1440 px look as before.
- **Not verified:** on the device itself (no iPhone here). It reaches the phone only after the app is reloaded from a new build or an EAS Update.

### 2026-11-29 — Explore back to the ScrollView layout (replaces the earlier alignSelf attempt)

- **Why:** the previous fix for the broken Explore on iPhone was a guess (not verifiable here). The owner asked for the layout that worked before, not a patch.
- **Change:** `src/app/(app)/explore.tsx` — FlatList replaced by a ScrollView whose direct children are the header, the game cards and the footer (the structure used before `d3154e8`, which worked on the phone). The alignSelf additions were removed and `page`/`listItem` styles are as they were. Kept: result cache, pull-to-refresh (`RefreshControl` on native), load-more, error/retry, skeleton.
- **Trade-off:** Explore no longer virtualizes rows; it is paginated (load-more), so lists stay short. `e2e/performance-navigation.spec.ts` no longer asserts that row 5 is not rendered.
- **Checks:** tsc PASS, eslint PASS; zz screenshots at 390/1440 identical to before; Explore, cache/refresh, navigation, layout-audit, Greek-button, skeleton specs 31 passed / 9 skipped / 0 failed.
- **Not verified:** on a physical device. Needs a reload / new EAS Update to reach the phone.

### 2026-11-30 — Real iPhone store screenshots prepared
- **Added:** `docs/store/screenshots/` — 8 real-device screens as `ios-6.9/` (1290x2796 PNG) and `android/` (1080x2160 PNG) with a README (order, what was changed, what was left out).
- **Processing:** source captures were 1186x2576; scaled to the App Store 6.9" size. The status bar was rebuilt (originals showed a phone call, a contact's initials, mute icon); app content untouched. Originals are not stored (repo is public).
- **Left out:** Greek Home (toast + cut-off text), Home scrolled, Explore with 0 games.
- **Open:** owner to decide on real name shown in 3 screens and the odd test data in the Explore card; Greek screenshots to be retaken after the phone gets the latest build.

### 2026-11-30 — Feature graphic uses the exact app colours
- The Play feature graphic drafts (EN + EL) used approximate colours (`#D6FF40` / `#050807`). Regenerated with the app's theme tokens: background `#0C1210`, lime `#CFFF4A`, text `#F2F5EC`, secondary `#B9C4B4`, glow `#16241C`.

### 2026-11-30 — Captioned store screenshots
- Added `docs/store/screenshots/ios-6.9-captioned/` (7 x 1290x2796) and `android-captioned/` (7 x 1080x2160): the cleaned real screens in a rounded frame with a short headline and sub line, using the app's theme colours and fonts. Captions only mention existing features (no push claim). README updated.

### 2026-11-30 — README rewritten
- `README.md` redesigned for GitHub: banner (Play feature graphic), badges in the app colours, feature table with icons, five real screenshots (no screen with the owner's name), a Mermaid diagram of the join/waitlist flow, tech stack, quick start with commands, project structure, privacy and safety summary, product rules, honest status, docs index and public page links. Removed outdated readiness paragraphs (old staging/Expo Go notes). All local links and images checked to exist.
- **Not verified:** how GitHub renders it (no access from here); the Mermaid diagram and heading anchors were checked by reading only.
### 2026-11-30 — Phase 12 follow-up: prepare Brevo transactional email cutover

- **Phase:** 12 — Notifications center and real email delivery. **Status:** PARTIAL — worker code and operator instructions are ready for Brevo; Auth SMTP, verified sender, secrets, deployment, database integration test and real inbox delivery remain pending.
- **Target / changed files:** `supabase/functions/_shared/brevo-email.ts`, `supabase/functions/_shared/brevo-email-events.ts`, `supabase/functions/notification-outbox-worker/index.ts`, `supabase/functions/brevo-email-events/index.ts`, `supabase/config.toml`, `supabase/migrations/20261130153000_brevo_notification_retries.sql`, `supabase/tests/phase_12_brevo_retries.test.sql`, `src/features/notifications/brevo-email.test.ts`, `src/lib/database.types.ts`, `docs/OPERATIONS_RUNBOOK.md`, `docs/WEB_PREVIEW_SMOKE.md`, `docs/reports/email-provider-cutover-2026-11.md`.
- **Summary:** The worker source now calls Brevo's transactional API with explicit `ONE MORE` sender name and per-outbox idempotency key. Provider errors are classified without logging response bodies; rate limits use reset headers; daily quota failures retry after a day; attempts no longer stop at six; permanent errors and uncertain stale sends remain visible as `blocked`; provider message IDs and delivery callback events are recorded. Auth SMTP remains a separate dashboard-only cutover. No production database, Auth SMTP setting, Edge Function, or email was changed.
- **Checks:** `npm run lint` — PASS (exit 0); `npm run typecheck` — PASS (exit 0); `npm run test:run` — PASS (23 files, 81 tests); `npm run build:web` — PASS (exit 0); changed-file Prettier check — PASS; `git diff --check` — PASS; `npx supabase test db --local` — BLOCKED (exit 1; no local Postgres at `127.0.0.1:54322`/Docker stack); worker Deno check unavailable (Deno not installed). Expo Doctor — PASS (20/20) earlier in this task.
- **Browser verification:** Playwright opened `http://localhost:8091/` (desktop) and showed ONE MORE page title; zero console errors/warnings. No mobile browser or native app tested for this email-only change.
- **Security verification:** no provider credential entered, printed, committed or added to Expo variables; Brevo sender authorization was not inspectable; no function deployment or real send occurred.
- **Remaining issues:** Owner must verify a ONE MORE sender/domain in Brevo, set Brevo SMTP in Supabase Auth and its SMTP key there, set `BREVO_API_KEY`/`BREVO_FROM_EMAIL`/`APP_BASE_URL` as Supabase function secrets, then authorize migration + worker deployment. Real delivery tests to the authorized owner inbox are not done. Auth provider and public privacy/legal vendor text must be updated only after the hosted cutover is confirmed.
- **Next instruction:** Complete the exact dashboard setup in `docs/reports/email-provider-cutover-2026-11.md`; then deploy and test each listed mail flow with the owner test inbox.

### 2026-11-30 — Phase 17 follow-up: EAS iOS build check

- **Phase:** 17 — Android/iOS readiness and native smoke. **Status:** PARTIAL — EAS iOS Simulator build succeeded; iOS device/TestFlight build remains blocked by missing Apple signing credentials.
- **Target / changed files:** No app source changes for this build check; implementation log only.
- **Summary:** `npx eas-cli build --platform ios --profile preview --non-interactive` finished successfully as simulator build `c53a0207-8fb6-4354-a4ed-f2053a198c51`. `npx eas-cli build --platform ios --profile production --non-interactive` stopped before compilation because no iOS credentials are set up. EAS remote build-number auto-increment advanced from 1 to 2 during that failed production attempt. No TestFlight upload or Apple submission occurred.
- **Checks:** EAS build record — simulator `FINISHED`, artifact available; production command — BLOCKED by missing credentials (exit 1); Expo Doctor — PASS (20/20); lint/typecheck/unit/web export — PASS as recorded above.
- **Browser/device verification:** Web smoke was desktop only; simulator artifact was not installed or launched; no iPhone tested.
- **Security verification:** EAS identity was `hasan-jahouse`; no Apple account credentials were entered. The simulator artifact is not a TestFlight binary.
- **Remaining issues:** Set up an active Apple Developer team, distribution certificate and provisioning profile in EAS, confirm the App Store Connect app record, then create a successful `production` device build. Do not submit to Apple until separately requested.
- **Next instruction:** Resume this phase after Apple signing is available; do not treat the simulator artifact as release readiness.

### 2026-11-30 — Phase 12 dashboard cutover inspection

- **Phase:** 12 — Notifications center and real email delivery. **Status:** PARTIAL — dashboard inspection confirmed why cutover cannot safely proceed yet.
- **Summary:** Read-only inspection of Brevo showed exactly one existing sender, labeled LABBAYK on a freemail address, and no configured sending domain. Did not edit or reuse that sender. Read-only inspection of the `ONE MORE` Supabase project confirmed Auth custom SMTP is enabled but still configured for Resend (`smtp.resend.com`, port 465, sender name `ONE MORE`); the stored password was not read. Password-change, email-address-change, phone, sign-in-method and MFA security-notification switches are off. The app has no email-change or Auth invite call; its team invites remain in-app. The Supabase dashboard also displays a Free-plan quota warning; billing was not changed.
- **Checks:** Dashboard state verified visually in Brevo Senders/Domains and ONE MORE Authentication → Emails → SMTP Settings/Templates. No settings changed, no secrets read, no migrations or functions deployed, and no emails sent.
- **Security verification:** LABBAYK sender/configuration untouched. Brevo and Supabase secret values remained hidden. Browser inspection stayed on the Brevo account and Supabase project labeled ONE MORE.
- **Remaining issues:** No ONE MORE sender address has been supplied yet. The owner chose the dedicated free-mailbox option and must create that mailbox and provide its address; Brevo requires it to be verified and may rewrite its transactional From address to a Brevo subdomain when unauthenticated. Then configure Auth SMTP and worker secrets, apply the migration, deploy the functions and test real delivery. Review the Supabase Free-plan quota warning separately before relying on the project for live tests.

### 2026-11-30 — Phase 12 follow-up: Brevo Auth delivery verified

- **Phase:** 12 — Notifications center and real email delivery. **Status:** PARTIAL — Brevo Auth SMTP is configured and signup/recovery emails were received; the separate outbox worker and database retry path are not deployed.
- **Target / changed files:** Brevo worker adapter and event handler, `supabase/functions/notification-outbox-worker/index.ts`, `supabase/functions/brevo-email-events/index.ts`, `supabase/config.toml`, `supabase/migrations/20261130153000_brevo_notification_retries.sql`, `supabase/tests/phase_12_brevo_retries.test.sql`, `src/features/notifications/brevo-email.test.ts`, generated database types, `docs/OPERATIONS_RUNBOOK.md`, `docs/WEB_PREVIEW_SMOKE.md`, and `docs/reports/email-provider-cutover-2026-11.md`.
- **Summary:** The owner saved Brevo SMTP in ONE MORE Supabase Auth settings. A signup test and a recovery email were accepted through SMTP and confirmed received by the owner. The delivered From display name is ONE MORE; Brevo rewrites the uncustomized Gmail sender to a Brevo subdomain. LABBAYK settings were not changed. Worker source is prepared for Brevo's transactional API with rate/quota retries, UUID idempotency, and delivery events; no function secrets, migration, or Edge Function were deployed.
- **Checks:** `npm run lint` PASS; `npm run typecheck` PASS; `npm run test:run` PASS (23 files, 81 tests); `npm run build:web` PASS; targeted Playwright cache/refresh + navigation + Home suite PASS (26/26, desktop and mobile Chromium); `npm run dev:web` PASS and browser opened `/`, `/explore`, `/teams`, `/challenges`, `/notifications`, `/profile` and `/sign-in` (private routes redirected to sign-in as expected); `git diff --check` PASS. `npm run format:check` FAILS because 113 existing project files do not match Prettier; no broad reformat was applied. pgTAP could not run because Docker/local Supabase is unavailable; Deno check could not run because Deno is not installed.
- **Browser verification:** Local dev browser confirmed landing, Explore and Teams render; targeted desktop/mobile E2E covers cached tab return, pull-to-refresh, refresh errors, back/forward, deep links and Home request deduplication. E2E uses mocked Supabase; only email receipt tests used the real Auth SMTP provider.
- **Security verification:** SMTP/API credentials were not committed or added to Expo variables. Brevo/LABBAYK organization settings and sender were left unchanged. Generated `.tmp-perf-map` artifacts were excluded from Git.
- **Remaining issues:** Worker secrets `BREVO_API_KEY`, `BREVO_FROM_EMAIL`, `BREVO_WEBHOOK_TOKEN`, and `APP_BASE_URL` are not configured; the migration and functions remain undeployed, so notification/reminder emails are not yet verified through Brevo. OTP code entry and recovery completion inside the app remain unverified. Rotate the SMTP key that was pasted into chat and update the Supabase SMTP password afterward.
- **Next phase:** Continue Phase 12 after the worker API secret and database deployment are available; Phase 13 not started.
