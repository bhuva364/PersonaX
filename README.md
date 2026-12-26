<div align="center">

<img src="frontend/public/favicon.svg" alt="PersonaX logo" width="110" />

# PersonaX

### AI-Powered Portfolio & Recruiter Assistant

Explore a candidate's profile, chat with Nova, and compare skills against a job description.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_PersonaX-000000?style=for-the-badge&logo=vercel)](https://personax-eight.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/bhuva364/PersonaX)
[![API Docs](https://img.shields.io/badge/API-Documentation-009688?style=for-the-badge&logo=fastapi)](https://personax-api-three.vercel.app/docs)

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

</div>

---

## About PersonaX

PersonaX is an AI-powered portfolio that gives recruiters a way to explore a candidate's background beyond a traditional résumé.

Its recruiter assistant, **Nova**, answers questions using a structured candidate profile. Recruiters can also paste a job description into the job matcher to see how the candidate's profile aligns with the role.

The project combines a React and TypeScript frontend, a FastAPI backend, and LLM integration through the Groq API. Both the frontend and backend are deployed on Vercel.

## Features

| Feature | Description |
|---|---|
| Nova recruiter chat | Ask questions about the candidate's education, skills, and projects. |
| Profile-grounded answers | Use the candidate profile as the source for answers and return a fallback when information is unavailable. |
| Job match analyzer | Compare a job description with the candidate's profile. |
| Portfolio sections | Explore the candidate's background and selected work. |
| Theme toggle | Switch between light and dark themes. |
| Responsive design | Browse the portfolio on desktop and mobile. |
| API tests | Test backend routes, chat clearing, and CORS configuration. |

## How It Works

1. A recruiter opens the portfolio and asks Nova a question.
2. The React frontend sends the request to the FastAPI backend.
3. The backend uses the candidate profile and sends the relevant request to Groq.
4. Nova's answer is returned to the frontend.
5. For job matching, the recruiter submits a job description for comparison with the candidate profile.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Python, FastAPI, Uvicorn |
| AI integration | Groq API |
| Candidate data | JSON |
| Testing | Pytest |
| Deployment | Vercel |

## Project Structure

```text
PersonaX/
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── candidate.json
│   ├── requirements.txt
│   ├── .env.example
│   └── tests/
│       ├── test_clear_chat.py
│       ├── test_cors_config.py
│       └── test_match_route.py
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.ts
├── PROJECT_PROGRESS.md
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git
- A Groq API key

### 1. Clone the repository

```powershell
git clone https://github.com/bhuva364/PersonaX.git
cd PersonaX
```

### 2. Set up the backend

Run these commands in PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Open `backend/.env` and replace the placeholder with your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```powershell
python -m uvicorn main:app --reload
```

- API: http://127.0.0.1:8000
- API documentation: http://127.0.0.1:8000/docs

### 3. Set up the frontend

Open a second terminal from the project root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
```

Set the following in `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the frontend:

```powershell
npm run dev
```

Open http://localhost:5173 in your browser.

To stop either server, press `Ctrl + C` in its terminal.

## Testing

From the `backend` directory, with the virtual environment activated:

```powershell
python -m pytest tests
```

The backend test suite covers chat clearing, CORS configuration, and the job match route.

## Deployment

The live application uses two Vercel projects connected to the same GitHub repository.

| Setting | Backend | Frontend |
|---|---|---|
| Root directory | `backend` | `frontend` |
| Framework | FastAPI | Vite |
| Environment variable | `GROQ_API_KEY` | `VITE_API_BASE_URL` |
| Variable value | Your Groq API key | `https://personax-api-three.vercel.app` |

The backend must allow the frontend's origin in its CORS configuration. Redeploy the affected project after changing environment variables.

**Keep API keys private.** Never commit `.env` files or put a Groq key in a `VITE_` variable, since frontend variables can be exposed to the browser.

## Live Links

- [Open PersonaX](https://personax-eight.vercel.app/)
- [Explore the backend API](https://personax-api-three.vercel.app/docs)
- [View the GitHub repository](https://github.com/bhuva364/PersonaX)

## Author

Built by [Raj Bhuva](https://github.com/bhuva364), a B.Tech CSE (AI) student and aspiring AI engineer.

---

<div align="center">

If you find PersonaX useful, consider giving the repository a star.

</div>
