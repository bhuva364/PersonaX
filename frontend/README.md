# PersonaX frontend

## Run locally

From this directory, install dependencies and start Vite:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The app runs at the URL printed by Vite (usually `http://localhost:5173`).
`VITE_API_BASE_URL` is prepared for the API integration phase; this foundation
does not make API requests yet.

Run the frontend checks with:

```powershell
npm run lint
npm run build
```
