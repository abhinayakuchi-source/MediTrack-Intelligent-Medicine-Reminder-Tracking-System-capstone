# MediTrack 2.0 — technical enhancement documentation

## Objective
Family-centered schedule management, not just single-person reminders. The educational prototype organizes fictional entries for an authenticated account and authorized family profiles, provides group/date filtering, recorded completion views, optional generic email and stock review. It does not prescribe, recommend or monitor treatment.

## Data model
- User: existing fields + authVersion, hidden resetTokenHash, resetExpires, resetRequestedAt.
- FamilyMember: account owner, sample name, relationship (Father/Mother/Child/Other), archived status.
- Medicine: existing required fields + nullable familyMemberId and emailReminder. Null/missing maps to Myself. Every access is scoped by user ID; the selected profile is validated against the authenticated owner.
- Notification: account owner, medicine record ID, schedule key (date/time), due/unconfirmed event, read state, email delivery-attempt status. Unique compound index prevents duplicate events.
- Inventory: account owner, optional familyMemberId, sample item name, manually recorded remaining units and threshold.

## Account recovery
Two new endpoints accept an email or one-time token. A random 32-byte token is hashed with SHA-256 in MongoDB, expires in 15 minutes, and is atomically consumed when the password is reset. The URL is based on a configured trusted origin and carries the secret in the fragment (not in URL query logs). Password is bcrypt-hashed; incrementing authVersion invalidates old JWTs. Legacy JWTs without a version work only at version zero. Per-IP in-process request limits and per-account database cooldown reduce repeated reset requests. An account response does not disclose whether the email exists. In production, robust distributed rate limits, mailbox verification on signup, delivery monitoring and a formal security review would be required.

## Schedule processing
Calendar dates store UTC midnight; UI and scheduled job interpret the selected wall-clock times in IST. Pending/Taken remain stored. Upcoming, Due Now, Missed are calculated for display. A daily/weekly request materializes individual dates over a maximum 90-day range. Editing one occurrence does not edit the whole series. Month queries use inclusive start and exclusive next-month bounds. Dashboard combines family group filter (parents = Mother or Father; kids = Child) with selected date period, and measures Taken count against the selected schedule scope. Historical archived profiles remain visible. CSV cells with spreadsheet formula prefixes are escaped.

## Notifications and inventory
In-app events are refreshed by the open app; the scheduled job optionally delivers generic account email without medicine or family names to avoid unnecessary disclosure. The same event is deduplicated with a unique index and an atomic delivery claim. Email send requires configured provider credentials and a running job, and email delivery may be delayed or fail. Failed or interrupted claims need manual review; no automatic retries are made. No medical decisions should be based on these notifications. Inventory is an independent manual tracking tool; no automatic consumption/dosage inference. Low-stock indicator is shown on its page.

## API summary
Existing API paths remain: /api/health, /api/auth/register, /api/auth/login and /api/medicines CRUD and mark Taken. Added:
- POST /api/auth/forgot-password, POST /api/auth/reset-password.
- GET/POST /api/family, PUT /api/family/:id, PATCH /api/family/:id/archive.
- GET /api/medicines?month=YYYY-MM&member=id (select member self for personal records), POST /api/medicines/series.
- GET /api/notifications, POST /api/notifications/refresh, PATCH /api/notifications/:id/read.
- GET/POST /api/inventory, PUT/DELETE /api/inventory/:id.
- GET /api/openapi.json, Swagger UI at /api-docs/ when swagger-ui-express is installed.

## Verification boundaries
Automated tests exercise model validation, API ownership and authentication, schedule calculations, frontend grouping, reset hashing/expiry/single-use, notification deduplication, and simulated provider responses. An in-memory adapter is used for HTTP tests, not a live database. Actual Atlas access, indexes, Brevo account/email delivery, Render scheduled job and browser interaction must be independently tested by the student. See V2_TEST_RESULTS.txt. App supplied based on previously delivered sources, not the user's latest GitHub commit. Do not claim medical validation.
