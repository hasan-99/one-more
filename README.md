<div align="center">

<img src="docs/store/assets/play-feature-graphic-1024x500-en.png" alt="ONE MORE — Find a game. Fill a team." width="100%" />

# ⚽ ONE MORE

**Find a game. Fill a team.**<br />
The football community for local players in Cyprus — find matches, build teams, throw down challenges.

<br />

![Expo SDK](https://img.shields.io/badge/Expo_SDK-58-CFFF4A?style=for-the-badge&labelColor=0C1210&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-CFFF4A?style=for-the-badge&labelColor=0C1210&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-CFFF4A?style=for-the-badge&labelColor=0C1210&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres_+_RLS-CFFF4A?style=for-the-badge&labelColor=0C1210&logo=supabase&logoColor=white)
![Languages](https://img.shields.io/badge/EN_%C2%B7_EL-bilingual-CFFF4A?style=for-the-badge&labelColor=0C1210)
![Status](https://img.shields.io/badge/status-beta-CFFF4A?style=for-the-badge&labelColor=0C1210)

<br />

[✨ Features](#-features) · [📱 Screens](#-screens) · [🔄 How joining works](#-how-joining-works) · [🧱 Tech stack](#-tech-stack) · [🚀 Quick start](#-quick-start) · [📁 Structure](#-project-structure) · [🔒 Privacy & safety](#-privacy--safety) · [📚 Docs](#-docs)

</div>

<br />

## ✨ Features

| | |
| --- | --- |
| 🔎 **Find a game** | Browse open games by city, area and format (5v5, 7v7, 8v8, 11v11). Browsing works **without an account**. |
| ✅ **Organizer approval** | Every join request is approved by the organizer. A pending request is never a confirmed place. |
| ⏳ **Smart waitlist** | Ordered waitlist. When a place opens, the next player gets an offer and must accept it within a set time (15 minutes by default). |
| 🏟️ **Organize your own** | Five-step game creator with a live match-day preview card (format, name, players needed, price and more). Pitch booking is tracked by hand: no payments. |
| 🛡️ **Teams & challenges** | Create a team, invite players, post a challenge and take on rival teams. |
| 💬 **Private game chat** | Only accepted players and the organizer. Report any message, block players; access ends when a player leaves. |
| 🪪 **Player card** | A shareable card with position, foot, level, availability and formats. |
| 🔔 **Reminders** | In-app notifications, plus game reminders 24 h and 2 h before kick-off. |
| 🌍 **Bilingual** | English and Greek with an in-app switch. |
| 🌗 **Light & dark** | Follows the system on first launch; the choice is remembered. |

<br />

## 📱 Screens

<div align="center">
<table>
  <tr>
    <td align="center"><img src="docs/store/screenshots/ios-6.9-captioned/02-explore.png" alt="Explore" width="180" /></td>
    <td align="center"><img src="docs/store/screenshots/ios-6.9-captioned/03-create-game-format.png" alt="Create a game" width="180" /></td>
    <td align="center"><img src="docs/store/screenshots/ios-6.9-captioned/04-create-game-players.png" alt="Players and price" width="180" /></td>
    <td align="center"><img src="docs/store/screenshots/ios-6.9-captioned/05-teams.png" alt="Teams and challenges" width="180" /></td>
    <td align="center"><img src="docs/store/screenshots/ios-6.9-captioned/08-notifications.png" alt="Game reminders" width="180" /></td>
  </tr>
  <tr>
    <td align="center"><sub>🔎 Explore</sub></td>
    <td align="center"><sub>🏟️ Create a game</sub></td>
    <td align="center"><sub>👥 Players & price</sub></td>
    <td align="center"><sub>🛡️ Teams</sub></td>
    <td align="center"><sub>🔔 Reminders</sub></td>
  </tr>
</table>
</div>

<sub>Real iPhone captures prepared for the stores. More in [`docs/store/screenshots`](docs/store/screenshots).</sub>

<br />

## 🔄 How joining works

```mermaid
flowchart LR
    A([🔎 Player finds a game]) --> B[Request to join]
    B --> C{Organizer<br/>approves?}
    C -- Yes --> D([✅ Confirmed place<br/>+ private chat])
    C -- No --> E([Not approved])
    A --> F[Game is full]
    F --> G[⏳ Ordered waitlist]
    G --> H[Place opens →<br/>offer to next player]
    H --> I{Accepted within<br/>15 minutes?}
    I -- Yes --> D
    I -- No --> J[Offer expires →<br/>next player]
    J --> H
    D -. player leaves .-> K([Chat access removed])
```

<br />

## 🧱 Tech stack

| Layer | Technology |
| --- | --- |
| 📱 **App** | [Expo](https://expo.dev) SDK 58 · React Native 0.88 · React 19 · [Expo Router](https://docs.expo.dev/router/introduction/) · one codebase for **iOS, Android and web** |
| 🧠 **Language** | TypeScript (strict) |
| 🗄️ **Backend** | [Supabase](https://supabase.com): Postgres with Row Level Security, Auth (email + password, one-time codes), Edge Functions |
| ✉️ **Email** | Brevo SMTP for Supabase Auth; notification-worker migration is prepared but not deployed |
| 🚚 **Delivery** | EAS Build and EAS Update (OTA) |
| 🧪 **Tests** | Vitest (unit) · Playwright (end-to-end, desktop and mobile) · SQL tests for the database |
| 🎨 **Design** | Barlow / Barlow Condensed, Inter and Fira Sans Condensed (all SIL OFL) · lime `#CFFF4A` on `#0C1210` |

<br />

## 🚀 Quick start

**Requirements:** Node.js 22.13 or newer, npm, and a Supabase project (Docker Desktop only if you want the whole Supabase stack locally).

```bash
npm install
cp .env.example .env.local      # on Windows PowerShell: Copy-Item .env.example .env.local
```

Fill in `.env.local`. The URL and the publishable key are public by design; **never** put a service-role key, database password, SMTP password or Brevo key in an `EXPO_PUBLIC_*` variable.

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...

# Required for release builds: shown on the Privacy, Terms, Support and Account Deletion pages
EXPO_PUBLIC_SUPPORT_EMAIL=
EXPO_PUBLIC_DEVELOPER_NAME=
EXPO_PUBLIC_DEVELOPER_ADDRESS=
```

Run it:

| I want to… | Command |
| --- | --- |
| 🌐 Run the web app | `npm run dev:web` → open `http://localhost:8091` |
| 📱 Run on my phone | `npm start`, then scan the QR code with Expo Go (see [`docs/NATIVE_SMOKE.md`](docs/NATIVE_SMOKE.md)) |
| 🏗️ Preview the production web build | `npm run preview:web` → `http://localhost:8080` |
| 🤖 Native Android / 🍎 iOS build | `npm run android` / `npm run ios` (Android SDK + JDK, or macOS + Xcode) |

<details>
<summary><b>🗄️ Supabase: local stack and migrations</b></summary>

Migrations are the only schema source (50+ files in [`supabase/migrations`](supabase/migrations)). Never change the schema by hand in Studio without a matching migration.

```bash
# new local stack (Docker Desktop running)
npx supabase start
npx supabase db reset

# deploy reviewed migrations to a linked project
npx supabase link --project-ref <project-ref>
npx supabase migration list --linked
npx supabase db push --dry-run
npx supabase db push
```

Review the target project and the plan before pushing. Schema map: [`docs/SCHEMA_OVERVIEW.md`](docs/SCHEMA_OVERVIEW.md).
</details>

<details>
<summary><b>✅ Checks and commands</b></summary>

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run typecheck` | TypeScript |
| `npm run test:run` | Unit tests (Vitest) |
| `npm run test:e2e -- --workers=1` | End-to-end tests (Playwright) |
| `npm run build:web` | Production web export |
| `npm run format:check` | Prettier check |
| `npm run pages:export` / `npm run legal:export` | Regenerate the public legal pages and the `legal/` files from one source |
| `npx expo-doctor` · `npm audit` | Project health and dependency advisories |

</details>

<br />

## 📁 Project structure

```text
one-more/
├── src/
│   ├── app/            📍 screens (Expo Router): (app) signed-in area, (auth), legal pages
│   ├── features/       🧩 auth · home · location · matches · notifications · profile · teams
│   ├── components/     🧱 shared UI (layout, loading, toast, landing, notifications)
│   ├── i18n/           🌍 English + Greek copy
│   ├── theme/          🎨 colours and typography
│   ├── legal/          📄 policy text, the single source for the public pages
│   ├── auth/ · lib/ · preferences/
├── supabase/           🗄️ migrations · Edge Functions · SQL tests · email templates
├── e2e/                🧪 Playwright specs
├── assets/             🖼️ icons, splash, fonts (with licences)
├── docs/               📚 product, architecture, QA, store and operations docs
└── scripts/            🛠️ dev server and public-page export
```

<br />

## 🔒 Privacy & safety

- 🔐 **Row Level Security** on the database; each user reaches only their own private data.
- 🔑 The client only holds a **publishable** key; secrets live in Supabase secrets.
- 📱 The sign-in session is stored **encrypted**, with its key in the device Keychain/Keystore.
- 🚫 **No ads, no analytics, no tracking SDKs.** No location, camera, microphone or contacts permission.
- 🗑️ **In-app account deletion** (Profile → Account → Request account deletion) removes the account and personal data, with a public deletion page that needs no login.
- 🚩 Players can **report and block**; organizers and moderators can remove messages.

<br />

## 📏 Product rules to preserve

- Every sign-up verifies the email and completes the required profile before creating a match or team.
- Every match join requires organizer approval. Pending is not confirmed.
- Waitlist offers need explicit acceptance before they expire (default 15 minutes); a player is never auto-confirmed.
- Private match chat is limited to accepted players and the organizer.
- Match instants are stored as UTC `timestamptz` and shown in `Asia/Nicosia`.
- Field booking is **manual status tracking only**: no venue booking or payment integrations.
- Keep English and Greek copy in sync; keep the theme switch available.

<br />

## 🚦 Status

**Beta.** The app is **not yet published** on the App Store or Google Play.

| | |
| --- | --- |
| ✅ Done | Web, iOS and Android app · Supabase schema and security · bilingual UI · account deletion · privacy, terms, support pages · store listing text, privacy answers and screenshots prepared |
| ⏳ Still needed | Apple signing and TestFlight · real reviewer accounts · release builds tested on real devices · entering the answers in App Store Connect and Google Play Console |

Details: [`docs/reports/store-compliance-audit-2026-11-29.md`](docs/reports/store-compliance-audit-2026-11-29.md) · [`docs/store/IOS_SUBMISSION_CHECKLIST.md`](docs/store/IOS_SUBMISSION_CHECKLIST.md) · [`docs/store/CONSOLE_ANSWERS.md`](docs/store/CONSOLE_ANSWERS.md).

<br />

## 📚 Docs

| Topic | File |
| --- | --- |
| 🎯 Product requirements | [`docs/01_PRODUCT_REQUIREMENTS.md`](docs/01_PRODUCT_REQUIREMENTS.md) |
| 🎨 Design system | [`docs/02_DESIGN_SYSTEM.md`](docs/02_DESIGN_SYSTEM.md) |
| 🏗️ Architecture and database | [`docs/03_ARCHITECTURE_DATABASE.md`](docs/03_ARCHITECTURE_DATABASE.md) · [`docs/SCHEMA_OVERVIEW.md`](docs/SCHEMA_OVERVIEW.md) |
| 🗺️ Phases and acceptance gates | [`docs/04_MASTER_EXECUTION_PLAN.md`](docs/04_MASTER_EXECUTION_PLAN.md) |
| 🧪 QA matrix | [`docs/05_QA_TEST_MATRIX.md`](docs/05_QA_TEST_MATRIX.md) |
| 📝 What was done, with real check results | [`docs/IMPLEMENTATION_LOG.md`](docs/IMPLEMENTATION_LOG.md) |
| 🛠️ Operations: support, mail, monitoring, backups | [`docs/OPERATIONS_RUNBOOK.md`](docs/OPERATIONS_RUNBOOK.md) |
| 📱 Phone testing | [`docs/NATIVE_SMOKE.md`](docs/NATIVE_SMOKE.md) · [`docs/WEB_PREVIEW_SMOKE.md`](docs/WEB_PREVIEW_SMOKE.md) |
| 🏪 Store listing, privacy labels, review notes | [`docs/store/`](docs/store) |
| ⚖️ Third-party licences | [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) |

Public pages: [Privacy](https://hasan-99.github.io/one-more/privacy/) · [Terms](https://hasan-99.github.io/one-more/terms/) · [Support](https://hasan-99.github.io/one-more/support/) · [Delete account](https://hasan-99.github.io/one-more/delete-account/) · [Licences](https://hasan-99.github.io/one-more/licenses/)

<br />

## 🤝 Working on this repo

Read [`AGENTS.md`](AGENTS.md) first: one phase at a time, tests with code, English and Greek copy for everything visible, no secrets in the client, schema changes only as migrations, and a log entry in `docs/IMPLEMENTATION_LOG.md` after each phase.

<br />

<div align="center">

**ONE MORE** · built in Cyprus 🇨🇾 for players who just need one more.<br />
<sub>Publisher: Hasan Al-Jahouse · Nicosia, Cyprus · No open-source licence is granted for this code; dependency licences are listed in `THIRD_PARTY_LICENSES.md`.</sub>

</div>
