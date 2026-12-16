# 05 — Responsible AI assistance

The capstone requires at least three AI-supported tasks, prompts, and what was verified or corrected. The following are **reproducible example prompts** reflecting tasks performed while creating this project. You should run/review them yourself, modify code as you understand it, and write your own actual verification notes. Do not represent example prompts as a transcript of your personal work.

| Task | Prompt to try | What to check / correction in this project |
|---|---|---|
| Code generation | "Create a Mongoose Medicine schema and REST medicine CRUD using only MERN. Each authenticated user must only access their own data; reject client-supplied owner and status." | All queries scope user from verified JWT; fields whitelisted; cross-user HTTP tests deny access. |
| Algorithm design/debugging | "Explain reminder logic with Upcoming, Due Now, Missed, Taken, including exact minutes and local date/time. Write tests for the boundary." | Define explicit 15-minute demonstration window since brief is ambiguous; Taken wins; date-only normalization; deterministic tests cover exact minute and 15-minute boundary. |
| Security debugging | "Review Express JWT/bcrypt authentication for plaintext password leaks, invalid tokens and unsafe medicine update fields. Suggest simple corrections without extra libraries." | Password select:false, safe auth response, bcrypt hashing/compare, verify algorithm and expiry, ignore overposted owner/status. |
| README/documentation | "Write setup and README from actual scripts, env names, endpoints, demo test login and deployment steps. Do not include secrets or invent links." | Cross-check README with package scripts and routes; use .env.example names and fictional test account; deployment URLs left for actual deployment. |
| Testing | "Design a Postman collection with two fictional accounts and positive and negative CRUD cases, including user B attempting to edit/delete user A's medicine." | Ordered collection auto-saves tokens/IDs; expect 404 for all cross-user requests; 204 for deletion; the first runner check revealed a script variable collision; assertions were scoped inside pm.test and all 27 requests / 40 assertions passed using the test adapter. Execute against real database before submitting. |

## Responsible practice checklist
- No actual patient, personal details, passwords, tokens, Atlas URI or health information in prompts.
- AI output is not trusted by default; inspect logic and compare to assignment requirements.
- Do not add prohibited dependencies or services; this project uses only the required MERN stack and normal support utilities.
- Run tests, review errors, confirm real Atlas/local MongoDB behavior, and verify screenshots.
- Document what you understood, changed, verified and learned in your own words.
