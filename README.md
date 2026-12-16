# MediTrack — Medicine Reminder Application

An individual She Builds capstone implementing a medicine reminder web application with the MERN stack and responsible AI-assisted development. Users register, sign in, add fictional medicine schedules, view today's schedule in time order, see reminder states, mark entries Taken, and edit/delete their own entries.

**Educational sample application only. Not a medical product. Not for real health data, treatment decisions, or emergency reminders.** Reminders appear in the app only; no email, SMS or push notifications and no additional service libraries.

## Features
- Register, login and logout; protected dashboard and form pages.
- REST CRUD + dedicated Taken endpoint; every medicine query scoped to authenticated owner.
- Today by default, selected date and all dates; sorted time/date order, search and status filter.
- Live status labels, summary counts and completion ratio, refreshed while the dashboard is open.
- Responsive React UI with reuse, accessible labels, validation on client/server/schema, loading/error/empty states, deletion confirmation.
- Demo seed script, two-account HTTP contract, Postman collection and deployment instructions.

## Technology
| Layer | Technology |
|---|---|
| Frontend | React, React Router, CSS, Vite, native Fetch API |
| Backend | Node.js, Express, REST, async/await |
| Database | MongoDB, Mongoose (two schemas and compound index) |
| Security | bcrypt, JWT, auth middleware, CORS, environment variables |
| Validation/testing | Node built-in test runner, Postman, Mongoose validators |
| Tools | VS Code, Git/GitHub, MongoDB Atlas/Compass, Render, ChatGPT |

## Architecture
```mermaid
flowchart LR
  B[Browser / React] -->|Fetch JSON + Bearer JWT| E[Express REST API]
  E --> A[Auth middleware]
  A --> C[Medicine controller]
  E --> U[Auth controller]
  C --> M[(MongoDB via Mongoose)]
  U --> M
  U -->|bcrypt + signed JWT| B
  C -->|Owner-scoped JSON| B
  B --> R[Local time reminder algorithm]
```

## Quick start
Requirements: Node.js 22 LTS or newer, npm, VS Code, running MongoDB Community Server or Atlas account. Use sample data only.

From the extracted root:
```bash
npm run install:all
```
Copy `server/.env.example` to `server/.env` and set the variables below. Copy `client/.env.example` to `client/.env` if you want to override the default relative API path. Never put secrets into any client variable.

| Environment variable | Purpose |
|---|---|
| MONGO_URI | Private MongoDB connection string with project database |
| JWT_SECRET | Private random signing secret, at least 32 characters |
| PORT | API port; local default 5000 |
| CLIENT_URL | Allowed client origin; local default http://localhost:5173 |
| NODE_ENV | Environment mode |
| TEST_MONGO_URI | Optional URI for a dedicated test database |
| VITE_API_URL | Public API base path; default /api |

Generate a secret locally and paste it into your server .env (do not share it):
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start a local database, connect Atlas, or follow [setup](docs/01_SETUP.md). In separate terminals from root:
```bash
npm run dev --prefix server
npm run dev --prefix client
```
Open http://localhost:5173. Vite proxies /api to http://localhost:5000. Test health at http://localhost:5000/api/health.

## Test login (fictional only)
Create this account by running `npm run seed --prefix server` against your intended sample database.
- Email: **demo@meditrack.example**
- Password: **DemoOnly!2026**

The seed intentionally resets only this demo account and its schedules. Do not use it against a database containing real data. This is a shared sample password, not a production credential; do not enter actual private info or reuse it elsewhere. Near midnight the relative demo entries can span different days. Use All dates or add sample times around the current clock.

## API endpoints
Base: `/api`. All medicine endpoints require `Authorization: Bearer <token>`.

| Method | Route | Function | Success |
|---|---|---|---|
| GET | /health | Server health | 200 |
| POST | /auth/register | Create account and issue JWT | 201 |
| POST | /auth/login | Authenticate and issue JWT | 200 |
| GET | /medicines?date=YYYY-MM-DD | List own medicines; date optional | 200 |
| POST | /medicines | Add own pending medicine | 201 |
| GET | /medicines/:id | Get one own medicine | 200 |
| PUT | /medicines/:id | Edit fields, preserve status | 200 |
| PATCH | /medicines/:id/taken | Mark own medicine Taken | 200 |
| DELETE | /medicines/:id | Delete own medicine | 204 |

Errors: 400 invalid input; 401 unauthenticated; 404 not found (including another user's item); 409 duplicate email; 500 generic server error.

## Reminder logic
The brief does not define when a Due Now item becomes Missed. This project chooses a **15-minute demonstration window** (not medical guidance): if stored status is Taken, label Taken; otherwise, before scheduled local date+time label Upcoming; at the scheduled time until 15 minutes have elapsed label Due Now; then label Missed. Labels are computed, not written into MongoDB. The dashboard re-evaluates every 15 seconds, and its Today range updates at midnight. Date is saved at UTC midnight solely as a date-only field, time is a local wall-clock HH:mm string; the server returns YYYY-MM-DD. The browser's timezone determines reminder interpretation, so traveling between timezones changes the interpretation. No background notifications or clinical scheduling.

## Tests
```bash
npm test
npm run build
npm run test:integration --prefix server
```
The first command tests reminder/validation/auth/schema logic and HTTP routes using a test-only volatile model adapter. The third requires `TEST_MONGO_URI` in server/.env pointing to a **separate** MongoDB database. See [testing guide](docs/03_API_TESTING.md); import `postman/MediTrack.postman_collection.json` and run sequentially. Check both positive and negative requests, including user isolation. See [actual verification record](docs/TEST_RESULTS.md).

## Production-style build
```bash
npm run build
npm start
```
Express serves the built React client and /api on one origin when client/dist exists. Root scripts do not need extra process managers. Render instructions: [deployment guide](docs/04_DEPLOYMENT.md).

## Submission
GitHub URL: **add your own repository URL after publishing**  
Live URL: **add your own deployed URL after verification**  
Screenshots: [capture instructions](screenshots/README.md); replace any fixture previews with captures against your actual database.  
AI usage: [prompt examples and verification](docs/05_AI_USAGE.md).  
Evaluation: [requirement traceability and viva](docs/06_PRESENTATION.md).

## Limitations
Demo only, one-time entries, local clock, no notifications outside the app, no medical decision support. JWT expires in two hours and is kept in sessionStorage; logout removes it locally, not server-side revocation. This educational implementation is not hardened for production use (no account recovery, token revocation, rate limiting, or clinical privacy controls). Use HTTPS for deployed demo, restrict Atlas access, and only use fictional data.
