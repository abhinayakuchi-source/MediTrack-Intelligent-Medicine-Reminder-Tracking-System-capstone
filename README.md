
# MediTrack V2 – Intelligent Medicine Reminder & Tracking System

**MERN Stack Final Capstone | She Builds – Team Everest**

Developed by **Abhinaya Kuchi** | Individual academic project | December 2026

MediTrack is a full-stack web application for organizing fictional medicine schedules, tracking recorded completion, managing authorized family profiles, and reviewing sample stock. It demonstrates secure REST API development, persistent MongoDB storage, interactive React interfaces, API testing, and cloud deployment.

> Educational prototype. Use fictional sample data only. MediTrack is not a medical device, prescription system, or substitute for professional medical advice. Reminder labels do not provide treatment or dosage instructions.

## 1. Project Links

| Resource | Link |
|---|---|
| Live Application | [MediTrack](https://meditrack-mern-capstone.onrender.com/login) |
| Source Code | [GitHub Repository](https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone) |
| API Health Check | [GET /api/health](https://meditrack-mern-capstone.onrender.com/api/health) |
| API Documentation | [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| API Specification | [OpenAPI JSON](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |

**Deployment:** Render Web Service with MongoDB Atlas. Successful deployment and completed API tests were recorded on 19 December 2026. These are documented results, not continuous uptime guarantees.

## 2. Problem Identification

### Real-world problem

Managing multiple planned medicine schedules through manual notes, memory, or separate alarms can make it difficult to review upcoming entries, record completion and organize schedules across family members.

### Target users

- Individuals organizing their own sample schedules.
- Authorized family caregivers managing fictional household profiles.
- Students and evaluators learning full-stack application development.

### Existing system and identified gap

| Existing approach | Limitation | MediTrack solution |
|---|---|---|
| Paper notes or diaries | Manual tracking and updates | Central digital schedule |
| Separate phone alarms | Limited completion history | Recorded Taken status |
| Spreadsheets | Manual time and status calculations | Automatic dashboard labels |
| Separate family records | Difficult consolidated review | Profile-specific filtering |
| Manual inventory notes | Refill counts can be overlooked | Manual stock and threshold indicators |

### Problem statement

Develop a user-specific web application to create, view, edit, delete and track fictional medicine schedules, classify their reminder states, and maintain persistent records without exposing another account's data.

## 3. Proposed Solution and Objectives

MediTrack uses the MERN stack to provide an authenticated workspace with a schedule dashboard, CRUD operations, time-based classification and account-level data isolation. V2 extends the original application with family profiles, recurrence, in-app notifications and manual inventory.

Objectives:
- Implement end-to-end MERN development and REST APIs.
- Provide registration, login, logout, JWT authorization and password hashing.
- Validate user input and persist data with MongoDB.
- Display chronological schedules, reminder labels and completion progress.
- Support personal and family schedule organization.
- Document API contracts, execute positive and negative tests, and deploy through GitHub and Render.

## 4. Features and Functional Requirements

| ID | Feature | Description |
|---|---|---|
| FR01 | Authentication | Registration, login, logout and protected routes |
| FR02 | Medicine management | Add, view, edit and delete owned entries |
| FR03 | Completion tracking | Mark an entry Taken; preserve status when editing |
| FR04 | Dashboard | Progress, Upcoming, Due Now, Missed and Taken counts |
| FR05 | Filtering | Today, selected date, selected month, all dates and family profile |
| FR06 | Family management | Create, edit, archive or restore authorized fictional profiles |
| FR07 | Recurring schedule | Create daily or weekly occurrences for a range of up to 90 days |
| FR08 | Notifications | Refresh, list and mark in-app events read |
| FR09 | Refill and stock | Manually record quantities and low-stock thresholds |
| FR10 | Account recovery | Forgot/reset-password API; email delivery requires configuration |

## 5. Non-Functional Requirements

| Requirement | Implementation / design goal |
|---|---|
| Security | bcrypt password hashes, JWT verification, owner-scoped queries, environment secrets |
| Usability | Clear navigation, labeled forms, responsive layout, color-coded statuses |
| Reliability | Server validation, persistent records, structured error handling |
| Maintainability | Modular client/server architecture, reusable utilities, Git, documented APIs |
| Performance | Indexed database queries and optimized Vite production build |
| Accessibility | Readable labels, clear status text and keyboard-friendly forms; further audits planned |

## 6. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, JSX, CSS, React Router, Vite |
| Backend | Node.js, Express.js, REST API, Fetch API |
| Database | MongoDB Atlas, Mongoose ODM |
| Security and configuration | JWT, bcrypt, dotenv, CORS |
| Testing | Postman, Node.js test runner |
| API documentation | Swagger UI, OpenAPI 3 |
| Development and version control | VS Code, npm, Git, GitHub |
| Deployment | Render Web Service |
| Optional email integration | Brevo HTTPS API; not verified in hosted evidence |

## 7. System Architecture

```mermaid
flowchart LR
    U[User browser] --> R[React and Vite UI]
    R -->|HTTPS JSON and Bearer JWT| E[Express REST API]
    E --> A[Authentication and validation]
    A --> C[Controllers and routes]
    C --> M[Mongoose models]
    M <-->|Read and write| D[(MongoDB Atlas)]
    C -->|JSON response| R
```

Render serves the compiled React frontend and Express API under one origin. In development, the Vite proxy forwards relative API requests to the local Express server.

Request lifecycle:
1. The user submits a React form or dashboard action.
2. The Fetch API sends the request with JSON and a Bearer token when required.
3. Express applies validation and authentication middleware.
4. Controllers or route handlers execute owner-scoped Mongoose operations.
5. MongoDB returns the result; Express sends JSON or a suitable HTTP status.
6. React refreshes the interface and computes reminder labels.

## 8. Database Design

MongoDB database: `meditrack`. The reviewed V2 source defines five main models.

| Model | Selected fields |
|---|---|
| User | _id, name, email, password (bcrypt hash), authVersion |
| Medicine | _id, user, medicineName, dosage, date, time, notes, status, familyMemberId |
| FamilyMember | _id, user, name, relationship, archived |
| Notification | _id, user, medicine, scheduleKey, event, read |
| Inventory | _id, user, familyMemberId, name, remaining, threshold |

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns
    USER ||--o{ FAMILY_MEMBER : owns
    USER ||--o{ NOTIFICATION : owns
    USER ||--o{ INVENTORY : owns
    FAMILY_MEMBER o|--o{ MEDICINE : groups
    FAMILY_MEMBER o|--o{ INVENTORY : groups
    MEDICINE ||--o{ NOTIFICATION : generates
```

### Data integrity

- Unique normalized email; passwords stored as bcrypt hashes.
- Each model uses timestamps; each owned document references its account owner.
- Medicine indexes: (user, date, time) and (user, familyMemberId, date).
- A unique notification index on (user, medicine, scheduleKey, event) prevents duplicate events.
- Medicine dates use UTC midnight; reminder times are interpreted in IST in V2.
- Null familyMemberId denotes the personal profile. Archived profiles preserve history.
- Inventory counts and thresholds are nonnegative whole numbers; low stock is derived rather than a dosage calculation.

## 9. Reminder Algorithm

Stored medicine status is Pending or Taken. V2 calculates the display status using Indian Standard Time (IST).

```text
if status == "Taken":
    return "Taken"
scheduled = combine(date, time, IST)
elapsed_minutes = (now - scheduled) / 60000
if elapsed_minutes < 0:
    return "Upcoming"
if elapsed_minutes < 15:
    return "Due Now"
return "Missed"
```

| Display status | Condition |
|---|---|
| Upcoming | Current time is before the fictional schedule |
| Due Now | From scheduled time until less than 15 minutes later |
| Missed | 15 minutes or more later, not marked Taken |
| Taken | User has recorded the entry as Taken |

Completion percentage = (Taken entries / Total selected entries) × 100. When no entries exist, the percentage is 0%.

Classification takes O(1) time per entry and O(n) for n entries. Sorting an unsorted list takes O(n log n). The 15-minute window is an educational display rule, not clinical guidance.

V2 logic:
- Daily/weekly recurrence creates independent Pending entries.
- Month filtering uses inclusive first-day and exclusive next-month boundaries.
- In-app notification refresh deduplicates events and excludes archived profiles.
- Low stock is flagged when remaining units are at or below the threshold. Stock does not automatically decrease when a medicine is marked Taken.

## 10. Project Structure

```text
MediTrack-Capstone/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── vite.config.js
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── openapi.js
│   ├── scripts/
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── docs/
├── postman/
├── screenshots/
├── .gitignore
├── package.json
└── README.md
```

## 11. Local Installation and Environment Setup

Prerequisites: Node.js 22+, npm, Git, MongoDB Atlas or local MongoDB, and optionally Postman.

```bash
git clone https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone.git
cd MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone
npm run install:all
```

Create `server/.env` using the environment example. Never commit real credentials.

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meditrack
JWT_SECRET=REPLACE_WITH_A_PRIVATE_RANDOM_SECRET_AT_LEAST_32_CHARACTERS
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use a private MongoDB Atlas connection URI instead when connecting to the cloud. For optional account recovery, configure BREVO_API_KEY, BREVO_FROM_EMAIL and APP_BASE_URL privately; do not add them to the repository. Email delivery is not needed for the educational core application.

Start the backend in terminal 1:

```bash
npm run dev --prefix server
```

Start the frontend in terminal 2:

```bash
npm run dev --prefix client
```

- Frontend: http://localhost:5173
- API health: http://localhost:5000/api/health
- Swagger: http://localhost:5000/api-docs/

For a production-style local run:

```bash
npm run build
npm start
```

Open http://localhost:5000. If Swagger UI is unavailable but the OpenAPI JSON works, check whether swagger-ui-express is declared and installed in the server dependencies.

## 12. REST API Reference

Base URL: `/api`. Protected endpoints require `Authorization: Bearer YOUR_JWT_TOKEN`. JSON requests use `Content-Type: application/json`.

| Method | Endpoint | Purpose | Auth | Success |
|---|---|---|---|---|
| GET | /health | API health check | No | 200 |
| POST | /auth/register | Register sample account | No | 201 |
| POST | /auth/login | Authenticate account | No | 200 |
| POST | /auth/forgot-password | Request recovery link if configured | No | 202 |
| POST | /auth/reset-password | Consume valid reset token | No | 200 |
| GET | /medicines | List owned entries; date/month/member filters | Yes | 200 |
| POST | /medicines | Create Pending entry | Yes | 201 |
| GET | /medicines/:id | Read one owned entry | Yes | 200 |
| PUT | /medicines/:id | Edit entry while retaining status | Yes | 200 |
| PATCH | /medicines/:id/taken | Mark entry Taken | Yes | 200 |
| DELETE | /medicines/:id | Delete owned entry | Yes | 204 |
| POST | /medicines/series | Create recurring entries | Yes | 201 |
| GET | /family | List profiles | Yes | 200 |
| POST | /family | Create authorized sample profile | Yes | 201 |
| PUT | /family/:id | Edit profile | Yes | 200 |
| PATCH | /family/:id/archive | Archive or restore | Yes | 200 |
| GET | /notifications | List in-app events | Yes | 200 |
| POST | /notifications/refresh | Generate current events | Yes | 200 |
| PATCH | /notifications/:id/read | Mark event read | Yes | 200 |
| GET | /inventory | List sample stock | Yes | 200 |
| POST | /inventory | Create stock item | Yes | 201 |
| PUT | /inventory/:id | Update stock item | Yes | 200 |
| DELETE | /inventory/:id | Delete stock item | Yes | 204 |
| GET | /openapi.json | OpenAPI specification | No | 200 |

Example filter: `GET /api/medicines?month=2026-12&member=self`.

Example fictional schedule creation body:

```json
{
  "medicineName": "Sample A",
  "dosage": "1 demo unit",
  "date": "2026-12-19",
  "time": "10:00",
  "notes": "Fictional demonstration entry"
}
```

Response codes: 200 (OK), 201 (Created), 204 (No Content), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found or not owned), 409 (Conflict), 429 (Too Many Requests), 503 (Recovery service unavailable).

## 13. Authentication, Authorization and Security

- Registration validates inputs and hashes passwords using bcrypt.
- Login verifies credentials and signs a JWT with an account ID as subject; reviewed source uses HS256 and a two-hour expiry.
- React stores the session in sessionStorage and clears it on logout or token-related 401 errors.
- Express verifies protected requests and scopes all owned queries to the authenticated account.
- Input validation prevents unexpected fields, invalid dates, malformed IDs and invalid state changes.
- Password reset uses hashed, expiring, single-use tokens and invalidates earlier JWTs through authVersion. Actual hosted email delivery was not verified.
- Secrets are configured using environment variables, never committed to Git.
- A formal production security, privacy and clinical review is outside the capstone scope.

## 14. Testing and Results

### Test strategy

Understand requirements, prepare valid/invalid and cross-account test scenarios, execute collections, compare expected and actual responses, record defects, fix and rerun.

Run the repository's automated tests:

```bash
npm test
```

Use Postman to import the core and V2 collection JSON files from the postman directory. Set the baseUrl collection variable to `https://meditrack-mern-capstone.onrender.com/api` (or `http://localhost:5000/api` locally), use unique fictional test emails, and run requests in dependency order. Do not export JWTs or real credentials.

| Test scenario | Expected result |
|---|---|
| API health | 200 |
| New registration | 201 |
| Duplicate email | 409 |
| Invalid registration or medicine data | 400 |
| Wrong password or missing JWT | 401 |
| Add medicine | 201 |
| View or edit owned medicine | 200 |
| Mark Taken, including repeat request | 200 |
| Account B accesses account A data | 404 |
| Delete owned medicine; read deleted ID | 204, then 404 |
| Create family profile / recurring series | 201 |
| Refresh and list notifications | 200 |
| Add/list/delete stock | 201, 200, 204 |
| Invalid reset token | 400 |

### Completed hosted Postman results (19 December 2026)

| Collection | Requests | Assertions passed | Failed |
|---|---:|---:|---:|
| MediTrack core | 27 | 40/40 | 0 |
| MediTrack V2 | 16 | 19/19 | 0 |
| Total | 43 | 59/59 | 0 |

The observed pass rate was 100% for these two completed collection runs. A negative HTTP response can be a passing assertion when it matches the expected error. The test results do not establish all possible application behavior or actual email delivery.

### Defect identification and retesting

| Observed issue | Resolution / corrective action |
|---|---|
| Render startup failed with status 1 and MongoDB error | Review Atlas DB user permissions, connection URI, network access and Render variables; successful deployment subsequently recorded |
| Requests mixed localhost and deployed URL | Standardize collection baseUrl to the hosted API |
| Registration A returned 409 and Duplicate A unexpectedly returned 201 | Use fresh synthetic email per run and reuse the same email for the duplicate check |
| Earlier run passed 37/40 assertions | Rerun the corrected collection; final core result 40/40 |

## 15. Cloud Deployment

Render hosts the production frontend and backend from GitHub. MongoDB Atlas provides persistent cloud storage.

1. Push the updated project to GitHub.
2. Configure an Atlas cluster, a least-privilege database user, and allow the required hosting network access.
3. Create a Render Node web service linked to the repository.
4. Configure the service using the repository root and the following settings.

| Render setting | Value |
|---|---|
| Build command | npm run install:all && npm run build |
| Start command | npm start |
| Health check | /api/health |
| NODE_ENV | production |
| MONGO_URI | Private Atlas connection URI |
| JWT_SECRET | Private random secret |
| CLIENT_URL | https://meditrack-mern-capstone.onrender.com |

5. Deploy and confirm successful startup, health response, browser login and API tests.
6. Check logs and redeploy when required.

Atlas screenshots show the MediTrackCluster in AWS Mumbai (ap-south-1), a three-node replica set, MongoDB 8.0.40, and database-scoped readWrite roles. These reflect the captured configuration, not a guarantee of future configuration. Render free instances may sleep when inactive and experience a cold-start delay.

## 16. Application Screenshots and Demonstration

Recommended screenshot order in the repository:
1. Login and registration
2. Original dashboard
3. Add medicine and edit medicine
4. Updated family medicine dashboard
5. My family profiles
6. Refill and stock
7. Swagger UI (core and V2 endpoints)
8. Postman core (40/40) and V2 (19/19)
9. MongoDB Atlas cluster and database users
10. Successful Render deployment

Store redacted screenshots in the screenshots directory and use relative Markdown image paths matching the actual committed filenames. Do not publish JWTs, credentials, network IP addresses or real health information. See the complete project documentation and 18-slide presentation for the captured evidence.

Demo workflow: register a fictional account → sign in → add a sample medicine → edit it → mark it Taken → filter schedules → add an authorized family profile → create recurring entries → review in-app events and stock → demonstrate Swagger, Postman and deployment.

## 17. Development and Code Management

- React components, pages and utilities separate presentation from business logic.
- Express routes, controllers, middleware and Mongoose models separate API responsibilities.
- Git tracks project updates; GitHub pull request #1 merged the V2 changes into the main branch before the reported deployment.
- README, Postman collections, API specifications and technical reports document the implementation.
- AI-assisted development was used for learning, code drafting, documentation and debugging; source review and testing remain necessary for verification.

## 18. Conclusion and Future Enhancements

MediTrack demonstrates the complete software development lifecycle: problem identification, requirements, design, implementation, testing, defect correction, deployment and presentation. The original medicine-management system has been extended into a family-oriented educational tracking workspace with a documented REST API and successful hosted test evidence.

Future enhancements:
- Improve accessibility and mobile usability.
- Expand end-to-end tests, load tests and security review.
- Evaluate consent-based notification delivery and monitoring.
- Improve backup, recovery and environment management.
- Consider richer completion analytics using fictional data only.

## 19. Author and Acknowledgements

**Abhinaya Kuchi**  
B.Tech – Artificial Intelligence and Data Science  
She Builds – Team Everest | MERN Stack Capstone

Acknowledgements: She Builds – Team Everest, project mentors, and the open-source tools used in this academic project.
