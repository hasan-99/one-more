# iOS App Store Connect readiness checklist

Prepared 2026-11-28 from the current repository and Apple’s App Store Connect help. Nothing in this checklist has been submitted to Apple.

Ready-to-paste answers for both consoles: [`CONSOLE_ANSWERS.md`](CONSOLE_ANSWERS.md).

## App Information and App Store listing

- [ ] App name: `ONE MORE` (confirm availability in App Store Connect).
- [ ] Bundle ID: `com.onemore.app` (matches current `app.json`; confirm it is registered to the correct Apple Developer team).
- [ ] Primary category: Sports. Choose a secondary category only if it accurately describes the final app.
- [ ] Subtitle, description, keywords, promotional text, support URL, marketing URL (optional), and copyright: provide final owner-approved copy. Do not invent publisher/copyright details.
- [x] Privacy Policy URL: `https://hasan-99.github.io/one-more/privacy/` (direct HTTPS request, no sign-in, refresh verified).
- [x] Support URL: `https://hasan-99.github.io/one-more/support/` (direct HTTPS request, no sign-in, refresh verified; shows the monitored email `hasan.cy99@gmail.com`).
- [x] User Privacy Choices / account deletion URL: `https://hasan-99.github.io/one-more/delete-account/` (direct HTTPS request, no sign-in, refresh verified).
- GitHub Pages source: `main` branch root, with static bilingual copies generated from `src/legal/legal-content.ts` by `npm run pages:export`.
- App Review contact name: `Hasan Al-Jahouse`.
- App Review contact email: `hasan.cy99@gmail.com` (owner confirmed it is monitored).
- [ ] App Review contact phone number: still required from owner.

## App Review Information

- [ ] Enter the App Review contact name/email above and provide the contact phone number in App Store Connect.
- [ ] Sign-in required: yes for creating games, joining, private chat, teams and challenges; no for browsing Explore.
- [ ] Demo player and organizer accounts: owner must create real, confirmed, tested accounts and put credentials into App Store Connect only. Do not commit them. No credentials are available in this project.
- [ ] Keep review accounts populated with a future game, pending join request, accepted player/chat, team and open challenge.
- [ ] Review notes: use `REVIEW_NOTES.md`; explain public browsing, organizer approval, report/block controls and where account deletion is. Reviewer must not delete a shared demo account.
- [ ] Account deletion test: use a separate disposable account. Do not delete production user data as a test.
- [ ] Screenshots: capture the real release build on the required iPhone display sizes. No fabricated screenshots are prepared. No iPhone/TestFlight test has been recorded.

## App Privacy answers (prepared; provider IP mapping still needs confirmation)

From `PRIVACY_LABELS.md`: data collected = Yes; tracking = No. Linked to user: email, name, phone, user ID, private chat text, other profile/game/team/challenge content, and user-entered coarse play-area location. Expo Updates client/install ID = Device ID, not linked, purpose App Functionality and Analytics; failed-update launch error text = Crash Data, not linked, purpose App Functionality. Device GPS is not read. No ads or tracking domains.

Before submitting, confirm the Apple App Privacy mapping for provider-side IP logs with Supabase/Expo and owner; the app does not use IP to locate users. Supabase documents one-day log retention on the project's Free plan; Expo documents three-day retention of failed-update error text and does not state a numeric period for other Update records. Confirm that city/area means preferred play area (the current policy says that).

## Age rating questionnaire (recommended responses)

- User-Generated Content: **Yes** — players publish profiles, matches, teams, challenges and chat content.
- Messaging and Chat: **Yes** — private group chat is available to accepted players and the organizer.
- Shared Location: **Yes** — user-entered approximate city/area and match venue information can be shared with other players.
- Social Media: **Yes** — Explore distributes player-created games, and players can interact by requesting to join. Social media disabled for users under 13: **No** (there is no age assurance gate).
- Dating and Relationships: **No** — no dating or romantic matching feature.
- Unrestricted Web Access: **No** — the app has no general web browser.
- Advertising: **No** — no ads.
- Profanity or Crude Humor: **Infrequent** — a server-side starter blocklist rejects known objectionable phrases, but cannot guarantee zero exposure from user content.
- Sexual Content or Nudity, Mature or Suggestive Themes, Violence, Gambling/Simulated Gambling, Contests, Alcohol/Tobacco/Drug References, Horror/Fear, Medical/Wellness Topics, Weapons: **None** — no such app features or content are intended; chat is text-only and reported content can be removed.
- Parental Controls, Age Assurance, In-App Advertising, In-App Purchases: **No**.
- Minimum age: Terms state 16+. Set the age-rating override to **16+**. Apple calculates region-specific ratings from the answers; the global rating has not been generated in App Store Connect.
- Apple’s new Shared Location and Dating and Relationships descriptors must be completed for submissions/age-rating changes, and all apps by January 12, 2027.

## Build, signing, export and review assets

- Bundle ID: `com.onemore.app`.
- Production EAS profile: `production`, `environment: production`, iOS device build (`simulator: false`), remote app versioning and auto-increment.
- Export compliance: `ITSAppUsesNonExemptEncryption=false` is set. The app uses HTTPS plus standard AES-GCM to encrypt the stored session on the device (see `PRIVACY_LABELS.md`); the owner must confirm in App Store Connect that this is exempt (it is not HTTPS-only).
- Apple signing: EAS production credential inspection for `@hasan-jahouse/one-more`, bundle `com.onemore.app`, found **no iOS credentials set up**. Apple Developer membership/team is not verified because no Apple session/API access is available. Connect an active team, distribution certificate and provisioning profile before a production device build.
- Production EAS environment now includes the Supabase URL/key, monitored support email, legal publisher name and postal address. The owner confirmed `Hasan Al-Jahouse`, `Larnkos 84, 1046 Nicosia, Cyprus`, and `hasan.cy99@gmail.com`.
- No production build/TestFlight upload was run: EAS has no signing credentials and Apple access is unavailable. No Apple submission or EAS update was performed.
- iPhone screenshots, production build install, TestFlight run and production account-deletion test are still pending.

## App Review readiness blockers

1. Confirm city/area semantics and the App Privacy mapping for provider-side IP logs; Expo has no published numeric retention for other Update records.
2. Assign an owner-controlled moderation account the trusted `app_metadata.chat_moderator=true` role and test actual review access; production moderator has not been assigned.
3. Provide active Apple Developer/App Store Connect access and confirm membership; EAS reports no signing credentials.
4. Provide App Review contact phone, create real reviewer accounts, and give a safe disposable production account for deletion testing. Do not delete real user accounts.
5. Build/upload to TestFlight only after signing is available, invite the requested Apple Account email, and test the main flows on a real iPhone. Capture real screenshots.
6. Enter the prepared listing, URLs, privacy and age answers in App Store Connect; the age rating override is 16+.

## Apple references

- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) — user-generated content safeguards, published contact information, review access/backend and device testing.
- [App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/) — private messages, coarse location, free-form user content and provider IP handling.
- [Age rating values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions) — user-generated content, social media, messaging/chat, shared location and age descriptors.
- [Social media capabilities](https://developer.apple.com/news/?id=tlur8uvi) — definition used to assess the Explore user-generated game feed.
- [App Store Connect release notes, November 19, 2026](https://developer.apple.com/help/app-store-connect/release-notes/) — Shared Location and Dating and Relationships declarations and January 12, 2027 deadline.
