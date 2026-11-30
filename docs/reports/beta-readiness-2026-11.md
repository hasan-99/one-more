# ONE MORE beta readiness — 2026-11-29

## Verified

- Local quality gates: lint, TypeScript, 71 unit tests, web export, and Expo Doctor 20/20 pass.
- Local Playwright: 200 passed and 18 configured skips in each of two full runs across desktop Chromium, mobile Chromium, Firefox, and WebKit. This includes browser navigation, auth UI flows, Home/Explore loading and retry states, responsive screens, Explore virtualization, and regression checks that protected Team/Challenge deep links issue no private RPC while signed out.
- Hosted preview alias: <https://one-more--staging.expo.app>; current deployment: <https://one-more--37ik1ayd4v.expo.app>. Landing, privacy, Explore, and Teams loaded directly. The deployed HTML responds with Brotli, `Cache-Control: no-store`, strict CSP, HSTS and expected security headers. A single Teams run measured 426 ms TTFB, 476 ms FCP, 606 ms load, 9,084 HTML bytes, and 16 resources. Protected Team/Challenge deep links redirect to sign-in without making private RPC requests when signed out.
- Anonymous REST reads of private team-members and moderation-report tables are denied (401); catalog inspection showed RLS on all public tables. No service-role or mail-provider secret was included in the web build.
- No app dependencies were added. The Expo SDK-aligned package update brought Expo Doctor from 19/20 to 20/20.

## Not signed off

- **Database:** Docker is unavailable, so local pgTAP/RLS and concurrency tests could not run. No disposable identities were available for authenticated/organizer/unauthorized role tests or a two-user private-chat walkthrough. Two missing FK-support indexes have a migration and pgTAP file, but they were not applied: local and remote migration history names match while 48 of 52 recorded version timestamps differ. Reconcile safely before `db push`.
- **Email and reminders:** Supabase Auth now uses Brevo SMTP, and signup/recovery test emails were received. The deployed notification worker has not been switched to the new Brevo API source; its required API key, sender, and app-base URL are not configured as Supabase function secrets. App-side OTP completion and end-to-end notification/reminder delivery are not verified.
- **Native:** No current installable Android/iOS artifact or device test. The latest Android build was canceled; an older preview expired. The latest iOS build errored during build-configuration resolution; no signing credentials or Mac/device were available. iOS remains not tested.
- **Legal and beta operations:** Privacy and Terms remain drafts awaiting qualified Cyprus/EU legal review and owner approval. Two-user production walkthrough, support/deletion process sign-off, retention review, and beta incident rehearsal remain open.
- **Browser note:** The hosted app produced no console errors in checked routes. React Native Web emitted a warning that `useNativeDriver` is unsupported and falls back to JavaScript animation. This is an expected platform fallback but remains a console warning.

## Recommendation

Keep the hosted site labeled guest preview. Before inviting beta users, reconcile migration history and run the database role tests, configure and verify mail delivery, complete a real two-user workflow, obtain legal/policy approval, and produce/install native builds for the supported device platforms. Do not describe untested Android/iOS flows as ready.
