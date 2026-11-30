# Answers to copy into App Store Connect and Google Play Console

Prepared 2026-11-29 from `PRIVACY_LABELS.md`, `DATA_INVENTORY.md`, `STORE_LISTING.md`, `REVIEW_NOTES.md` and the code. Each block is written in the order the consoles ask. Nothing here has been entered or submitted. Items marked **OWNER** need your own decision or your own value.

Before you start, open these five addresses and confirm each shows the page (no login, no error):

- Privacy: `https://hasan-99.github.io/one-more/privacy/`
- Terms: `https://hasan-99.github.io/one-more/terms/`
- Support: `https://hasan-99.github.io/one-more/support/`
- Account deletion: `https://hasan-99.github.io/one-more/delete-account/`
- Licences: `https://hasan-99.github.io/one-more/licenses/`

---

## 1. App Store Connect

### 1.1 App Information

| Field                    | Value                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| Name                     | `ONE MORE`                                                                                        |
| Subtitle (EN)            | `Find a game. Fill a team.`                                                                       |
| Subtitle (EL)            | `Βρες αγώνα. Συμπλήρωσε ομάδα.`                                                                   |
| Bundle ID                | `com.onemore.app`                                                                                 |
| Primary category         | Sports                                                                                            |
| Secondary category       | Social Networking                                                                                 |
| Content rights           | You own or have rights to all content (**OWNER**: confirm the logo and card images)               |
| Privacy Policy URL       | `https://hasan-99.github.io/one-more/privacy/`                                                    |
| User Privacy Choices URL | `https://hasan-99.github.io/one-more/delete-account/`                                             |
| Support URL              | `https://hasan-99.github.io/one-more/support/`                                                    |
| Marketing URL            | leave empty                                                                                       |
| Keywords (100 chars)     | `football,soccer,pickup,5v5,teams,Cyprus,Nicosia,Limassol,Larnaca,Paphos,games,players,challenge` |
| Copyright                | **OWNER**: for example `2026 Hasan Al-Jahouse`                                                    |

### 1.2 Description (English)

```
ONE MORE helps football players in Cyprus find a game tonight.

• Browse open games by city, area and format (5v5, 8v8, 11v11) without an account.
• Ask to join a game: the organiser approves players, and a waitlist offers places that open up.
• Organise your own game, with pitch status and open positions.
• Create or join a team, invite players and challenge other teams.
• Chat privately with the players in your game. Report any message and block players.
• English and Greek, light and dark themes.

ONE MORE does not book pitches or take payments: game fees are agreed between players.
```

### 1.3 Description (Greek)

```
Το ONE MORE βοηθά ποδοσφαιριστές στην Κύπρο να βρουν αγώνα απόψε.

• Δες ανοιχτούς αγώνες ανά πόλη, περιοχή και μορφή (5v5, 8v8, 11v11) χωρίς λογαριασμό.
• Ζήτησε να παίξεις: ο διοργανωτής εγκρίνει τους παίκτες και η λίστα αναμονής προσφέρει θέσεις που ελευθερώνονται.
• Διοργάνωσε δικό σου αγώνα, με κατάσταση γηπέδου και ανοιχτές θέσεις.
• Φτιάξε ή μπες σε ομάδα, κάλεσε παίκτες και προκάλεσε άλλες ομάδες.
• Ιδιωτική συνομιλία με τους παίκτες του αγώνα. Αναφορά μηνυμάτων και αποκλεισμός παικτών.
• Αγγλικά και Ελληνικά, φωτεινό και σκούρο θέμα.

Το ONE MORE δεν κλείνει γήπεδα και δεν δέχεται πληρωμές: τα κόστη συμφωνούνται μεταξύ παικτών.
```

### 1.4 App Privacy

Start: **Yes, we collect data from this app.** Then **Data Used to Track You: none** (do not select any). Tracking domains: none.

For each type below choose **Linked to You = Yes/No** as shown, **Used for Tracking = No**, and the purposes shown.

| Category → type to tick                | Linked to you | Purposes                     |
| -------------------------------------- | ------------- | ---------------------------- |
| Contact Info → Email Address           | Yes           | App Functionality            |
| Contact Info → Name                    | Yes           | App Functionality            |
| Contact Info → Phone Number            | Yes           | App Functionality            |
| Identifiers → User ID                  | Yes           | App Functionality            |
| User Content → Emails or Text Messages | Yes           | App Functionality            |
| User Content → Other User Content      | Yes           | App Functionality            |
| Location → Coarse Location             | Yes           | App Functionality            |
| Identifiers → Device ID                | No            | App Functionality, Analytics |
| Diagnostics → Crash Data               | No            | App Functionality            |

Do not tick: Health & Fitness, Financial Info, Contacts, Browsing History, Search History, Purchases, Usage Data, Sensitive Info, Photos or Videos, Audio Data, Precise Location, Advertising Data.

**OWNER, before publishing:** Supabase and Expo servers log IP addresses. The app does not use IP to find location. Apple's rules on provider-side IP logs are not settled in the repository; if you are unsure, keep these answers and ask Apple/Expo support. (Noted in `PRIVACY_LABELS.md`.)

### 1.5 Age Rating questionnaire

| Question                                                                                                     | Answer                                                    |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| User-Generated Content                                                                                       | Yes                                                       |
| Messaging and Chat                                                                                           | Yes                                                       |
| Shared Location (new)                                                                                        | Yes (user-entered approximate play area and venue)        |
| Social Media (new)                                                                                           | Yes (Explore is a discovery feed of player-created games) |
| Social media disabled for users under 13                                                                     | No                                                        |
| Dating and Relationships (new)                                                                               | No                                                        |
| Unrestricted Web Access                                                                                      | No                                                        |
| Advertising                                                                                                  | No                                                        |
| Parental Controls / Age Assurance                                                                            | No                                                        |
| In-App Purchases                                                                                             | No                                                        |
| Profanity or Crude Humor                                                                                     | Infrequent                                                |
| Sexual content, Mature themes, Violence, Gambling, Contests, Alcohol/Tobacco/Drugs, Horror, Medical, Weapons | None                                                      |
| Age rating override                                                                                          | 16+                                                       |

### 1.6 Export compliance (encryption)

The app uses HTTPS and also encrypts the saved sign-in session on the device with a standard algorithm (AES-GCM). It uses no proprietary algorithm. **OWNER decision:** answer the questions truthfully and, if Apple says the app is not exempt, tell me and I will change `ITSAppUsesNonExemptEncryption`. This is not legal advice.

### 1.7 App Review Information

- Contact: `Hasan Al-Jahouse`, email `hasan.cy99@gmail.com`, phone **OWNER**.
- Sign-in required: **Yes** (browsing works without an account).
- Username and password: **OWNER**: the demo player account. Add the organiser account in the notes. Create both in Supabase with email confirmed, then sign in once to complete the profile and add a future game, a pending request, a team and a challenge.
- Notes (paste, then add the two demo credentials above):

```
ONE MORE connects amateur football players in Cyprus. Open Explore to browse games without signing in. Sign in with the demo accounts to test: create a game, request to join, approve a request (organizer account), open the game chat, report or block a message, create a team, post a challenge.

Account deletion: Profile > Account > Request account deletion (or Settings > Delete my account), then tick the box and tap Confirm deletion. Please do not delete the shared demo accounts; use a new disposable account if you need to test deletion.

No in-app purchases, ads or tracking. No device location permission is used. The app shares user-entered approximate city/area and match venue information with relevant players. Players can report and block users; organizers and ONE MORE moderators can remove reported messages.
```

### 1.8 Screenshots

Eight prepared real-device screenshots are in `docs/store/screenshots/ios-6.9/` (1290x2796, upload in the order of the README). Do not use `docs/screenshots/` (mocked).

---

## 2. Google Play Console

### 2.1 Store listing

| Field                      | Value                                                                              |
| -------------------------- | ---------------------------------------------------------------------------------- |
| App name                   | `ONE MORE`                                                                         |
| Short description (EN, 80) | `Find local football games in Cyprus and join or build a team.`                    |
| Short description (EL)     | `Βρες αγώνες ποδοσφαίρου στην Κύπρο και μπες ή φτιάξε ομάδα.`                      |
| Full description           | the same text as 1.2 (EN) and 1.3 (EL)                                             |
| Category                   | Sports                                                                             |
| Contact email              | `hasan.cy99@gmail.com`                                                             |
| Website                    | optional                                                                           |
| Privacy policy             | `https://hasan-99.github.io/one-more/privacy/`                                     |
| Feature graphic            | `docs/store/assets/play-feature-graphic-1024x500-en.png` (and `-el.png` for Greek) |
| App icon 512x512           | export from `assets/images/icon.png` (opaque)                                      |
| Screenshots                | `docs/store/screenshots/android/` (1080x2160, at least 2)                          |

### 2.2 App content

- **Privacy policy:** URL above.
- **App access:** _All or some functionality is restricted._ Add instructions: "Explore, Teams and Challenges work without signing in. To test creating games, chat and teams use the demo player and organizer accounts" and enter the **OWNER** credentials.
- **Ads:** No, my app does not contain ads.
- **Content rating (IARC questionnaire):** category _Social/Communication_ style app. Violence, sexual content, bad language, controlled substances, gambling: none. Users can interact/share user-generated content: **Yes** (chat, with report and block). Shares user's location with others: **Yes, approximate** (city/area entered by the user). Digital purchases: No.
- **Target audience:** **16 and over**. The app is not designed for children. Do not join Families.
- **News app / COVID-19 / Government / Financial features / Health:** all **No / none**.
- **User-generated content:** Yes. Explain: "Players can report any chat message and block other players. Organizers can remove messages from their game and ONE MORE moderators review a central report queue and remove messages or dismiss reports."
- **Account deletion** (Data safety > Data deletion): URL `https://hasan-99.github.io/one-more/delete-account/`. In-app path: Profile > Account > Request account deletion.

### 2.3 Data safety

Top questions:

- Does your app collect or share any of the required user data types? **Yes**
- Is all of the user data collected by your app encrypted in transit? **Yes**
- Do you provide a way for users to request that their data be deleted? **Yes** (in app and at the URL above)
- Account creation methods: **Username/email + password**
- Shared with third parties: **No.** (Supabase, Resend and Expo act for the app as service providers, which Google does not count as sharing.)

Data types (tick only these):

| Play type                                   | Collected | Shared | Optional | Purpose                               |
| ------------------------------------------- | --------- | ------ | -------- | ------------------------------------- |
| Personal info → Email address               | Yes       | No     | No       | Account management, App functionality |
| Personal info → Name                        | Yes       | No     | No       | App functionality                     |
| Personal info → Phone number                | Yes       | No     | No       | App functionality                     |
| Personal info → User IDs                    | Yes       | No     | No       | App functionality, Account management |
| Messages → Other in-app messages            | Yes       | No     | Yes      | App functionality                     |
| App activity → Other user-generated content | Yes       | No     | Yes      | App functionality                     |
| Location → Approximate location             | Yes       | No     | Yes      | App functionality                     |
| App info and performance → Crash logs       | Yes       | No     | No       | App functionality                     |
| Device or other IDs                         | Yes       | No     | No       | App functionality, Analytics          |

Do not tick: precise location, financial info, health, contacts, photos and videos, audio, web browsing, calendar, files.

### 2.4 Other

- **Permissions declarations:** none needed. The build asks for no sensitive permission.
- **Release:** use Play App Signing (**OWNER**: create the upload key), run an internal test first, build with the production EAS profile (AAB, target Android 16 / API 36).

---

## 3. Things only you can supply

1. Phone number for App Review. 2. Demo player and organizer credentials (never put them in the repository). 3. Apple Developer signing in EAS. 4. Copyright line. 5. Confirmation that you own the logo and images. 6. The encryption answer.
