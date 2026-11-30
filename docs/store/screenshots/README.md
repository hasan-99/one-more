# Store screenshots (real iPhone captures)

Taken by the owner on a real iPhone running the app (2026-11-30), then prepared for the stores. Only the status bar was rebuilt; nothing inside the app was changed.

## What was done to each image

- Source: 1186 x 2576 captures. Not an App Store size, so they were scaled (Lanczos, under 0.2 % aspect difference) to **1290 x 2796** (iPhone 6.9", a required size). PNG, RGB, no transparency.
- Status bar rebuilt: the originals showed an active phone call, a private contact's initials ("MK"), the mute icon and 42 % battery. The band was repainted from the clean background just under it and a standard bar (9:41, full signal, Wi-Fi, full battery) was drawn on top.
- `android/` holds the same eight screens at **1080 x 2160** for Google Play (the longest side may not exceed twice the shortest, so the screen is fitted to the height and the sides are padded with the screen's own background colour).
- The original uploads are **not** stored in the repository (two of them contained the call and contact details).

## Two versions of each set

- **Plain** (`ios-6.9/`, `android/`): the real captures with a clean status bar. Eight screens.
- **Captioned** (`ios-6.9-captioned/` 1290 x 2796, `android-captioned/` 1080 x 2160): the same real screen inside a rounded frame under a short headline, in the app's own fonts and colours (background `#0C1210`, lime `#CFFF4A`, text `#F2F5EC`). Seven screens (the player-card setup screen is left out so the name is shown less often). Headlines only describe features that exist: Home next game, Explore without an account, create a game, players and price, teams and challenges, player card, in-app game reminders (there is no push notification, so no headline says "push").
- Use **one** set per store listing. Recommended: the captioned one. The captions are English; the Greek listing should use the same images until Greek captures are retaken.

## Order (upload in this order)

| #   | File                     | Screen                            |
| --- | ------------------------ | --------------------------------- |
| 1   | `01-home`                | Home: next game, countdown, pitch |
| 2   | `02-explore`             | Explore: find a game              |
| 3   | `03-create-game-format`  | Create a game, step 1             |
| 4   | `04-create-game-players` | Create a game, step 4             |
| 5   | `05-teams`               | Teams and challenges              |
| 6   | `06-player-card`         | Player card (profile)             |
| 7   | `07-player-card-setup`   | Player card setup                 |
| 8   | `08-notifications`       | Notifications                     |

## Left out on purpose (retake later)

- Greek Home: shows a "language saved" toast and cut-off text ("Καλό απόγευμα,…" and the notification chip). The Greek heading font fix is in `main` but was not on the phone yet. Retake after updating the app if you want Greek screenshots.
- Home scrolled: "No games listed yet" under Next kick-offs contradicts the game shown above it.
- Explore with 0 games and the 8v8 filter: an empty state is a weak first impression.

## Check before uploading

- **Real name:** screens 1, 6 and 7 show "Hasan Jahouse". That is your own name and allowed, but prefer a demo account if you do not want it public.
- **Explore card (02):** shows "0 of 10 joined · 8 held by the organizer" and "Aglantzia · Aglantzia" (test data). Replace with richer demo data (players joined, venue name) and retake this one if you want it to look more natural.
- The repository may be public, so everything in this folder is public once pushed.
- Apple accepts 1 to 10 screenshots per size; Google Play needs at least 2.
