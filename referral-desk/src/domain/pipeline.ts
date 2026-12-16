import { claimHour, nextOpenHour, slotLabel } from "./book"
import { parseReferral } from "./parse"
import { DAY, type Board, type IntakeResult, type Step } from "./types"

export function runIntake(text: string, board: Board): IntakeResult {
  const received: Step = {
    kind: "received",
    detail: `Fax received, ${text.trim().length} characters.`,
  }
  const parsed = parseReferral(text)
  if (!parsed.ok) {
    return {
      board,
      steps: [
        received,
        {
          kind: "parsed",
          detail: `Held. Missing ${parsed.missing.join(", ")}.`,
        },
      ],
      referral: null,
      orderId: null,
      status: "incomplete",
      nextOpen: null,
    }
  }

  const referral = parsed.referral
  const openAfter = nextOpenHour(board, referral.site, referral.modality, referral.hour)
  const outcome = claimHour(board, {
    patient: referral.patient,
    site: referral.site,
    modality: referral.modality,
    hour: referral.hour,
    exam: referral.exam,
  })

  const steps: Step[] = [
    received,
    {
      kind: "parsed",
      detail: `${referral.patient} · ${referral.exam} · ${referral.site} · ${DAY} ${referral.hour}`,
    },
    {
      kind: "order_created",
      detail: `${outcome.orderId} opened for ${referral.referrer}.`,
    },
  ]

  if (!outcome.claimed) {
    const later = openAfter ? `${DAY} ${openAfter}` : "no later hour today"
    steps.push({
      kind: "slot_refused",
      detail: `Refused ${DAY} ${referral.hour}. That ${referral.modality} hour is already claimed. Next open hour is ${later}.`,
    })
    return {
      board: outcome.board,
      steps,
      referral,
      orderId: outcome.orderId,
      status: "refused",
      nextOpen: openAfter,
    }
  }

  steps.push(
    {
      kind: "slot_claimed",
      detail: `Claimed ${slotLabel(referral.site, referral.modality, referral.hour)}.`,
    },
    {
      kind: "reminder_queued",
      detail: `Text ${referral.phone} the night before: ${referral.exam} at ${referral.site}, ${DAY} ${referral.hour}.`,
    },
  )

  return {
    board: outcome.board,
    steps,
    referral,
    orderId: outcome.orderId,
    status: "booked",
    nextOpen: null,
  }
}
