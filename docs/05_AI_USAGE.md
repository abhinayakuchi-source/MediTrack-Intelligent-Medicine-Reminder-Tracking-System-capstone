# Responsible AI Usage — MediTrack

**Project:** MediTrack MERN Capstone  
**Program:** She Builds — Team Everest  
**AI assistant:** ChatGPT  
**Purpose:** Record the AI-assisted development, debugging, review and documentation work transparently. This log includes prompts actually asked during this project; the verification notes distinguish evidence already observed from checks still required. Review and personalize the final observations before submission.

## 1. AI-assisted tasks and prompts

### Task 1 — Understand the brief and design the MERN application

**Actual prompt:**  
> This is the capstone project give me this project in an advanced level with clear files and techniques by clearly observing this uploaded pdf. what i have to learn form this

**AI assistance:** Interpreted the uploaded assignment brief and prepared a modular React/Express/Mongoose implementation with registration, login, user-specific medicine CRUD, a dashboard, and supporting documentation.

**Techniques involved:** REST API design, model/controller/route separation, React components and routing, Mongoose schemas, environment configuration, JWT, bcrypt, validation, reminder logic.

**Verification and correction:** The original package was checked against the brief and build/test evidence was recorded in TEST_RESULTS.md. The user started the application locally and reported seeing and using the dashboard. The time classification uses a documented 15-minute display window and prioritizes Taken status. The original automated API tests used a test-only adapter; a final Atlas-backed run is a separate check.

**Learning:** Structure a full-stack application, understand how frontend and backend communicate, and distinguish a stored status from a time-based computed status.

### Task 2 — Improve the dashboard UI

**Actual prompt:**  
> Give me all steps one by one completly and I want to change my dashboard appearing more professionally

**AI assistance:** Prepared a dashboard update using React JSX and CSS, preserving the existing medicine data and API behavior while improving the layout, status presentation and daily tracking experience.

**Techniques involved:** Component composition, responsive layout, visual hierarchy, status indicators, filtering and progress summary.

**Verification and correction:** A separate update package was prepared. GitHub/Render logs showed the commit described as “Completed MediTrack with professional dashboard” and the Vite build succeeded. Final visual verification of the hosted dashboard and fresh screenshots are still required.

**Learning:** Improve the presentation layer without unnecessarily changing established backend contracts or assignment scope.

### Task 3 — Troubleshoot Render environment and MongoDB connectivity

**Actual problem supplied in the conversation:**  
> Startup failed: MONGO_URI is missing. Configure server/.env.

**AI assistance:** Explained that a local .env file does not automatically configure Render, guided setting cloud environment variables, and diagnosed subsequent URI syntax, DNS, network allowlist and authentication problems using deployment logs.

**Verification and correction:** The initial missing-variable error changed after configuration; the malformed-host error _mongodb._tcp.980 was later resolved. The subsequent logs indicated Atlas connectivity/authentication issues. The user used diagnostic commands to investigate. The final permanent Render configuration must retain a correctly encoded working URI and private secrets.

**Learning:** Distinguish environment configuration from DNS/network and database authentication failures. Avoid exposing credentials.

### Task 4 — Isolate Atlas authentication failures

**Actual prompt:**  
> Give me correct solution

This prompt accompanied Render logs showing “bad auth : authentication failed,” error code 8000.

**AI assistance:** Helped verify the database username, cluster host, database and auth source without printing the password; used a direct MongoDB driver diagnostic to isolate authentication independently of the Express application; helped the owner correct database connection configuration.

**Verification and correction:** The user later reported “Yes deployment sucessful” and supplied the hosted MediTrack URL. Earlier diagnostics demonstrated an authentication failure rather than a frontend build failure. Normal startup and removal of temporary diagnostic variables must still be confirmed on the final deployment.

**Learning:** Read stack traces and deployment logs, test one layer at a time, separate application JWT authentication from MongoDB database authentication, and treat credentials as secrets.

### Task 5 — Document REST APIs with Swagger/OpenAPI and JWT

**Actual prompts:**  
> Swagger is already taught to us

> Give me correct app.js

> Jwt token

**AI assistance:** Prepared an additive OpenAPI 3.0.3 specification and Swagger UI setup for the nine existing endpoints, including six Bearer-protected operations. Explained how to register the routes in Express before the generic API 404 handler and how to authorize using a JWT returned from login.

**Techniques involved:** OpenAPI paths, request/response schemas, Bearer security scheme, REST status codes, middleware ordering and authenticated Swagger requests.

**Verification and correction:** The specification was checked against the original controllers and routes. A Swagger add-on package was provided. The student must verify the latest local installation, Swagger health request, protected request, invalid-token response and hosted URLs after redeployment. Swagger is supplemental to the required Postman collection.

**Learning:** Use an API contract to explain and test existing behavior without adding unrelated product features.

### Task 6 — Final documentation and evidence

**Actual prompt:**  
> What i have to add in docs ai usage and also screenshots and send me a detailed readme that contains all information about the project detailed in an professional way and also all live application and deployments

**AI assistance:** Drafted the README, documented actual project prompts and provided a structured screenshot capture and final submission guide.

**Verification and correction:** The README uses the supplied GitHub and Render URLs and the original code structure, scripts and endpoints. Unverified hosted Swagger, test login, cleanup and screenshot evidence are explicitly distinguished from completed work. The student must capture actual screenshots and verify final results.

**Learning:** Communicate the architecture, implementation, deployment and test evidence honestly and in a reproducible format.

## 2. Responsible AI practices

- AI assisted in analysis, code drafting, debugging, and documentation; the student is responsible for testing the final version and explaining its logic.
- Treat generated code as a suggestion, not automatically correct. Review variable names, endpoint paths, schema constraints, status rules and middleware order against the code.
- Do not include personal health records, passwords, JWTs, full Atlas URIs, API keys or private account details in prompts, logs, screenshots or the repository.
- Use fictional demo data only and verify authentication and cross-user record isolation.
- Keep dependencies and features within the assignment's permitted scope. Do not claim unimplemented features.
- Retain original test results with their scope and distinguish them from new tests against Atlas.
- Verify current package-audit results and review migration risks before any major-version upgrade.

## 3. Final student verification record

Complete this table after finishing the checks. Record the date, actual observation and any correction. A pending check is not a completed result.

| Check | Status at documentation handoff | Student observation / date |
|---|---|---|
| Live Render application loads | Successful deployment reported; current availability to recheck | |
| Demo login and persistent CRUD | To verify on final hosted commit | |
| Postman positive and negative requests | Original fixture run passed; final hosted run to perform | |
| JWT-protected endpoints and ownership | Original contract checked; repeat with hosted service | |
| Swagger/OpenAPI UI and JWT | Add-on prepared; deployment and runtime verification pending | |
| Latest test/build/audit | Original tests/build recorded; rerun on final code | |
| Permanent Render startup and diagnostics cleanup | To confirm | |
| 4–6 actual screenshots | To capture | |
| README and AI log reviewed and pushed | To complete | |

## 4. Personal reflection (write in your own words)

After the final demo, add a short reflection describing:
1. Which part of the MERN system you implemented or studied most closely.
2. One concrete error you encountered, how you diagnosed it, and how you confirmed the fix.
3. How JWT authentication differs from authorization and Atlas database authentication.
4. What AI helped with, which suggestions you corrected or verified, and what you can now explain independently.
