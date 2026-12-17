# AI Usage, Implementation and Verification

**Project:** MediTrack — Medicine Reminder and Tracking System  
**Program:** She Builds | Team Everest  
**Student:** Abhinaya Kuchi  
**AI tool:** ChatGPT, Google Gemini 
**Project stack:** MongoDB, Express.js, React and Node.js (MERN)  
**Last updated:** 17 December 2026

## 1. Purpose of AI-Assisted Development

ChatGPT was used as a development and learning assistant throughout the capstone lifecycle, from requirements analysis and solution design to implementation, debugging, testing, deployment and documentation. AI-assisted code and technical recommendations were evaluated using application behavior, automated test results, API responses and deployment logs.

The purpose of using AI was to improve implementation quality, understand technical concepts and address development challenges while maintaining the defined capstone scope. The student is responsible for reviewing the implementation, protecting credentials, verifying the final application and explaining the project during the demonstration.

MediTrack is an educational application intended for use with fictional sample records, not a clinically validated medical product.

## 2. Actual Prompts, Implementation and Verification

**Prompt record:** The following prompts are professional paraphrases of requests and follow-up discussions from the actual project development session. They preserve the original technical intent, but are not verbatim chat quotations. The implementation and verification entries describe the work performed and evidence available; they do not represent newly executed tests.

### Prompt 1 — Requirements analysis and MERN architecture

**Prompt:**  
> Analyze the supplied capstone requirements and design a structured, maintainable MERN application for managing medicine schedules. Explain the system architecture, project organization, database design, REST API structure and implementation techniques within the permitted project scope.

**Implementation:** Interpreted the brief, designed the client-server architecture and organized the React interface, Express routes and controllers, Mongoose models, middleware and validation utilities. The application supports registration, login, and authenticated medicine management.

**Verification:** The initial project build succeeded. The original verification record reports eight frontend and eight backend tests passed, together with a browser smoke test using fictional data and a test-only model adapter.

**Learning outcome:** Understanding application layering, request-response communication, database models, routing and separation of concerns.

### Prompt 2 — JWT authentication and authorization

**Prompt:**  
> Explain how authentication, authorization, protected routing and middleware are implemented in MediTrack. Ensure passwords are hashed, authenticated requests use JWTs and users can manage only their own medicine records.

**Implementation:** Used bcrypt for password hashing, JWTs for authentication, Express middleware for token verification, and owner-scoped database queries for authorization. Protected routes support creating, viewing, editing, deleting and marking medicine records as Taken.

**Verification:** Backend tests checked password hashing, valid and invalid JWTs, expired tokens, input validation and owner-based API access. The HTTP contract was tested with a test-only in-memory model adapter. The Postman collection includes positive and negative authentication scenarios.

**Learning outcome:** Distinguishing authentication (verifying identity) from authorization (controlling access to resources).

### Prompt 3 — Professional dashboard and user interface

**Prompt:**  
> Improve the MediTrack dashboard with a professional, responsive interface, clear medicine status indicators, completion summaries, intuitive navigation and consistent form styling without changing the required application functionality.

**Implementation:** Improved the React components and CSS for the dashboard, navigation, forms, status cards, date selection, search and filters. The design uses a consistent teal theme and clear visual feedback.

**Verification:** The Vite production build succeeded. Actual student-provided screenshots show the login page, dashboard and add/edit medicine forms.

**Learning outcome:** Applying component-based UI design, responsive styling, usability and visual hierarchy while preserving the existing API contract.

### Prompt 4 — MongoDB Atlas and Render deployment troubleshooting

**Prompt:**  
> Diagnose the MongoDB Atlas connection errors occurring during Render deployment. Explain how to configure environment variables, validate the connection URI, review DNS and network access, and resolve database authentication failures securely.

**Implementation:** Investigated missing environment variables, an invalid SRV hostname, network access restrictions and MongoDB authentication errors. Distinguished the local VS Code environment from Render's production environment, inspected non-secret URI fields and used a direct MongoDB driver connection test to isolate the authentication error.

**Verification:** Render logs showed the sequence of missing URI, DNS resolution, server selection and authentication failures. The student subsequently confirmed successful deployment and supplied the hosted application URL. A later screenshot shows the login page at that Render URL.

**Learning outcome:** Diagnosing configuration, network and authentication problems independently of business logic, and understanding the role of cloud environment variables.

### Prompt 5 — Swagger/OpenAPI integration and endpoint correction

**Prompt:**  
> Configure Swagger/OpenAPI documentation for the existing REST API endpoints, including authentication and protected medicine operations. Resolve the API endpoint not found error and explain how Bearer JWT authentication is used for interactive API testing.

**Implementation:** Prepared the OpenAPI specification for nine existing operations, added Swagger UI and registered the documentation routes before the API-not-found and application fallback handlers. Documented authorization through a Bearer JWT security scheme.

**Verification:** The student confirmed that Swagger and the provided Postman requests work. The actual Swagger screenshot displays the health, authentication and medicine routes, including GET, POST, PUT, DELETE and PATCH operations.

**Learning outcome:** Understanding API contracts, HTTP methods, middleware ordering and interactive API documentation.

### Prompt 6 — API testing and defect verification

**Prompt:**  
> Explain how to verify the application's REST API using Postman, including registration, login, JWT-protected requests, medicine CRUD operations, invalid inputs and authorization failures. Record the test results and distinguish successful responses from expected error responses.

**Implementation:** Used the supplied Postman collection and its assertions to validate HTTP response codes, response contracts, token handling and medicine operations. The development verification process corrected a collection variable collision and reran the test collection.

**Verification:** The student's actual Postman runner screenshot shows 40 passed assertions, zero failed assertions and zero errors against a local backend at `127.0.0.1:5050`. The original development runner separately recorded 27 requests and 40 assertions using a test-only adapter.

**Learning outcome:** Designing positive, negative and boundary test scenarios and validating API behavior systematically before submission.

### Prompt 7 — Dashboard refresh and reminder status correction

**Prompt:**  
> Investigate why newly added medicine records are not reflected in the dashboard and why reminder entries continue to display Pending. Correct the data refresh, saved-date navigation and time-based reminder status logic, and verify that the existing medicine actions remain functional.

**Implementation:** Updated the frontend API handling, dashboard refresh, date selection after saving, and reminder utilities. The dashboard now calculates time-based display labels from the scheduled time: Upcoming before the scheduled time, Due Now from the scheduled time until less than 15 minutes late, and Missed from 15 minutes late onward. Taken takes priority. The backend retains the stored Pending/Taken values. The reminder window is an application tracking rule, not medical guidance.

**Verification:** The update's recorded automated test run reports 24 passed tests (16 frontend and eight backend) and a successful production build. The student's subsequent dashboard screenshot shows nine entries: three Upcoming, one Due Now, three Missed and two Taken, with 22% completion. This is evidence of the displayed status categories and completion calculation, not proof of every end-to-end flow.

**Learning outcome:** Understanding derived UI state, fresh API requests, timestamp comparisons, boundary conditions, and the difference between database status and display status.

## 3. Consolidated Verification Evidence

| Verification activity | Recorded result | Evidence / scope |
|---|---|---|
| Initial frontend tests | 8 passed | Original `docs/TEST_RESULTS.md` |
| Initial backend tests | 8 passed | Original `docs/TEST_RESULTS.md`; HTTP testing used a test-only model adapter |
| Original API collection run | 27 requests; 40 assertions passed | Development runner; test-only adapter |
| Updated frontend tests | 16 passed, 0 failed | Dashboard update test output |
| Updated backend tests | 8 passed, 0 failed | Dashboard update test output; test-only HTTP adapter |
| Updated production build | Successful | Vite build output |
| Actual Postman run | 40 passed, 0 failed, 0 errors | Student-provided runner screenshot; local API at port 5050 |
| Swagger | Working, as reported by student | Actual Swagger UI screenshot |
| Dashboard | Four display status categories and 22% completion visible | Actual student-provided dashboard screenshot |
| Cloud deployment | Successful, as reported by student | Render deployment confirmation and hosted login screenshot |
| Final presentation | 15 slides, six actual application screenshots | Revised presentation and slide verification |

The tests using the in-memory model adapter do not independently verify real MongoDB Atlas connectivity or persistence. The hosted application's final commit and full end-to-end operation after the last update were not independently retested during preparation of this document. Verification should be repeated against the final submitted version where necessary.

## 4. Responsible AI Practices

- Review AI-generated code and technical suggestions before integrating them into the project.
- Verify AI output against the project requirements, application behavior, automated tests and API responses.
- Keep the implementation within the approved capstone scope and clearly identify future enhancement ideas as proposals.
- Do not share database passwords, full connection strings, API keys, JWTs or real health information in prompts, documentation, screenshots or GitHub.
- Use fictional medicine schedules and demonstration accounts for testing.
- Distinguish student-confirmed results from automated test evidence and test-only data adapters.
- Document defects, corrections and retest results rather than assuming AI-generated changes are correct.
- Use AI to strengthen understanding; the student should be able to explain the architecture, code flow and technical decisions during the viva.

## 5. Project References

- **GitHub repository:** [MediTrack-MERN-Capstone](https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone)
- **Live application:** [MediTrack on Render](https://meditrack-mern-capstone.onrender.com/login)
- **Swagger documentation:** [MediTrack REST API](https://meditrack-mern-capstone.onrender.com/api-docs/)
- **Health endpoint:** [API health check](https://meditrack-mern-capstone.onrender.com/api/health)
- **Evidence:** Original test record, dashboard update test output, actual application screenshots, Postman runner screenshot and deployment logs.

## 6. Learning Summary

The project demonstrates how AI assistance can support a complete software development lifecycle without replacing technical understanding or verification. The development process involved MERN architecture, component-based design, REST APIs, database models, authentication, authorization, debugging, testing, version control and cloud deployment. The reported failures and their subsequent corrections provided practical learning opportunities and helped identify the importance of validating implementation decisions with evidence.