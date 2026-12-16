# MediTrack â€” Medicine Reminder & Tracking System

**MERN Stack Capstone | She Builds â€” Team Everest**

MediTrack is a full-stack web application that helps users organize their medicine schedules, monitor reminder status, and maintain an individual medication-tracking dashboard. It combines a responsive React interface, RESTful Express APIs, MongoDB persistence, JWT-based authentication, and a time-based reminder classification algorithm.

**Developed by:** Abhinaya Kuchi  
**Project type:** Individual academic capstone  
**Purpose:** Demonstrate end-to-end MERN development, secure user-specific CRUD, logical reminder classification, API testing, and cloud deployment.

## 1. Project links

| Resource | Link / information |
|---|---|
| Live application | [Open MediTrack](https://meditrack-mern-capstone.onrender.com/login) |
| Source code | [GitHub repository](https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone) |
| Backend health endpoint | [GET /api/health](https://meditrack-mern-capstone.onrender.com/api/health) |
| REST API base URL | `https://meditrack-mern-capstone.onrender.com/api` |
| Hosting | Render Web Service â€” frontend and backend in one deployment |
| Database | MongoDB Atlas â€” cloud database |
| Swagger UI (after add-on deployment) | [API documentation](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| OpenAPI JSON (after add-on deployment) | [OpenAPI specification](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |

**Deployment status:** Successful Render deployment reported by the project owner on 16 December 2026. Availability, hosted API operation, demo login, current dependency audit and the latest Swagger add-on must be verified against the final deployed commit before submission. Swagger URLs above are the intended endpoints, not a claim that the update is currently live. A Render free instance may take around a minute to wake after inactivity.

## 2. Problem statement

Managing multiple medicine schedules manually can make it difficult to remember planned times, distinguish pending and completed entries, and review daily progress. A centralized schedule with clear reminder states can simplify organization.

MediTrack solves this academic software-design problem by providing an authenticated personal dashboard, CRUD operations for medicine entries, a time-sensitive status algorithm, and visual progress tracking. It is an educational tracking application, **not** a medical device, prescription system, or substitute for professional medical advice. Use fictional sample data only.

## 3. Objectives

- Implement a complete MERN application with client/server separation.
- Support user registration, login and logout using secure password hashing and signed JWTs.
- Implement REST APIs for creating, reading, updating, marking taken and deleting medicine records.
- Ensure each user can access only their own records.
- Classify reminders logically as Upcoming, Due Now, Missed or Taken.
- Present schedule information through a responsive, professional dashboard.
- Validate inputs in the client and server and provide clear error responses.
- Demonstrate API testing with Postman; document endpoints with Swagger/OpenAPI as a supplemental taught technique.
- Use Git/GitHub for version control and deploy the application on Render with MongoDB Atlas.
- Record actual screenshots, test results and responsible AI assistance.

## 4. Key features

| Feature | Description |
|---|---|
| Registration and login | Create an account, authenticate and start a session. |
| Protected dashboard | Only authenticated users can access medicine functionality. |
| Medicine CRUD | Add, list, view, edit and delete individual scheduled entries. |
| Mark as taken | Persist a completed status for a selected medicine. |
| Reminder classification | Evaluate date, time and stored completion status against the current browser clock. |
| Professional dashboard | Summarize reminder counts and completion progress; display sorted schedule cards/list. |
| Search and filters | Search entries, filter by date and reminder status; view today's records or all dates. |
| Responsive interface | React components and CSS adapt to desktop and smaller screens. |
| Error handling | Input validation, authentication errors, not-found responses and friendly client feedback. |
| API documentation | Postman collection; optional Swagger UI/OpenAPI add-on for interactive exploration. |
| Persistence | MongoDB stores users and medicine records independently of the browser. |

## 5. Technology stack and techniques

| Layer / tool | Technology | Why it is used |
|---|---|---|
| Frontend | React, JSX, CSS | Component-based interface, forms, state and responsive dashboard. |
| Frontend routing | React Router | Navigate between login, registration, dashboard and medicine forms. |
| Build tooling | Vite | Local development server and optimized production frontend build. |
| Backend | Node.js, Express | REST API, routing, middleware and server-side logic. |
| Database | MongoDB, MongoDB Atlas | Persistent document storage and hosted database. |
| ODM | Mongoose | Schemas, validation, data models, queries and indexes. |
| Authentication | jsonwebtoken (JWT) | Create and verify signed session tokens. |
| Password protection | bcrypt | Hash passwords with a cost factor of 12 and compare during login. |
| Configuration | dotenv, environment variables | Load local configuration; separate secrets from source code. |
| Network middleware | CORS | Manage allowed client origins during development. |
| API testing | Postman | Positive and negative HTTP request testing and collection variables. |
| API specification | OpenAPI 3.0.3, Swagger UI (add-on) | Machine-readable API contract and interactive documentation. |
| Testing | Node.js test runner | Check validation, reminder logic and API behavior. |
| Version control | Git and GitHub | Track source changes and support deployment from the repository. |
| Deployment | Render | Build React and serve the frontend and REST API via Express. |

## 6. System architecture

```mermaid
flowchart LR
    U[User's browser] --> R[React UI and React Router]
    R -->|HTTPS /api and Bearer JWT| E[Express REST API]
    E --> A[Authentication and validation middleware]
    A --> C[Controllers]
    C --> M[Mongoose models]
    M --> D[(MongoDB Atlas)]
    D --> M --> C --> E
    E -->|JSON responses| R
    R --> T[Reminder status calculation and dashboard]
```

Production flow: Render builds the Vite client into `client/dist`; Express serves the generated frontend and API from one origin. During local development, the Vite proxy forwards relative `/api` requests to the Express backend.

### Request lifecycle

1. React submits an HTTP request.
2. Express parses JSON and routes the request.
3. For protected operations, authentication middleware verifies the JWT and attaches the authenticated user ID.
4. A controller validates allowed request fields and executes a Mongoose query scoped to that user.
5. MongoDB returns data; Express responds with JSON or an appropriate HTTP error status.
6. React updates the interface; the reminder algorithm calculates time-sensitive labels.

### Authentication and authorization

- During registration, the email is normalized, validated and checked for uniqueness; the password is hashed using bcrypt.
- Login compares the submitted password to its stored hash. Neither the raw password nor hash is returned in the API response.
- The server signs a JWT using HS256, with a user ID as the subject and a two-hour expiry.
- The frontend stores the session in sessionStorage and sends `Authorization: Bearer YOUR_JWT` for protected API operations.
- The JWT middleware rejects missing, invalid or expired tokens with HTTP 401.
- Authorization is separate from authentication: medicine queries are scoped to the authenticated user's ID. Another user's record is treated as not found (404).
- The client cannot choose the owner or directly overwrite stored status through general create/edit fields. The dedicated mark-taken route controls completion.
- Logout clears the local session; this demonstration does not implement server-side token revocation or refresh tokens.

## 7. Database design

Two document collections represent users and their medicine schedules.

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password "bcrypt hash"
        date createdAt
        date updatedAt
    }
    MEDICINE {
        ObjectId _id PK
        ObjectId user FK
        string medicineName
        string dosage
        date date
        string time
        string notes
        string status
        date createdAt
        date updatedAt
    }
```

| Medicine field | Type / rule |
|---|---|
| `medicineName` | Required string, trimmed, maximum 100 characters |
| `dosage` | Required string, trimmed, maximum 80 characters |
| `date` | Required calendar date, transmitted as YYYY-MM-DD and stored at UTC midnight |
| `time` | Required 24-hour HH:mm value |
| `notes` | Optional string, maximum 500 characters |
| `status` | Stored enum: Pending or Taken; defaults to Pending |
| `user` | Immutable reference to the authenticated owner's ObjectId |
| `createdAt`, `updatedAt` | Mongoose timestamps |

A compound index on user, date and time supports user-specific chronological queries. The user email is unique, and the password field is excluded by default from normal queries.

## 8. Reminder algorithm and logical implementation

The persisted database status is either Pending or Taken. The frontend computes a more useful display label using the scheduled local calendar date and time, the current local browser time, and a 15-minute demonstration window.

| Condition (evaluated in order) | Display status |
|---|---|
| Stored status is Taken | Taken |
| Current time is before scheduled time | Upcoming |
| At scheduled time up to but not including 15 minutes afterward | Due Now |
| At least 15 minutes after scheduled time | Missed |

```text
if record.status == "Taken":
    return "Taken"

scheduled = combine_local_date_and_time(record.date, record.time)
elapsed_minutes = (now - scheduled) / 60000

if elapsed_minutes < 0:
    return "Upcoming"
if elapsed_minutes < 15:
    return "Due Now"
return "Missed"
```

Example: a fictional entry scheduled at 10:00 is Upcoming at 09:59, Due Now at 10:00 and 10:14, Missed at 10:15; a marked record remains Taken. These are application display categories, not clinical recommendations.

Dashboard status is refreshed on a periodic client-side clock (approximately every 15 seconds). The date-only database representation avoids unintended calendar-date shifts, while reminder comparisons use browser-local wall-clock time. Daily progress represents the proportion of relevant medicine records marked Taken; an empty list has no completed entries.

**Complexity:** Classifying one record is O(1); classifying and counting n loaded records is O(n). Sorting an unsorted list is typically O(n log n), while the database query can use its compound index.

## 9. REST API reference

API prefix: `/api`. JSON requests use `Content-Type: application/json`. All medicine endpoints require a valid Bearer JWT.

| Method | Endpoint | Function | Auth | Success |
|---|---|---|---|---|
| GET | /api/health | Health check | No | 200 |
| POST | /api/auth/register | Create account and issue JWT | No | 201 |
| POST | /api/auth/login | Verify credentials and issue JWT | No | 200 |
| GET | /api/medicines | List user's medicines; optional ?date=YYYY-MM-DD | Yes | 200 |
| POST | /api/medicines | Create medicine | Yes | 201 |
| GET | /api/medicines/:id | Retrieve owned medicine | Yes | 200 |
| PUT | /api/medicines/:id | Update medicine fields | Yes | 200 |
| PATCH | /api/medicines/:id/taken | Mark owned medicine as Taken; no body | Yes | 200 |
| DELETE | /api/medicines/:id | Delete owned medicine | Yes | 204 |

### Example requests (fictional data only)

Registration â€” POST `/api/auth/register`:

```json
{
  "name": "MediTrack Demo",
  "email": "demo@meditrack.example",
  "password": "DemoOnly!2026"
}
```

Login â€” POST `/api/auth/login` takes email and password. Successful registration and login return a JSON object with `token` and `user` (id, name, email). The token is an actual signed value returned at runtime; never publish it.

Create medicine â€” POST `/api/medicines` with Bearer authentication:

```json
{
  "medicineName": "Demo Medicine A",
  "dosage": "Sample dosage",
  "date": "2026-12-16",
  "time": "09:00",
  "notes": "Fictional demonstration entry"
}
```

Replace the date and time with values appropriate for your demonstration clock. Use the returned `_id` for individual requests; for PUT send all required editable fields. PATCH /taken takes no request body. DELETE returns no response body.

| Error code | Meaning |
|---|---|
| 400 | Invalid or missing input / invalid ID |
| 401 | Invalid credentials, missing or invalid JWT |
| 404 | Route not found or medicine not found / not owned |
| 409 | Duplicate registered email |
| 413 | Request payload too large |
| 500 | Unexpected server/database error |

## 10. Folder structure

```text
MediTrack-Capstone/
â”œâ”€â”€ client/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/        # Shared UI components
â”‚   â”‚   â”œâ”€â”€ pages/             # Auth, dashboard, medicine form
â”‚   â”‚   â”œâ”€â”€ utils/             # API client, reminders, validation
â”‚   â”‚   â”œâ”€â”€ App.jsx            # Client routing
â”‚   â”‚   â””â”€â”€ styles.css         # Responsive dashboard styles
â”‚   â”œâ”€â”€ vite.config.js         # Local API proxy
â”‚   â”œâ”€â”€ .env.example
â”‚   â””â”€â”€ package.json
â”œâ”€â”€ server/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ config/            # Database connection
â”‚   â”‚   â”œâ”€â”€ controllers/       # Auth and medicine business logic
â”‚   â”‚   â”œâ”€â”€ middleware/        # Authentication and error handling
â”‚   â”‚   â”œâ”€â”€ models/            # Mongoose schemas
â”‚   â”‚   â”œâ”€â”€ routes/            # REST endpoints
â”‚   â”‚   â”œâ”€â”€ utils/             # Server validation
â”‚   â”‚   â”œâ”€â”€ app.js             # Express configuration
â”‚   â”‚   â”œâ”€â”€ server.js          # Startup and database connection
â”‚   â”‚   â””â”€â”€ openapi.js         # Swagger add-on, if installed
â”‚   â”œâ”€â”€ scripts/               # Seed and integration/HTTP checks
â”‚   â”œâ”€â”€ tests/                 # Automated tests
â”‚   â”œâ”€â”€ .env.example
â”‚   â””â”€â”€ package.json
â”œâ”€â”€ docs/                      # Technical and submission documentation
â”œâ”€â”€ postman/                   # Importable Postman collection
â”œâ”€â”€ screenshots/               # Actual application screenshot evidence
â”œâ”€â”€ .gitignore
â”œâ”€â”€ package.json               # Root installation, build and test scripts
â””â”€â”€ README.md
```

## 11. Local installation and execution

### Prerequisites

- Node.js 22 or newer (use a supported LTS release) and npm.
- Git, VS Code and a terminal (PowerShell on Windows).
- Working MongoDB Atlas access or a running local MongoDB Community Server.
- Postman for API verification.

### Clone and install

```powershell
git clone https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone.git
cd MediTrack-MERN-Capstone
npm run install:all
```

If you already have the project folder, use that folder instead of cloning again.

Create `server/.env` by copying `server/.env.example`:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meditrack
JWT_SECRET=REPLACE_WITH_A_RANDOM_PRIVATE_SECRET
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

The local URI works only with a running local MongoDB service; alternatively use your private Atlas connection string. Generate your own random secret locally, for example:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep the output private. Create `client/.env` from its example if needed:

```dotenv
VITE_API_URL=/api
```

Run two VS Code terminals, both at the project root:

**Terminal 1 â€” backend**
```powershell
npm run dev --prefix server
```

**Terminal 2 â€” frontend**
```powershell
npm run dev --prefix client
```

Open the backend health endpoint at http://localhost:5000/api/health and the frontend at http://localhost:5173/. If you previously configured the backend on another port, use the port printed by the server and make the Vite proxy target match it. Do not run the two services on the same development port.

Production-mode local build:
```powershell
npm run build
npm start
```

Ensure the backend starts successfully; open the address printed by it.

## 12. Deployment on Render and MongoDB Atlas

The GitHub repository is connected to a single Render Web Service. The frontend is bundled at build time and served by Express; the backend connects to MongoDB Atlas.

### Render configuration (normal target configuration)

| Setting | Value |
|---|---|
| Service type | Web Service |
| Source | GitHub repository, main branch |
| Root directory | Repository root (leave empty if already at root) |
| Build command | `npm ci --prefix server && npm ci --prefix client --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/api/health` |
| Runtime | Node.js compatible with project engines |
| Port | Read Render-provided PORT; listen on 0.0.0.0 |

### Environment variables in Render (Manage > Environment)

| Key | Value |
|---|---|
| NODE_ENV | production |
| MONGO_URI | Private MongoDB Atlas URI with correct encoded database password and database name |
| JWT_SECRET | Private randomly generated high-entropy secret |
| CLIENT_URL | https://meditrack-mern-capstone.onrender.com |
| VITE_API_URL | /api |

Use the Atlas **database user**, not the Atlas website account, with readWrite privileges scoped to meditrack. Allow the service's Render outbound IP ranges in Atlas Network Access rather than unrestricted public access. Store secrets only in local ignored environment files or Render environment-variable settings. No secret belongs in the README, GitHub, screenshots or client-side VITE_ variables.

### Permanent startup cleanup

During troubleshooting, temporary Render startup diagnostics were used to isolate MongoDB authentication failures. The owner reported a successful deployment after troubleshooting. If diagnostic commands or temporary password variables remain, first ensure the normal MONGO_URI contains the working Atlas credentials (percent-encode reserved characters in the password; do not encode the whole URI). Set the normal start command, redeploy and verify health/login. Remove temporary diagnostic variables only after normal startup succeeds; if it fails, restore the previous working configuration privately and investigate. Do not expose the working secrets or diagnostic start command. Keep the service's HTTP health endpoint and existing frontend/backend settings.

### Deployment verification

1. Confirm the latest deploy shows Live and a successful build/start.
2. Open the live login page and check GET /api/health returns HTTP 200.
3. Register a fictional demo account, log in and create a fictional medicine entry.
4. Refresh and log in again to confirm database persistence.
5. Check edit, taken, delete, filter, and logout behavior.
6. Run the Postman collection against the hosted API.
7. If using Swagger, push the add-on (including dependencies/lockfile), deploy and verify both documentation endpoints.
8. Check the latest server dependency audit and fix issues safely before final submission.

## 13. Demonstration account

Use an isolated, fictional evaluator/demo account with no confidential data:

| Field | Planned demo value |
|---|---|
| Name | MediTrack Demo |
| Email | demo@meditrack.example |
| Password | DemoOnly!2026 |

**Important:** These are designated sample credentials, not a verified hosted account. Register and test them on the final deployed site before submission, or replace this section with the actual working disposable demo credentials. Never publish a personal password, JWT, database password, or account with real health data. The published demo account is intentionally low-trust; anyone who knows its credentials can change its sample records. Share privately with the evaluator instead if required. Do not seed or reset a shared production database just to test this account.

## 14. API testing with Postman and Swagger

### Postman

1. Import `postman/MediTrack.postman_collection.json` using Postman's **Import** option.
2. Set collection variable `baseUrl` to `https://meditrack-mern-capstone.onrender.com/api` for the hosted service (or `http://localhost:5000/api` for local).
3. Run the collection in order. Registration/login use fictional users; request scripts store tokens and returned record IDs for subsequent requests.
4. Verify positive and negative cases, including no-token requests and cross-user authorization; expected deliberate 4xx responses are passing test cases when assertions match.
5. Record actual results from the final database-backed run, never share the generated JWTs or authenticated environment exports.

### Swagger and OpenAPI (supplemental add-on)

After the Swagger add-on is installed and deployed, Swagger UI is available at `/api-docs/`; the machine-readable JSON is `/api/openapi.json`. It describes the nine existing API operations and Bearer authentication for the six protected medicine operations. It does not add another medicine feature.

1. Open Swagger and execute GET /health (relative to the API base).
2. Execute POST /auth/login with the fictional account.
3. Copy the returned JWT; click **Authorize** and paste only the token, without the word Bearer.
4. Execute a protected medicine request and inspect HTTP status/response.
5. Clear authorization after testing. Do not expose tokens in evidence.

If the URLs return 404, verify the Swagger route registration, dependency installation, and latest deployed source commit. Keep the required Postman collection even when Swagger is available.

### Automated tests

From the project root:

```powershell
npm test
npm run build
npm audit --prefix server
```

For optional real database integration testing, configure a separate disposable test database via TEST_MONGO_URI and follow `docs/03_API_TESTING.md` before running `npm run test:integration --prefix server`. Do not use production data for destructive test routines or blindly run forced dependency upgrades.

| Original build verification | Recorded result |
|---|---|
| Frontend automated tests | 8 passed |
| Backend automated tests | 8 passed |
| Postman-compatible original run | 27 requests, 40 assertions, zero failures |
| Production frontend build | Successful |
| Browser UI smoke test | Passed using test fixture |

Source: [original verification record](docs/TEST_RESULTS.md). These are results from the original build-time test fixture; the API used a test-only in-memory adapter, not a real Atlas connection. Repeat the checks on the latest code after dependency and Swagger updates; add actual hosted results to your submission evidence. Do not claim a fresh database-backed run until completed.

## 15. Application screenshots

Capture **four to six actual screenshots** using the running application with fictional records, preferably on the deployed URL. Store PNG images under `screenshots/` using the exact filenames below. See [screenshot guide](screenshots/README.md).

| File | Content |
|---|---|
| `screenshots/01-login.png` | Login page |
| `screenshots/02-register.png` | Registration page |
| `screenshots/03-dashboard.png` | Professional dashboard with reminder states and summary |
| `screenshots/04-add-medicine.png` | Add medicine form |
| `screenshots/05-edit-medicine.png` | Edit medicine form |
| `screenshots/06-taken.png` | Successful mark-as-taken state |

-->

## 16. Security, limitations and scope

- Password hashing, JWT validation, per-user ownership checks, safe error handling and input validation are implemented in the original application.
- Environment variables must not be committed. Review staged files before every Git push.
- Use HTTPS on Render, scoped database privileges, restricted network access, and only synthetic records. A session token is sensitive.
- This is an academic demonstration, not a production-ready healthcare system. The application does not establish medical compliance, clinical accuracy, EHR integration, account recovery, rate limiting, encrypted health-data storage at the application level, or session revocation.
- Status updates are in-app. No background delivery, SMS, email or push notifications are implemented; the browser must be open for the dashboard's clock to refresh.
- Each medicine record is an individual scheduled entry, not an automated recurring treatment or prescription recommendation.
- Future extensions such as notification delivery or stronger operational protections are not represented as completed features; implement only if the assignment scope allows.

## 17. Documentation

- [Setup guide](docs/01_SETUP.md)
- [Technical guide](docs/02_TECHNICAL_GUIDE.md)
- [API testing guide](docs/03_API_TESTING.md)
- [Deployment guide](docs/04_DEPLOYMENT.md)
- [Responsible AI usage](docs/05_AI_USAGE.md)
- [Presentation guide](docs/06_PRESENTATION.md)
- [Original verification record](docs/TEST_RESULTS.md)
- [Screenshot capture guide](screenshots/README.md)

## 18. Final demonstration and submission

Suggested presentation sequence: explain the problem and MERN architecture; open the live site; register/log in; show the dashboard and all four reminder labels; add, edit, mark and delete a fictional entry; demonstrate JWT authorization in Postman or Swagger; explain database ownership and the deployment; show test and AI-usage evidence.

Final submission checklist:

- [x] Initial capstone source and professional dashboard prepared.
- [x] GitHub repository published (reported by project owner).
- [x] Initial successful Render deployment reported.
- [ ] Confirm the live login, API health and persistent CRUD on the latest commit.
- [ ] Confirm standard Render startup and remove temporary diagnostics safely.
- [ ] Run final Postman and automated tests; record results and audit current dependencies.
- [ ] If Swagger is included, verify local and hosted documentation and Bearer authorization.
- [ ] Capture 4â€“6 actual screenshots and enable the README gallery.
- [ ] Register/verify the working fictional demo login and document it.
- [ ] Review the AI-usage record and add your actual verification observations.
- [ ] Push final documentation/code to GitHub and check the rendered README.
- [ ] Rehearse the capstone demonstration and viva with fictional sample data.

## 19. Learning outcomes and conclusion

MediTrack brings together frontend development, backend routing, middleware, authentication, authorization, database modeling, CRUD, algorithmic thinking, API validation, testing, version control and cloud deployment. The project demonstrates the end-to-end lifecycle of a MERN application, from local development to a hosted web service, while emphasizing maintainable source structure, responsible AI assistance and user-specific data access.

**##👩‍💻 Developed By**

Abhinaya Kuchi
B.Tech – Artificial Intelligence & Data Science
Prathyusha Engineering College

- GitHub: "Abhinaya Kuchi" (https://github.com/abhinayakuchi-source)
- LinkedIn: "Abhinaya Kuchi" (https://www.linkedin.com/)
- LeetCode: "Abhinaya980" (https://leetcode.com/u/Abhinaya980/)

---

⭐ If you find this project useful, consider giving it a star!

Thank you for visiting this repository!

**Acknowledgment:** She Builds â€” Team Everest capstone learning program.
