export const DAY = "Tue"

export const HOURS = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00"] as const

export type Hour = (typeof HOURS)[number]

export type Modality = "MRI" | "CT" | "Ultrasound" | "X-ray"

export type ParsedReferral = {
  patient: string
  dob: string
  phone: string
  exam: string
  modality: Modality
  site: string
  referrer: string
  hour: Hour
}

export type ParseGap = {
  ok: false
  missing: string[]
}

export type ParseOk = {
  ok: true
  referral: ParsedReferral
}

export type ParseResult = ParseOk | ParseGap

export type Claim = {
  orderId: string
  patient: string
  site: string
  modality: Modality
  hour: Hour
  exam: string
}

export type Board = {
  claims: Claim[]
  nextId: number
}

export type StepKind =
  | "received"
  | "parsed"
  | "order_created"
  | "slot_claimed"
  | "slot_refused"
  | "reminder_queued"

export type Step = {
  kind: StepKind
  detail: string
}

export type IntakeStatus = "booked" | "refused" | "incomplete"

export type IntakeResult = {
  board: Board
  steps: Step[]
  referral: ParsedReferral | null
  orderId: string | null
  status: IntakeStatus
  nextOpen: Hour | null
}

export function emptyBoard(): Board {
  return { claims: [], nextId: 1001 }
}

export function isHour(value: string): value is Hour {
  return (HOURS as readonly string[]).includes(value)
}
