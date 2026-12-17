"""A harness loads a Python extension, then decides what is allowed to ship.

The extension contributes deterministic checks. The harness contributes the
rule the extension cannot forget: one key ships once, and a failed check
does not count as a ship.
"""

from __future__ import annotations

import importlib.util
from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from pathlib import Path
from typing import Literal

Action = Literal["ship", "hold", "skip"]


@dataclass(frozen=True)
class Item:
    id: str
    payload: Mapping[str, object]


@dataclass(frozen=True)
class Stop:
    action: Literal["hold", "skip"]
    reason: str


def hold(reason: str) -> Stop:
    return Stop("hold", reason)


def skip(reason: str) -> Stop:
    return Stop("skip", reason)


@dataclass(frozen=True)
class Verdict:
    item_id: str
    action: Action
    check: str
    reason: str


@dataclass
class State:
    shipped: dict[str, str] = field(default_factory=dict)


Check = Callable[[Item, State], Stop | None]
KeyFn = Callable[[Item], str]
ReasonFn = Callable[[Item, State], str]


class ExtensionError(Exception):
    pass


class API:
    """The surface a .py extension is allowed to touch."""

    def __init__(self, harness: Harness) -> None:
        self._harness = harness

    def check(self, name: str, fn: Check) -> None:
        self._harness._checks.append((name, fn))

    def key(self, fn: KeyFn) -> None:
        self._harness._key = fn

    def ship_reason(self, fn: ReasonFn) -> None:
        self._harness._ship_reason = fn


class Harness:
    def __init__(self, state: State | None = None) -> None:
        self.state = state if state is not None else State()
        self._checks: list[tuple[str, Check]] = []
        self._key: KeyFn = _default_key
        self._ship_reason: ReasonFn = _default_ship_reason
        self.api = API(self)

    def load(self, path: str | Path) -> None:
        """Load one extension. A failure leaves this harness unchanged."""
        path = Path(path)
        saved_checks = list(self._checks)
        saved_key = self._key
        saved_reason = self._ship_reason
        try:
            setup = _load_setup(path)
            setup(self.api)
        except Exception as exc:
            self._checks = saved_checks
            self._key = saved_key
            self._ship_reason = saved_reason
            raise ExtensionError(f"{path.name} did not load: {exc}") from exc

    def run(self, items: list[Item]) -> list[Verdict]:
        return [self._decide(item) for item in items]

    def _decide(self, item: Item) -> Verdict:
        try:
            key = self._key(item)
        except Exception as exc:
            return Verdict(item.id, "hold", "key", f"Could not name this item: {exc}")

        prior = self.state.shipped.get(key)
        if prior is not None:
            return Verdict(item.id, "skip", "once", f"Already shipped {prior}.")

        for name, fn in self._checks:
            try:
                result = fn(item, self.state)
            except Exception as exc:
                return Verdict(item.id, "hold", name, f"Check failed: {exc}")
            if result is None:
                continue
            if not isinstance(result, Stop):
                return Verdict(item.id, "hold", name, "Check returned an unexpected value.")
            return Verdict(item.id, result.action, name, result.reason)

        try:
            reason = self._ship_reason(item, self.state)
        except Exception as exc:
            return Verdict(item.id, "hold", "ship_reason", f"Could not write the ship reason: {exc}")

        self.state.shipped[key] = item.id
        return Verdict(item.id, "ship", "passed", reason)


def _default_key(item: Item) -> str:
    return item.id


def _default_ship_reason(item: Item, state: State) -> str:
    return "Checks passed."


def _load_setup(path: Path) -> Callable[[API], None]:
    if path.suffix != ".py":
        raise ExtensionError("An extension is a .py file.")
    spec = importlib.util.spec_from_file_location(f"ship_harness_ext_{path.stem}", path)
    if spec is None or spec.loader is None:
        raise ExtensionError("Could not import the extension.")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    setup = getattr(module, "setup", None)
    if not callable(setup):
        raise ExtensionError("The extension has no setup function.")
    return setup
