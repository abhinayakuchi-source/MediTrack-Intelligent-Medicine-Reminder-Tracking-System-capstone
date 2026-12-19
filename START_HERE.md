# MediTrack 2.0 — upgrade for the existing project

Educational capstone only. Use fictional medicine schedules, family profiles and stock, never real health records. Do not rely on notifications or the demonstration's 15-minute status rule for healthcare decisions.

## What is implemented

- Forgot Password / Reset Password (Brevo HTTPS email API with a cryptographically random, hashed, 15-minute, single-use token; existing JWT sessions lose access after reset).
- Personal and family profiles (Father, Mother, Child, Other), add/edit/archive/restore with ownership checks. Older medicine entries without a profile remain under Myself; no destructive migration.
- Family and date filters work together: all members, self, both parents, all children, individual profile; today, exact date, current month, chosen month/year, all dates.
- Add, edit, mark Taken, delete individual reminders. Generate daily or weekly occurrences within a maximum of 90 calendar days; each occurrence is independent.
- Schedule completion analytics for the selected scope and CSV export.
- In-app reminder events and optional generic email reminders to the signed-in account's email address. Email sends are opt-in per schedule.
- Manual sample inventory counts and low-stock indicators. Inventory is independent from Taken status (no automatic dosage interpretation).
- Expanded OpenAPI and Postman collection; new automated unit and HTTP tests.

All schedules in this revision explicitly use India Standard Time (IST/UTC+05:30) in both browser and job, to keep the scheduled clock consistent. Existing dates/times are not rewritten. If you previously entered schedules in another timezone, review them before using the update. Archived profiles retain history and no longer produce new notifications.

Browser push when the website is closed, PDF reports, weekly/custom-day filters, and real third-party patient accounts are **not** included. The optional job must actually run to send email when the website is closed. No notification delivery can be guaranteed.

## 1. Apply the update on Windows

You already created the feature/meditrack-v2 branch. In VS Code open the original project directory, not the extracted folder.

1. Confirm `git status` shows your feature branch. Preserve any uncommitted work. Keep a private backup outside the repo.
2. Extract this ZIP to Downloads. The extracted folder has `client`, `server`, `docs` and `postman` directories.
3. Copy the **contents** of these directories into their matching folders in your existing project and allow replacement of matching source/test files. Merge folders; do not delete the original directories.
4. The upgrade is based on the previously delivered MediTrack sources, dashboard fix, and Swagger spec. Review Git differences before testing; if you have independently customized any files, merge those changes rather than blindly replacing them. The package is not a checkout of your current GitHub branch.
5. Your `.env`, `.git`, `package.json`, lockfiles, Vite proxy configuration, code README and old screenshots/PPT are intentionally **not** replaced. Keep your working local API port configuration intact.

From project root:
```powershell
git status
git diff --stat
npm install --prefix server
npm install --prefix client
npm test
npm run build
```
The app uses native Node.js fetch (Node 22+); no Nodemailer package required. If Swagger UI is not already installed in the existing server use:
```powershell
npm install --prefix server swagger-ui-express
```
Confirm `/api-docs/` renders Swagger, not only JSON.

## 2. Email configuration

Create your Brevo account, verify a sender, and create a restricted transactional-email API key. Check the provider's account activation and sending permissions. Use the verified sender, even if the provider rewrites the visible From address. Append these values to **server/.env** without deleting existing settings:
```dotenv
BREVO_API_KEY=replace_with_your_key
BREVO_FROM_EMAIL=replace_with_your_verified_sender
APP_BASE_URL=http://localhost:5173
```
Use the actual frontend origin if Vite chooses another port. Do not commit the key, database URI, JWT secret or real email reset link. Do not configure VITE_ environment variables with secrets.

No password reset token is returned to an API client. If mail is not configured, account recovery responds unavailable; all other features can still run. The demo sends a generic email to the account address and does not expose profile names or medicine details in email.

## 3. Local run and verify

Use separate terminals at the project root:
```powershell
npm run dev --prefix server
```
```powershell
npm run dev --prefix client
```
Use the Vite terminal's URL. If the API connection fails, check the existing server port and matching client Vite proxy/API configuration. Do not substitute port 5000 if your project is configured for 5050.

- Sign in with your existing sample account.
- Select My family. Add Father, Mother and Child 1 with authorized fictional profile names.
- Create medicine entries assigned to each profile. Use two different months for testing.
- On Dashboard choose This month, then Choose month; choose My parents (both), My kids, or individual members. Confirm the summary, filtered table and analytics correspond to the selected period/group.
- Create a 3-day repeat; verify all three entries, mark one Taken, check analytics and CSV.
- Open Refill & stock, add a sample item at or below its threshold, then edit the count.
- To check account recovery: register a **test account with an email inbox you control**, sign out, select Forgot password, request a link, check your inbox and spam/junk, open the link, enter and confirm a new secure password. Test old password failure, new password success and reset-link reuse failure. Reset links expire after 15 minutes.
- Set a fictional schedule to the current IST minute, opt into email if wanted, and open Notifications. Click Refresh; in-app event must appear within the demonstration window. Mark read. During the next 24 hours a still-pending record can also produce one unconfirmed event.
- In a separate terminal:
```powershell
cd server
node src/jobs/reminderJob.js
```
The job scans all eligible sample records, sends opted-in generic email, prints aggregate counts, and exits. A successful provider response is not proof of inbox delivery; verify the test inbox. Never run against real patient data.

The in-app browser refresh polls once per minute while the authenticated application is open. The notification history shows email status. Attempts are atomically claimed (deduplication): a failed or interrupted attempt is not silently retried, preventing duplicate emails; check provider logs if status is failed/attempting. Events are limited to a 24-hour catch-up window and displayed history to 100 records. These are demo constraints, not medical safeguards.

## 4. Deployment

Only after a successful local test, use:
```powershell
git status
git add client/src server/src server/tests docs/MEDITRACK_V2.md docs/V2_TEST_RESULTS.txt postman/MediTrack_V2.postman_collection.json
git diff --cached --stat
git commit -m "Add family care and account recovery to MediTrack"
git push -u origin feature/meditrack-v2
```
If you installed Swagger and changed dependencies, also stage the relevant server/package.json and package-lock.json. Review staged changes for secrets. Do not force-push. Open a GitHub pull request from feature/meditrack-v2 to main. Review and merge only after tests pass.

In your existing Render service Environment settings, add BREVO_API_KEY, BREVO_FROM_EMAIL and APP_BASE_URL=https://meditrack-mern-capstone.onrender.com. Preserve MONGO_URI, JWT_SECRET, NODE_ENV and working build/start settings. Ensure production frontend calls relative /api; confirm /api/health and /api-docs/ after deploy. Use a valid email sandbox account for testing.

### Background reminders when the site is closed

The free web service may sleep. In-app notifications alone are NOT background notifications. To send email without an open tab, configure a scheduled job:
- Render Dashboard > New > Cron Job. A separate scheduled service has a cost (consult current Render pricing before creating; no charge is automatically authorized by this update).
- Connect same repo and main branch. Root Directory: server.
- Build command: npm ci
- Command: node src/jobs/reminderJob.js
- Schedule: */5 * * * * (every five minutes; scheduler operates using IST schedule interpretation).
- Add MONGO_URI, BREVO_API_KEY and BREVO_FROM_EMAIL to the job's own secret environment. Use the same fictional-demo database. The job only connects to MongoDB and delivers generic messages; no JWT secret is needed.
- Manually trigger once, inspect log and test-email inbox. If not paying for a scheduled service, run the job manually during demo; do not claim closed-browser automatic delivery.

## 5. Verify before submission

Import the new Postman collection. It uses a unique synthetic email ending in example.test, so do not request real email for that account. For real reset exercise create a test account using your own inbox. The collection creates fictional temporary records in the chosen database. Run in a separate test database or clean up your test data afterwards.
See docs/V2_TEST_RESULTS.txt and docs/MEDITRACK_V2.md. Update screenshot/PPT/README links only after confirmed live functionality.
