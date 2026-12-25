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
