"""The same harness on a deploy.

A change ships when the tests passed and there is something to deploy.
The harness, not this file, refuses to ship the same service and sha twice.
"""

from ship_harness import Item, State, Stop, hold


def setup(api) -> None:
    api.key(release_key)
    api.check("tests", tests_passed)
    api.check("diff", has_diff)
    api.ship_reason(why_ship)


def release_key(item: Item) -> str:
    payload = item.payload
    return f"{payload['service']}|{payload['sha']}"


def tests_passed(item: Item, state: State) -> Stop | None:
    if item.payload.get("tests") == "passed":
        return None
    return hold("Tests have not passed.")


def has_diff(item: Item, state: State) -> Stop | None:
    diff = item.payload.get("diff")
    if isinstance(diff, int) and not isinstance(diff, bool) and diff > 0:
        return None
    return hold("Nothing to deploy.")


def why_ship(item: Item, state: State) -> str:
    return f"Tests passed. Deploy {item.payload['service']} {item.payload['sha']}."
