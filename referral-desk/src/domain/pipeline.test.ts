import { describe, expect, it } from "vitest"
import { addOrder } from "./book"
import { decide } from "./pipeline"
import { extraSamples, morning } from "./samples"
import { emptyDesk, type Desk } from "./types"

const byId = Object.fromEntries(morning.map((sample) => [sample.id, sample.text]))

describe("decide", () => {
  it("books the first fax on the scanner hour it asked for", () => {
    const result = decide(byId.avery, emptyDesk())
    expect(result.kind).toBe("booked")
    expect(result.orderId).toBe("ORD-1001")
    expect(result.site).toBe("Northline Imaging")
    expect(result.hour).toBe("09:00")
    expect(result.steps.map((step) => step.kind)).toEqual([
      "received",
      "parsed",
      "coverage",
      "safety",
      "slot_claimed",
      "reminder_queued",
    ])
    expect(result.steps.find((step) => step.kind === "reminder_queued")?.detail).toContain("No metal")
    expect(result.desk.orders).toHaveLength(1)
  })

  it("moves the second patient to the next hour at the same site", () => {
    const first = decide(byId.avery, emptyDesk())
    const second = decide(byId.jordan, first.desk)
    expect(second.kind).toBe("moved")
    expect(second.orderId).toBe("ORD-1002")
    expect(second.site).toBe("Northline Imaging")
    expect(second.hour).toBe("10:00")
    expect(second.headline).toContain("already claimed")
    expect(second.desk.orders.map((order) => order.patient)).toEqual(["Avery Quinn", "Jordan Hale"])
    expect(second.desk.orders.some((order) => order.site === "Eastline Imaging")).toBe(false)
  })

  it("holds a contrast exam when the fax states an allergy and leaves the hour open", () => {
    const held = decide(byId.sam, emptyDesk())
    expect(held.kind).toBe("held")
    expect(held.orderId).toBeNull()
    expect(held.desk.orders).toHaveLength(0)
    expect(held.headline).toContain("allergy")
    const next = decide(byId.casey, held.desk)
    expect(next.kind).toBe("booked")
    expect(next.hour).toBe("11:00")
    expect(next.steps.find((step) => step.kind === "safety")?.detail).toContain("No allergy")
    expect(next.steps.find((step) => step.kind === "reminder_queued")?.detail).toContain(
      "30 minutes",
    )
  })

  it("moves a CT off a site that has no CT scanner", () => {
    const result = decide(byId.riley, emptyDesk())
    expect(result.kind).toBe("moved")
    expect(result.site).toBe("Northline Imaging")
    expect(result.hour).toBe("10:00")
    expect(result.referral?.modality).toBe("CT")
    expect(result.headline).toContain("no CT scanner")
  })

  it("uses the other CT site when the first capable site is taken at that hour", () => {
    const seeded = fill(emptyDesk(), "Northline Imaging", "CT", "10:00")
    const result = decide(byId.riley, seeded.desk)
    expect(result.kind).toBe("moved")
    expect(result.site).toBe("Eastline Imaging")
    expect(result.hour).toBe("10:00")
  })

  it("does not open a second order for the same exam", () => {
    const first = decide(byId.avery, emptyDesk())
    const again = decide(byId["avery-again"], first.desk)
    expect(again.kind).toBe("duplicate")
    expect(again.orderId).toBe("ORD-1001")
    expect(again.desk).toBe(first.desk)
    expect(again.desk.orders).toHaveLength(1)
  })

  it("holds inactive coverage without taking a slot", () => {
    const noah = extraSamples.find((sample) => sample.id === "noah")
    if (!noah) throw new Error("missing sample")
    const booked = decide(byId.mina, emptyDesk())
    const held = decide(noah.text, booked.desk)
    expect(held.kind).toBe("held")
    expect(held.headline).toContain("not active")
    expect(held.desk.orders).toHaveLength(1)
  })

  it("holds an incomplete fax and leaves the desk alone", () => {
    const incomplete = extraSamples.find((sample) => sample.id === "incomplete")
    if (!incomplete) throw new Error("missing sample")
    const booked = decide(byId.avery, emptyDesk())
    const held = decide(incomplete.text, booked.desk)
    expect(held.kind).toBe("held")
    expect(held.orderId).toBeNull()
    expect(held.desk).toBe(booked.desk)
    expect(held.headline).toContain("patient")
  })

  it("sorts the Tuesday morning pile in arrival order", () => {
    let desk = emptyDesk()
    const rows = morning.map((sample) => {
      const decision = decide(sample.text, desk)
      desk = decision.desk
      return [sample.id, decision.kind, decision.site, decision.hour, decision.orderId]
    })
    expect(rows).toEqual([
      ["avery", "booked", "Northline Imaging", "09:00", "ORD-1001"],
      ["jordan", "moved", "Northline Imaging", "10:00", "ORD-1002"],
      ["alex", "moved", "Eastline Imaging", "09:00", "ORD-1003"],
      ["sam", "held", null, null, null],
      ["riley", "moved", "Northline Imaging", "10:00", "ORD-1004"],
      ["avery-again", "duplicate", "Northline Imaging", "09:00", "ORD-1001"],
      ["mina", "booked", "Harbour View Imaging", "11:00", "ORD-1005"],
      ["casey", "booked", "Northline Imaging", "11:00", "ORD-1006"],
    ])
    expect(desk.orders).toHaveLength(6)
  })
})

function fill(desk: Desk, site: string, modality: "MRI" | "CT" | "Ultrasound" | "X-ray", hour: "08:00" | "09:00" | "10:00" | "11:00" | "13:00" | "14:00") {
  return addOrder(desk, {
    patient: "Seed Patient",
    dob: "1970-01-01",
    phone: "416-555-0100",
    exam: `${modality} seed`,
    modality,
    site,
    hour,
    referrer: "Dr. Seed",
    studyKey: `seed|${site}|${hour}|${modality}`,
  })
}
