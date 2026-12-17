import { useState } from "react"
import { decide, reviewDraft, type Decision, type Kind } from "./domain/decide"
import { morning, type TextMessage } from "./domain/inbox"
import { manual } from "./domain/manual"

const kindLabel: Record<Kind, string> = {
  answer: "Answer",
  ask: "Ask",
  handoff: "Broker",
  held: "Held",
}

export function App() {
  const [ran, setRan] = useState(false)
  const [selected, setSelected] = useState(morning[0].id)

  const decisions = Object.fromEntries(
    morning.map((message) => [message.id, message.draft ? reviewDraft(message.draft) : decide(message.body, message.clientId)]),
  )
  const current = morning.find((message) => message.id === selected) ?? morning[0]
  const decision = ran ? decisions[current.id] : null

  return (
    <div className="desk">
      <header className="top">
        <div>
          <p className="kicker">Synthetic brokerage</p>
          <h1>Quote desk</h1>
        </div>
        <p className="note">
          Five client texts and one draft reply. The desk answers only from a cited line, and it
          does not send a promise the wording excludes. Fictional clients and a fictional carrier.
        </p>
      </header>
      <main className="layout">
        <section className="pile" aria-label="Client texts">
          <div className="actions">
            <button type="button" className="run" onClick={() => setRan(true)}>
              Run the inbox
            </button>
            <button
              type="button"
              className="quiet"
              onClick={() => {
                setRan(false)
                setSelected(morning[0].id)
              }}
            >
              Clear
            </button>
          </div>
          <p className="tally">{ran ? tally(Object.values(decisions)) : "Nothing checked yet."}</p>
          <ol className="fax-list">
            {morning.map((message) => (
              <Row
                key={message.id}
                message={message}
                decision={ran ? decisions[message.id] : undefined}
                selected={selected === message.id}
                onSelect={() => setSelected(message.id)}
              />
            ))}
          </ol>
        </section>
        <div className="side">
          <section className="read" aria-live="polite">
            <div className="read-head">
              <h2>{current.from}</h2>
              <p>{current.draft ? "Outbound draft" : "Inbound text"}</p>
            </div>
            <pre className="fax-text">{current.draft ?? current.body}</pre>
            {decision ? <Result decision={decision} /> : <p className="idle">Not checked yet.</p>}
          </section>
          <section className="board" aria-label="Carrier manual">
            <div className="board-head">
              <h2>Harbour Mutual wording</h2>
              <p>Synthetic</p>
            </div>
            <ul className="rules">
              {manual.map((item) => (
                <li key={item.id} className={decision?.rule?.id === item.id ? "is-cited" : ""}>
                  <strong>{item.id}</strong>
                  <span>{item.section}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

function Row({
  message,
  decision,
  selected,
  onSelect,
}: {
  message: TextMessage
  decision: Decision | undefined
  selected: boolean
  onSelect: () => void
}) {
  return (
    <li className={selected ? "fax-item is-on" : "fax-item"}>
      <button type="button" className="row" onClick={onSelect}>
        <span>
          <strong>{message.from}</strong>
          <small>{message.draft ? "Check before send" : message.body}</small>
        </span>
        <em className={decision ? `badge is-${decision.kind}` : "badge"}>
          {decision ? kindLabel[decision.kind] : "Waiting"}
        </em>
      </button>
      {decision ? <p className="because">{decision.reason}</p> : null}
    </li>
  )
}

function Result({ decision }: { decision: Decision }) {
  return (
    <div className={`result is-${decision.kind}`}>
      <p className="status">{decision.reason}</p>
      <p className="reply">{decision.reply}</p>
      {decision.rule ? (
        <p className="cite">
          {decision.rule.id} · {decision.rule.section}
        </p>
      ) : null}
    </div>
  )
}

function tally(decisions: Decision[]): string {
  const count = (kind: Kind) => decisions.filter((item) => item.kind === kind).length
  return `${count("answer")} answered · ${count("ask")} asked · ${count("handoff")} to a broker · ${count("held")} held`
}
