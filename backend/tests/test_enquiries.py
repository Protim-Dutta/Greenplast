import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://india-green-plast.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health/root
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "GREENPLAST" in r.json().get("message", "")


# Create enquiry - valid
def test_create_enquiry_valid(client):
    payload = {
        "name": "TEST_John Doe",
        "email": "test_john@example.com",
        "phone": "+919999999999",
        "city": "Sitapur",
        "message": "Interested in uPVC windows for 3BHK",
        "product": "uPVC Windows",
    }
    r = client.post(f"{API}/enquiries", json=payload)
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str)
    assert "created_at" in data
    assert data["email"] == payload["email"]
    assert data["name"] == payload["name"]
    assert "_id" not in data
    pytest.enquiry_id = data["id"]


# Create - invalid email
def test_create_enquiry_invalid_email(client):
    payload = {
        "name": "TEST_bad",
        "email": "not-an-email",
        "phone": "+919999999999",
        "message": "hello world",
    }
    r = client.post(f"{API}/enquiries", json=payload)
    assert r.status_code == 422


# Create - missing required fields
def test_create_enquiry_missing_fields(client):
    r = client.post(f"{API}/enquiries", json={"name": "TEST_x"})
    assert r.status_code == 422


# List enquiries
def test_list_enquiries(client):
    r = client.get(f"{API}/enquiries")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) >= 1
    # no _id leakage
    for it in items:
        assert "_id" not in it
        assert "id" in it and "created_at" in it
    # newest first: our created should be present
    ids = [it["id"] for it in items]
    assert getattr(pytest, "enquiry_id", None) in ids
    # verify sort desc by created_at
    ts = [it["created_at"] for it in items]
    assert ts == sorted(ts, reverse=True)
