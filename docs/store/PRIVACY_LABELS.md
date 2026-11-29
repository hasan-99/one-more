# Store privacy declarations (to enter in the consoles)

Derived from `DATA_INVENTORY.md`. No data is used for tracking and none is sold or used for advertising.

## Apple App Store Connect → App Privacy

Does the app collect data? **Yes.** Tracking: **No** (no "Data Used to Track You"). Tracking domains: none.

| Apple data type                                                                                                      | Linked to user           | Used for tracking | Purpose                                    |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- | ------------------------------------------ |
| Contact Info → Email Address                                                                                         | Yes                      | No                | App Functionality                          |
| Contact Info → Name (display name)                                                                                   | Yes                      | No                | App Functionality                          |
| Contact Info → Phone Number                                                                                          | Yes                      | No                | App Functionality (private contact detail) |
| Identifiers → User ID                                                                                                | Yes                      | No                | App Functionality                          |
| User Content → Emails or Text Messages (private game chat)                                                           | Yes                      | No                | App Functionality                          |
| User Content → Other User Content (profile, team, game and challenge text)                                           | Yes                      | No                | App Functionality                          |
| Location → Coarse Location (user-entered city/area used as play area)                                                | Yes                      | No                | App Functionality                          |
| Identifiers → Device ID (random Expo Updates client/install ID)                                                      | No                       | No                | App Functionality, Analytics               |
| Diagnostics → Crash Data (failed-update launch error text sent by Expo Updates)                                      | No                       | No                | App Functionality                          |
| Usage Data, Purchases, Financial, Health, Contacts, Photos or Videos, Audio, Browsing/Search History, Sensitive Info | Not collected by the app | –                 | –                                          |

**Provider confirmation pending:** Supabase infrastructure/Auth logs include IP fields. API/database project logs have documented one-day retention on the Free plan, but Auth audit/session record retention has not been separately confirmed. Expo Updates requests include IP and a random installation/client ID; Expo also receives failed-update launch error text. The IP-to-Apple-category mapping remains unconfirmed; the app does not use IP to determine location and does not read device GPS. Expo's public docs specify three-day retention for launch-error text but not for other Update request records. Confirm any needed declarations with providers before submission.

The same collected types are embedded in the build through `ios.privacyManifests` in `app.json` (generated into `PrivacyInfo.xcprivacy`; verified with `expo prebuild`). Required-reason API declarations: UserDefaults (CA92.1), File timestamp (C617.1, 0A2A.1, 3B52.1), System boot time (35F9.1), Disk space (E174.1, 85F4.1), the set Expo and React Native modules use.

Privacy Policy URL: `https://hasan-99.github.io/one-more/privacy/` (verified public HTTPS). User Privacy Choices URL (optional): `https://hasan-99.github.io/one-more/delete-account/` (verified public HTTPS).

Export compliance: `ITSAppUsesNonExemptEncryption = false` is set. Be precise in App Store Connect: besides the operating system's HTTPS the app encrypts the stored sign-in session on the device with standard AES-GCM (`@noble/ciphers`, key in Keychain/Keystore via `expo-secure-store`). It uses no proprietary or non-standard algorithm and no encryption for other people's data. **Owner decision:** confirm with the export-compliance questions that this qualifies as exempt (standard algorithm protecting the user's own data); if the answer is "not exempt", set the flag to true and provide the documentation Apple asks for. This is not legal advice.

## Google Play Console → App content

**Data safety**

- Collects or shares data: **Collects, does not share** with third parties for their own use (service providers acting for us are not "sharing").
- Data encrypted in transit: **Yes**. Users can request deletion: **Yes**.
- Account creation methods: **Email and password**. Deletion URL: `https://hasan-99.github.io/one-more/delete-account/` (verified public HTTPS).

| Play category / type                                                                                       | Collected | Shared | Optional | Purpose                               |
| ---------------------------------------------------------------------------------------------------------- | --------- | ------ | -------- | ------------------------------------- |
| Personal info → Email address                                                                              | Yes       | No     | No       | Account management, App functionality |
| Personal info → Name                                                                                       | Yes       | No     | No       | App functionality                     |
| Personal info → Phone number                                                                               | Yes       | No     | No       | App functionality                     |
| Personal info → User IDs                                                                                   | Yes       | No     | No       | App functionality, Account management |
| Messages → Other in-app messages                                                                           | Yes       | No     | Yes      | App functionality                     |
| App activity → Other user-generated content                                                                | Yes       | No     | Yes      | App functionality                     |
| Location → Approximate location (user-entered city and area, shown to players in the same games and teams) | Yes       | No     | Yes      | App functionality                     |
| App info and performance → Crash logs / Diagnostics (failed-update launch error text sent by Expo Updates) | Yes       | No     | No       | App functionality                     |
| Device or other IDs (random Expo Updates install ID)                                                       | Yes       | No     | No       | App functionality, Analytics          |
| Financial, Health, Contacts, Photos/videos, Audio, Web browsing                                            | No        | –      | –        | –                                     |

_2026-11-29: the Play table previously answered No for location, device IDs and diagnostics while the Apple labels and the iOS privacy manifest declare them; the two stores are now declared identically. Data handled by a service provider for the app (Supabase, Resend, Expo) is not "shared" in Play's sense, so Shared stays No._

**Other App content declarations**

- Privacy policy: `https://hasan-99.github.io/one-more/privacy/`.
- Ads: **No ads**. Government app: No. Financial features: None. Health: None.
- User generated content: **Yes**. Users can report messages and block players. Organizers can review reports on other players and remove their messages. Designated safety moderators can review the central queue, including reports about organizers, then remove messages or dismiss reports. The queue requires a trusted Supabase `app_metadata.chat_moderator=true` account.
- Target audience: **16 and over** (not designed for children; do not enrol in Families).
- News app: No. COVID-19: No. Data deletion: URL above.
- Permissions declarations: none needed (the build declares only INTERNET and VIBRATE).
