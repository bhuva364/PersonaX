import json

from fastapi.testclient import TestClient

import main


def test_match_returns_declared_analysis(monkeypatch) -> None:
    expected = {
        "match_score": 82,
        "matching_skills": ["Python", "FastAPI"],
        "missing_skills": ["Kubernetes"],
        "recommendation": "Shortlist and verify deployment experience.",
    }
    monkeypatch.setattr(
        main,
        "ask_groq",
        lambda *args, **kwargs: json.dumps(expected),
    )

    with TestClient(main.app) as client:
        response = client.post(
            "/match",
            json={"job_description": "Python and FastAPI experience required."},
        )

    assert response.status_code == 200
    assert response.json() == expected


def test_match_rejects_empty_description_without_calling_model(monkeypatch) -> None:
    def unexpected_model_call(*args, **kwargs):
        raise AssertionError("The model should not run for an empty description.")

    monkeypatch.setattr(main, "ask_groq", unexpected_model_call)

    with TestClient(main.app) as client:
        response = client.post("/match", json={"job_description": "  "})

    assert response.status_code == 422


def test_match_reports_provider_failure(monkeypatch) -> None:
    def failed_model_call(*args, **kwargs):
        raise RuntimeError("mock provider failure")

    monkeypatch.setattr(main, "ask_groq", failed_model_call)

    with TestClient(main.app) as client:
        response = client.post(
            "/match",
            json={"job_description": "Python experience required."},
        )

    assert response.status_code == 502
    assert response.json() == {
        "detail": "The AI service is temporarily unavailable. Please try again."
    }
