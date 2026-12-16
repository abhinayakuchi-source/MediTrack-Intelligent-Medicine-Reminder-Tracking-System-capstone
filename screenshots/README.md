# MediTrack — Actual Application Screenshot Evidence

Capture **4–6 real screenshots** of your final, working project. Prefer the deployed application at:

https://meditrack-mern-capstone.onrender.com/login

Use fictional demonstration records only. The original project ZIP contains optional simulated-clock fixture previews; these are not evidence of your final Atlas-backed application. Do not present those preview images as live screenshots.

## Required screenshot plan

| No. | Filename | What to show |
|---|---|---|
| 1 | 01-login.png | Complete login screen, app branding and sign-in form |
| 2 | 02-register.png | Create-account form and registration UI |
| 3 | 03-dashboard.png | Professional dashboard, status cards, progress, and four reminder labels |
| 4 | 04-add-medicine.png | Add Medicine form with fictional fields |
| 5 | 05-edit-medicine.png | Pre-filled Edit Medicine form |
| 6 | 06-taken.png | Dashboard after Mark as Taken with updated state |

If capturing fewer than six, prioritize Login, Dashboard, Add Medicine and Edit Medicine. Additional screenshots are optional within the requested 4–6 application screenshots.

## Step 1 — Prepare your application and sample records

1. Open the live link and wait for Render to wake up if necessary.
2. Use an isolated fictional demo account. Register one if needed; avoid personal details and real medication prescriptions.
3. Confirm today's date and time on your computer. Create fictional entries using relative times so all four labels are visible:

| Medicine name | Date/time to choose | Expected label |
|---|---|---|
| Demo Medicine A | A future time, e.g. 30–60 minutes later | Upcoming |
| Demo Medicine B | Current minute or approximately 5 minutes ago | Due Now |
| Demo Medicine C | At least 20 minutes ago | Missed |
| Demo Medicine D | Any suitable scheduled time; click Mark as Taken | Taken |

Use placeholder dosage text such as “Sample dosage” and notes such as “Fictional test record”. These labels are for testing and do not indicate any real prescription or medical schedule. If the demo is close to midnight and a time crosses the date boundary, use the correct date and All dates filter to display the entries. Capture the dashboard promptly so the Due Now window does not expire.

## Step 2 — Take the screenshots in Windows

1. Open the relevant page in a browser on your laptop. Set zoom to 90% or 100% as appropriate; maximize the window and keep app text legible.
2. Press **Win + Shift + S**; select rectangular snip.
3. Capture the application area (include the visible public URL if useful and safe).
4. Click the screenshot notification and use Save As, choosing PNG.
5. Save the files in your existing project directory:

```text
F:\p\mini project\MediTrack-Capstone\screenshots\
```

Use exactly the names listed above, without duplicate .png extensions.

## Step 3 — Review each capture

- Show blank login/register password fields or masked fictional input; never expose actual passwords.
- Hide developer tools, JWTs, MongoDB strings, Render Environment page and credentials.
- Ensure no actual personal or health data is visible.
- Check text readability, correct page and all reminder labels on the dashboard.
- If the live site is not available, capture the real running local application and label the screenshots as local rather than hosted.
- Remove outdated preview PNGs from the evidence folder if you no longer need them; do not confuse them with new captures.

## Step 4 — Display evidence on GitHub

Open the root README.md, find the Application screenshots section, and remove the opening and closing HTML comment markers around the image gallery only after the corresponding PNG files are present. If only four or five images are captured, also remove the gallery entries for missing files.

Example Markdown:

```markdown
![Professional MediTrack dashboard](screenshots/03-dashboard.png)
```

Push the README and screenshot folder to GitHub and check that the images display correctly. Optionally retain separate Postman run evidence and a Swagger documentation screenshot for your viva; hide tokens and private values. These are testing evidence, not replacements for the 4–6 app screenshots.

## Capture checklist

- [ ] 01-login.png
- [ ] 02-register.png
- [ ] 03-dashboard.png
- [ ] 04-add-medicine.png
- [ ] 05-edit-medicine.png
- [ ] 06-taken.png
- [ ] Gallery enabled and verified on GitHub
