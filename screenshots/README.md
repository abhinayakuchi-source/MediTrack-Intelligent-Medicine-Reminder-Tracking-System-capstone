# Screenshot evidence

Preview files, when present, are actual rendered React UI captures from a **test-only in-memory fixture**, with a simulated browser clock at 10:10 on 16 December 2026, not evidence of deployed or MongoDB-backed operation. They contain only fictional data. Replace them with your own screenshots against local MongoDB or Atlas before submission:
1. Login screen
2. Register screen
3. Dashboard showing Upcoming, Due Now, Missed, Taken (create sample entries relative to now)
4. Add Medicine with fictional fields
5. Edit Medicine (prepopulated fields)
6. Optional mobile dashboard or successful mark taken.

Capture with Windows Snipping Tool (Win+Shift+S). Never show .env, tokens, actual patient or personal information, or database URI. For fallback record the app running locally as instructed in PDF. The test-only preview harness at server/tests/preview-server.js is for temporary UI testing after npm run build and not for deployment.
