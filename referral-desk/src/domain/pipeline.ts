import { addOrder, slotLabel } from "./book"
import { coverageOf } from "./coverage"
import { parseReferral } from "./parse"
import { place, prepFor } from "./route"
import { DAY, type Decision, type Desk, type Referral, type Step } from "./types"

export function decide(text: string, desk: Desk): Decision {
  const received: Step = {
    kind: "received",
    detail: `Fax received, ${text.trim().length} characters.`,
  }
  const parsed = parseReferral(text)
  if (!parsed.ok) {
    const detail = `Missing ${parsed.missing.join(", ")}.`
    return {
      kind: "held",
      orderId: null,
      headline: `Held. ${detail}`,
      steps: [received, { kind: "parsed", detail }, { kind: "held", detail: "No order opened." }],
      referral: null,
      desk,
      site: null,
      hour: null,
    }
  }

  const referral = parsed.referral
  const read: Step = {
    kind: "parsed",
    detail: `${referral.patient} · ${referral.exam} · ${referral.site} · ${DAY} ${referral.hour}`,
  }

  const existing = desk.orders.find((order) => order.studyKey === referral.studyKey)
  if (existing) {
    return {
      kind: "duplicate",
      orderId: existing.orderId,
      headline: `Already ${existing.orderId} for this exam.`,
      steps: [
        received,
        read,
        {
          kind: "duplicate",
          detail: `${existing.orderId} is already open for ${existing.patient}, ${existing.exam}, at ${slotLabel(existing.site, existing.modality, existing.hour)}. The fax was not booked again.`,
        },
      ],
      referral,
      desk,
      site: existing.site,
      hour: existing.hour,
    }
  }

  if (referral.contrast && referral.allergy) {
    const detail = "Contrast exam, and the fax states an allergy."
    return hold(desk, referral, `Held. ${detail}`, [
      received,
      read,
      { kind: "safety", detail },
      { kind: "held", detail: "No scanner hour claimed." },
    ])
  }

  const coverage = coverageOf(referral.memberId)
  if (coverage !== "active") {
    const detail =
      coverage === "missing"
        ? "No member id on the fax."
        : coverage === "inactive"
          ? `Member ${referral.memberId} is not active.`
          : `Member ${referral.memberId} is not on file.`
    return hold(desk, referral, `Held. ${detail}`, [
      received,
      read,
      { kind: "coverage", detail },
      { kind: "held", detail: "No scanner hour claimed." },
    ])
  }

  const placement = place(desk, referral)
  if (!placement) {
    const detail = `No open ${referral.modality} hour left today.`
    return hold(desk, referral, `Held. ${detail}`, [
      received,
      read,
      { kind: "coverage", detail: `Member ${referral.memberId} is active.` },
      { kind: "routed", detail },
      { kind: "held", detail: "No scanner hour claimed." },
    ])
  }

  const opened = addOrder(desk, {
    patient: referral.patient,
    dob: referral.dob,
    phone: referral.phone,
    exam: referral.exam,
    modality: referral.modality,
    site: placement.site,
    hour: placement.hour,
    referrer: referral.referrer,
    studyKey: referral.studyKey,
  })
  const where = slotLabel(placement.site, referral.modality, placement.hour)
  const safety: Step = {
    kind: "safety",
    detail: referral.contrast ? "Contrast exam. No allergy stated." : "No contrast conflict.",
  }
  const reminder: Step = {
    kind: "reminder_queued",
    detail: `Text ${referral.phone} the night before: ${referral.exam} at ${placement.site}, ${DAY} ${placement.hour}. ${prepFor(referral.modality, referral.contrast)}`,
  }

  if (!placement.moved) {
    return {
      kind: "booked",
      orderId: opened.orderId,
      headline: `Booked ${where}.`,
      steps: [
        received,
        read,
        { kind: "coverage", detail: `Member ${referral.memberId} is active.` },
        safety,
        { kind: "slot_claimed", detail: `${opened.orderId} claimed ${where}.` },
        reminder,
      ],
      referral,
      desk: opened.desk,
      site: placement.site,
      hour: placement.hour,
    }
  }

  return {
    kind: "moved",
    orderId: opened.orderId,
    headline: `Moved to ${where}. ${placement.why}`,
    steps: [
      received,
      read,
      { kind: "coverage", detail: `Member ${referral.memberId} is active.` },
      safety,
      { kind: "routed", detail: placement.detail },
      { kind: "slot_claimed", detail: `${opened.orderId} claimed ${where}.` },
      reminder,
    ],
    referral,
    desk: opened.desk,
    site: placement.site,
    hour: placement.hour,
  }
}

function hold(desk: Desk, referral: Referral, headline: string, steps: Step[]): Decision {
  return {
    kind: "held",
    orderId: null,
    headline,
    steps,
    referral,
    desk,
    site: null,
    hour: null,
  }
}
