#!/usr/bin/env python3
"""Example helper for sparse, deduped Star Office state writes.

This is just a conceptual example.
"""

from __future__ import annotations
import json
import time
from pathlib import Path

STATE_FILE = Path("./state.json")
CACHE_FILE = Path("./.state-cache.json")
MIN_UPDATE_MS = 5000


def load_json(path: Path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_json(path: Path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def set_state(state: str, detail: str):
    now = int(time.time() * 1000)
    cache = load_json(CACHE_FILE)

    if (
        cache.get("state") == state
        and cache.get("detail") == detail
        and isinstance(cache.get("updated_ms"), int)
        and now - cache["updated_ms"] < MIN_UPDATE_MS
    ):
        return

    data = load_json(STATE_FILE)
    data["state"] = state
    data["detail"] = detail
    data["updated_ms"] = now

    save_json(STATE_FILE, data)
    save_json(CACHE_FILE, {"state": state, "detail": detail, "updated_ms": now})


if __name__ == "__main__":
    set_state("researching", "正在查阅资料")
