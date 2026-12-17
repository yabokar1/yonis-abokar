"""Run a synthetic morning review, then a small deploy queue."""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from ship_harness import Harness, Item  # noqa: E402

NIGHT = "2026-12-16"


def leak(item_id: str, site: str, asset: str, **payload: object) -> Item:
    body: dict[str, object] = {
        "site": site,
        "asset": asset,
        "night": NIGHT,
        "recording": True,
        "rate_hz": 400,
    }
    body.update(payload)
    return Item(item_id, body)


LEAKS = [
    leak("cedar", "Cedar", "main", correlation=0.82),
    leak("dover", "Dover", "hydrant", correlation=0.41),
    leak("dover-confirmed", "Dover", "hydrant", correlation=0.41, confirmed=True),
    leak("cedar-again", "Cedar", "main", correlation=0.82),
    leak("elm", "Elm", "service", rate_hz=50, correlation=0.91),
    leak("fox", "Fox", "main", recording=False, correlation=0.88),
]

RELEASES = [
    Item("checkout-ok", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 12}),
    Item("checkout-red", {"service": "checkout", "sha": "c3d4", "tests": "failed", "diff": 4}),
    Item("checkout-empty", {"service": "billing", "sha": "e5f6", "tests": "passed", "diff": 0}),
    Item("checkout-again", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 12}),
]


def show(title: str, harness: Harness, items: list[Item]) -> None:
    print(title)
    for verdict in harness.run(items):
        print(f"  {verdict.action:5}  {verdict.item_id:18}  {verdict.reason}")
    print()


def main() -> None:
    leaks = Harness()
    leaks.load(ROOT / "extensions" / "leak_review.py")
    show("Leak review", leaks, LEAKS)

    releases = Harness()
    releases.load(ROOT / "extensions" / "release_gate.py")
    show("Release gate", releases, RELEASES)


if __name__ == "__main__":
    main()
