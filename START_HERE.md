# Start here — She Builds capstone

**MediTrack | Medicine Reminder Application**  
Full-stack MERN + AI-assisted development | Educational demo only.

You received a complete source project, not an installed app. Extract the ZIP on your computer, open the `MediTrack-Capstone` folder in VS Code and follow this order.

## 1. Get the project working
1. Read [README.md](README.md) and [Windows/VS Code setup](docs/01_SETUP.md).
2. Set up MongoDB Community Server **or** MongoDB Atlas.
3. Create `server/.env` from `server/.env.example` and configure your own values.
4. Install packages with `npm run install:all` in the root.
5. Run `npm run seed --prefix server` to create fictional demo entries.
6. Open two VS Code terminals. Run `npm run dev --prefix server` in the first and `npm run dev --prefix client` in the second.
7. Visit http://localhost:5173. Use demo@meditrack.example / DemoOnly!2026 after the seed command succeeds.

## 2. Learn the implementation
- [Architecture, algorithms and code walkthrough](docs/02_TECHNICAL_GUIDE.md)
- [API and Postman testing](docs/03_API_TESTING.md)
- [Deployment and GitHub](docs/04_DEPLOYMENT.md)
- [Responsible AI prompts](docs/05_AI_USAGE.md)
- [Presentation, viva and submission checklist](docs/06_PRESENTATION.md)

## 3. Before submission
Run the app against your own database, run/import the Postman collection, confirm data isolation with two accounts, create your own screenshots/screens recording, and publish the repository and live link. The supplied screenshot previews (if present) use fictional fixture data; replace them with your own real end-to-end captures. The project is not medical software and must not contain real health or personal data.

Do not submit the ZIP blindly: understand each file and be able to change or explain it. Do not submit .env or node_modules.
