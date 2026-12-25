from fastapi import FastAPI

app = FastAPI(title="PersonaX API", version="0.1.0")


@app.get("/")
def root() -> dict[str, str]:
    return {
        "application": "PersonaX",
        "assistant": "Nova",
        "message": "PersonaX API is running.",
    }


@app.get("/health")
def health() -> dict[str, str]:
    return {
        "status": "healthy",
        "application": "PersonaX",
    }