import concurrent.futures
import threading
import time
from urllib.request import urlopen

deadline = time.monotonic() + 45
counts = {"ok": 0, "failed": 0}
lock = threading.Lock()

def worker():
    while time.monotonic() < deadline:
        try:
            with urlopen("http://127.0.0.1:13000/hello", timeout=5) as response:
                response.read()
                assert response.status == 200
            with lock:
                counts["ok"] += 1
        except Exception:
            with lock:
                counts["failed"] += 1
            break

with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
    list(pool.map(lambda _: worker(), range(10)))

print(f"duration=45s workers=10 HTTP_200={counts['ok']} failures={counts['failed']}")
assert counts["ok"] > 0 and counts["failed"] == 0
