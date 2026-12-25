import main


def test_configured_origins_are_added_without_removing_local_origins(
    monkeypatch,
) -> None:
    monkeypatch.setenv(
        "CORS_ORIGINS",
        "https://personax.example, https://preview.personax.example",
    )

    origins = main._cors_origins()

    assert "https://personax.example" in origins
    assert "https://preview.personax.example" in origins
    assert "http://localhost:5173" in origins
    assert "http://127.0.0.1:5173" in origins


def test_local_origins_remain_when_environment_variable_is_empty(
    monkeypatch,
) -> None:
    monkeypatch.setenv("CORS_ORIGINS", "")

    origins = main._cors_origins()

    assert origins == list(main.LOCAL_CORS_ORIGINS)
