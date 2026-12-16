# 💊 MediTrack – Medicine Reminder & Tracking System

**MERN Stack Capstone Project | She Builds – Team Everest**

MediTrack is a full-stack medicine reminder and tracking web application developed using the MERN stack. It helps users organize medicine schedules, track reminder statuses, and monitor daily progress through a personalized dashboard.

The application combines a responsive React frontend, RESTful APIs built with Node.js and Express.js, MongoDB database integration, JWT-based authentication, and a time-based reminder classification algorithm.

**Developed by:** Abhinaya Kuchi  
**Project Type:** Individual Academic Capstone Project  
**Program:** She Builds – Team Everest  
**Domain:** Full-Stack Web Development

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [Key Features](#-key-features)
5. [Technology Stack](#-technology-stack)
6. [System Architecture](#-system-architecture)
7. [Database Design](#-database-design)
8. [Reminder Classification Algorithm](#-reminder-classification-algorithm)
9. [REST API Documentation](#-rest-api-documentation)
10. [Project Structure](#-project-structure)
11. [Installation and Setup](#-installation-and-setup)
12. [Deployment](#-deployment)
13. [Testing and Validation](#-testing-and-validation)
14. [Security Considerations](#-security-considerations)
15. [Future Enhancements](#-future-enhancements)
16. [Limitations and Disclaimer](#-limitations-and-disclaimer)
17. [Author](#-author)

---

## 🚀 Project Overview

MediTrack provides a centralized platform for managing personal medicine schedules.

Users can register, securely log in, add medicine details, update schedules, mark medicines as taken, and monitor reminder statuses through an interactive dashboard.

The application classifies scheduled entries into four display categories:

- **Upcoming** – Scheduled time has not arrived.
- **Due Now** – Scheduled time has arrived and is within the configured reminder window.
- **Missed** – The reminder window has elapsed without completion.
- **Taken** – The user has marked the medicine as completed.

The application uses MongoDB Atlas for persistent storage and Render for cloud deployment.

### Project Links

| Resource | Link |
|---|---|
| Live Application | [MediTrack – Open Application](https://meditrack-mern-capstone.onrender.com/login) |
| GitHub Repository | [View Source Code](https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone) |
| Backend Health Check | [API Health Endpoint](https://meditrack-mern-capstone.onrender.com/api/health) |
| REST API Base URL | `https://meditrack-mern-capstone.onrender.com/api` |
| API Documentation | [Swagger UI](https://meditrack-mern-capstone.onrender.com/api-docs/) |
| OpenAPI Specification | [OpenAPI JSON](https://meditrack-mern-capstone.onrender.com/api/openapi.json) |

**Deployment:** Render  
**Database Hosting:** MongoDB Atlas

*Note: Swagger/OpenAPI links depend on the documentation add-on being deployed. Verify the endpoints against the latest production deployment.*

---

## 🎯 Problem Statement

Managing multiple medicine schedules manually can make it difficult to remember planned times, distinguish pending and completed entries, and monitor daily progress.

MediTrack addresses this organizational challenge by providing a centralized medicine-tracking platform with:

- Secure user authentication.
- Individual medicine schedule management.
- Automated reminder status classification.
- Daily progress monitoring.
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
- Create an interactive and responsive dashboard.
- Implement server-side validation and error handling.
- Test API functionality using Postman.
- Document API endpoints using OpenAPI and Swagger.
- Deploy the application using Render.
- Apply Git and GitHub for version control.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| User Registration | Allows users to create individual accounts. |
| Secure Authentication | JWT-based authentication with password hashing. |
| Protected Dashboard | Restricts medicine management to authenticated users. |
| Add Medicine | Create medicine entries with name, dosage, date and time. |
| View Medicines | Display individual medicine schedules. |
| Update Medicine | Modify existing medicine information. |
| Delete Medicine | Remove unwanted medicine records. |
| Mark as Taken | Update a medicine's completion status. |
| Reminder Classification | Automatically classify reminders based on scheduled time. |
| Dashboard Analytics | Display summary counts and completion progress. |
| Search and Filtering | Search and filter medicine records. |
| Date-Based Filtering | View today's schedules or records from other dates. |
| Responsive UI | Supports desktop and smaller screen layouts. |
| Persistent Storage | Store user and medicine information in MongoDB Atlas. |
| API Testing | Verify backend functionality through Postman. |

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

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment. |
| Express.js | Backend framework and REST API development. |
| MongoDB | NoSQL database. |
| MongoDB Atlas | Cloud database hosting. |
| Mongoose | Database schemas, validation and queries. |
| JWT | Token-based authentication. |
| bcrypt | Secure password hashing. |
| dotenv | Environment variable management. |
| CORS | Cross-origin request configuration. |

### Development and Deployment Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Development environment. |
| Postman | REST API testing. |
| Swagger UI | Interactive API documentation. |
| OpenAPI 3.0.3 | API specification. |
| Git | Version control. |
| GitHub | Source code management. |
| Render | Cloud application deployment. |
| Node.js Test Runner | Automated testing. |

---

## 🏗️ System Architecture

MediTrack follows a client-server architecture with a React frontend, Express backend, and MongoDB database.

```mermaid
flowchart TD
    A[User / Browser] --> B[React Frontend]
    B --> C[React Router]
    C --> D[Express REST API]
    D --> E[Authentication Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Atlas)]
    H --> G
    G --> F
    F --> D
    D --> B
    B --> I[Dashboard and Reminder Classification]
```

### Request Processing Workflow

1. The user interacts with the React application.
2. React sends HTTP requests to the Express API.
3. Express processes incoming requests and applies middleware.
4. Protected routes verify the JWT authentication token.
5. Controllers validate input and execute database operations.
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

**Authorization:** Medicine database queries are scoped to the authenticated user's ID, ensuring users can access only their own records.

---

## 🗄️ Database Design

MediTrack uses MongoDB Atlas with Mongoose for database management.

The application contains two primary collections:

1. Users
2. Medicines

### User Collection

| Field | Description |
|---|---|
| `_id` | Unique user identifier. |
| `name` | User's name. |
| `email` | Unique email address. |
| `password` | bcrypt-hashed password. |
| `createdAt` | Account creation timestamp. |
| `updatedAt` | Last update timestamp. |

### Medicine Collection

| Field | Description |
|---|---|
| `_id` | Unique medicine record identifier. |
| `user` | Reference to the owning user. |
| `medicineName` | Name of the medicine. |
| `dosage` | Medicine dosage information. |
| `date` | Scheduled calendar date. |
| `time` | Scheduled time in HH:mm format. |
| `notes` | Optional additional information. |
| `status` | Pending or Taken. |
| `createdAt` | Record creation timestamp. |
| `updatedAt` | Last update timestamp. |

### Database Relationship

```mermaid
erDiagram
    USER ||--o{ MEDICINE : owns

    USER {
        ObjectId _id
        string name
        string email
        string password
    }

    MEDICINE {
        ObjectId _id
        ObjectId user
        string medicineName
        string dosage
        date date
        string time
        string notes
        string status
    }
```

### Database Design Considerations

- Each medicine record is associated with a specific user.
- Email addresses are unique.
- Passwords are stored as hashes.
- Medicine status uses defined values.
- Mongoose timestamps track record creation and modification.
- A compound index on user, date and time supports user-specific schedule queries.

---

## 🧠 Reminder Classification Algorithm

One of the core logical components of MediTrack is its time-based reminder classification algorithm.

It calculates a display status using:

- Scheduled medicine date.
- Scheduled medicine time.
- Current browser-local time.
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

Calculate scheduled date and time
Calculate difference between current time and scheduled time

IF difference < 0:
    RETURN "Upcoming"

ELSE IF difference < 15 minutes:
    RETURN "Due Now"

ELSE:
    RETURN "Missed"
```

### Example

Consider a fictional medicine schedule of 10:00 AM.

| Current Time | Classification |
|---|---|
| 09:59 AM | Upcoming |
| 10:00 AM | Due Now |
| 10:10 AM | Due Now |
| 10:15 AM | Missed |
| After marking as taken | Taken |

### Algorithm Complexity

- Single reminder classification: O(1).
- Classification of n records: O(n).
- Sorting an unsorted list: O(n log n).

The dashboard periodically refreshes reminder classifications using the browser clock.

The 15-minute interval is an application-defined demonstration rule, not a medical recommendation.

---

## 🔌 REST API Documentation

MediTrack provides RESTful endpoints for authentication and medicine management.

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
| PATCH | `/medicines/:id/taken` | Mark a medicine as taken. |
| DELETE | `/medicines/:id` | Delete a medicine record. |

All medicine endpoints require a valid JWT.

### Health Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend service health. |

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
  "email": "demo@meditrack.example",
  "password": "DemoOnly!2026"
}
```

**2. User Login**

`POST /api/auth/login`

```json
{
  "email": "demo@meditrack.example",
  "password": "DemoOnly!2026"
}
```

**3. Add Medicine**

`POST /api/medicines`

```json
{
  "medicineName": "Demo Medicine A",
  "dosage": "Sample dosage",
  "date": "2026-12-16",
  "time": "09:00",
  "notes": "Fictional demonstration entry"
}
```

Use the current demonstration date and time when testing.

**4. Mark Medicine as Taken**

`PATCH /api/medicines/:id/taken`

The medicine ID is obtained from the created record. This endpoint does not require a request body.

**5. Delete Medicine**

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
│   │   ├── routes/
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
├── postman/
├── screenshots/
├── .gitignore
├── package.json
└── README.md
```

*The structure above represents the documented project organization. Keep only files and directories that actually exist in the repository.*

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js 22 or a compatible supported LTS release.
- npm.
- Git.
- Visual Studio Code.
- MongoDB Atlas account or local MongoDB installation.
- Postman (for API testing).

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

Never commit actual passwords, database credentials or JWT secrets to GitHub.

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

The local MongoDB service must be running if you use the local connection string.

---

## ☁️ Deployment

MediTrack is designed for deployment using Render and MongoDB Atlas.

### Deployment Architecture

- **Frontend:** React production build generated using Vite.
- **Backend:** Node.js and Express.js.
- **Database:** MongoDB Atlas.
- **Hosting:** Render Web Service.

The production Express server serves the built React frontend and REST API from a single deployment.

### Render Configuration

| Configuration | Value |
|---|---|
| Service Type | Web Service |
| Source | GitHub Repository |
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
4. Configure Network Access for the Render service.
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
8. Test reminder classification.
9. Verify user-specific access restrictions.
10. Test deletion and filtering.
11. Verify Swagger documentation if enabled.

**Live application:**  
https://meditrack-mern-capstone.onrender.com/login

---

## 🧪 Testing and Validation

Testing is important to verify application functionality and reliability.

The project uses Postman for REST API testing and automated tests for supported application logic.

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
| Mark as taken | Completion status updated. |
| Delete medicine | Record removed. |
| Invalid medicine ID | Appropriate error response. |
| Access another user's record | Access denied. |
| Reminder classification | Correct display category returned. |

### API Testing Tools

- Postman for endpoint testing.
- OpenAPI and Swagger for API documentation, where enabled.
- Node.js Test Runner for automated tests.

Import the Postman collection from the `postman/` directory if included in the repository.

*Test cases describe the intended verification coverage; report actual pass/fail results only after executing them.*

---

## 🔐 Security Considerations

MediTrack incorporates several application-level security practices:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- User-specific database queries.
- Server-side input validation.
- Environment-based secret management.
- Restricted access to user-owned medicine records.
- Centralized error handling.
- Separation of frontend and backend responsibilities.

The demonstration stores authentication tokens in sessionStorage. This is a learning-oriented implementation and does not provide the same protection against cross-site scripting as a properly configured HttpOnly cookie-based session architecture.

---

## 🔮 Future Enhancements

Potential improvements include:

- Browser notification integration.
- Email reminder notifications.
- Recurring medicine schedules.
- Advanced calendar-based schedule management.
- Medicine history and reporting.
- Improved accessibility.
- More comprehensive automated integration tests.
- Enhanced session security.
- Progressive Web App (PWA) support.

---

## ⚠️ Limitations and Disclaimer

MediTrack is an educational software project developed to demonstrate full-stack application development.

- It does not provide medical advice.
- Reminder classifications are based on application-defined time rules.
- It does not independently send guaranteed notifications or alerts.
- It does not validate prescriptions or recommend dosages.
- It should not replace professional medical guidance.
- Use fictional sample information when demonstrating the application publicly.

---

## 👩‍💻 Author

**Abhinaya Kuchi**  
B.Tech – Artificial Intelligence and Data Science  
Prathyusha Engineering College

**Project:** MediTrack – Medicine Reminder & Tracking System  
**Program:** She Builds – Team Everest

- **GitHub:** [Abhinaya Kuchi](https://github.com/abhinayakuchi-source)
- **LinkedIn:** [Abhinaya Kuchi](https://www.linkedin.com/)

---

## ⭐ Support

If you find this project interesting or useful, consider giving this repository a ⭐ on GitHub.

Your support and feedback are appreciated!

**Developed with dedication by Abhinaya Kuchi.**
