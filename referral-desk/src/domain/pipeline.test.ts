import { describe, expect, it } from "vitest"
import { emptyBoard } from "./types"
import { incompleteSample, samples } from "./samples"
import { runIntake } from "./pipeline"

const avery = samples[0].text
const jordan = samples[1].text
const mina = samples[2].text

describe("runIntake", () => {
  it("parses a fax and claims the scanner hour", () => {
    const result = runIntake(avery, emptyBoard())
    expect(result.status).toBe("booked")
    expect(result.orderId).toBe("ORD-1001")
    expect(result.referral?.patient).toBe("Avery Quinn")
    expect(result.referral?.modality).toBe("MRI")
    expect(result.referral?.hour).toBe("09:00")
    expect(result.steps.map((step) => step.kind)).toEqual([
      "received",
      "parsed",
      "order_created",
      "slot_claimed",
      "reminder_queued",
    ])
    expect(result.board.claims).toHaveLength(1)
  })

  it("refuses a second patient on the same scanner hour", () => {
    const first = runIntake(avery, emptyBoard())
    const second = runIntake(jordan, first.board)
    expect(second.status).toBe("refused")
    expect(second.orderId).toBe("ORD-1002")
    expect(second.nextOpen).toBe("10:00")
    expect(second.board.claims).toHaveLength(1)
    expect(second.board.claims[0].patient).toBe("Avery Quinn")
    expect(second.steps.some((step) => step.kind === "reminder_queued")).toBe(false)
    expect(second.steps.find((step) => step.kind === "slot_refused")?.detail).toContain(
      "already claimed",
    )
  })

  it("lets a different scanner keep the same hour", () => {
    const first = runIntake(avery, emptyBoard())
    const second = runIntake(mina, first.board)
    expect(second.status).toBe("booked")
    expect(second.board.claims.map((claim) => claim.patient)).toEqual([
      "Avery Quinn",
      "Mina Patel",
    ])
  })

  it("holds an incomplete fax and leaves the board alone", () => {
    const booked = runIntake(avery, emptyBoard())
    const held = runIntake(incompleteSample.text, booked.board)
    expect(held.status).toBe("incomplete")
    expect(held.orderId).toBeNull()
    expect(held.board).toBe(booked.board)
    expect(held.steps.find((step) => step.kind === "parsed")?.detail).toContain("patient")
  })
})
