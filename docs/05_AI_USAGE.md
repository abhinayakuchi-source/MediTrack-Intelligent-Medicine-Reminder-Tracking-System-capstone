# Responsible AI Usage and Verification

**Project:** MediTrack — Medicine Reminder and Tracking System  
**Program:** She Builds, Team Everest  
**Student:** Abhinaya Kuchi  
**AI tool:** ChatGPT , Google Gemini
**Purpose:** Document the real AI-assisted tasks, technical decisions, validation, corrections and learning throughout the MERN capstone lifecycle.

## 1. AI assistance and project ownership

AI was used as a development assistant to interpret requirements, draft code, improve the user interface, explain implementation concepts, troubleshoot errors, and prepare documentation. AI output was reviewed against the project requirements and application behavior. The student remains responsible for understanding the code, protecting credentials, testing the project, and explaining the implementation during the final demonstration. This is a learning capstone, not a clinically validated medication-management service.

## 2. Actual prompts, implementation and verification

The following prompts were used during the project; quotations preserve the original wording. The verification column differentiates recorded build-time tests, deployment logs, and student-confirmed results.

| Task | Actual prompt | AI assistance and techniques | Verification and corrections | Learning outcome |
|---|---|---|---|---|
| Requirements and project architecture | “This is the capstone project give me this project in an advanced level with clear files and techniques by clearly observing this uploaded pdf” | Interpreted the brief and prepared a modular MERN application. React components, Express routes/controllers, Mongoose schemas, CRUD, JWT, bcrypt, validation and reminder logic. | Reviewed the project scope and original test record. The time-status logic uses a 15-minute display window and gives Taken priority. The original test run used a test-only model adapter. | Explain client-server communication, modular code and stored versus computed status. |
| Professional dashboard | “Give me all steps one by one completly and I want to change my dashboard appearing more professionally” | Improved React JSX and CSS, responsive layout, visual hierarchy, status cards, filters and completion summary without changing API behavior. | Vite build succeeded; GitHub/Render logs identified the professional dashboard commit. The student confirmed the local application works. | Improve the UI while preserving backend contracts and scope. |
| Environment and database debugging | “Again same error I also changed my mongo url in vscode .env as mongo atlas string” | Explained local versus Render environment settings, URI syntax, SRV/DNS lookup, IP access and database authentication. | Logs progressed from missing `MONGO_URI` to a malformed SRV hostname and then Atlas connectivity/authentication errors. The student later confirmed successful deployment. | Diagnose infrastructure, configuration and connectivity issues separately from application logic. |
| Atlas authentication and deployment | “Give me correct solution” | Used Render error code 8000 and a direct MongoDB driver test to isolate authentication. Checked URI fields without printing secrets. | The direct connection test reproduced the authentication failure independently of Express. The student subsequently confirmed successful deployment at the hosted URL. | Distinguish MongoDB credentials from application JWTs and change one configuration factor at a time. |
| Swagger, OpenAPI and JWT | “When I click that open api it shows message like api endpoint not found” | Prepared OpenAPI specification for nine existing endpoints, documented Bearer security, and corrected Express route ordering. | The student explicitly confirmed on 17 December 2026 that Swagger and the provided Postman requests are working. Exact final-run assertion counts were not supplied. | Use an API contract, understand middleware ordering and test protected REST endpoints with a JWT. |
| Documentation and submission | “What i ah e to add in docs ai uasage and also screenshot shots and send me a detailed readme that contains all information about the project detailed in an professional way and also all live application and deployments” | Prepared README, AI usage log, screenshot guide, deployment explanations and capstone presentation. | Verified supplied URLs and documented original test evidence. Updated the log to reflect the student’s later confirmation that Swagger and Postman work. | Explain the application lifecycle, present reproducible evidence, and distinguish implemented features from future plans. |

## 3. Testing and verification evidence

The original project verification record (`docs/TEST_RESULTS.md`, 16 December 2026) reports 8 frontend and 8 backend automated tests passed, 27 API requests executed and 40 assertions passed, a successful Vite build and a browser smoke test. The API runner used an in-memory **test-only adapter**, not an Atlas-backed integration test. Do not present these counts as statistics from a new hosted Postman run.

| Verification item | Status / evidence |
|---|---|
| Original automated tests | 16 passed (8 frontend + 8 backend); see `docs/TEST_RESULTS.md`. |
| Original API runner | 27 requests and 40 assertions passed; test-only adapter. |
| Frontend production build | Successful Vite build recorded in project and Render logs. |
| Render deployment | Successful deployment reported by the student; live URL supplied. |
| Local frontend and backend | Student confirmed application working after starting the local services. |
| Postman API requests | Student confirmed the supplied requests work on 17 December 2026. Keep the exported response/test summary or screenshots as final evidence. |
| Swagger / OpenAPI | Student confirmed Swagger works on 17 December 2026. Retain screenshots of accessible documentation and a representative authenticated request. |
| Final screenshots, demo login and deployment cleanup | Capture or confirm these on the final submitted version if not already completed. No private credentials or real patient records should appear. |

**Live application:** https://meditrack-mern-capstone.onrender.com/login  
**GitHub:** https://github.com/abhinayakuchi-source/MediTrack-MERN-Capstone  
**Swagger:** https://meditrack-mern-capstone.onrender.com/api-docs/  
**Health endpoint:** https://meditrack-mern-capstone.onrender.com/api/health

## 4. Responsible AI practices

- Review AI-generated code before accepting changes; compare routes, schemas, environment variables and middleware order against the repository.
- Keep the implementation within the permitted capstone scope. Identify proposed features as future work rather than implemented functionality.
- Use fictional demonstration records. Never disclose passwords, complete MongoDB connection strings, JWTs, API keys or real health data in prompts, screenshots or source control.
- Verify positive and negative API behavior, including invalid credentials, missing or invalid tokens, input validation and access to another user's records.
- Test after changes and retain evidence of failures and corrections. Distinguish test fixtures from live Atlas persistence.
- Review dependency audit results and assess breaking changes before upgrading packages.
- Use AI to support learning, not as a substitute for understanding, testing or explaining the final project.

## 5. Personal reflection

Through the development of MediTrack, I gained practical knowledge of MERN stack architecture, REST API development, JWT authentication, authorization, database integration and cloud deployment. AI assisted me in understanding technical concepts, improving the user interface, troubleshooting deployment issues and preparing project documentation. I verified application functionality using Postman and Swagger and developed my problem-solving and debugging skills throughout the project.
