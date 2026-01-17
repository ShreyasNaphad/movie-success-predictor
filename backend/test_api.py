import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def test_health():
    print("Testing /health...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"Status: {response.status_code}, Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

def test_metadata():
    print("\nTesting /metadata...")
    try:
        response = requests.get(f"{BASE_URL}/metadata")
        data = response.json()
        print(f"Status: {response.status_code}")
        print(f"Actors count: {len(data['actors'])}")
        print(f"Directors count: {len(data['directors'])}")
        print(f"Genres: {data['genres']}")
    except Exception as e:
        print(f"Error: {e}")

def test_predict():
    print("\nTesting /predict...")
    payload = {
        "actors": ["Chris Pratt", "Zoe Saldana"],
        "directors": ["James Gunn"],
        "genres": ["Action", "Sci-Fi"],
        "runtime": 121,
        "year": 2024
    }
    try:
        response = requests.post(f"{BASE_URL}/predict", json=payload)
        print(f"Status: {response.status_code}")
        print(f"Result: {json.dumps(response.json(), indent=2)}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    # Note: Backend must be running for this to work
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "run":
        test_health()
        test_metadata()
        test_predict()
    else:
        print("Run with 'python test_api.py run' while the server is active.")
