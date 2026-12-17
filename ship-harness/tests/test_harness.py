import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from ship_harness import Harness, Item  # noqa: E402
from ship_harness.harness import ExtensionError  # noqa: E402

EXT = ROOT / "extensions"


class HarnessTests(unittest.TestCase):
    def test_a_failed_extension_does_not_change_the_harness(self) -> None:
        harness = Harness()
        harness.load(EXT / "leak_review.py")
        checks_before = len(harness._checks)
        broken = ROOT / "tests" / "_broken_extension.py"
        broken.write_text("def setup(api):\n    api.check('nope', None)\n    raise RuntimeError('boom')\n", encoding="utf-8")
        try:
            with self.assertRaises(ExtensionError):
                harness.load(broken)
        finally:
            broken.unlink(missing_ok=True)
        self.assertEqual(len(harness._checks), checks_before)
        verdict = harness.run([_leak("after", correlation=0.9)])[0]
        self.assertEqual(verdict.action, "ship")

    def test_a_missing_setup_is_rejected(self) -> None:
        harness = Harness()
        empty = ROOT / "tests" / "_empty_extension.py"
        empty.write_text("VALUE = 1\n", encoding="utf-8")
        try:
            with self.assertRaises(ExtensionError):
                harness.load(empty)
        finally:
            empty.unlink(missing_ok=True)
        self.assertEqual(harness._checks, [])

    def test_a_check_that_raises_holds_and_does_not_ship(self) -> None:
        path = ROOT / "tests" / "_raising_extension.py"
        path.write_text(
            "def explode(item, state):\n"
            "    raise RuntimeError('bad sensor')\n"
            "\n"
            "def setup(api):\n"
            "    api.check('explode', explode)\n",
            encoding="utf-8",
        )
        try:
            harness = Harness()
            harness.load(path)
            verdict = harness.run([Item("one", {})])[0]
        finally:
            path.unlink(missing_ok=True)
        self.assertEqual(verdict.action, "hold")
        self.assertIn("bad sensor", verdict.reason)
        self.assertEqual(harness.state.shipped, {})

    def test_the_same_key_ships_once(self) -> None:
        harness = Harness()
        harness.load(EXT / "release_gate.py")
        first, second = harness.run(
            [
                Item("one", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 3}),
                Item("two", {"service": "checkout", "sha": "a1b2", "tests": "passed", "diff": 3}),
            ]
        )
        self.assertEqual(first.action, "ship")
        self.assertEqual(second.action, "skip")
        self.assertIn("one", second.reason)
        self.assertEqual(harness.state.shipped, {"checkout|a1b2": "one"})


def _leak(item_id: str, **payload: object) -> Item:
    body: dict[str, object] = {
        "site": "Cedar",
        "asset": "main",
        "night": "2026-12-16",
        "recording": True,
        "rate_hz": 400,
        "correlation": 0.82,
    }
    body.update(payload)
    return Item(item_id, body)


if __name__ == "__main__":
    unittest.main()
