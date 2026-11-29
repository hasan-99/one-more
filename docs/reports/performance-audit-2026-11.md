# OneMore performance and navigation audit — Phase 14

**Date:** 2026-11-29
**Scope:** Phase 14 — Polish and accessibility/performance only. Labbayk, backend schema, permissions, and dependencies were not changed.

## Method and baseline

Read project instructions and product documents, traced launch/auth/tab/navigation/data-loading flows, and inspected the Labbayk reference implementation. Built and measured 12 important routes before and after the changes using `scripts/perf/measure.mjs`. The regression profile uses mocked Supabase responses, a 393×852 mobile viewport, 4× CPU throttling, 1.6 Mbps downlink, 150 ms latency, and a local Expo static preview server. All-route captures are one run per route; key pages also have three-run medians. Lab INP is a synthetic two-Tab interaction sample, not field INP. A second three-run profile uses 50 Mbps down, 10 Mbps up, 20 ms latency, and normal CPU to approximate the user's typical Cyprus connection; it has no pre-change comparison. The local preview server does not model production compression/CDN caching.

### Startup follow-up (2026-11-29)

Source-map attribution showed Supabase Auth/Storage/PostgREST code in the shared startup chunk, including for signed-out visitors. The client is now initialized through a promise-backed dynamic import, service calls share that singleton, and sign-in renders while session restoration runs (submit remains disabled until restoration finishes). The built shared chunk fell from 615 KiB to 279 KiB (-54.6%); the 289 KiB Supabase client chunk is separate. The signed-in route can still load that client chunk when auth restoration is needed.

Client initialization now has a 15-second deadline; a stalled import leaves auth in a retryable error state. Retry attaches the auth listener when the client becomes available. Auth events that arrive before a failing initial session read are preserved, account deletion waits for local sign-out before clearing per-user data, and Challenges clears prior-user controls and exposes retry when private reads fail. Duplicate-route reporting now aggregates across every measurement run.

Three-run 50/10 Mbps, 20 ms, normal-CPU sign-in results before→after: FCP 500→508 ms (+8 ms), load 446→430 ms (-16 ms), transferred JS 1,715→1,677 KiB (-38 KiB). This small FCP difference is within local-run variability; the form is independently verified to appear before the deferred client chunk completes. At the 1.6 Mbps/150 ms/4× CPU regression profile, sign-in FCP/load improved 9,732/9,330→9,332/8,478 ms and the measurement captured 1,395 KiB JS. Since the configured signed-in client chunk can arrive after the first paint on a constrained link, the E2E regression deliberately holds it and confirms the fields render while submission stays disabled.

The current complete three-run 50/10 Mbps capture is [final all-route Cyprus profile](perf-final-cyprus-all.json). FCP/LCP for Home, Explore, Teams, and Profile were 264/840, 244/592, 244/676, and 248/932 ms. Every route recorded zero duplicate API calls. The all-route sweep found Challenges repeated `list_team_challenges` when session restoration changed during its first focus load; public and user-specific loading are now separated. Challenges dropped from six calls/one duplicate to five calls/zero duplicates in the final run. The profile image remains the largest route image payload (315 KiB measured at Profile); visual assets were retained because the card art is primary UI and the existing cross-platform pipeline has no validated responsive/modern-format variant.

Full per-route values for TTFB, FCP, LCP, CLS, synthetic INP, load time, transferred bytes, request counts, and API calls are in the machine-readable files: [all routes before](perf-audit-all-before.json), [all routes after](perf-audit-all-after.json). Three-run medians: [before](perf-audit-before.json), [initial after](perf-audit-key-after.json), and [final key routes](perf-median-final.json). The final fast-connection capture is [Cyprus fast profile](perf-cyprus-fast-final.json). Final route metrics supersede the initial-after figures in the original table where they conflict.

| Route | TTFB before→after | FCP before→after | LCP before→after | CLS before→after | Synthetic INP before→after | JS KiB before→after | API before→after | Duplicate API before→after |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Landing | 155→276 | 972→1,028 | 12,496→12,620 | .042→.052 | 232→160 | 1,817→1,797 | 0→0 | 0→0 |
| Sign-in | 152→153 | 9,916→9,812 | 0→0 | 0→0 | 24→16 | 1,796→1,776 | 0→0 | 0→0 |
| Sign-up | 152→152 | 10,144→10,072 | 10,144→10,072 | 0→0 | 32→32 | 1,795→1,776 | 0→0 | 0→0 |
| Privacy | 153→153 | 796→744 | 796→744 | 0→0 | 24→16 | 1,866→1,846 | 0→0 | 0→0 |
| Home | 153→152 | 864→932 | 1,908→11,832 | .015→.153 | 16→24 | 1,848→1,829 | 7→7 | 1→0 |
| Explore | 153→152 | 936→880 | 12,348→12,368 | .023→.047 | 16→24 | 1,842→1,823 | 5→4 | 1→0 |
| Teams | 152→152 | 860→864 | 12,276→12,224 | .045→.045 | 16→16 | 1,827→1,807 | 6→5 | 1→0 |
| Challenges | 152→153 | 912→864 | 2,024→2,024 | .001→.001 | 48→16 | 1,821→1,801 | 6→5 | 1→0 |
| Profile | 152→153 | 876→860 | 13,688→13,752 | 0→0 | 24→40 | 1,815→1,795 | 7→7 | 0→0 |
| Settings | 153→153 | 868→860 | 1,904→1,884 | .001→.001 | 16→16 | 1,820→1,800 | 6→5 | 1→0 |
| Notifications | 153→153 | 880→892 | 1,908→1,932 | .001→.001 | 24→16 | 1,822→1,802 | 4→3 | 1→0 |
| Create game | 152→152 | 1,936→1,920 | 1,936→1,920 | 0→0 | 16→16 | 1,849→1,829 | 6→6 | 0→0 |

Single-run paint deltas are noisy; the final three-run comparison is more useful. Against the original baseline, Home FCP/LCP moved 880/1,948→856/1,908 ms and duplicate API calls fell 1→0. Explore FCP/LCP moved 908/12,412→892/924 ms; API calls 5→4 and duplicates 1→0. Teams final median is 836 ms FCP/LCP (baseline LCP 12,276 ms), 5 API calls, zero duplicates. Profile final median is 876 ms FCP and 1,936 ms LCP (baseline 13,688 ms), 7 calls, zero duplicates. Sign-in FCP is 9,732 ms versus 9,944 ms baseline and LCP has no observer entry; its JavaScript fell 1,796→1,715 KiB. Final captures: [key routes](perf-median-final.json), [fast profile](perf-cyprus-fast-final.json).

On the fast-connection profile, the measured medians were: Home TTFB/FCP/LCP 23/252/748 ms; Explore 22/256/612 ms; Teams 23/236/612 ms; Profile 23/240/844 ms. Sign-in TTFB/FCP/load were 25/500/446 ms; no LCP entry was reported. Transfer sizes and request counts are harness totals; Supabase is mocked. These are lab results, not field metrics.

The dominant first-load cost remains shared web JavaScript (about 1.7 MiB for key app routes in this uncompressed preview). Expo Router async route splitting was already enabled: export produced 44 bundles. Source-map attribution led to removing profile UI dependencies from the onboarding/global path and making onboarding lazy: the common bundle is now 615 KiB, onboarding is a separate 29 KiB chunk, and profile is a separate 36 KiB chunk. The entry bundle remains about 1.1 MiB. Production compression/cache headers depend on a deployment host that is not defined in this repository.

## Bottlenecks found and fixes

- **Unread-count duplicate requests and cross-user safety:** NotificationBell refreshed on initial mount and on every pathname change, repeating the request during tab navigation. The shared count had no user key. It now refreshes on sign-in, foreground, and its existing minute interval; concurrent calls deduplicate per user; counts are keyed by user ID and cleared on logout. Every measured route has zero duplicate API calls now.
- **Home sequential loading and excess renders:** Personal data waited for public discovery. Both now start concurrently, and personal data can still resolve if discovery fails. The one-second countdown clock moved to HomeStadium, so its tick no longer re-renders the whole Home screen. Home still makes seven distinct calls in the harness.
- **Teams latency/repeated directory reads:** Public directory and personal teams/invites/profile requests now run concurrently. Optional challenge preview loads after primary data. Public directory data has a 20-second TTL and is invalidated after directory-affecting mutations; private per-user data remains uncached.
- **Explore unbounded list work:** All paginated rows were rendered in a ScrollView. React Native FlatList now virtualizes rows with stable match IDs, bounded initial/batch rendering, and a window size. Bottom padding keeps the load-more control clear of the elevated mobile tab bar.
- **Profile share path:** Native filesystem, photo-library, and share modules load only after Save or Share is tapped. Visible player-card art remains loaded because it is profile content.
- **Patterns retained:** async route chunks, navigation prefetch, loading/error/retry states, local images, and user-scoped private data. Labbayk’s remote/private image cache did not fit OneMore’s local bundled images and was not copied.

## Checklist review (27 requested items)

1. **App bottlenecks/navigation trace:** completed for launch, auth routes, tabs, data refresh, profile image, and Explore pagination.
2. **Baseline metrics:** captured for 12 routes; see before JSON and table above.
3. **Initial content:** Home/Teams requests parallelized; skeleton/content progression already existed. Shared-bundle work remains.
4. **Code splitting:** Expo Router async route chunks already enabled and verified in export.
5. **Lazy loading:** Explore rows virtualized; profile export/share dependencies deferred until action.
6. **Images:** no large remote/repeated image requests found. 256px logo and player-card images retained for cross-platform quality; no format conversion without visual/platform validation.
7. **Layout shifts:** CLS captured. Single-run Landing CLS .042→.052 and Home .015→.153 varied; three-run Home median stayed .015. Needs repeated device/browser diagnosis before claiming fixed.
8. **Unused assets/dependencies/code:** no safe dead-code removal established; none deleted.
9. **Minification:** Metro web export passed and generated production bundles.
10. **HTTP requests/assets:** Metro emits route/common chunks; browser requests were 9–20 per route in this harness. No speculative asset concatenation.
11. **Fonts:** the app no longer waits for fonts before rendering. Inter Semibold loads globally; Inter Regular only loads for Greek, and Barlow Italic only when the player-card modal needs it. Measured app-route font transfer is 257 KiB; external Google fonts were blocked in the harness.
12–13. **Browser cache and compression:** Expo Hosting staging was checked after the Phase 16 refresh: Brotli compression, HTML `Cache-Control: no-store`, strict CSP and security headers were observed. A production custom domain/CDN may differ.
14–16. **API/payload/deduplication/cache safety:** duplicate unread calls removed; Explore and Teams each lost one API call in the all-route capture; only public directory has a short TTL with invalidation; private data remains user-scoped/uncached.
17. **Database queries/indexes:** no migration warranted by client evidence; production query plans/indexes were unavailable in this mocked audit.
18–19. **Computation/rendering:** countdown ticks are isolated; Explore avoids rendering all loaded rows. No speculative memoization added.
20–21. **Navigation:** existing client-side Expo Router and prefetch retained; route/back/forward/refresh/main sections tested.
22. **Loading/error states:** existing skeleton, empty, retry, and error states retained and verified on Home/Explore.
23. **Scroll restoration/anchors:** back/forward tested; explicit cross-route scroll-restoration assertions were not in the E2E flow.
24–26. **Deep links, accessibility, responsive:** refresh/deep-link and keyboard navigation verified on mobile and desktop Chromium; Explore pagination checked at both sizes. Tablet/physical devices not tested.
27. **Post-change audit:** same all-route harness repeated, plus three-run key-page medians and E2E.

## Verification

- `npm run lint`: PASS (exit 0).
- `npm run typecheck`: PASS (exit 0).
- `npm run test:run`: PASS (20 files, 71 tests).
- `npm run build:web`: PASS (exit 0; 45 web bundles).
- `npm run dev:web -- --clear`: running at localhost:8091; HTTP 200 verified.
- Mobile and desktop Chromium: performance/navigation suite PASS (10/10 combined), including request concurrency/deduplication, Home error retry, back/forward/deep links, keyboard navigation, font-independent shell render, Explore virtualization/pagination.
- Desktop Chromium quality suite: PASS (6/6), covering 320 px narrow layout, 375/768/1440 px layouts, light/dark and English/Greek, accessibility labels, and landing CLS < 0.1.
- Isolated development-server checks for landing, sign-in, sign-up, Home, and Explore returned HTTP 200 after cache clear. Rapid successive deep-link requests once triggered an Expo dev SSR unknown-module error after canceled bundle fetches; production export/browser route checks passed.
- `git diff --check`: PASS.
- Changed-file Prettier check: FAIL; all 14 checked files report formatting differences, consistent with repo-wide formatter drift previously documented (104 files). No mass reformat performed.
- Supabase was mocked for performance metrics; production DB query plans, tablet and physical-device layouts were not verified. Hosted staging security/cache/compression headers are now separately documented below.

## Remaining issues

- Sign-in's paint samples varied: the original severe-slow capture reported no LCP, while the final Cyprus-like capture recorded the form heading as FCP/LCP at 508 ms; severe-slow FCP is now 9.33 seconds. The deferred-client browser test confirms the form paints before auth restoration completes. A production trace is still needed to compare real device paints.
- Shared first-load JavaScript remains about 1.7 MiB uncompressed for app routes (1.1 MiB entry plus 615 KiB common). Further bundle reduction needs dependency-level attribution and real-device validation.
- Profile transfers 315 KiB of player-card artwork; the image is visible profile content and remained an LCP element in the fast profile. Responsive image variants would require asset/source and native/web visual validation.
- Staging cache/compression headers were verified after Phase 16 deployment, though a future custom domain/CDN may differ. CLS and true field INP need repeated browser/device or field data.
- No production DB query plan, tablet, or physical-device check was available.

## Hosted preview follow-up (Phase 16)

The current production-mode export was deployed to the existing Expo staging alias on 2026-11-29. A clean browser directly opened `/`, `/privacy`, `/explore`, and `/teams`; all hydrated at the requested routes. The host returned Brotli-compressed HTML with `Cache-Control: no-store`; CSP, HSTS, `nosniff`, referrer and permissions headers were present. A single `/teams` load recorded TTFB 426 ms, FCP 476 ms, load 606 ms, 9,084 HTML bytes, and 16 resources. This is one browser sample, not a repeat median or field result. No console errors occurred on checked hosted routes; React Native Web did issue the expected `useNativeDriver` unsupported warning and used JS animation fallback. Full verification details and the deployment URL are in [the Web preview smoke record](../WEB_PREVIEW_SMOKE.md).

The landing CLS values from separate instruments still disagree materially (Lighthouse trace .536 vs the Playwright layout-shift observer .0023 in the captured run). The existing local quality test repeatedly passed CLS < .1, but that does not resolve the instrumentation difference. Treat CLS as unverified pending a comparable trace and repeated browser/device measurement.

**Phase status:** PARTIAL — targeted client-side fixes and staging behavior verified; the full performance goal remains open due shared-bundle size, unresolved CLS variance, no production-field metrics, and real-device measurement gaps.

**Next phase:** None in the current plan. Phases 15–18 and the Phase 14 performance follow-up are recorded in `docs/IMPLEMENTATION_LOG.md`; the external beta gates listed there remain open.
