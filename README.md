# PersonaX

PersonaX is an AI portfolio assistant for recruiters. Its assistant is Nova.

> Beyond the résumé. Ask Nova.

## Phase 1: API foundation

The minimal FastAPI backend provides a welcome route at `GET /` and a health
check at `GET /health`. No frontend or AI/chat functionality is included yet.

## Setup on Windows

Run these commands from the project root (the folder containing `backend`):

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`. Interactive API
documentation is available at `http://127.0.0.1:8000/docs`.

## Test the API on Windows

With the server running, open a second PowerShell window and run:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/
Invoke-RestMethod http://127.0.0.1:8000/health
```

The first request should return the PersonaX welcome response, including
assistant `Nova`; the second should report status `healthy`.
