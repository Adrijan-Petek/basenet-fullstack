from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_generate():
    r = client.post("/api/generate", json={"nodes": 10, "p": 0.2, "seed": 7})
    assert r.status_code == 200
    data = r.json()
    assert len(data["nodes"]) == 10
    assert "edges" in data
