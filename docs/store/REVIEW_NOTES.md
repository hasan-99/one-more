# Notes for App Review and Google Play review

## Access without an account

Browsing games, teams and challenges (Explore, Teams, Challenges, game details) works **without signing in**. Creating a game, requesting to join, chatting, creating teams and posting challenges need an account.

## Demo accounts (owner must create these before submitting)

The backend must be live and these accounts pre-created with a **confirmed email** (sign-up normally needs an emailed one-time code that reviewers cannot receive):

| Role | Account status |
| --- | --- |
| Review player | Owner-created confirmed account; credentials not supplied |
| Review organizer | Owner-created confirmed account; credentials not supplied |

Create them in Supabase Dashboard → Authentication → Add user (tick "Auto Confirm"), sign in once in the app to complete the profile, then create a future game, a team and a challenge so every screen has data. Use long random passwords and rotate them after review. Do not put credentials in the repository.

## Notes to paste in the review form

ONE MORE connects amateur football players in Cyprus. Open Explore to browse games without signing in. Sign in with the owner-created demo accounts above to test: create a game, request to join, approve a request (organizer), open the game chat, report or block a message, create a team, post a challenge. Account deletion: Profile → Account → Request account deletion (or Settings → Delete my account), then tick the box and tap Confirm deletion. Do not delete either shared review account; use a separate disposable account only if review needs to test deletion. No in-app purchases, ads or tracking. No device location permission is used. The app does share user-entered approximate city/area and match venue information with relevant players.

Organizers can review reports about other players' messages and remove those messages. Designated ONE MORE safety moderators can review the central report queue, including reports about organizers, and remove a message or dismiss a report. The queue is limited to trusted accounts with Supabase `app_metadata.chat_moderator=true`; do not enter a demo account as a moderator unless the owner assigned that role.

Create real owner-managed accounts with the state described above, then enter credentials directly in App Store Connect. Never commit passwords or use sample credentials. Reviewer sign-in access is a release blocker until the real accounts are available.
