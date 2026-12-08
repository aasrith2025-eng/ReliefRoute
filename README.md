# ReliefRoute
Flood and cyclone coordination hackathon starter. Not a live dispatch system.

## Windows / VS Code
Extract into an empty folder or copy the files into the existing cloned repository (do not replace existing work).
Install Node.js and Python, then open this folder in VS Code.
Run from the project root in PowerShell:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/setup.ps1
```
Start both services with Terminal > Run Task > Start ReliefRoute. Open http://localhost:5173.
For PWA testing run npm run build then npm run preview inside frontend; configure a production API proxy before deployment. HTTPS is required for installability on phones (localhost is an exception).
Set GEMINI_API_KEY and GEMINI_MODEL in backend/.env (never commit this file).
The current starter includes a backend health endpoint, SQLite initialization and advisory classification helper. Reporting, dashboard, map and assignments are not implemented yet.

## GitHub
If this is an existing clone, use its existing origin. Otherwise initialize Git and add your actual repository URL:
```powershell
git init -b main
git remote add origin https://github.com/YOUR_USERNAME/ReliefRoute.git
git add .
git commit -m "Initialize ReliefRoute"
git push -u origin main
```
For a nonempty remote, clone first and copy the starter into it. Never force push. Use separate feature branches for each teammate. VS Code autosaves locally and autofetches; commit and Sync Changes to upload.
