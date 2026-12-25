from collections import deque

from fastapi.testclient import TestClient

import main


def test_clear_chat_removes_session_and_returns_clear_response() -> None:
    session_id = "clear-chat-test-session"
    main.sessions[session_id] = deque(
        [
            {"role": "user", "content": "Question"},
            {"role": "assistant", "content": "Answer"},
        ],
        maxlen=main.MAX_HISTORY_MESSAGES,
    )

    with TestClient(main.app) as client:
        response = client.delete(f"/chat/{session_id}")

    assert response.status_code == 200
    assert response.json() == {"message": "Chat session cleared."}
    assert session_id not in main.sessions
