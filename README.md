# PersonaX

PersonaX is a recruiter-focused portfolio with Nova, a profile-grounded AI
assistant and job-match analyzer.

> Beyond the résumé. Ask Nova.

## Project layout

- `backend/` — FastAPI API, candidate profile, and backend tests
- `frontend/` — React, Vite, and TypeScript application

## Local development on Windows

Use two PowerShell terminals from the project root.

### 1. Start the API

```powershell
Set-Location .\backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .\.env)) { Copy-Item .\.env.example .\.env }
```

Edit `backend\.env` and set `GROQ_API_KEY` to your backend-only Groq key. Keep
the `.env` file private and out of Git. The local CORS origins in the example
work with the Vite development server.

```powershell
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API is available at `http://127.0.0.1:8000`; interactive documentation is
at `/docs`. Check it in the second terminal:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/
Invoke-RestMethod http://127.0.0.1:8000/health
```

### 2. Start the frontend

```powershell
Set-Location .\frontend
if (-not (Test-Path .\.env.local)) { Copy-Item .\.env.example .\.env.local }
npm install
npm run dev
```

`frontend\.env.local` should contain:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Vite exposes `VITE_` variables to browser code. Use this variable only for the
public API base URL; **never put `GROQ_API_KEY` or other secrets in a `VITE_`
variable**.

### Backend tests

From `backend\`, install the test-only packages and run the suite:

```powershell
python -m pip install pytest httpx
python -m pytest -q
```

The runtime packages are listed in `backend\requirements.txt`; test tools are
not needed by the hosted API.

## Deploy the backend to Render

The backend must be hosted separately from Vercel and reachable over public
HTTPS. For example, create a **Web Service** on Render connected to this
repository and configure:

| Render setting | Value |
| --- | --- |
| Root Directory | `backend` |
| Runtime | Python |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| Health Check Path | `/health` |

In the Render service's environment settings, add:

- `GROQ_API_KEY` — the secret Groq API key; keep it only on the backend host.
- `CORS_ORIGINS` — comma-separated, exact frontend origins, with no path or
  trailing slash. For example:
  `https://personax.example,https://personax.vercel.app`.
- `GROQ_MODEL` — optional; defaults to `openai/gpt-oss-20b`.

The backend always includes the local Vite origins and adds origins from
`CORS_ORIGINS`. Add the production Vercel domain and any custom domain. If you
want to use Vercel preview deployments, add their exact origins too; do not use
a wildcard origin. Do not upload or commit `.env`; enter the key through the
host's secret/environment-variable settings.

Nova's chat sessions are held in backend memory. Keep the service on one
instance while testing follow-ups; restarting or scaling to multiple instances
can lose or separate in-memory conversation history.

## Deploy the frontend to Vercel

Create a Vercel project connected to this repository. In **Project Settings >
Build and Deployment**, set:

| Vercel setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

`frontend\vercel.json` pins the Vite framework, build command, and output
directory. The app uses section-anchor navigation rather than client-side
routes, so no SPA rewrite is required.

Add the following Vercel environment variable for the Production environment:

```text
VITE_API_BASE_URL=https://<your-backend-service>.onrender.com
```

Use the public HTTPS URL assigned to the backend host, without a trailing
slash. This value is embedded in the frontend build, so redeploy after changing
it. Set it separately for Preview if those deployments should call the API.
Never add `GROQ_API_KEY` to Vercel or to any `VITE_` variable.

## Production smoke test

After both hosts finish deploying, substitute the actual backend URL and check
its health endpoint from PowerShell:

```powershell
$ApiBase = "https://<your-backend-service>.onrender.com"
Invoke-RestMethod "$ApiBase/health"
```

Then open the Vercel site in a browser and verify:

1. Ask Nova a question and confirm text streams into the conversation.
2. Ask a follow-up that refers to the first answer; confirm the same chat
   session is used.
3. Select **Clear chat**; confirm the conversation resets without a warning.
   In the browser Network panel, the `DELETE /chat/{session_id}` request should
   return `200`.
4. Paste a job description into Job Matcher and select **Analyze role**.
   Confirm the estimated score, matching skills, requirements without profile
   evidence, and recommendation appear.

The API endpoints are `POST /chat/stream`, `DELETE /chat/{session_id}`, and
`POST /match`. The match request uses `{"job_description":"..."}`; its response
contains `match_score`, `matching_skills`, `missing_skills`, and
`recommendation`.
