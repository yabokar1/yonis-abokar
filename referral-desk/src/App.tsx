import { useState } from "react"
import { taken } from "./domain/book"
import { runIntake } from "./domain/pipeline"
import { samples } from "./domain/samples"
import { scanners } from "./domain/scanners"
import { DAY, emptyBoard, HOURS, type Board, type IntakeResult, type StepKind } from "./domain/types"

const stepLabel: Record<StepKind, string> = {
  received: "Received",
  parsed: "Parsed",
  order_created: "Order created",
  slot_claimed: "Slot claimed",
  slot_refused: "Slot refused",
  reminder_queued: "Reminder queued",
}

export function App() {
  const [text, setText] = useState(samples[0].text)
  const [activeSample, setActiveSample] = useState(samples[0].id)
  const [board, setBoard] = useState<Board>(emptyBoard())
  const [last, setLast] = useState<IntakeResult | null>(null)

  function chooseSample(id: string) {
    const sample = samples.find((item) => item.id === id)
    if (!sample) return
    setActiveSample(id)
    setText(sample.text)
  }

  function run() {
    const result = runIntake(text, board)
    setBoard(result.board)
    setLast(result)
  }

  function reset() {
    setBoard(emptyBoard())
    setLast(null)
  }

  return (
    <div className="desk">
      <header className="top">
        <div>
          <p className="kicker">Synthetic imaging intake</p>
          <h1>Referral desk</h1>
        </div>
        <p className="note">
          Fictional patients and clinics. One scanner hour can be claimed once.
        </p>
      </header>

      <main className="layout">
        <section className="fax" aria-label="Referral">
          <div className="samples" role="group" aria-label="Sample referrals">
            {samples.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className={sample.id === activeSample ? "chip is-on" : "chip"}
                onClick={() => chooseSample(sample.id)}
              >
                {sample.label}
              </button>
            ))}
          </div>
          <label className="field-label" htmlFor="fax">
            Fax
          </label>
          <textarea
            id="fax"
            value={text}
            onChange={(event) => {
              setActiveSample("")
              setText(event.target.value)
            }}
            spellCheck={false}
          />
          <div className="actions">
            <button type="button" className="run" onClick={run}>
              Run intake
            </button>
            <button type="button" className="quiet" onClick={reset}>
              Clear board
            </button>
          </div>
          {last ? <Timeline result={last} /> : <p className="idle">Run a fax to open an order.</p>}
        </section>

        <section className="board" aria-label="Tuesday scanner hours">
          <div className="board-head">
            <h2>{DAY} scanner hours</h2>
            <p>{board.claims.length} claimed</p>
          </div>
          {scanners.map((scanner) => (
            <article key={`${scanner.site}-${scanner.modality}`} className="scanner">
              <h3>
                {scanner.site}
                <span>{scanner.modality}</span>
              </h3>
              <ol>
                {HOURS.map((hour) => {
                  const claim = board.claims.find(
                    (item) =>
                      item.site === scanner.site &&
                      item.modality === scanner.modality &&
                      item.hour === hour,
                  )
                  const busy = taken(board, scanner.site, scanner.modality, hour)
                  return (
                    <li key={hour} className={busy ? "hour is-taken" : "hour"}>
                      <time>{hour}</time>
                      <span>{claim ? `${claim.patient} · ${claim.exam}` : "Open"}</span>
                      {claim ? <em>{claim.orderId}</em> : null}
                    </li>
                  )
                })}
              </ol>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

function Timeline({ result }: { result: IntakeResult }) {
  return (
    <div className={`result is-${result.status}`}>
      <p className="status">{statusCopy(result)}</p>
      <ol className="steps">
        {result.steps.map((step) => (
          <li key={step.kind}>
            <span>{stepLabel[step.kind]}</span>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function statusCopy(result: IntakeResult): string {
  if (result.status === "booked" && result.orderId) return `${result.orderId} booked`
  if (result.status === "refused" && result.orderId) return `${result.orderId} refused`
  return "Held for a complete fax"
}
