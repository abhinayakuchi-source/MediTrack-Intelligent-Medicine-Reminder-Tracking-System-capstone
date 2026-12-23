# MediTrack V3 – Intelligent Medicine Reminder & Tracking System

![Version](https://img.shields.io/badge/Version-3.0-teal)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933)
![Express.js](https://img.shields.io/badge/API-Express.js-black)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248)
![JWT](https://img.shields.io/badge/Authentication-JWT-orange)
![Postman](https://img.shields.io/badge/API_Testing-Postman-FF6C37)
![Swagger](https://img.shields.io/badge/Documentation-Swagger-85EA2D)
![Render](https://img.shields.io/badge/Cloud-Render-635BFF)
![Project](https://img.shields.io/badge/Project-She_Builds_Capstone-purple)

> A full-stack MERN application for organizing fictional medicine schedules, managing family profiles, monitoring schedule completion, generating in-app reminders and tracking refill and inventory information.

**Developed by:** Abhinaya Kuchi  
**Specialization:** B.Tech – Artificial Intelligence and Data Science  
**Program:** She Builds – Team Everest  
**Project Type:** Full-Stack Capstone Project  
**Latest Version:** V3.0  
**Updated:** December 2026  

---

## Live Application and Project Links

| Resource | Link |
|---|---|
| Live Application | [Open MediTrack](https://meditrack-mern-capstone.onrender.com/login) |
| GitHub Repository | [Source Code](https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone) |
| API Health Check | [API Health](https://meditrack-mern-capstone.onrender.com/api/health) |
| Swagger Documentation | [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| OpenAPI Specification | [OpenAPI JSON](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |

The application was deployed successfully on Render in December 2026. Version 3 has been tested locally; availability of the latest version on the hosted application should be confirmed through Render deployment logs.

> The free Render instance may require additional time to respond after a period of inactivity.

---

## Table of Contents

1. Project Overview
2. Abstract
3. Problem Identification
4. Target Users
5. Existing System and Limitations
6. Problem Statement
7. Proposed Solution
8. Project Objectives
9. Version History
10. Application Features
11. Functional Requirements
12. Non-Functional Requirements
13. Technology Stack
14. System Architecture
15. UML and Workflow Diagrams
16. Database Design
17. Business Logic and Algorithms
18. Project Structure
19. Installation and Setup
20. REST API Documentation
21. Authentication and Security
22. Testing and Results
23. Defect Identification and Retesting
24. Cloud Deployment
25. Git and GitHub Workflow
26. Application Screenshots
27. Application Demonstration
28. Project Limitations
29. Future Enhancements
30. Conclusion
31. Developer and Acknowledgements

---

## 1. Project Overview

MediTrack is a full-stack web application developed using the MERN stack as part of the She Builds Capstone Program.

The application provides a centralized digital workspace for organizing sample medicine schedules for individuals and family members.

It allows users to:

- Create and manage medicine schedules.
- Organize schedules for different family members.
- Monitor upcoming, due, missed and completed entries.
- Create recurring medicine schedules.
- Track individual family member completion percentages.
- Monitor scheduled medicine periods.
- View personalized in-app reminder messages.
- Manage sample refill and inventory information.

The application integrates frontend development, backend development, database management, REST APIs, authentication, software testing and cloud deployment.

MediTrack is an educational prototype intended exclusively for fictional sample data. It is not a medical product or a substitute for professional medical advice.

---

## 2. Abstract

Managing multiple medicine schedules can become challenging when individuals and families depend on handwritten notes, manual reminders or separate applications.

MediTrack introduces an integrated web-based approach that combines schedule management, family profile organization, reminder notifications, completion monitoring and sample inventory tracking.

The application uses React for the frontend, Node.js and Express.js for backend services, and MongoDB for persistent data storage.

JWT-based authentication and bcrypt password hashing support account security, while REST APIs enable communication between the frontend and backend.

Swagger provides interactive API documentation, and Postman is used to verify API functionality.

Version 3 enhances the system by introducing individual family member progress reports, recurring schedule completion tracking, scheduled period monitoring and personalized daily notifications.

The project demonstrates the complete software development lifecycle, from problem identification and solution design to implementation, testing and cloud deployment.

---

## 3. Problem Identification

Individuals and families may face difficulties when managing multiple daily schedules.

Common challenges include:

- Forgetting scheduled activities.
- Managing different schedules for multiple family members.
- Difficulty identifying pending and completed entries.
- Lack of centralized schedule history.
- Difficulty monitoring recurring schedule periods.
- Uncertainty about overall schedule completion.
- Lack of organized refill and stock information.
- Dependence on manual records and ordinary alarms.

These challenges demonstrate the need for a structured digital scheduling and tracking system.

---

## 4. Target Users

MediTrack is designed as a demonstration of scheduling workflows for the following user groups:

| Target User | Purpose |
|---|---|
| Individuals | Organize personal schedules and monitor progress |
| Parents | Manage fictional family schedules |
| Authorized family members | Organize multiple family profiles |
| Caregiver use cases | Demonstrate centralized schedule monitoring |
| Students | Learn full-stack application development |
| Developers | Understand REST APIs and MERN architecture |

Only fictional sample information should be entered into the current educational application.

---

## 5. Existing System and Limitations

Traditional scheduling methods include handwritten records, phone alarms, spreadsheets and manual inventory checks.

### Existing System vs Proposed System

| Existing System | MediTrack Proposed System |
|---|---|
| Manual records | Centralized digital records |
| Separate phone alarms | Integrated in-app reminders |
| Individual schedules | Multiple family profiles |
| Manual completion checking | Automated progress calculations |
| Difficult history tracking | Date and month-based filtering |
| Repeated manual entry | Recurring schedule generation |
| Unorganized stock tracking | Refill and inventory module |
| Limited completion information | Individual family progress reports |
| No complete schedule period overview | Recurring series progress tracking |
| Records may be scattered | Centralized MongoDB database |

### Identified Gap

The main gap is the absence of a unified workflow that combines family-based scheduling, completion monitoring, personalized reminders and inventory tracking within one application.

---

## 6. Problem Statement

To design and develop a full-stack web application that enables users to organize fictional medicine schedules, manage multiple family profiles, monitor individual schedule completion, view personalized reminders and maintain sample inventory information through a centralized and authenticated system.

---

## 7. Proposed Solution

MediTrack provides a web-based solution with the following modules:

1. User Authentication
2. Medicine Schedule Management
3. Family Profile Management
4. Dashboard and Status Monitoring
5. Recurring Schedule Management
6. Individual Family Progress Tracking
7. Schedule Period and Completion Tracking
8. Notification Management
9. Refill and Inventory Management
10. API Documentation and Testing
11. Cloud Deployment

All modules work together through a React frontend, Express REST API and MongoDB database.

---

## 8. Project Objectives

- Develop a complete MERN stack application.
- Provide account registration and authentication.
- Implement CRUD operations for medicine records.
- Support multiple family member profiles.
- Organize daily and recurring schedules.
- Display calculated reminder statuses.
- Monitor individual family member progress.
- Track recurring schedule start and end dates.
- Calculate schedule completion percentages.
- Generate family-specific in-app reminder messages.
- Provide refill and stock monitoring functionality.
- Develop documented REST APIs.
- Verify application functionality through testing.
- Deploy the application using cloud platforms.
- Maintain source code using Git and GitHub.

---

## 9. Version History

| Version | Major Features |
|---|---|
| V1.0 | Authentication, medicine CRUD, dashboard, schedule status, JWT security |
| V2.0 | Family profiles, recurring schedules, notifications, inventory, password recovery and enhanced dashboard |
| V3.0 | Individual family progress, date-range reports, recurring schedule completion, schedule period tracking and personalized daily notifications |

Version 3 extends the existing application without removing its previous core features.

---

## 10. Application Features

### 10.1 User Authentication

- User registration.
- User login and logout.
- Email and password validation.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.
- Account-specific data access.
- Password recovery and reset support when the email service is configured.

### 10.2 Interactive Dashboard

The dashboard provides a centralized overview of medicine schedules.

Features include:

- Total scheduled entries.
- Completed entries.
- Remaining entries.
- Completion percentage.
- Upcoming entries.
- Due Now entries.
- Missed entries.
- Taken entries.
- Family member selection.
- Date and month filters.
- Individual family progress overview.

### 10.3 Medicine Management

Users can:

- Add medicine schedules.
- View existing schedules.
- Edit schedule details.
- Delete schedules.
- Mark schedules as Taken.
- Filter schedules by date or month.
- Assign schedules to family profiles.
- Add optional notes.

Each newly created schedule starts with a Pending status.

### 10.4 Family Profile Management

Users can create and manage multiple fictional family profiles.

Supported workflows include:

- Default personal profile.
- Father profile.
- Mother profile.
- Child and other supported relationship profiles.
- Profile creation.
- Profile editing.
- Profile archiving and restoration.
- Individual schedule filtering.

Archived profiles preserve recorded history while preventing new reminder activity for that profile.

### 10.5 Recurring Medicine Schedules

Recurring schedules reduce repeated manual entry.

Features include:

- Daily recurrence.
- Weekly recurrence.
- Schedule start date.
- Schedule end date.
- Automatic generation of individual entries.
- Recurring periods of up to 90 calendar days.
- Family member assignment.

Each generated entry can be tracked independently.

### 10.6 Individual Family Member Progress – New in V3

Version 3 introduces a separate progress overview for each family member.

Each profile can display:

- Total scheduled entries.
- Taken entries.
- Pending or outstanding entries.
- Upcoming entries.
- Due entries.
- Missed entries.
- Completion percentage.
- Completion status.

Example:

| Family Member | Scheduled | Taken | Remaining | Completion |
|---|---:|---:|---:|---:|
| Myself | 5 | 5 | 0 | 100% |
| Mother | 7 | 3 | 4 | 42% |
| Father | 10 | 6 | 4 | 60% |

The values above are fictional demonstration examples.

### 10.7 Dedicated Progress Page – New in V3

The Progress page provides detailed schedule monitoring.

Users can:

- Select an individual family member.
- Choose a date range.
- Review historical schedules.
- View medicine-wise progress.
- Monitor completed and outstanding entries.
- Compare schedule completion across selected periods.
- Review recurring schedule progress.

### 10.8 Schedule Period and Completion Tracking – New in V3

MediTrack V3 supports tracking recurring schedules across their planned time periods.

The progress overview includes:

- Medicine name.
- Family member.
- Original start date.
- Original end date.
- Planned schedule period.
- Total planned occurrences.
- Recorded Taken occurrences.
- Outstanding occurrences.
- Completion percentage.
- Schedule status.

Example:

| Field | Sample Value |
|---|---|
| Medicine | Sample Medicine A |
| Family Member | Mother |
| Start Date | December 23, 2026 |
| End Date | December 29, 2026 |
| Schedule Period | 7 days |
| Recurrence | Daily |
| Planned Entries | 7 |
| Taken Entries | 2 |
| Outstanding Entries | 5 |
| Completion | 28% |
| Status | In Progress |

Possible recurring schedule statuses include:

- Not Started
- In Progress
- Completed
- Ended - Incomplete

Reaching the scheduled end date does not automatically mark the schedule as Completed.

Completion is based on the recorded status of all planned occurrences.

Earlier schedules created without V3 recurring-series metadata remain available through date-range and medicine-wise reporting.

### 10.9 Personalized Family Notifications – New in V3

The notification module provides daily schedule summaries for individual family members.

Illustrative notification messages:

- Mother: Sample Medicine A is scheduled for today.
- Father: Sample Medicine B is due now.
- Myself: All scheduled entries for today are marked as Taken.
- Mother: A scheduled entry was not marked as Taken within the reminder window.

Features include:

- Family-specific daily reminders.
- Upcoming schedule information.
- Due Now notifications.
- Missed schedule information.
- Daily completion messages.
- Notification history.
- Read status management.
- Family-based notification filtering.

Daily summaries are generated from schedule information within the application.

These summaries are in-app features and should not be confused with background mobile push notifications or guaranteed email delivery.

### 10.10 Refill and Inventory Management

The inventory module supports:

- Adding sample stock items.
- Assigning stock items to family members.
- Recording remaining units.
- Setting low-stock thresholds.
- Identifying low-stock items.
- Manually updating stock after refilling.
- Editing existing stock information.
- Deleting stock records.

Example:

| Stock Item | Remaining Units | Threshold | Status |
|---|---:|---:|---|
| Sample A | 20 | 5 | Available |
| Sample B | 3 | 5 | Low Stock |

Stock quantities are maintained manually. Marking a schedule as Taken does not automatically deduct inventory.

---

## 11. Functional Requirements

| ID | Requirement |
|---|---|
| FR01 | User registration and login |
| FR02 | JWT-based authentication |
| FR03 | Add, view, edit and delete medicine schedules |
| FR04 | Mark schedules as Taken |
| FR05 | Display reminder statuses |
| FR06 | Filter schedules by date and month |
| FR07 | Create and manage family profiles |
| FR08 | Assign schedules to individual family members |
| FR09 | Generate recurring schedules |
| FR10 | Calculate individual completion percentages |
| FR11 | Track medicine-wise progress |
| FR12 | Monitor recurring schedule periods |
| FR13 | Identify completed and incomplete schedules |
| FR14 | Generate family-specific daily notifications |
| FR15 | Display notification history |
| FR16 | Manage inventory and refill information |
| FR17 | Identify low-stock items |
| FR18 | Support password recovery |
| FR19 | Provide REST API documentation |
| FR20 | Support cloud-hosted access |

---

## 12. Non-Functional Requirements

| Requirement | Description |
|---|---|
| Security | Authentication, password hashing and account-level data isolation |
| Usability | Clear navigation and readable dashboard |
| Performance | Efficient API responses and database queries |
| Reliability | Input validation and structured error handling |
| Maintainability | Modular frontend and backend architecture |
| Scalability | Extensible application and database design |
| Compatibility | Browser-based application access |
| Availability | Cloud-hosted access through Render |
| Accessibility | Clear labels, readable typography and understandable status indicators |
| Data Privacy | Fictional data usage and protected account information |
| Testability | Automated tests, Postman collections and Swagger documentation |

These requirements represent the project's design objectives and are not a certification of production readiness.

---

## 13. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application programming |
| JSX | React component development |
| HTML5 | Interface structure |
| CSS3 | User interface styling |
| React Router | Client-side navigation |
| Vite | Frontend development and production builds |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | NoSQL database |
| MongoDB Atlas | Cloud database hosting |
| Mongoose | Database schema and model management |
| JWT | User authentication |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin request configuration |
| Swagger / OpenAPI | API documentation |
| Postman | API testing |
| Node.js Test Runner | Automated testing |
| Git | Version control |
| GitHub | Source code management |
| Render | Cloud application deployment |
| Visual Studio Code | Development environment |
| npm | Dependency management |
| Brevo | Optional email service integration |

---

## 14. System Architecture

MediTrack follows a three-tier architecture.

### Presentation Layer

The React frontend provides the user interface, dashboard, forms, progress reports and notification views.

### Application Layer

The Node.js and Express.js backend processes:

- API requests.
- User authentication.
- Authorization.
- Input validation.
- Business logic.
- Database operations.
- Reminder event generation.

### Data Layer

MongoDB stores:

- User accounts.
- Medicine schedules.
- Family profiles.
- Notification records.
- Inventory records.

### Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F -->|HTTPS REST API Requests| B[Node.js and Express.js]
    B --> A[Authentication and Validation]
    A --> C[Routes and Controllers]
    C --> M[Mongoose Models]
    M <-->|Read and Write| D[(MongoDB Atlas)]
    C --> N[Reminder Event Logic]
    D --> C
    C -->|JSON Response| F
    F --> P[Dashboard and Progress Reports]
    F --> Q[Family Notifications]
    R[Render Cloud Hosting] --- F
    R --- B
```

The production frontend and backend are served through the hosted application on Render.

MongoDB Atlas provides persistent cloud database storage.

---

## 15. UML and Workflow Diagrams

### 15.1 User Use Case Diagram

```mermaid
flowchart LR
    U((User))
    U --> A[Register and Login]
    U --> B[Manage Medicine Schedules]
    U --> C[Manage Family Profiles]
    U --> D[View Dashboard]
    U --> E[Track Completion]
    U --> F[View Notifications]
    U --> G[Manage Inventory]
    U --> H[Create Recurring Schedules]
    U --> I[View Schedule Period]
```

### 15.2 Application Activity Diagram

```mermaid
flowchart TD
    A[Start] --> B[Register or Login]
    B --> C{Authentication Successful?}
    C -->|No| D[Display Error]
    D --> B
    C -->|Yes| E[Open Dashboard]
    E --> F[Select Family Member]
    F --> G[Create or View Schedule]
    G --> H[Review Schedule Status]
    H --> I[Mark Entry as Taken]
    I --> J[Update Completion Percentage]
    J --> K[View Progress Report]
    K --> L[Review Notifications]
    L --> M[Logout]
    M --> N[End]
```

### 15.3 Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant React
    participant API as Express API
    participant DB as MongoDB Atlas

    User->>React: Enter login details
    React->>API: POST /api/auth/login
    API->>DB: Find user account
    DB-->>API: User record
    API-->>React: JWT and user information
    User->>React: Add medicine schedule
    React->>API: POST /api/medicines with JWT
    API->>API: Validate request and ownership
    API->>DB: Save medicine record
    DB-->>API: Created record
    API-->>React: HTTP 201 response
    React-->>User: Updated dashboard
```

---

## 16. Database Design

### Database Details

| Property | Description |
|---|---|
| Database | MongoDB |
| Database Name | meditrack |
| Cloud Platform | MongoDB Atlas |
| Cluster | MediTrackCluster |
| Cloud Provider | AWS |
| Region | Mumbai, ap-south-1 |
| Deployment Type | Replica Set |
| Data Model | Document-oriented NoSQL |
| ODM | Mongoose |

### 16.1 User Model

Stores registered account information.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| name | String | User name |
| email | String | Unique email address |
| password | String | Hashed password |
| authVersion | Number | Authentication version |

### 16.2 Medicine Model

Stores individual medicine schedule records.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Medicine record identifier |
| user | ObjectId | Account owner |
| medicineName | String | Sample medicine name |
| dosage | String | Fictional dosage description |
| date | Date | Scheduled date |
| time | String | Scheduled time |
| notes | String | Optional notes |
| status | String | Pending or Taken |
| familyMemberId | ObjectId | Associated family profile |
| emailReminder | Boolean | Email reminder preference |

### V3 Recurring Series Metadata

| Field | Type | Description |
|---|---|---|
| seriesId | ObjectId | Shared recurring series identifier |
| seriesStart | String | Original series start date |
| seriesEnd | String | Original series end date |
| seriesTotal | Number | Original planned entry count |
| seriesFrequency | String | Daily or weekly recurrence |

The recurring series metadata allows the application to calculate progress across the complete planned schedule.

### 16.3 Family Member Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Family profile identifier |
| user | ObjectId | Account owner |
| name | String | Sample profile name |
| relationship | String | Family relationship |
| archived | Boolean | Profile archive status |

### 16.4 Notification Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Notification identifier |
| user | ObjectId | Account owner |
| medicine | ObjectId | Related medicine record |
| scheduleKey | String | Scheduled event identifier |
| event | String | Reminder event type |
| read | Boolean | Read or unread status |
| emailStatus | String | Email processing status |

### 16.5 Inventory Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Inventory identifier |
| user | ObjectId | Account owner |
| familyMemberId | ObjectId | Associated family profile |
| name | String | Sample stock item |
| remaining | Number | Remaining stock units |
| threshold | Number | Low-stock threshold |

A null familyMemberId represents the default personal profile.

### 16.6 Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns
    USER ||--o{ FAMILY_MEMBER : manages
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ INVENTORY : maintains
    FAMILY_MEMBER o|--o{ MEDICINE : groups
    FAMILY_MEMBER o|--o{ INVENTORY : groups
    MEDICINE ||--o{ NOTIFICATION : generates
```

### 16.7 Database Security and Validation

- Passwords are stored as hashes.
- Email uniqueness is enforced.
- Records are associated with authenticated owners.
- Object identifiers and input fields are validated.
- Required fields are checked before saving.
- User-scoped database queries support data isolation.
- Database credentials are maintained using environment variables.
- Notification event identifiers support duplicate prevention.

---

## 17. Business Logic and Algorithms

### 17.1 Reminder Status Classification

The application determines the displayed reminder status from the scheduled date, time and recorded Taken status.

```text
IF entry is marked Taken:
    Status = Taken

ELSE IF scheduled time is in the future:
    Status = Upcoming

ELSE IF elapsed time is less than 15 minutes:
    Status = Due Now

ELSE:
    Status = Missed
```

This reminder window is a demonstration rule and does not represent medical guidance.

### 17.2 Completion Percentage Calculation

```text
Completion Percentage =
    Floor((Taken Entries / Total Entries) × 100)
```

Example:

```text
Total Entries = 7
Taken Entries = 2

Completion = Floor((2 / 7) × 100)
Completion = 28%
```

When no entries exist, the application distinguishes an empty schedule from a completed schedule.

### 17.3 Individual Family Progress Algorithm

```text
1. Retrieve authenticated user's medicine records.
2. Group records according to family member.
3. Apply the selected date range.
4. Count total scheduled entries.
5. Count entries marked as Taken.
6. Calculate remaining entries.
7. Calculate completion percentage.
8. Display the individual progress report.
```

### 17.4 Recurring Schedule Completion Algorithm

```text
1. Group medicine entries using seriesId.
2. Retrieve original planned entry count.
3. Retrieve original start and end dates.
4. Count recorded Taken occurrences.
5. Calculate outstanding occurrences.
6. Calculate completion percentage.
7. Determine the current series status.
```

A series is marked Completed only when all expected occurrences are recorded as Taken.

Missing or removed occurrences are not counted as completed.

### 17.5 Schedule Period Calculation

```text
Schedule Period =
    Difference between End Date and Start Date + 1
```

For example:

```text
Start Date: December 23
End Date: December 29

Schedule Period: 7 calendar days
```

The number of planned occurrences depends on the recurrence frequency.

### 17.6 Low-Stock Detection

```text
IF Remaining Units <= Low-Stock Threshold:
    Status = Low Stock

ELSE:
    Status = Available
```

### 17.7 Family Notification Logic

```text
1. Retrieve today's schedule entries.
2. Group entries by family member.
3. Identify Upcoming, Due Now and Missed entries.
4. Generate personalized in-app summaries.
5. If all scheduled entries are Taken:
       Display daily completion message.
6. Repeat for each applicable family profile.
```

MediTrack uses deterministic rule-based logic, rather than machine learning or clinical decision-making algorithms.

---

## 18. Project Structure

The project follows a modular client-server structure.

```text
MediTrack-Capstone/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   └── FamilyProgress.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MedicineForm.jsx
│   │   │   ├── ProgressPage.jsx
│   │   │   ├── NotificationPage.jsx
│   │   │   └── v2.css
│   │   │
│   │   ├── utils/
│   │   │   ├── progress.js
│   │   │   └── progress.test.js
│   │   │
│   │   └── App.jsx
│   │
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
│   │   ├── openapi.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   └── v3.test.js
│   │
│   ├── .env
│   └── package.json
│
├── postman/
├── README.md
├── START_HERE_V3.md
├── .gitignore
└── package.json
```

This is an overview of the principal directories and selected implementation files.

### Frontend Development

The frontend uses React components and pages to implement:

- Authentication screens.
- Dashboard.
- Add and edit medicine forms.
- Family profile management.
- Notification management.
- Refill and inventory management.
- Individual family progress.
- Recurring schedule completion reports.

### Backend Development

The backend uses Express.js to implement:

- REST API routes.
- Authentication middleware.
- Request validation.
- Business logic controllers.
- MongoDB models.
- Error handling.
- Reminder event generation.

### Frontend and Backend Integration

The React frontend communicates with the Express backend through HTTP requests and JSON responses.

Protected requests include the JWT in the Authorization header.

The frontend calculates progress reports using the authenticated user's available schedule records.

---

## 19. Installation and Local Setup

### Prerequisites

Install the following:

- Node.js 22 or compatible version.
- npm.
- Git.
- Visual Studio Code.
- MongoDB Atlas or MongoDB Community Server.

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone.git
```

### Step 2: Open the Project Directory

```bash
cd MediTrack-Intelligent-Medicine-Reminder-Tracking-System-capstone
```

### Step 3: Install Dependencies

```bash
npm run install:all
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server directory.

Example local configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meditrack
JWT_SECRET=REPLACE_WITH_A_PRIVATE_RANDOM_SECRET
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace the local MongoDB URI with the private Atlas connection string.

Use a strong randomly generated JWT secret.

Never upload the actual `.env` file or database credentials to GitHub.

The optional email service requires additional private environment variables and its own configuration.

### Step 5: Run Backend

Open a terminal in the project root.

```bash
npm run dev --prefix server
```

### Step 6: Run Frontend

Open another terminal.

```bash
npm run dev --prefix client
```

### Step 7: Access the Application

| Service | Default Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |
| Swagger | http://localhost:5000/api-docs/ |

Use the actual server port configured in your local environment if it differs.

### Step 8: Execute Automated Tests

```bash
npm test
```

### Step 9: Build Production Application

```bash
npm run build
```

### Step 10: Start Production Application

```bash
npm start
```

---

## 20. REST API Documentation

### Hosted Base URL

```text
https://meditrack-mern-capstone.onrender.com/api
```

### 20.1 Health API

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Check API availability |

Example response:

```json
{
  "status": "ok"
}
```

### 20.2 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register user |
| POST | /auth/login | Authenticate user |
| POST | /auth/forgot-password | Request password reset |
| POST | /auth/reset-password | Reset password using valid token |

### 20.3 Medicine APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /medicines | Retrieve owned medicine records |
| POST | /medicines | Create medicine schedule |
| GET | /medicines/{id} | Retrieve individual record |
| PUT | /medicines/{id} | Update medicine schedule |
| DELETE | /medicines/{id} | Delete medicine schedule |
| PATCH | /medicines/{id}/taken | Mark schedule as Taken |
| POST | /medicines/series | Create recurring schedule |

### 20.4 Family Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /family | Retrieve family profiles |
| POST | /family | Create family profile |
| PUT | /family/{id} | Update family profile |
| PATCH | /family/{id}/archive | Archive or restore profile |

### 20.5 Notification APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /notifications | Retrieve notification history |
| POST | /notifications/refresh | Generate current reminder events |
| PATCH | /notifications/{id}/read | Mark notification as read |

### 20.6 Inventory APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /inventory | Retrieve inventory records |
| POST | /inventory | Create stock item |
| PUT | /inventory/{id} | Update stock item |
| DELETE | /inventory/{id} | Delete stock item |

### 20.7 API Specification

| Method | Endpoint | Description |
|---|---|---|
| GET | /openapi.json | Retrieve OpenAPI specification |

### Example Medicine Request

```json
{
  "medicineName": "Sample Medicine A",
  "dosage": "1 demo unit",
  "date": "2026-12-23",
  "time": "10:00",
  "notes": "Fictional reminder",
  "familyMemberId": null
}
```

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 202 | Request accepted |
| 204 | Successful deletion |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Forbidden access |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

### Swagger Documentation

Swagger UI provides:

- Interactive API documentation.
- Organized endpoint categories.
- Request and response details.
- Authentication support.
- API schema information.
- Endpoint testing capabilities.

[Open Swagger Documentation](https://meditrack-mern-capstone.onrender.com/api-docs/)

---

## 21. Authentication and Security

### JWT Authentication Workflow

1. User registers an account.
2. Password is hashed using bcrypt.
3. Account information is stored in MongoDB.
4. User logs in.
5. Backend validates the credentials.
6. Backend generates a JWT.
7. Frontend includes the token in protected API requests.
8. Authentication middleware validates the token.
9. Backend retrieves only records owned by the authenticated account.

### Authorization Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Security Features

- bcrypt password hashing.
- JWT authentication.
- Protected backend routes.
- User-level data isolation.
- Input validation.
- Invalid token rejection.
- Duplicate email detection.
- Hidden password fields in authentication responses.
- Private environment variables.
- Password reset token expiration and validation.

The application should not store real medical or sensitive personal information.

---

## 22. Testing and Results

The application has been tested using automated tests, Postman API collections and manual application verification.

### 22.1 Testing Process

1. Understand functional requirements.
2. Identify test scenarios.
3. Prepare positive and negative test cases.
4. Execute test cases.
5. Compare expected and actual outcomes.
6. Identify defects.
7. Correct defects.
8. Execute regression tests.
9. Document test results.

### 22.2 Representative Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | API health check | HTTP 200 |
| TC02 | Valid registration | Account created |
| TC03 | Duplicate registration | HTTP 409 |
| TC04 | Invalid registration | HTTP 400 |
| TC05 | Valid login | JWT generated |
| TC06 | Incorrect password | Authentication rejected |
| TC07 | Request without token | HTTP 401 |
| TC08 | Create valid medicine | HTTP 201 |
| TC09 | Invalid medicine input | HTTP 400 |
| TC10 | Retrieve medicine records | Owned records returned |
| TC11 | Edit medicine record | Record updated |
| TC12 | Mark medicine as Taken | Status updated |
| TC13 | Delete medicine | HTTP 204 |
| TC14 | Access deleted medicine | HTTP 404 |
| TC15 | Access another user's record | Access denied |
| TC16 | Create family profile | Profile created |
| TC17 | Create recurring schedule | Entries generated |
| TC18 | Filter by month and family | Matching entries returned |
| TC19 | Add inventory item | Stock item created |
| TC20 | Low-stock detection | Low-stock status displayed |
| TC21 | Refresh notifications | Reminder events generated |
| TC22 | Invalid password reset link | HTTP 400 |
| TC23 | Individual family progress | Correct percentage displayed |
| TC24 | All entries marked Taken | 100% completion displayed |
| TC25 | Recurring series partially completed | In Progress displayed |
| TC26 | Ended series with pending entries | Ended - Incomplete displayed |
| TC27 | Family-specific daily notifications | Correct profile summary displayed |
| TC28 | Empty schedule | No entries state displayed |

### 22.3 Postman API Testing Results

The following results were recorded against the deployed V2 application.

| Test Collection | Assertions | Passed | Failed |
|---|---:|---:|---:|
| MediTrack Core API Collection | 40 | 40 | 0 |
| MediTrack V2 Sample API Collection | 19 | 19 | 0 |
| **Total** | **59** | **59** | **0** |

**Recorded V2 API test pass rate: 100%.**

### 22.4 V3 Local Automated Testing

| Metric | Result |
|---|---:|
| Tests executed | 14 |
| Tests passed | 14 |
| Tests failed | 0 |
| Tests skipped | 0 |
| Pass rate | 100% |

The local test execution completed successfully.

A Mongoose deprecation warning was observed, but it did not cause the tests to fail.

### 22.5 V3 Manual Application Verification

The following updated features were checked locally:

- Individual family member progress.
- Dedicated Progress page.
- Date-range filtering.
- Recurring schedule completion.
- Personalized family notifications.
- Existing dashboard and medicine management workflows.

The project developer confirmed that the updated features were working locally.

The V2 hosted API results and V3 local results represent separate test executions. A new hosted regression test should be recorded after confirming the V3 deployment.

---

## 23. Defect Identification and Retesting

| Defect | Cause or Observation | Resolution |
|---|---|---|
| MongoDB connection failure | Database configuration or network access issue | Verified connection configuration and Atlas access |
| Incorrect API URL | Localhost and deployed URLs were mixed | Updated requests to use the hosted base URL |
| Registration conflict | Existing email reused during testing | Used unique fictional test emails |
| Duplicate registration test mismatch | Inconsistent test data between requests | Reused the correct registration variable |
| Initial Postman test failures | Three assertions failed | Corrected test setup and reran collection |
| Mongoose deprecation warning | Deprecated validation method | Tests passed; future maintenance improvement identified |

### Regression Testing

The original API collection initially showed:

```text
Total Assertions: 40
Passed: 37
Failed: 3
```

After correcting the test configuration:

```text
Total Assertions: 40
Passed: 40
Failed: 0
```

The additional V2 API collection also passed all 19 assertions.

---

## 24. Cloud Deployment

MediTrack uses Render for cloud application hosting and MongoDB Atlas for cloud database storage.

### Deployment Architecture

```mermaid
flowchart TD
    U[User Browser] -->|HTTPS| R[Render Web Service]
    R --> F[React Production Build]
    R --> B[Node.js Express Backend]
    B -->|Authenticated DB Connection| M[(MongoDB Atlas)]
    G[GitHub Repository] -->|Deployment Source| R
```

### Render Configuration

| Configuration | Value |
|---|---|
| Hosting Platform | Render |
| Service Type | Web Service |
| Runtime | Node.js |
| Source Branch | main |
| Build Command | npm run install:all && npm run build |
| Start Command | npm start |
| Health Check Path | /api/health |
| Environment | Production |
| Cloud Database | MongoDB Atlas |

### Deployment Environment Variables

```env
NODE_ENV=production
MONGO_URI=YOUR_PRIVATE_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET
CLIENT_URL=https://meditrack-mern-capstone.onrender.com
```

Actual secret values must be configured privately in Render.

### Deployment Process

1. Develop and verify the application locally.
2. Commit source code using Git.
3. Push changes to GitHub.
4. Merge the verified feature branch into main.
5. Maintain existing MongoDB Atlas configuration.
6. Deploy the latest commit through Render.
7. Verify production build logs.
8. Confirm successful deployment.
9. Verify the API health endpoint.
10. Test the hosted frontend and updated features.

### Deployment Status

- Previous application deployment: Successful.
- MongoDB Atlas configuration: Established.
- V3 local development: Completed.
- V3 local testing: Successful.
- V3 hosted deployment: Requires latest deployment confirmation.

### Live Application

https://meditrack-mern-capstone.onrender.com/login

---

## 25. Git and GitHub Workflow

Git is used for version control, while GitHub is used to maintain the remote repository.

### Development Workflow

```mermaid
flowchart LR
    A[Local Development] --> B[Feature Branch]
    B --> C[Testing]
    C --> D[Git Commit]
    D --> E[GitHub Push]
    E --> F[Pull Request]
    F --> G[Merge into Main]
    G --> H[Render Deployment]
    H --> I[Production Verification]
```

### V3 Feature Branch

```text
feature/meditrack-v3-completion
```

### Example Git Commands

```bash
git status
git add .
git commit -m "Add MediTrack V3 family completion and notifications"
git push origin feature/meditrack-v3-completion
```

Before staging files, review changes and ensure that private configuration files and credentials are excluded.

A pull request is created to review and merge the V3 updates into the main branch.

### Version Control Benefits

- Change tracking.
- Organized feature development.
- Source code history.
- Pull request-based updates.
- Maintainability.
- Cloud deployment integration.
- Regression testing before releases.

---

## 26. Application Screenshots

The following screenshots document application functionality and technical implementation.

### Application Interface

1. Login Page
2. Registration Page
3. Family Medicine Dashboard
4. Add Medicine Page
5. Edit Medicine Page
6. Family Profile Management
7. Recurring Medicine Schedule
8. Notifications Page
9. Refill and Inventory Management

### V3 Updated Features

10. Individual Family Member Progress Dashboard
11. Dedicated Progress Page
12. Medicine-wise Completion Report
13. Recurring Schedule Period and Completion
14. Individual Family Member Notifications
15. Completed Schedule Status

### Technical Implementation

16. Swagger API Documentation
17. Postman Core API Testing Results
18. Postman V2 API Testing Results
19. V3 Automated Test Results
20. MongoDB Atlas Cluster
21. MongoDB Database Access Configuration
22. Render Successful Deployment
23. GitHub Pull Request

Screenshots can be added to a dedicated screenshots directory and embedded using their actual repository file names.

Before sharing screenshots publicly, remove authentication tokens, database credentials, private IP addresses and sensitive account information.

---

## 27. Application Demonstration

### Demonstration Workflow

1. Open the deployed MediTrack application.
2. Register using fictional sample account details.
3. Log in to the application.
4. View the main dashboard.
5. Create sample Mother and Father profiles.
6. Select a family member.
7. Add a fictional medicine schedule.
8. Create a recurring schedule with a defined date range.
9. View upcoming and due entries.
10. Mark an entry as Taken.
11. Review the updated completion percentage.
12. Navigate to the Progress page.
13. Select the required family member and date range.
14. Review medicine-wise and recurring series progress.
15. View personalized daily notifications.
16. Add a sample inventory item.
17. Demonstrate low-stock detection.
18. Manually update stock after a sample refill.
19. Verify the API through Swagger and Postman.
20. Log out of the application.

---

## 28. Project Limitations

- The application is an educational capstone prototype.
- Only fictional sample data should be used.
- It does not recommend medicines or dosages.
- It does not provide medical diagnosis or treatment decisions.
- Recorded completion does not confirm that a medical treatment is complete.
- In-app reminders depend on application activity and available schedule information.
- Email delivery requires additional configuration.
- Background mobile push notifications are not implemented.
- Inventory quantities are updated manually.
- Older recurring records without V3 metadata have limited original-series tracking.
- Free cloud hosting may experience cold-start delays.
- Production-grade security, availability and accessibility have not been independently certified.

---

## 29. Future Enhancements

Potential future improvements include:

- Progressive Web App support.
- Mobile application development.
- Consent-based push notifications.
- Enhanced notification preferences.
- Downloadable progress reports.
- Advanced visual analytics.
- Calendar integration.
- Improved accessibility.
- Multi-language support.
- Database backup and recovery improvements.
- Extended automated test coverage.
- Application performance monitoring.
- Continuous integration and deployment automation.
- Improved pagination and database aggregation.
- Stronger production security controls.

These features are proposed enhancements and are not represented as completed functionality.

---

## 30. Conclusion

MediTrack demonstrates the successful design and development of a full-stack MERN application for organizing fictional medicine schedules and family-based tracking workflows.

The project integrates:

- Frontend development using React.
- Backend development using Node.js and Express.js.
- Database management using MongoDB Atlas.
- Authentication using JWT and bcrypt.
- REST API development.
- Swagger API documentation.
- Postman API testing.
- Automated software testing.
- Git and GitHub version control.
- Render cloud deployment.

Version 3 further enhances the application through individual family member completion reports, recurring schedule period tracking and personalized daily notifications.

The project demonstrates practical knowledge of the complete software development lifecycle, including problem identification, solution design, development, testing, deployment and documentation.

MediTrack provides a strong academic foundation for understanding full-stack software engineering and developing structured digital applications.

---

## 31. Developer and Acknowledgements

### Developed with dedication by

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science

Full-Stack MERN Capstone Project

### Technical Skills Demonstrated

- Full-Stack Web Development
- React.js
- JavaScript
- Node.js
- Express.js
- MongoDB
- MongoDB Atlas
- Database Modeling
- REST API Development
- Authentication and Authorization
- API Testing
- Software Testing
- Git and GitHub
- Cloud Deployment
- Technical Documentation
- Problem Solving

### Acknowledgements

Special thanks to the She Builds initiative by Team Everest for providing an opportunity to develop practical technical skills and complete this capstone project.

The project was developed as part of an academic learning experience, with assistance from educational resources, technical documentation and AI-assisted development tools.

---

## Disclaimer

MediTrack is an educational demonstration project intended for fictional sample scheduling and inventory data.

It is not a medical device, healthcare service or clinically validated reminder system.

Do not enter actual medical records, personal health information or sensitive information.

Schedule completion represents only the recorded status of sample entries and must not be interpreted as evidence of completed medical treatment.

---

**MediTrack | Intelligent Medicine Reminder & Tracking System**

**Developed by Abhinaya Kuchi | She Builds Capstone Project | 2026**
