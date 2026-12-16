import { useState } from "react"
import { decide } from "./domain/pipeline"
import { extraSamples, morning, type Sample } from "./domain/samples"
import { scanners } from "./domain/scanners"
import {
  DAY,
  emptyDesk,
  HOURS,
  type Decision,
  type DecisionKind,
  type Desk,
  type Hour,
  type StepKind,
} from "./domain/types"

const stepLabel: Record<StepKind, string> = {
  received: "Received",
  parsed: "Parsed",
  duplicate: "Duplicate",
  coverage: "Coverage",
  safety: "Safety",
  routed: "Routed",
  slot_claimed: "Slot claimed",
  held: "Held",
  reminder_queued: "Reminder queued",
}

const kindLabel: Record<DecisionKind, string> = {
  booked: "Booked",
  moved: "Moved",
  held: "Held",
  duplicate: "Duplicate",
}

export function App() {
  const [desk, setDesk] = useState<Desk>(emptyDesk())
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const [selected, setSelected] = useState(morning[0].id)
  const [custom, setCustom] = useState("")

  const selectedSample = [...morning, ...extraSamples].find((sample) => sample.id === selected)
  const selectedDecision = decisions[selected] ?? null

  function runMorning() {
    let next = emptyDesk()
    const log: Record<string, Decision> = {}
    for (const sample of morning) {
      const decision = decide(sample.text, next)
      next = decision.desk
      log[sample.id] = decision
    }
    setDesk(next)
    setDecisions(log)
    setSelected(morning[0].id)
  }

  function decideOne(sample: Sample) {
    if (decisions[sample.id]) return
    const decision = decide(sample.text, desk)
    setDesk(decision.desk)
    setDecisions({ ...decisions, [sample.id]: decision })
    setSelected(sample.id)
  }

  function decideCustom() {
    const text = custom.trim()
    if (!text) return
    const decision = decide(text, desk)
    setDesk(decision.desk)
    setDecisions({ ...decisions, custom: decision })
    setSelected("custom")
  }

  function reset() {
    setDesk(emptyDesk())
    setDecisions({})
    setSelected(morning[0].id)
  }

  return (
    <div className="desk">
      <header className="top">
        <div>
          <p className="kicker">Synthetic imaging intake</p>
          <h1>Referral desk</h1>
        </div>
        <p className="note">
          Eight faxes arrive before the scanners open. The desk books the hour, moves the patient, or
          holds the fax, and writes the reason. Fictional patients.
        </p>
      </header>

      <main className="layout">
        <section className="pile" aria-label="Tuesday morning faxes">
          <div className="actions">
            <button type="button" className="run" onClick={runMorning}>
              Run the morning
            </button>
            <button type="button" className="quiet" onClick={reset}>
              Clear
            </button>
          </div>
          <p className="tally">{tally(decisions)}</p>
          <ol className="fax-list">
            {morning.map((sample) => (
              <FaxRow
                key={sample.id}
                sample={sample}
                decision={decisions[sample.id]}
                selected={selected === sample.id}
                onSelect={() => setSelected(sample.id)}
              />
            ))}
          </ol>
          <div className="extras">
            {extraSamples.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className={selected === sample.id ? "chip is-on" : "chip"}
                onClick={() => {
                  setSelected(sample.id)
                  decideOne(sample)
                }}
              >
                {sample.blurb}
              </button>
            ))}
          </div>
          <details className="paste">
            <summary>Paste a fax</summary>
            <textarea
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
              spellCheck={false}
              aria-label="Fax text"
              placeholder={"From:\nTo:\nRe:\nPatient:\nDOB:\nPhone:\nMember:\nWhen:"}
            />
            <button type="button" className="quiet" onClick={decideCustom}>
              Decide this fax
            </button>
          </details>
        </section>

        <div className="side">
          <section className="read" aria-live="polite" aria-label="Decision">
            {selected === "custom" && decisions.custom ? (
              <DecisionView
                title="Pasted fax"
                blurb="Checked against the board as it stands"
                text={custom}
                decision={decisions.custom}
              />
            ) : selectedSample ? (
              <>
                <DecisionView
                  title={selectedSample.patient}
                  blurb={selectedSample.blurb}
                  text={selectedSample.text}
                  decision={selectedDecision}
                />
                {selectedDecision ? null : (
                  <button type="button" className="run second" onClick={() => decideOne(selectedSample)}>
                    Decide this fax
                  </button>
                )}
              </>
            ) : null}
          </section>
          <Board desk={desk} />
        </div>
      </main>
    </div>
  )
}

function FaxRow({
  sample,
  decision,
  selected,
  onSelect,
}: {
  sample: Sample
  decision: Decision | undefined
  selected: boolean
  onSelect: () => void
}) {
  return (
    <li className={selected ? "fax-item is-on" : "fax-item"}>
      <button type="button" className="row" onClick={onSelect}>
        <span>
          <strong>{sample.patient}</strong>
          <small>{sample.blurb}</small>
        </span>
        <em className={decision ? `badge is-${decision.kind}` : "badge"}>{decision ? kindLabel[decision.kind] : "Waiting"}</em>
      </button>
      {decision ? <p className="because">{decision.headline}</p> : null}
    </li>
  )
}

function DecisionView({
  title,
  blurb,
  text,
  decision,
}: {
  title: string
  blurb: string
  text: string
  decision: Decision | null
}) {
  return (
    <>
      <div className="read-head">
        <h2>{title}</h2>
        <p>{blurb}</p>
      </div>
      {decision ? (
        <div className={`result is-${decision.kind}`}>
          <p className="status">{decision.headline}</p>
          <ol className="steps">
            {decision.steps.map((step) => (
              <li key={step.kind}>
                <span>{stepLabel[step.kind]}</span>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="idle">Not decided yet. The first fax to claim an hour keeps it.</p>
      )}
      <pre className="fax-text">{text.trim()}</pre>
    </>
  )
}

function Board({ desk }: { desk: Desk }) {
  return (
    <section className="board" aria-label="Tuesday scanner hours">
      <div className="board-head">
        <h2>{DAY} scanner hours</h2>
        <p>{desk.orders.length} claimed</p>
      </div>
      <div className="grid-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Scanner</th>
              {HOURS.map((hour) => (
                <th key={hour} scope="col">
                  {hour}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scanners().map((scanner) => (
              <tr key={`${scanner.site}-${scanner.modality}`}>
                <th scope="row">
                  {scanner.site.replace(" Imaging", "")}
                  <span>{scanner.modality}</span>
                </th>
                {HOURS.map((hour) => (
                  <HourCell key={hour} desk={desk} site={scanner.site} modality={scanner.modality} hour={hour} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function HourCell({
  desk,
  site,
  modality,
  hour,
}: {
  desk: Desk
  site: string
  modality: "MRI" | "CT" | "Ultrasound" | "X-ray"
  hour: Hour
}) {
  const order = desk.orders.find(
    (item) => item.site === site && item.modality === modality && item.hour === hour,
  )
  if (!order) return <td className="open" aria-label="Open">–</td>
  return (
    <td className="taken" title={`${order.orderId} · ${order.patient} · ${order.exam}`}>
      <strong>{order.patient.split(" ")[0]}</strong>
      <span>{order.exam}</span>
    </td>
  )
}

function tally(decisions: Record<string, Decision>): string {
  const values = morning.map((sample) => decisions[sample.id]).filter((item): item is Decision => Boolean(item))
  if (values.length === 0) return "Arrival order. Nothing decided yet."
  const count = (kind: DecisionKind) => values.filter((item) => item.kind === kind).length
  return `${count("booked")} booked · ${count("moved")} moved · ${count("held")} held · ${count("duplicate")} duplicate`
}
