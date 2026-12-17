import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from ship_harness import Harness, Item  # noqa: E402

EXT = ROOT / "extensions"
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


class LeakReviewTests(unittest.TestCase):
    def setUp(self) -> None:
        self.harness = Harness()
        self.harness.load(EXT / "leak_review.py")

    def test_the_morning_review(self) -> None:
        verdicts = self.harness.run(
            [
                leak("cedar", "Cedar", "main", correlation=0.82),
                leak("dover", "Dover", "hydrant", correlation=0.41),
                leak("dover-confirmed", "Dover", "hydrant", correlation=0.41, confirmed=True),
                leak("cedar-again", "Cedar", "main", correlation=0.82),
                leak("elm", "Elm", "service", rate_hz=50, correlation=0.91),
                leak("fox", "Fox", "main", recording=False, correlation=0.88),
            ]
        )
        by_id = {verdict.item_id: verdict for verdict in verdicts}
        self.assertEqual(by_id["cedar"].action, "ship")
        self.assertIn("0.82", by_id["cedar"].reason)
        self.assertEqual(by_id["dover"].action, "hold")
        self.assertEqual(by_id["dover"].check, "correlation")
        self.assertEqual(by_id["dover-confirmed"].action, "ship")
        self.assertEqual(by_id["cedar-again"].action, "skip")
        self.assertEqual(by_id["elm"].action, "hold")
        self.assertEqual(by_id["elm"].check, "sample_rate")
        self.assertEqual(by_id["fox"].action, "hold")
        self.assertEqual(by_id["fox"].check, "recording")
        self.assertEqual(
            set(self.harness.state.shipped),
            {"Cedar|main|2026-12-16", "Dover|hydrant|2026-12-16"},
        )


class ReleaseGateTests(unittest.TestCase):
    def test_a_deploy_queue(self) -> None:
        harness = Harness()
        harness.load(EXT / "release_gate.py")
        verdicts = harness.run(
            [
                Item("ok", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 12}),
                Item("red", {"service": "checkout", "sha": "c3d4", "tests": "failed", "diff": 4}),
                Item("empty", {"service": "billing", "sha": "e5f6", "tests": "passed", "diff": 0}),
                Item("again", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 12}),
            ]
        )
        actions = [(verdict.item_id, verdict.action, verdict.check) for verdict in verdicts]
        self.assertEqual(
            actions,
            [
                ("ok", "ship", "passed"),
                ("red", "hold", "tests"),
                ("empty", "hold", "diff"),
                ("again", "skip", "once"),
            ],
        )


if __name__ == "__main__":
    unittest.main()
