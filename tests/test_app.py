import sys
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parent.parent

BACKEND_DIR = ROOT_DIR / "backend"

sys.path.insert(
    0,
    str(BACKEND_DIR)
)


from app import app


def test_home():

    client = app.test_client()

    response = client.get("/")

    assert response.status_code == 200


def test_status():

    client = app.test_client()

    response = client.get(
        "/api/status"
    )

    assert response.status_code == 200

    data = response.get_json()

    assert data["system"] == "B_Rlxx.exe"

    assert data["status"] == "ONLINE"


def test_projects():

    client = app.test_client()

    response = client.get(
        "/api/projects"
    )

    assert response.status_code == 200

    data = response.get_json()

    assert "projects" in data

    assert len(
        data["projects"]
    ) >= 3


def test_health():

    client = app.test_client()

    response = client.get(
        "/api/health"
    )

    assert response.status_code == 200

    data = response.get_json()

    assert data["status"] == "healthy"