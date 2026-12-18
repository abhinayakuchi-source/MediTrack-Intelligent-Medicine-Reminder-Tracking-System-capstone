# 💊 MediTrack – Smart Family Medicine Reminder & Tracking System

**MERN Stack Capstone Project | She Builds – Team Everest**

MediTrack is a full-stack, family-oriented medicine reminder and tracking web application developed using the MERN stack. It helps users organize personal and family medicine schedules, track reminder statuses, monitor completion progress, manage sample medicine stock, and review historical records through an interactive dashboard.

MediTrack 2.0 extends the original individual medicine tracking application by introducing family profile management, monthly schedule filtering, recurring reminders, notification management, refill and stock monitoring, family completion analytics, and CSV report export.

The application combines a responsive React frontend, RESTful APIs developed using Node.js and Express.js, MongoDB database integration, JWT-based authentication, and a time-based reminder classification algorithm.

**Developed by:** Abhinaya Kuchi  
**Project Type:** Individual Academic Capstone Project  
**Program:** She Builds – Team Everest  
**Specialization:** Artificial Intelligence and Data Science  
**Domain:** Full-Stack Web Development  
**Version:** 2.0

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [Key Features](#-key-features)
5. [System Requirements](#-system-requirements)
6. [Technology Stack](#-technology-stack)
7. [System Architecture](#-system-architecture)
8. [Database Design](#-database-design)
9. [Reminder Classification Algorithm](#-reminder-classification-algorithm)
10. [REST API Documentation](#-rest-api-documentation)
11. [Project Structure](#-project-structure)
12. [Installation and Setup](#-installation-and-setup)
13. [Deployment](#-deployment)
14. [Testing and Validation](#-testing-and-validation)
15. [Security Considerations](#-security-considerations)
16. [Application Screenshots](#-application-screenshots)
17. [Project Differentiation](#-project-differentiation)
18. [Responsible AI Usage](#-responsible-ai-usage)
19. [Learning Outcomes](#-learning-outcomes)
20. [Future Enhancements](#-future-enhancements)
21. [Limitations and Disclaimer](#-limitations-and-disclaimer)
22. [Conclusion](#-conclusion)
23. [Author](#-author)
24. [Acknowledgements](#-acknowledgements)

---

## 🚀 Project Overview

MediTrack provides a centralized platform for managing personal and family medicine schedules.

Users can register, securely log in, create family profiles, add medicine details, update schedules, mark medicines as taken, track reminder statuses, and monitor completion progress through an interactive dashboard.

Unlike a basic individual reminder application, MediTrack allows users to organize separate schedules for themselves, their parents, children, and other family members under one authenticated account.

The application classifies scheduled entries into four display categories:

- **Upcoming** – Scheduled time has not arrived.
- **Due Now** – Scheduled time has arrived and is within the configured reminder window.
- **Missed** – The reminder window has elapsed without recorded completion.
- **Taken** – The user has marked the medicine entry as completed.

The application also supports month-based filtering, recurring schedules, in-app notifications, stock monitoring, and CSV export.

### Project Links

| Resource | Link |
|---|---|
| Live Application | [MediTrack – Open Application](https://meditrack-mern-capstone.onrender.com/login) |
| GitHub Repository | [View Source Code](https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone) |
| Backend Health Check | [API Health Endpoint](https://meditrack-mern-capstone.onrender.com/api/health) |
| REST API Base URL | `https://meditrack-mern-capstone.onrender.com/api` |
| API Documentation | [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| OpenAPI Specification | [OpenAPI JSON](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |
| Application Screenshots | [View Screenshots](./screenshots/) |
| Postman Collections | [View API Testing Collections](./postman/) |
| AI Usage Documentation | [Responsible AI Usage](./docs/05_AI_USAGE.md) |
| Version 2 Documentation | [Technical Enhancements](./docs/MEDITRACK_V2.md) |

**Deployment:** Render  
**Database Hosting:** MongoDB Atlas  
**Architecture:** MERN Stack

*Note: Newly added V2 API endpoints and Swagger documentation depend on the latest successful production deployment.*

---

## 🎯 Problem Statement

### Problem Identification

Managing multiple medicine schedules manually can make it difficult to remember scheduled times, distinguish pending and completed entries, and monitor progress.

These organizational challenges become more complex when individuals are responsible for managing schedules for multiple family members, particularly children and elderly parents.

### Target Users

- Individuals organizing personal medicine schedules.
- Parents managing children's schedules.
- Family caregivers.
- Adults managing schedules for elderly parents.
- Individuals seeking centralized schedule organization.

### Existing System

Traditional medicine tracking methods may include:

- Handwritten notes.
- Personal calendars.
- Mobile alarms.
- Spreadsheets.
- Separate reminder applications.

These methods can require users to organize schedules across multiple platforms.

### Identified Gap

There is an opportunity to combine personal and family schedule management, reminder classification, monthly tracking, completion analytics, and stock monitoring within one centralized platform.

### Proposed Solution

MediTrack addresses this organizational challenge by providing:

- Secure user authentication.
- Individual and family medicine management.
- Automated reminder classification.
- Daily and monthly schedule monitoring.
- In-application notifications.
- Family completion analytics.
- Stock monitoring.
- Persistent database storage.
- An intuitive and responsive dashboard.

The application demonstrates how full-stack web technologies can be combined to develop a practical, user-focused solution.

---

## 🎯 Project Objectives

- Develop a complete full-stack application using the MERN stack.
- Implement secure registration and login functionality.
- Build RESTful APIs for medicine management.
- Implement user-specific CRUD operations.
- Integrate MongoDB Atlas for persistent data storage.
- Develop a time-based reminder classification algorithm.
- Support personal and family medicine schedules.
- Implement date-based and month-based filtering.
- Support recurring medicine schedules.
- Develop an in-application notification module.
- Implement refill and stock monitoring.
- Display family-wise completion analytics.
- Provide CSV report export.
- Create an interactive and responsive dashboard.
- Implement server-side validation and error handling.
- Test API functionality using Postman.
- Document API endpoints using OpenAPI and Swagger.
- Deploy the application using Render.
- Apply Git and GitHub for version control.
- Practice responsible AI-assisted development.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| User Registration | Allows users to create individual accounts. |
| Secure Authentication | JWT-based authentication with password hashing. |
| Protected Dashboard | Restricts medicine management to authenticated users. |
| Account Recovery Interface | An optional Forgot Password interface, outside the assessed delivery scope. |
| Add Medicine | Create medicine entries with name, dosage, date and time. |
| View Medicines | Display personal and family medicine schedules. |
| Update Medicine | Modify existing medicine information. |
| Delete Medicine | Remove unwanted medicine records. |
| Mark as Taken | Update an entry's recorded completion status. |
| Reminder Classification | Automatically calculate reminder labels based on scheduled time. |
| Family Profiles | Create and manage separate family member profiles. |
| Parent Management | Organize schedules for Father and Mother individually or together. |
| Child Management | Organize individual children's schedules. |
| Date Filtering | View today's schedules or records from a selected date. |
| Monthly Filtering | View the current month or a particular month and year. |
| Recurring Schedules | Generate daily and weekly schedule entries. |
| Notifications | View and manage in-application reminder events. |
| Refill and Stock | Maintain sample stock quantities and low-stock thresholds. |
| Dashboard Analytics | Display summary counts and completion progress. |
| Family Analytics | View completion statistics for selected family members. |
| CSV Export | Download selected schedule records. |
| Search and Filtering | Search and filter medicine records. |
| Responsive UI | Supports desktop and smaller screen layouts. |
| Persistent Storage | Store application information in MongoDB Atlas. |
| API Documentation | Provide interactive documentation through Swagger. |
| API Testing | Verify backend functionality through Postman. |

### 👨‍👩‍👧‍👦 Family Medicine Management

MediTrack 2.0 enables users to create separate fictional profiles for:

- Myself
- Father
- Mother
- Children
- Other family members

Users can create, edit, archive, and restore family profiles.

Existing personal medicine records remain associated with the default personal profile.

Archived profiles retain recorded history while preventing new reminder events for those profiles.

### 📅 Date and Monthly Schedule Filtering

The dashboard supports the following views:

- Today
- Choose Date
- This Month
- Choose Month
- All Dates

These period filters can be combined with:

- All family members.
- Myself.
- Both parents.
- All children.
- Individual family members.

This allows users to review schedule information according to their selected family member and time period.

### 🔔 Notification Management

The notification module provides:

- In-application reminder events.
- Notification history.
- Unread notification count.
- Reminder refresh functionality.
- Mark-as-read functionality.
- Duplicate reminder event prevention.

Background reminder delivery is not guaranteed when the application is closed.

### 📦 Refill and Stock Management

The stock management module allows users to:

- Create a sample stock item.
- Associate stock with a family member.
- Record remaining units.
- Configure a low-stock threshold.
- Edit stock quantities.
- Identify low-stock items.
- Delete stock records.

Stock values are recorded manually and are not automatically calculated from medicine dosage or completion.

### 📊 Family Completion Analytics

The dashboard displays:

- Total scheduled entries.
- Completed entries.
- Remaining entries.
- Upcoming reminders.
- Due Now reminders.
- Missed reminders.
- Taken entries.
- Individual family completion percentages.

The completion percentage is calculated as:

```text
Completion Percentage = (Taken Entries / Total Entries) × 100
```

If there are no scheduled entries, the application displays an empty schedule state.

### 📥 CSV Report Export

Users can export selected fictional schedule records into CSV format for reviewing historical schedule information.

The report reflects the selected date range and family scope.

---

## 📋 System Requirements

### Functional Requirements

| ID | Requirement |
|---|---|
| FR01 | User registration and login |
| FR02 | JWT-based authentication |
| FR03 | Protected dashboard |
| FR04 | Medicine CRUD operations |
| FR05 | Mark medicine as Taken |
| FR06 | Reminder classification |
| FR07 | Family profile management |
| FR08 | Family-specific filtering |
| FR09 | Date and month filtering |
| FR10 | Recurring schedule creation |
| FR11 | In-app notification management |
| FR12 | Refill and stock management |
| FR13 | Family completion analytics |
| FR14 | CSV export |
| FR15 | REST API documentation |

### Non-Functional Requirements

| Requirement | Implementation |
|---|---|
| Security | JWT authentication, password hashing and authorization. |
| Usability | Structured navigation and user-friendly interfaces. |
| Responsiveness | Responsive React components and CSS layouts. |
| Maintainability | Modular frontend and backend architecture. |
| Reliability | Input validation, error handling and automated testing. |
| Data Integrity | Mongoose schemas, validation and ownership checks. |
| Performance | Indexed database queries and filtered records. |
| Privacy | User-specific data access. |
| Portability | Browser-based access and cloud deployment. |
| Scalability | Modular application design supporting future extensions. |

These requirements describe the application's design objectives rather than formal production certification.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface development. |
| JavaScript (ES6+) | Application logic and interactions. |
| JSX | Writing UI components. |
| HTML5 | Application structure. |
| CSS3 | Styling and responsive layouts. |
| React Router | Client-side navigation. |
| Vite | Frontend development and production builds. |
| Fetch API | Communication with backend APIs. |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment. |
| Express.js | Backend framework and REST API development. |
| MongoDB | NoSQL database. |
| MongoDB Atlas | Cloud database hosting. |
| Mongoose | Database schemas, validation and queries. |
| JWT | Token-based authentication. |
| bcrypt | Password hashing. |
| dotenv | Environment variable management. |
| CORS | Cross-origin request configuration. |

### Development and Deployment Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Development environment. |
| Postman | REST API testing. |
| Swagger UI | Interactive API documentation. |
| OpenAPI 3.0 | API specification. |
| Git | Version control. |
| GitHub | Source code management. |
| Render | Cloud application deployment. |
| Node.js Test Runner | Automated testing. |
| MongoDB Compass | Local database visualization. |
| ChatGPT | Responsible AI-assisted development and learning. |

---

## 🏗️ System Architecture

MediTrack follows a client-server architecture with a React frontend, Express backend, and MongoDB database.

```mermaid
flowchart TD
    A[User / Browser] --> B[React Frontend]
    B --> C[React Router]
    C --> D[Express REST API]
    D --> E[Authentication Middleware]
    E --> F[Application Controllers]
    F --> G[Medicine Management]
    F --> H[Family Management]
    F --> I[Notification Management]
    F --> J[Inventory Management]
    G --> K[Mongoose Models]
    H --> K
    I --> K
    J --> K
    K --> L[(MongoDB Atlas)]
    L --> K
    K --> F
    F --> D
    D --> B
    B --> M[Dashboard and Analytics]
```

### Request Processing Workflow

1. The user interacts with the React application.
2. React sends HTTP requests to the Express API.
3. Express processes incoming requests and applies middleware.
4. Protected routes verify the JWT authentication token.
5. Controllers validate input and execute application logic.
6. Mongoose communicates with MongoDB Atlas.
7. The backend returns JSON responses.
8. React updates the dashboard based on the response.

### Authentication Workflow

MediTrack implements JWT-based authentication.

1. Users register with their name, email and password.
2. Passwords are hashed using bcrypt before database storage.
3. During login, the submitted password is compared with the stored hash.
4. A signed JWT is generated after successful authentication.
5. The frontend stores the session token in sessionStorage.
6. Protected API requests include the token in the Authorization header.
7. Backend middleware verifies the token before allowing access.
8. Logout removes the locally stored session.

**Authorization:** Medicine, family, inventory and notification queries are scoped to the authenticated user's ID.

### Application Workflow

```mermaid
flowchart TD
    A[Register or Login] --> B[Family Medicine Dashboard]
    B --> C[Create or Select Family Profile]
    C --> D[Add Medicine Schedule]
    D --> E[Store Schedule in Database]
    E --> F[Reminder Classification]
    F --> G[View Reminder Status]
    G --> H[Mark as Taken]
    H --> I[Update Completion Analytics]
    I --> J[Review Monthly Records]
    J --> K[Export CSV]
```

---

## 🗄️ Database Design

MediTrack uses MongoDB Atlas with Mongoose for database management.

Version 2 contains five principal data collections:

1. Users
2. Medicines
3. Family Members
4. Notifications
5. Inventory

### User Collection

| Field | Description |
|---|---|
| `_id` | Unique user identifier. |
| `name` | User's name. |
| `email` | Unique email address. |
| `password` | bcrypt-hashed password. |
| `authVersion` | Account authentication version. |
| `createdAt` | Account creation timestamp. |
| `updatedAt` | Last update timestamp. |

### Medicine Collection

| Field | Description |
|---|---|
| `_id` | Unique medicine record identifier. |
| `user` | Reference to the owning user. |
| `medicineName` | Sample medicine name. |
| `dosage` | Sample dosage description. |
| `date` | Scheduled calendar date. |
| `time` | Scheduled time in HH:mm format. |
| `notes` | Optional additional information. |
| `status` | Pending or Taken. |
| `familyMemberId` | Associated family profile. |
| `createdAt` | Record creation timestamp. |
| `updatedAt` | Last update timestamp. |

### FamilyMember Collection

| Field | Description |
|---|---|
| `_id` | Unique family profile identifier. |
| `user` | Reference to the account owner. |
| `name` | Fictional family profile name. |
| `relationship` | Father, Mother, Child or Other. |
| `archived` | Indicates whether the profile is archived. |

### Notification Collection

| Field | Description |
|---|---|
| `_id` | Unique notification identifier. |
| `user` | Reference to the account owner. |
| `medicine` | Associated medicine entry. |
| `scheduleKey` | Unique scheduled date and time identifier. |
| `event` | Reminder event category. |
| `read` | Notification read status. |
| `createdAt` | Notification creation timestamp. |

### Inventory Collection

| Field | Description |
|---|---|
| `_id` | Unique inventory identifier. |
| `user` | Reference to the account owner. |
| `familyMemberId` | Associated family member. |
| `name` | Sample stock item name. |
| `remaining` | Manually recorded remaining units. |
| `threshold` | Configured low-stock threshold. |

### Database Relationship

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns
    USER ||--o{ FAMILY_MEMBER : manages
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ INVENTORY : owns
    FAMILY_MEMBER o|--o{ MEDICINE : has
    FAMILY_MEMBER o|--o{ INVENTORY : has
    MEDICINE ||--o{ NOTIFICATION : generates

    USER {
        ObjectId _id
        string name
        string email
        string password
    }

    MEDICINE {
        ObjectId _id
        ObjectId user
        ObjectId familyMemberId
        string medicineName
        string dosage
        date date
        string time
        string status
    }

    FAMILY_MEMBER {
        ObjectId _id
        ObjectId user
        string name
        string relationship
        boolean archived
    }

    NOTIFICATION {
        ObjectId _id
        ObjectId user
        ObjectId medicine
        string scheduleKey
        string event
        boolean read
    }

    INVENTORY {
        ObjectId _id
        ObjectId user
        ObjectId familyMemberId
        string name
        number remaining
        number threshold
    }
```

### Database Design Considerations

- Each medicine record is associated with a specific user.
- Family profiles belong to authenticated account owners.
- Email addresses are unique.
- Passwords are stored as hashes.
- Medicine status uses defined values.
- Mongoose validation maintains document consistency.
- Timestamps track relevant record creation and modification events.
- Indexes support schedule queries and reminder event deduplication.
- Archived family profiles preserve recorded history.

---

## 🧠 Reminder Classification Algorithm

One of the core logical components of MediTrack is its time-based reminder classification algorithm.

It calculates a display status using:

- Scheduled medicine date.
- Scheduled medicine time.
- Current time interpreted in India Standard Time.
- Stored completion status.

### Classification Rules

| Condition | Display Status |
|---|---|
| Stored status is Taken | Taken |
| Current time is before scheduled time | Upcoming |
| Current time is within the first 15 minutes after scheduled time | Due Now |
| At least 15 minutes have passed without completion | Missed |

### Algorithm

```text
IF medicine.status == "Taken":
    RETURN "Taken"

Calculate scheduled date and time in IST

Calculate difference between current time
and scheduled time

IF difference < 0:
    RETURN "Upcoming"

ELSE IF difference < 15 minutes:
    RETURN "Due Now"

ELSE:
    RETURN "Missed"
```

### Algorithm Flowchart

```mermaid
flowchart TD
    A[Start] --> B[Retrieve Medicine Schedule]
    B --> C{Status is Taken?}
    C -- Yes --> D[Display Taken]
    C -- No --> E[Calculate Time Difference]
    E --> F{Scheduled Time Reached?}
    F -- No --> G[Display Upcoming]
    F -- Yes --> H{Within 15 Minutes?}
    H -- Yes --> I[Display Due Now]
    H -- No --> J[Display Missed]
```

### Example

Consider a fictional medicine schedule of 10:00 AM.

| Current Time | Classification |
|---|---|
| 09:59 AM | Upcoming |
| 10:00 AM | Due Now |
| 10:10 AM | Due Now |
| 10:15 AM | Missed |
| After marking as Taken | Taken |

### Algorithm Complexity

- Single reminder classification: O(1).
- Classification of n records: O(n).
- Sorting an unsorted list: O(n log n).

The dashboard periodically refreshes reminder classifications.

The 15-minute interval is an application-defined demonstration rule, not a medical recommendation.

### Completion and History Management

When a medicine entry is marked as Taken:

- Its recorded status is updated.
- Completion counts are recalculated.
- The dashboard reflects the updated status.
- The entry remains available in historical records.

Completed medicine entries are not automatically deleted.

---

## 🔌 REST API Documentation

MediTrack provides RESTful endpoints for authentication, medicine management, family management, notifications, and stock management.

**Base URL**

```text
https://meditrack-mern-capstone.onrender.com/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user. | Not required |
| POST | `/auth/login` | Authenticate an existing user. | Not required |

### Medicine Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/medicines` | Retrieve the authenticated user's medicines. |
| POST | `/medicines` | Create a medicine record. |
| GET | `/medicines/:id` | Retrieve a specific medicine. |
| PUT | `/medicines/:id` | Update medicine details. |
| PATCH | `/medicines/:id/taken` | Mark a medicine as Taken. |
| DELETE | `/medicines/:id` | Delete a medicine record. |
| POST | `/medicines/series` | Create recurring schedules. |

### Family Management Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/family` | Retrieve family profiles. |
| POST | `/family` | Create a family profile. |
| PUT | `/family/:id` | Update a family profile. |
| PATCH | `/family/:id/archive` | Archive or restore a profile. |

### Notification Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notifications` | Retrieve notification history. |
| POST | `/notifications/refresh` | Generate eligible reminder events. |
| PATCH | `/notifications/:id/read` | Mark a notification as read. |

### Inventory Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/inventory` | Retrieve stock records. |
| POST | `/inventory` | Create a stock record. |
| PUT | `/inventory/:id` | Update a stock record. |
| DELETE | `/inventory/:id` | Delete a stock record. |

All medicine, family, notification, and inventory endpoints require a valid JWT.

### Health Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend service health. |

### Filtering Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/medicines?date=2026-12-18` | Retrieve records for a selected date. |
| GET | `/medicines?month=2026-12` | Retrieve records for a selected month. |
| GET | `/medicines?member=self` | Retrieve personal medicine records. |
| GET | `/medicines?month=2026-12&member=PROFILE_ID` | Retrieve a family member's monthly records. |

Replace sample dates and profile identifiers with valid demonstration values.

### Authentication Header

Protected requests use:

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### Example API Requests

**1. User Registration**

`POST /api/auth/register`

```json
{
  "name": "MediTrack Demo",
  "email": "sample-user@example.test",
  "password": "DemoOnly!2026"
}
```

Use a unique fictional email address for each new registration test.

**2. User Login**

`POST /api/auth/login`

```json
{
  "email": "sample-user@example.test",
  "password": "DemoOnly!2026"
}
```

**3. Add Medicine**

`POST /api/medicines`

```json
{
  "medicineName": "Demo Medicine A",
  "dosage": "Sample dosage",
  "date": "2026-12-18",
  "time": "09:00",
  "notes": "Fictional demonstration entry"
}
```

Use the current demonstration date and time when testing.

**4. Add Family Profile**

`POST /api/family`

```json
{
  "name": "Sample Father",
  "relationship": "Father",
  "permissionConfirmed": true
}
```

**5. Mark Medicine as Taken**

`PATCH /api/medicines/:id/taken`

The medicine ID is obtained from the created record. This endpoint does not require a request body.

**6. Delete Medicine**

`DELETE /api/medicines/:id`

Replace `:id` with the actual medicine record ID.

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful. |
| 201 | Resource created successfully. |
| 204 | Resource deleted successfully. |
| 400 | Invalid request or validation error. |
| 401 | Authentication required or invalid token. |
| 404 | Resource or endpoint not found. |
| 409 | Duplicate email registration. |
| 413 | Request payload too large. |
| 500 | Internal server error. |

### Swagger Documentation

Swagger provides an interactive API documentation interface containing:

- API endpoint descriptions.
- HTTP methods.
- Request body schemas.
- Response schemas.
- Authentication requirements.
- Bearer token authorization.
- Interactive API testing.

**Swagger UI:**  
https://meditrack-mern-capstone.onrender.com/api-docs/

**OpenAPI JSON:**  
https://meditrack-mern-capstone.onrender.com/api/openapi.json

---

## 📁 Project Structure

```text
MediTrack-Capstone/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MedicineForm.jsx
│   │   │   ├── FamilyPage.jsx
│   │   │   ├── NotificationPage.jsx
│   │   │   └── InventoryPage.jsx
│   │   ├── utils/
│   │   └── App.jsx
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Medicine.js
│   │   │   ├── FamilyMember.js
│   │   │   ├── Notification.js
│   │   │   └── Inventory.js
│   │   ├── routes/
│   │   ├── jobs/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── openapi.js
│   ├── scripts/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── 05_AI_USAGE.md
│   ├── MEDITRACK_V2.md
│   └── V2_TEST_RESULTS.txt
│
├── postman/
│   ├── MediTrack.postman_collection.json
│   └── MediTrack_V2.postman_collection.json
│
├── screenshots/
├── .gitignore
├── package.json
└── README.md
```

*The structure above represents the principal files and modules of the documented application.*

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js 22 or a compatible supported LTS release.
- npm.
- Git.
- Visual Studio Code.
- MongoDB Atlas account or local MongoDB installation.
- Postman for API testing.

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone.git
```

```bash
cd MediTrack-MERN-Capstone
```

### Step 2: Install Dependencies

```bash
npm run install:all
```

Alternatively:

```bash
npm install --prefix server
npm install --prefix client
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory using the provided example.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meditrack
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

For MongoDB Atlas, replace the local MongoDB URI with your private Atlas connection string.

Generate a secure JWT secret using:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

If required, create the frontend environment file:

```env
VITE_API_URL=/api
```

Never commit actual passwords, database credentials, API keys or JWT secrets to GitHub.

### Step 4: Start the Backend

Open a terminal in the project root:

```bash
npm run dev --prefix server
```

### Step 5: Start the Frontend

Open another terminal:

```bash
npm run dev --prefix client
```

### Step 6: Open the Application

| Service | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |
| Swagger UI | http://localhost:5000/api-docs/ |

The local MongoDB service must be running if you use the local connection string.

Use the actual port number displayed in the terminal if the project is configured differently.

Localhost links are accessible only when the respective local services are running.

### Demonstration Account

A dedicated fictional account can be created through the registration page.

For local seed-based demonstration, the documented sample account can be generated using:

```bash
npm run seed --prefix server
```

Run this command only against an intended fictional demonstration database.

Do not publish real account credentials.

### Production Build

```bash
npm run build
npm start
```

---

## ☁️ Deployment

MediTrack is deployed using Render and MongoDB Atlas.

### Deployment Architecture

- **Frontend:** React production build generated using Vite.
- **Backend:** Node.js and Express.js.
- **Database:** MongoDB Atlas.
- **Hosting:** Render Web Service.
- **Source Code:** GitHub repository.

The production Express server serves the built React frontend and REST API from a single deployment.

```mermaid
flowchart LR
    A[GitHub Repository] --> B[Render Web Service]
    C[User Browser] --> B
    B --> D[React Production Build]
    B --> E[Express REST API]
    E --> F[(MongoDB Atlas)]
```

### Render Configuration

| Configuration | Value |
|---|---|
| Service Type | Web Service |
| Source | GitHub Repository |
| Branch | main |
| Runtime | Node.js |
| Build Command | `npm ci --prefix server && npm ci --prefix client --include=dev && npm run build` |
| Start Command | `npm start` |
| Health Check | `/api/health` |

### Environment Variables

Configure these values in the Render dashboard:

| Variable | Description |
|---|---|
| `NODE_ENV` | Set to production. |
| `MONGO_URI` | Private MongoDB Atlas connection string. |
| `JWT_SECRET` | Secure private authentication secret. |
| `CLIENT_URL` | Deployed application URL. |
| `VITE_API_URL` | `/api`, if required by the build configuration. |

### MongoDB Atlas Configuration

1. Create a MongoDB Atlas cluster.
2. Create a dedicated database user.
3. Configure appropriate database permissions.
4. Configure network access for the Render service.
5. Obtain the MongoDB connection string.
6. Add the connection string to Render environment variables.
7. Redeploy and verify the database connection.

### Production Verification

After deployment:

1. Confirm the Render deployment is successful.
2. Open the live application.
3. Verify the backend health endpoint.
4. Register a fictional user.
5. Test login and logout.
6. Create and update medicine entries.
7. Verify database persistence.
8. Create family profiles.
9. Test family and monthly filtering.
10. Verify reminder classification.
11. Test notifications.
12. Verify stock management.
13. Check completion analytics.
14. Test CSV export.
15. Validate Swagger documentation.
16. Run both Postman collections.

The original application was successfully deployed on Render. The latest V2 release requires separate verification of its extended backend routes.

**Live Application:**  
https://meditrack-mern-capstone.onrender.com/login

*Note: A free Render instance may require additional startup time after inactivity.*

---

## 🧪 Testing and Validation

Testing is important to verify application functionality, data integrity, and reliability.

The project uses Postman for REST API testing and automated tests for application logic.

### Testing Types

- Unit testing.
- Functional testing.
- API testing.
- Authentication testing.
- Authorization testing.
- Input validation testing.
- Integration testing.
- User interface testing.
- Regression testing.
- Deployment verification.

### Functional Testing

| Test Case | Expected Result |
|---|---|
| User registration | Account created successfully. |
| Duplicate email | Registration rejected. |
| Valid login | JWT issued. |
| Invalid login | Authentication rejected. |
| Access protected route without token | HTTP 401. |
| Add medicine | Medicine record created. |
| Retrieve medicines | User-specific records returned. |
| Update medicine | Record updated successfully. |
| Mark as Taken | Completion status updated. |
| Delete medicine | Record removed. |
| Invalid medicine ID | Appropriate error response. |
| Access another user's record | Access denied. |
| Reminder classification | Correct display category returned. |
| Add family profile | Family profile created. |
| Select parents | Parent schedules displayed. |
| Select children | Child schedules displayed. |
| Select a month | Relevant monthly records displayed. |
| Create recurring schedule | Multiple scheduled entries created. |
| Refresh notifications | Eligible reminder events displayed. |
| Mark notification as read | Read status updated. |
| Add stock item | Stock record created. |
| Low-stock threshold reached | Low-stock indicator displayed. |
| Download CSV | Selected records exported. |

### Automated Testing

Execute the automated tests using:

```bash
npm test
```

Verify the production build using:

```bash
npm run build
```

### Recorded Automated Test Results

| Test Category | Result |
|---|---|
| Frontend Tests | 18 passed |
| Backend Tests | 13 passed |
| Total Automated Tests | 31 passed |
| Production Build | Successful |

The supplied V2 verification record uses in-memory test models for automated HTTP testing. Live database operation and production deployment verification are separate testing activities.

### Postman API Testing

Two Postman collections are maintained in the repository:

| Collection | Requests | Assertions |
|---|---:|---:|
| MediTrack – She Builds Capstone | 27 | 40 |
| MediTrack V2 – Sample API Checks | 16 | 19 |
| Total | 43 | 59 |

### Original Collection Coverage

- Health endpoint.
- User registration.
- Duplicate registration validation.
- User login.
- Invalid credentials.
- JWT authentication.
- Medicine creation.
- Medicine retrieval.
- Medicine updates.
- Completion status updates.
- Medicine deletion.
- User-specific authorization.

### V2 Collection Coverage

- Family profile management.
- Medicine assignment to family profiles.
- Monthly schedule retrieval.
- Recurring schedules.
- Notification management.
- Inventory creation and deletion.
- Extended API validation.
- OpenAPI specification.

### Postman Execution

1. Open Postman.
2. Import both collections from the `postman/` directory.
3. Select the collection variables.
4. Configure the API base URL.
5. Save the collection.
6. Open the Collection Runner.
7. Execute the requests in their original order.

**Live API base URL:**

```text
https://meditrack-mern-capstone.onrender.com/api
```

**Local API base URL:**

```text
http://localhost:5000/api
```

### Recorded Postman Verification

| Verification | Recorded Result |
|---|---|
| Earlier original local collection | 40/40 passed |
| Latest original live collection | 37/40 passed |
| Latest V2 live collection | 6/19 passed |
| Final acceptance target | 59/59 assertions passing |

Remaining registration data conflicts and missing live V2 routes must be corrected and retested before claiming complete production API verification.

### Defect Identification and Resolution

During the development process, several technical issues were identified and investigated.

| Issue | Resolution or Corrective Approach |
|---|---|
| MongoDB connectivity failure | Reviewed connection strings and network configuration. |
| Authentication failure | Corrected database credentials and configuration. |
| Localhost connectivity issue | Verified running services and port configuration. |
| Dashboard not updating | Improved API refresh and frontend state management. |
| Incorrect reminder statuses | Implemented time-based reminder classification. |
| Swagger endpoint unavailable | Added OpenAPI routes and Swagger integration. |
| Git push rejection | Synchronized local and remote repository changes. |
| Family profile loading failure | Reviewed backend availability and request handling. |
| Duplicate registration assertion failure | Review synthetic test emails and collection variables. |
| V2 HTTP 404 responses | Verify deployment of the latest backend routes. |

This process demonstrates practical debugging, defect identification, corrective implementation, and regression testing.

---

## 🔐 Security Considerations

MediTrack incorporates several application-level security practices:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- User-specific database queries.
- Family profile ownership validation.
- Server-side input validation.
- Environment-based secret management.
- Restricted access to user-owned records.
- Secure handling of database credentials.
- Generic error responses.
- HTTPS communication in the deployed application.
- CSV formula-prefix escaping.

### Authentication and Authorization

Authentication verifies the identity of the user.

Authorization ensures that authenticated users can access only their own medicine, family, notification and inventory records.

### Privacy Considerations

- Users should enter fictional demonstration information only.
- Actual medical records should not be uploaded.
- Passwords are not stored in plaintext.
- Secrets must remain in private environment variables.
- Sensitive configuration files must not be committed to GitHub.

These measures support educational application security but do not constitute formal production security certification.

---

## 📸 Application Screenshots

The application screenshots demonstrate the implemented interface and project functionality.

**[View All Application Screenshots](./screenshots/)**

### Application Demonstration

| Screen | Description |
|---|---|
| Login Page | User authentication interface. |
| Registration Page | Account creation interface. |
| Medicine Dashboard | Schedule summary and management controls. |
| Add Medicine | Creation of fictional medicine schedules. |
| Edit Medicine | Modification of existing schedule entries. |
| Family Dashboard | Family-specific schedule and completion monitoring. |
| My Family | Family profile management. |
| Monthly Filtering | Viewing schedules for a selected time period. |
| Notifications | Reminder event management. |
| Refill and Stock | Sample stock tracking interface. |
| Swagger UI | Interactive REST API documentation. |
| Postman | API testing and assertion results. |

Actual demonstration screenshots are maintained in the `screenshots/` directory.

---

## 🌟 Project Differentiation

The primary objective of MediTrack 2.0 is to provide a centralized, family-oriented medicine scheduling experience.

Rather than focusing only on an individual user's schedule, MediTrack combines multiple organizational features within one platform.

### Key Differentiators

| Capability | MediTrack Approach |
|---|---|
| Family-Centered Management | Manage multiple family profiles from one account. |
| Parent and Child Organization | Separate schedules for Father, Mother and children. |
| Monthly Tracking | Review current and selected month records. |
| Combined Filtering | Combine family selection with date and month filters. |
| Reminder Classification | Dynamically display Upcoming, Due Now, Missed and Taken. |
| Recurring Scheduling | Create daily and weekly schedule entries. |
| Notification History | Review in-application reminder events. |
| Completion Analytics | Monitor recorded family-wise completion percentages. |
| Refill Monitoring | Track manually recorded stock levels. |
| Historical Records | Retain completed entries for future review. |
| CSV Export | Export selected schedule records. |
| API Transparency | Document and test APIs through Swagger and Postman. |

The combination of family management, schedule monitoring, analytics, and stock organization represents the main distinguishing approach of MediTrack.

These features are not claimed to be exclusive to MediTrack.

---

## 🤖 Responsible AI Usage

Artificial Intelligence was used as a development and learning assistant throughout the project lifecycle.

ChatGPT supported:

- Problem identification.
- Project planning.
- System architecture design.
- Frontend development.
- Backend implementation.
- Database modeling.
- Dashboard enhancement.
- Family management implementation.
- Reminder classification.
- API documentation.
- Testing and debugging.
- Deployment troubleshooting.
- Technical documentation.
- Presentation preparation.

AI-generated suggestions were reviewed, adapted, and verified through source code inspection, application testing, and documented results.

### AI Usage Documentation

Detailed prompt sessions, implementation activities, verification evidence, and learning outcomes are available in:

**[Responsible AI Usage Documentation](./docs/05_AI_USAGE.md)**

---

## 🎓 Learning Outcomes

Through the development of MediTrack, I gained practical knowledge and experience in:

### Frontend Development

- React components.
- React Router.
- Responsive UI design.
- Form handling.
- State management.
- API integration.
- Dashboard visualization.

### Backend Development

- Node.js and Express.js.
- REST API architecture.
- Routing and middleware.
- Application controllers.
- Input validation.
- Error handling.

### Database Management

- MongoDB document modeling.
- Mongoose schemas.
- Database references.
- Indexed queries.
- Ownership-based data filtering.

### Authentication and Security

- JWT authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Authentication and authorization.
- Environment variable management.

### Testing and Deployment

- Postman API testing.
- Swagger API documentation.
- Automated testing.
- Debugging.
- Regression testing.
- Git and GitHub.
- Render cloud deployment.
- MongoDB Atlas integration.

### Professional Skills

- Problem-solving.
- Analytical thinking.
- Technical documentation.
- Project presentation.
- Responsible AI-assisted development.
- Continuous learning.

---

## 🔮 Future Enhancements

Potential future enhancements include:

- Mobile application development.
- Progressive Web App support.
- Secure browser push notifications.
- Calendar integration.
- Advanced completion analytics.
- Customizable dashboard reports.
- PDF report generation.
- Multi-language support.
- Advanced accessibility features.
- Dedicated caregiver access permissions.
- Improved inventory history.
- Automated CI/CD pipelines.
- Advanced application monitoring.
- Production-scale security and reliability improvements.

Any future healthcare-related implementation involving real patient information would require appropriate privacy, security, clinical, and regulatory review.

---

## ⚠️ Limitations and Disclaimer

MediTrack is an educational capstone project designed to demonstrate full-stack web development concepts.

### Application Limitations

- The application uses fictional sample information.
- Reminder notifications are not guaranteed when the application is closed.
- Stock quantities are maintained manually.
- Completed entries remain in historical records unless deleted.
- Completion analytics represent user-recorded schedule status.
- The reminder window is an application-defined demonstration rule.
- The application does not calculate treatment requirements.
- Production-scale performance and security have not been formally certified.

### Disclaimer

MediTrack is not a medical device, prescription management system, emergency alert service, or substitute for professional medical advice.

The application must not be used for actual treatment decisions or storage of sensitive patient information.

It is intended solely for educational and demonstration purposes.

---

## 🏁 Conclusion

MediTrack 2.0 demonstrates the successful application of MERN stack development concepts to a practical, family-oriented schedule management problem.

The project combines secure authentication, medicine CRUD operations, family profile management, monthly filtering, recurring schedules, reminder classification, notifications, completion analytics, stock monitoring, and report export.

Through structured development, automated testing, debugging, API documentation, and cloud deployment, MediTrack demonstrates the integration of frontend, backend, database, and software engineering techniques.

The enhanced application reflects continuous learning, problem-solving, user-focused design, and responsible AI-assisted software development.

---

## 👩‍💻 Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science

**Program:** She Builds – Team Everest

**Project:** MediTrack – Smart Family Medicine Reminder & Tracking System

**GitHub:** [abhinayakuchi-source](https://github.com/abhinayakuchi-source)

**Live Application:** [MediTrack](https://meditrack-mern-capstone.onrender.com/login)

---

## 🙏 Acknowledgements

I sincerely thank Team Everest and the She Builds program for providing valuable learning opportunities, mentorship, and guidance throughout the development of this capstone project.

I also acknowledge the trainers, mentors, and learning resources that contributed to my understanding of full-stack development, software testing, deployment, and professional project documentation.

Official technology documentation and responsible AI-assisted learning supported the development, debugging, and continuous improvement of MediTrack.

---

### 💊 MediTrack 2.0

**One Platform. Every Family Member. Organized Schedules.**

Developed with React, Node.js, Express.js and MongoDB.

**She Builds – Team Everest Capstone Project**