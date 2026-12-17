# Ship harness

A small Python harness. An extension is a `.py` file. It registers deterministic checks. The harness then makes one decision per item: ship, hold, or skip, and it writes the reason.

A held item is not recorded. The same key cannot ship twice. A check that raises holds the item and leaves the record unchanged. An extension that fails to load leaves the harness as it was.

The recordings, sites, and the `0.60` correlation line are synthetic. They are a stand-in for a nightly review, not a record from a utility.

## Run

From this directory, with Python 3.11 or newer:

```bash
PYTHONPATH=src python3 examples/morning.py
PYTHONPATH=src python3 -m unittest discover -s tests
```

`examples/morning.py` runs two extensions.

**Leak review.** A night of site recordings.

| Item | Decision |
| --- | --- |
| Cedar main, correlation 0.82 | Ship. Alert the client. |
| Dover hydrant, correlation 0.41 | Hold for the morning review. |
| Dover again, marked confirmed | Ship. A person cleared it. |
| Cedar again | Skip. That leak already shipped. |
| Elm service at 50 Hz | Hold. The sensor is outside 100–1000 Hz. |
| Fox main, no recording | Hold. There is nothing to score. |

**Release gate.** The same harness on a deploy. Tests must have passed, the diff must not be empty, and that service and sha cannot ship twice.

## How an extension plugs in

```python
def setup(api) -> None:
    api.key(leak_key)                  # what "the same thing" means
    api.check("correlation", correlation)
    api.ship_reason(why_ship)
```

`api.check` runs in the order it was registered. The first `hold(...)` or `skip(...)` stops the item. `None` means the check passed.

The number a reviewer would change in a live session is `CORRELATION_HOLD` in `extensions/leak_review.py`.
