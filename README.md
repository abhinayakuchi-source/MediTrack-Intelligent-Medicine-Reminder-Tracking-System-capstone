# 💊 MediTrack – Intelligent Medicine Reminder & Tracking System

**MERN Stack Capstone Project | She Builds – Team Everest**

MediTrack is a full-stack medicine reminder and family schedule tracking web application developed using the MERN stack. It provides a centralized platform for organizing fictional medicine schedules, managing family profiles, monitoring reminder statuses, tracking completion progress and managing stock information.

The application integrates a responsive React frontend, RESTful APIs using Node.js and Express.js, MongoDB Atlas, JWT-based authentication and a time-based reminder classification algorithm.

**Developed by:** Abhinaya Kuchi  
**Project Type:** Individual Academic Capstone Project  
**Program:** She Builds – Team Everest  
**Domain:** Full-Stack Web Development  
**Version:** MediTrack V2  
**Deployment:** Render

---

## 📌 Table of Contents

1. Project Overview
2. Problem Statement
3. Project Objectives
4. Key Features
5. Project Speciality
6. Technology Stack
7. Functional and Non-Functional Requirements
8. System Architecture
9. Database Design
10. Reminder Classification Algorithm
11. REST API Documentation
12. Project Structure
13. Installation and Setup
14. Deployment
15. Testing and Validation
16. Security Considerations
17. Application Screenshots
18. AI Usage
19. Future Enhancements
20. Limitations and Disclaimer
21. Conclusion
22. Author

---

## 🚀 Project Overview

MediTrack is designed to demonstrate an organized and user-friendly approach to personal and family medicine schedule management.

The application enables authenticated users to create fictional medicine schedules, manage multiple family profiles, monitor reminder statuses, view monthly records and track schedule completion through an interactive dashboard.

MediTrack V2 extends the original personal reminder system with family-oriented schedule management, recurring entries, notifications, stock tracking and completion analytics.

### Project Links

| Resource | Link |
|---|---|
| Live Application | [Open MediTrack](https://meditrack-mern-capstone.onrender.com/login) |
| GitHub Repository | [View Source Code](https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone) |
| Backend Health Check | [API Health](https://meditrack-mern-capstone.onrender.com/api/health) |
| Swagger Documentation | [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| OpenAPI Specification | [OpenAPI JSON](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |
| API Base URL | `https://meditrack-mern-capstone.onrender.com/api` |

**Deployment Platform:** Render  
**Database Hosting:** MongoDB Atlas  
**Deployment Status:** Successful deployment reported on 19 December 2026.

---

## 🎯 Problem Statement

Managing multiple medicine schedules manually can create difficulties in organizing scheduled entries, distinguishing pending and completed records and tracking progress across different family members.

Traditional methods such as handwritten notes, calendars and general-purpose alarms may not provide centralized tracking, structured family profiles or historical completion information.

MediTrack addresses this organizational challenge by combining personal and family schedule management, reminder classification, progress monitoring and stock tracking within a single authenticated application.

### Target Users

- Individuals organizing personal schedules.
- Parents managing fictional child profiles.
- Family members coordinating fictional parent schedules.
- Students exploring full-stack application development.

---

## 🎯 Project Objectives

- Develop an end-to-end MERN stack application.
- Implement registration and JWT-based authentication.
- Build secure RESTful APIs.
- Implement user-specific CRUD operations.
- Integrate MongoDB Atlas for persistent storage.
- Support multiple family profiles.
- Provide date-based and monthly schedule filtering.
- Implement recurring schedule management.
- Develop time-based reminder classification.
- Display notification and completion information.
- Implement stock and refill tracking.
- Validate application functionality using Postman.
- Document APIs using Swagger and OpenAPI.
- Deploy the application using Render.
- Maintain professional technical documentation using GitHub.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| User Registration | Create an individual user account. |
| Authentication | JWT-based login with hashed passwords. |
| Protected Dashboard | Restrict schedule management to authenticated users. |
| Medicine Management | Add, view, edit and delete scheduled entries. |
| Mark as Taken | Record completion of a selected entry. |
| Family Profiles | Organize separate schedules for family members. |
| Parent Management | Organize mother and father profiles separately. |
| Child Profiles | Maintain individual fictional child schedules. |
| Monthly Filtering | View entries for the current or selected month. |
| Date Filtering | View today's entries, selected dates or all dates. |
| Member Filtering | Select an individual family member's schedule. |
| Recurring Schedules | Create repeated fictional reminder entries. |
| Reminder Classification | Display Upcoming, Due Now, Missed and Taken statuses. |
| Notifications | View generated in-app reminder events. |
| Stock Management | Maintain manually entered sample inventory counts. |
| Low-Stock Tracking | Identify stock entries that meet their configured thresholds. |
| Completion Analytics | Review recorded schedule completion progress. |
| CSV Export | Export supported schedule information. |
| Responsive Interface | Provide a structured interface for desktop and smaller screens. |
| Persistent Storage | Save application information in MongoDB Atlas. |

---

## 🌟 Project Speciality

MediTrack V2 focuses on combining several organizational features within one application.

### Family-Centric Management

Users can organize individual schedules for themselves, parents and children through separate family profiles.

### Intelligent Reminder Classification

The application evaluates scheduled dates, times and recorded completion status to display meaningful reminder categories.

### Flexible Schedule Organization

Users can filter entries by date, month and family member.

### Completion Analytics

The dashboard calculates completion percentages and displays recorded reminder statistics.

### Inventory Awareness

Users can maintain sample stock quantities and configure low-stock thresholds.

### Integrated Full-Stack Solution

The project demonstrates authentication, database management, REST APIs, reminder algorithms, frontend development, testing and cloud deployment within a single system.

These features represent the project's design focus rather than a claim that no other application provides similar functionality.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface development |
| JavaScript | Application logic and interactions |
| JSX | React component structure |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| React Router | Client-side navigation |
| Vite | Development server and production build |

### Backend and Database

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| MongoDB | Document-oriented database |
| MongoDB Atlas | Cloud database hosting |
| Mongoose | Schemas, validation and database queries |
| JWT | Token-based authentication |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin request configuration |

### Development and Deployment Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Development environment |
| Git | Version control |
| GitHub | Source code management |
| Postman | API testing |
| Swagger UI | Interactive API documentation |
| OpenAPI | API specification |
| Node.js Test Runner | Automated testing |
| Render | Cloud application deployment |

---

## 📋 Functional Requirements

- Register and authenticate users.
- Create and manage medicine schedules.
- Create and manage family profiles.
- Filter schedules by date, month and family member.
- Record completion status.
- Create recurring schedule entries.
- Classify reminders according to scheduled time.
- Display notifications.
- Manage sample inventory quantities.
- Display completion analytics.
- Restrict access to user-owned information.

### Non-Functional Requirements

- Usable and responsive interface.
- Maintainable application structure.
- Secure password storage.
- Protected API endpoints.
- Input validation and appropriate error handling.
- Persistent database storage.
- Reliable execution of supported API operations.
- Separation of source code and sensitive configuration.

---

## 🏗️ System Architecture

MediTrack follows a client-server architecture.

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Controllers and Business Logic]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    E --> H[Reminder and Notification Logic]
    G --> E
    E --> C
    C --> B
    B --> I[Family Dashboard and Analytics]
```

### Application Workflow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express API.
3. Authentication middleware verifies protected requests.
4. Controllers validate input and process operations.
5. Mongoose executes database queries.
6. MongoDB Atlas stores and retrieves records.
7. The backend returns JSON responses.
8. React updates the dashboard and reminder information.

---

## 🗄️ Database Design

MongoDB Atlas provides persistent storage through Mongoose data models.

### Primary Data Entities

| Entity | Purpose |
|---|---|
| User | Stores account and authentication information |
| Medicine | Stores fictional scheduled entries |
| Family Member | Stores individual family profiles |
| Notification | Stores generated reminder events |
| Inventory | Stores sample stock information |

### Logical Database Relationships

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns
    USER ||--o{ FAMILY_MEMBER : manages
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ INVENTORY : manages
    FAMILY_MEMBER o|--o{ MEDICINE : associated_with
    FAMILY_MEMBER o|--o{ INVENTORY : associated_with
```

### Database Design Considerations

- Each user has a unique account identifier.
- Email addresses are unique.
- Passwords are stored as hashes.
- Medicine records are associated with their authenticated owner.
- Family profiles provide separate organizational categories.
- Inventory and notification records are associated with user accounts.
- Mongoose schemas support structured validation.
- Database timestamps support record management.

---

## 🧠 Reminder Classification Algorithm

MediTrack uses a rule-based classification algorithm to determine the display status of scheduled entries.

### Classification Categories

| Status | Description |
|---|---|
| Upcoming | Scheduled time has not arrived |
| Due Now | Scheduled time is within the reminder window |
| Missed | Reminder window has elapsed without recorded completion |
| Taken | User has marked the entry as completed |

### Algorithm

```text
IF stored status is Taken:
    RETURN Taken

Calculate the scheduled date and time
Calculate the difference between current time and scheduled time

IF difference < 0:
    RETURN Upcoming

ELSE IF difference < 15 minutes:
    RETURN Due Now

ELSE:
    RETURN Missed
```

### Algorithm Complexity

- Single reminder classification: O(1).
- Classification of n entries: O(n).
- Sorting an unsorted schedule list: O(n log n).

The 15-minute reminder window is an application-defined demonstration rule, not a medical recommendation.

### Completion Percentage

```text
Completion Percentage =
(Number of Taken Entries / Total Selected Entries) × 100
```

The calculation represents recorded completion status for the selected period and family profile.

---

## 🔌 REST API Documentation

MediTrack implements RESTful APIs using Node.js and Express.js.

### Base URL

```text
https://meditrack-mern-capstone.onrender.com/api
```

### Authentication and Health Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend availability |
| POST | `/auth/register` | Create a user account |
| POST | `/auth/login` | Authenticate a user |

### Medicine Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/medicines` | Retrieve user-owned entries |
| POST | `/medicines` | Create a scheduled entry |
| GET | `/medicines/:id` | Retrieve a specific entry |
| PUT | `/medicines/:id` | Update an existing entry |
| PATCH | `/medicines/:id/taken` | Record completion |
| DELETE | `/medicines/:id` | Delete an entry |

### MediTrack V2 API Modules

- Family profile management.
- Member-wise and monthly filtering.
- Recurring schedule management.
- Notification generation and retrieval.
- Inventory management.
- Account recovery validation.

Refer to Swagger and the exported Postman V2 collection for the complete endpoint paths, parameters and request schemas.

### Authorization Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### HTTP Status Codes

| Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted successfully |
| 400 | Invalid request |
| 401 | Authentication failure |
| 404 | Resource or endpoint not found |
| 409 | Resource conflict or duplicate email |
| 500 | Internal server error |

### API Documentation

- [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/)
- [OpenAPI Specification](https://meditrack-mern-capstone.onrender.com/api/openapi.json)

---

## 📁 Project Structure

```text
MediTrack-Capstone/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── styles.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── jobs/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
├── docs/
├── postman/
├── screenshots/
├── .gitignore
├── package.json
└── README.md
```

The diagram represents the main application directories. Refer to the repository for the complete file structure.

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 22 or compatible supported LTS version.
- npm.
- Git.
- MongoDB Atlas or local MongoDB.
- Postman for API testing.

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone.git
```

```bash
cd MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone
```

### Step 2: Install Dependencies

```bash
npm run install:all
```

### Step 3: Configure Environment Variables

Create `server/.env` using the provided environment example.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meditrack
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET
NODE_ENV=development
CLIENT_URL=http://localhost:5173
APP_BASE_URL=http://localhost:5173
```

For MongoDB Atlas, replace the local URI with a valid private Atlas connection string.

Generate a private JWT secret:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Configure any optional services according to the repository's environment example.

Never commit actual environment credentials to GitHub.

### Step 4: Start Backend

```bash
npm run dev --prefix server
```

### Step 5: Start Frontend

Open another terminal in the project root.

```bash
npm run dev --prefix client
```

### Step 6: Access Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |

---

## ☁️ Deployment

MediTrack is deployed using Render, with MongoDB Atlas as its cloud database.

### Deployment Architecture

```mermaid
flowchart LR
    A[GitHub Repository] --> B[Render Build]
    B --> C[React Production Build]
    B --> D[Node.js Express Server]
    C --> D
    D --> E[(MongoDB Atlas)]
    F[User Browser] --> D
```

### Deployment Configuration

| Configuration | Value |
|---|---|
| Hosting Platform | Render |
| Service Type | Web Service |
| Source Control | GitHub |
| Deployment Branch | main |
| Database | MongoDB Atlas |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

### Production Environment

- NODE_ENV
- MONGO_URI
- JWT_SECRET
- CLIENT_URL
- APP_BASE_URL

Additional service credentials are configured privately when required.

### Deployment Verification

- Successful application build.
- Successful MongoDB Atlas connection.
- Backend service startup.
- Accessible health endpoint.
- Hosted REST API execution.
- Successful MediTrack V2 Postman collection run.

### Live Application

[https://meditrack-mern-capstone.onrender.com/login](https://meditrack-mern-capstone.onrender.com/login)

The hosting service may take additional time to respond after inactivity.

---

## 🧪 Testing and Validation

MediTrack uses functional testing, API testing, negative test cases and automated application checks.

### Functional Test Coverage

| Test Scenario | Expected Result |
|---|---|
| Valid registration | Account created |
| Duplicate registration | Request rejected |
| Valid login | JWT generated |
| Invalid login | Authentication rejected |
| Missing token | Access denied |
| Create medicine | Entry created |
| Update medicine | Entry updated |
| Mark as taken | Completion recorded |
| Delete medicine | Entry deleted |
| Cross-user access | Unauthorized record access prevented |
| Family management | Profiles created and retrieved |
| Monthly filtering | Selected records returned |
| Recurring schedule | Repeated entries created |
| Notifications | Reminder events retrieved |
| Inventory management | Sample stock records managed |

### Postman API Testing

Two Postman collections are maintained in the `postman/` directory.

| Collection | Test Coverage |
|---|---|
| MediTrack V1 – She Builds Capstone | 27 requests and 40 assertions |
| MediTrack V2 – Sample API Checks | 19 assertions covering updated functionality |

### Final V2 Testing Results

**Execution Date:** 19 December 2026  
**Environment:** Deployed Render API

| Metric | Result |
|---|---:|
| Total assertions | 19 |
| Passed | 19 |
| Failed | 0 |
| Skipped | 0 |
| Execution errors | 0 |
| Pass rate | 100% |
| Execution time | 20.149 seconds |
| Average response time | 1,132 ms |

The V1 collection was also reported to be working after correcting its request URLs and dynamic registration test data.

### Defect Identification and Resolution

| Issue | Resolution |
|---|---|
| Dashboard status and update problems | Improved schedule refresh and reminder classification |
| API connection errors | Corrected backend configuration and request URLs |
| Production startup failure | Corrected MongoDB Atlas connection configuration |
| Missing V2 API endpoints | Merged updated application code and redeployed |
| Duplicate test-account conflict | Corrected dynamic Postman registration test data |

### Run Automated Tests

```bash
npm test
```

### Verify Production Build

```bash
npm run build
```

For repeatable API testing, use isolated fictional accounts and sample records. Expected negative HTTP responses are considered successful tests when they match the defined assertions.

---

## 🔐 Security Considerations

MediTrack incorporates application-level security practices including:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific database authorization.
- Server-side input validation.
- Environment-based secret management.
- Duplicate email validation.
- Separation of application data and sensitive configuration.
- Controlled error handling.

Actual credentials, API keys, JWT tokens and database connection strings must never be published in GitHub or screenshots.

These practices do not constitute a formal production security certification.

---

## 📸 Application Screenshots

Actual application screenshots are maintained in the `screenshots/` directory.

The screenshots demonstrate:

- Login and authentication interface.
- Family medicine dashboard.
- Add and edit medicine forms.
- Family profile management.
- Monthly and member-wise filtering.
- Notification interface.
- Refill and stock management.
- Swagger API documentation.
- Postman API testing results.

---

## 🤖 AI Usage

AI-assisted development was used to support:

- Problem identification and solution planning.
- Application architecture.
- MERN stack development.
- Reminder classification logic.
- UI improvements.
- API documentation and testing.
- Debugging and deployment troubleshooting.
- Technical documentation.

Implementation, configuration and application verification were carried out through the project development and testing process.

Additional AI usage information is maintained in the `docs/` directory.

---

## 🚀 Future Enhancements

- Progressive Web Application support.
- Browser push notifications.
- Enhanced accessibility.
- Customizable reporting.
- Calendar visualization.
- Additional language support.
- Improved automated testing.

These are proposed future enhancements and not claims of currently implemented functionality.

---

## ⚠️ Limitations and Disclaimer

MediTrack is an academic software development project created for educational and demonstration purposes.

- Use fictional sample information only.
- The application is not a medical device.
- It does not provide prescriptions or treatment recommendations.
- Recorded completion does not verify actual medicine consumption.
- Reminder delivery depends on application and hosting availability.
- Stock quantities are manually managed and are not medical dosage calculations.
- The application must not be relied upon for real medical decisions or emergency reminders.

---

## ✅ Conclusion

MediTrack demonstrates the successful implementation of a family-oriented reminder and tracking application using the MERN stack.

The project integrates frontend development, backend APIs, database management, user authentication, rule-based reminder classification, family schedule management, inventory tracking and cloud deployment.

Through structured development, API validation and deployment troubleshooting, MediTrack provides a practical demonstration of full-stack software engineering and the complete application development lifecycle.

---

## 👩‍💻 Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science  
She Builds – Team Everest  
Individual MERN Stack Capstone Project

[GitHub Profile](https://github.com/abhinayakuchi-source)

---

**MediTrack – Intelligent Medicine Reminder & Tracking System**

*Organize schedules. Track progress. Manage family reminders.*
