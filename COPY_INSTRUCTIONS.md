# Final documentation update — copy guide

This ZIP contains three replacement Markdown files and this instruction file. It does not replace application code, dependencies, secrets, database or deployment configuration.

1. Extract the ZIP.
2. Open your existing folder `F:\p\mini project\MediTrack-Capstone` in VS Code.
3. Copy README.md to the project root; replace the old README.
4. Copy docs/05_AI_USAGE.md to the existing docs folder; keep your other documentation.
5. Copy screenshots/README.md to the existing screenshots folder. Capture your own PNGs using its guide, then enable the gallery in README.md.
6. Review the final README and fill only the remaining verification items. Confirm the sample evaluator login actually works, test the live endpoints, verify the Swagger add-on if included, and confirm normal Render startup before deleting temporary diagnostics. Never publish credentials other than a knowingly public, fictional demo login with disposable data. Do not print the JWT or Atlas URI.
7. Open the GitHub repository and check your existing current branch. From the root in VS Code PowerShell, stage and review the documentation:

```powershell
git status
git add README.md docs/05_AI_USAGE.md screenshots/README.md
git add screenshots/01-login.png screenshots/02-register.png screenshots/03-dashboard.png screenshots/04-add-medicine.png screenshots/05-edit-medicine.png screenshots/06-taken.png
git diff --cached --stat
git diff --cached -- README.md docs/05_AI_USAGE.md screenshots/README.md
git commit -m "Complete MediTrack capstone documentation and screenshot evidence"
git push origin main
```

If you captured fewer than six images, omit missing filenames in git add. Review every staged change, especially if other source changes are pending. Do not stage .env, node_modules, API tokens or actual health records.

The Swagger add-on is separate. If it has not been deployed, follow its setup instructions, run local tests and commit its code, package.json and lockfile separately. Confirm the latest Render deployment and documentation URLs before marking the checklist complete.

The COPY_INSTRUCTIONS.md file is only for your use; you do not need to copy it into GitHub.
