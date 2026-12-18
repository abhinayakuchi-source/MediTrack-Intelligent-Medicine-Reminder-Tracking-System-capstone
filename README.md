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
- Medicine status uses defined valu