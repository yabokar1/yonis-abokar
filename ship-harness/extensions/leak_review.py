"""Nightly leak review.

The sites, recordings, and the 0.60 line are synthetic. The shape of the
decision is the job: a weak correlation waits for a person, and a bad
recording never becomes a client alert.
"""

from ship_harness import Item, State, Stop, hold

CORRELATION_HOLD = 0.60
MIN_HZ = 100
MAX_HZ = 1000


def setup(api) -> None:
    api.key(leak_key)
    api.check("recording", recording)
    api.check("sample_rate", sample_rate)
    api.check("correlation", correlation)
    api.ship_reason(why_ship)


def leak_key(item: Item) -> str:
    payload = item.payload
    return f"{payload['site']}|{payload['asset']}|{payload['night']}"


def recording(item: Item, state: State) -> Stop | None:
    if item.payload.get("recording"):
        return None
    return hold(f"No recording for {item.payload.get('site', 'this site')}.")


def sample_rate(item: Item, state: State) -> Stop | None:
    rate = item.payload.get("rate_hz")
    if isinstance(rate, (int, float)) and not isinstance(rate, bool) and MIN_HZ <= rate <= MAX_HZ:
        return None
    return hold(f"Sample rate is outside {MIN_HZ}–{MAX_HZ} Hz.")


def correlation(item: Item, state: State) -> Stop | None:
    if item.payload.get("confirmed") is True:
        return None
    score = item.payload.get("correlation")
    if isinstance(score, (int, float)) and not isinstance(score, bool) and score >= CORRELATION_HOLD:
        return None
    return hold("Correlation is weak. Hold for the morning review.")


def why_ship(item: Item, state: State) -> str:
    if item.payload.get("confirmed") is True:
        return "A reviewer confirmed it. Alert the client."
    score = item.payload["correlation"]
    return f"Correlation {float(score):.2f}. Alert the client."
