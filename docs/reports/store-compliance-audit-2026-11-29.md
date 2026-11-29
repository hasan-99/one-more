# Store compliance audit — 2026-11-29

Scope: ONE MORE (Expo SDK 58, iOS + Android, Supabase). Method: repository read (config, source, migrations, public pages, store docs), `npm audit`, resolved Expo config, font/icon inspection, unit + Playwright tests. **No real device, no App Store Connect / Play Console access and no outbound access to the public GitHub Pages site were available in this sandbox**, so those items are listed as manual.
Builds on `STORE_AUDIT.md` (2026-11-16) and `docs/store/*` (2026-11-28); only items re-verified or changed today are described in detail.

## A. Issues found and fixed

| # | Issue | Platform | Policy area | Severity / rejection risk | Files changed | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | The public Account Deletion page, Privacy Policy and Terms told people to use "Settings → Delete my account" and "your account is deleted right away". The in-app flow is now Profile → Account → Request account deletion (or Settings → Delete my account) → read information → tick "I understand" → "Confirm deletion". Page and app must match. | Both | Apple 5.1.1(v); Play Account deletion requirement | Medium (reviewer follows the page and finds different steps) | `src/legal/legal-content.ts` (EN + EL, 6 strings), `src/legal/contact.ts` (updated date), regenerated `delete-account/ privacy/ support/ terms/ licenses/ index.html` and `legal/*.md/.html`, `docs/store/REVIEW_NOTES.md` | `npm run pages:export` / `legal:export`; vitest 73 pass; store-compliance deletion e2e pass |
| 2 | The checked-in `legal/*.md` files were stale (dated 2026-11-16) and no longer matched the app policy text (provider IP logging, Expo Updates, play-area wording). | Both | Privacy policy consistency (Apple 5.1.1, Play User Data) | Medium | `legal/privacy-policy*.md`, `legal/terms-of-service*.md` | Regenerated from the single source `legal-content.ts` |
| 3 | The Google Play Data Safety table said **No** for location, device IDs and diagnostics while the Apple labels and the iOS privacy manifest declare coarse location, Device ID and crash data. Declarations must match the app and each other. | Android (and consistency with iOS) | Play Data safety; Apple App Privacy | High if left (Play checks declarations against the app/SDKs) | `docs/store/PRIVACY_LABELS.md` | Table now lists Approximate location, Crash logs/Diagnostics and Device or other IDs |
| 4 | Export-compliance note said "standard HTTPS only", but the app also encrypts the stored sign-in session on the device with AES-GCM (`@noble/ciphers`). | iOS | Apple export compliance (`ITSAppUsesNonExemptEncryption`) | Medium (inaccurate answer; owner must confirm) | `docs/store/PRIVACY_LABELS.md`, `docs/store/IOS_SUBMISSION_CHECKLIST.md` | Flag left at `false`; **owner decision**, see section C |

## B. Checked and found compliant (no change)

- **Dependencies:** `npm audit --omit=dev` → 0 vulnerabilities. No analytics, ads, attribution, crash-reporting, social-login, payment, maps or push SDK. Expo Updates is the only service contacted besides Supabase and Resend (declared). `expo-status-bar` looked unused in `src/` but is imported by `expo-router` itself, so it stays. `react-native-reanimated`, `-worklets`, `-gesture-handler`, `-screens` are optional peers of Expo Router; not removed because that cannot be proven safe without a native release build.
- **Licences:** `THIRD_PARTY_LICENSES.md`, in-app `/licenses` page; fonts are SIL OFL 1.1 (OFL files shipped), `fsType` 0 on all eight TTFs (embedding allowed), all eight files referenced, 38–68 KB each (already subsetted).
- **Secrets:** only `.env.example` is tracked; `.env.local` is git-ignored; no keys/private keys in source (only publishable Supabase values are used by the client).
- **Permissions:** Android manifest requests nothing sensitive (media/storage and overlay permissions are explicitly blocked; `allowBackup=false`); iOS has one specific Photos "add only" string for saving the player card; no location, camera, microphone, contacts, notifications, Bluetooth or background modes.
- **Android target:** `targetSdk 36`, `compileSdk 37` (React Native 0.88 defaults), AAB production profile, R8/shrink enabled, `appVersionSource: remote`, `autoIncrement`.
- **iOS:** `supportsTablet: false`, privacy manifest present, bundle id `com.onemore.app`, `ITSAppUsesNonExemptEncryption` set.
- **Account:** browsing works without an account; email + password only (no third-party login, so Sign in with Apple is not required); in-app deletion removes the account and personal data (`delete_my_account()`); public deletion page needs no login.
- **UGC:** terms accepted at sign-up, report message, block user, organiser removal, central moderator queue, server-side blocklist.
- **Payments / ads / kids:** none; 16+ target; not in Families.
- **Prohibited behaviour:** OTA updates are JS/assets only through EAS Update; WebView loads bundled HTML only; no executable-code download, no app installs.
- **Icons:** `icon.png` 1024×1024 opaque; adaptive icon 1024×1024 with transparent foreground over `#050807`; splash logo present.
- **Dev-only code:** `/design-review` is guarded by `__DEV__` (redirects to `/` in release); no localhost/test endpoints; one generic `console.error` per failure path.

## C. Found, not changed (with reason)

| Item | Severity | Why not changed |
| --- | --- | --- |
| Greek headings set in "display" style use Barlow Condensed, which contains only 4 Greek glyphs. On the **web** the browser falls back to its default serif (seen on "Πολιτικές και βοήθεια"). On iOS/Android the system sans is used per glyph. | Low, web preview only | A first fix (Inter for Greek display text) made Greek text wider and cut text on the Home screen in the Greek layout audit; I reverted it rather than risk unverified layouts. Needs a Greek-capable condensed font (owner/asset decision) or per-screen size tuning checked on devices. |
| Export compliance (item 4 above) | Medium | Legal/owner decision in App Store Connect. |
| No Arabic | Info | Product is English + Greek (owner decision); right-to-left was not requested for this product. |
| Deep links | Info | Custom scheme only (`one-more://`); no Universal/App Links; password reset uses an emailed code, not a link. Nothing to verify on the domain. |

## D. Manual steps still required (cannot be done from the repository)

**Both stores**
1. Open `https://hasan-99.github.io/one-more/{privacy,terms,support,delete-account,licenses}/` from a normal network, in a private window, and confirm HTTP 200 with no redirect/login (not reachable from this sandbox). **Push the regenerated pages (this change) so the live copies show the new deletion steps.**
2. Create real, confirmed reviewer accounts (player + organiser) with a future game, pending request, accepted player/chat, team and challenge; enter credentials only in the consoles. Keep Supabase awake and migrations applied. Provide a disposable account for deletion testing.
3. Assign the moderator role (`app_metadata.chat_moderator=true`) to an owner account and test the report queue.
4. Real-device test of a **release** build on current iOS and Android (clean install, offline, deny permissions, back button, keyboard, large text, VoiceOver/TalkBack, deep links). Verify 16 KB page-size alignment (`zipalign -c -P 16`) and edge-to-edge on Android 15/16.
5. Capture real screenshots (iPhone 6.9"/6.5", Android phone) from the release build; do not use `docs/screenshots/` (mocked). Create the Play feature graphic 1024×500.
6. Replace placeholder brand art if the final logo differs (AGENTS.md rule 8).

**App Store Connect:** configure Apple signing in EAS and the App Store Connect app record; enter the App Privacy answers from `docs/store/PRIVACY_LABELS.md`; answer the export-compliance questions (see item 4); set age rating override 16+ and complete the new Shared Location / Dating descriptors; review contact phone; privacy, support and user-privacy-choices URLs.

**Google Play Console:** enter the Data safety table from `docs/store/PRIVACY_LABELS.md` (now including approximate location, diagnostics, device IDs); set the deletion URL; content rating; target audience 16+; UGC declaration; Play App Signing/upload key; internal testing before production.

## E. Final submission checklist

- [x] Dependencies audited (0 known vulnerabilities), no tracking/ads/payment SDKs
- [x] Permissions minimal and specific; none requested at launch
- [x] In-app account deletion + public deletion page + policy text consistent (fixed today)
- [x] Privacy policy, terms, support, licences pages generated from one source, linked in app
- [x] Apple and Google data declarations consistent (fixed today)
- [x] UGC safeguards (report, block, moderation, terms)
- [x] Android target API 36, AAB, shrink; iOS no tablet, privacy manifest
- [x] No secrets in repository
- [ ] Public URLs verified live over HTTPS after pushing regenerated pages
- [ ] Reviewer accounts + live backend + moderator account
- [ ] Release builds tested on real iPhone and Android devices
- [ ] Apple signing, TestFlight, export-compliance answer
- [ ] Real screenshots, feature graphic, final listing text entered in both consoles
- [ ] Greek display-font decision (low)

**Readiness: NOT yet ready to submit** — the repository side is in good shape, but the items marked open need the owner, real devices and console access.
