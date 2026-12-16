export const DAY = "Tue"

export const HOURS = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00"] as const

export type Hour = (typeof HOURS)[number]

export type Modality = "MRI" | "CT" | "Ultrasound" | "X-ray"

export type Referral = {
  patient: string
  dob: string
  phone: string
  exam: string
  modality: Modality
  site: string
  referrer: string
  hour: Hour
  memberId: string
  contrast: boolean
  allergy: boolean
  studyKey: string
  note: string
}

export type ParseGap = {
  ok: false
  missing: string[]
}

export type ParseOk = {
  ok: true
  referral: Referral
}

export type ParseResult = ParseOk | ParseGap

export type Order = {
  orderId: string
  patient: string
  dob: string
  phone: string
  exam: string
  modality: Modality
  site: string
  hour: Hour
  referrer: string
  studyKey: string
}

export type Desk = {
  orders: Order[]
  nextId: number
}

export type StepKind =
  | "received"
  | "parsed"
  | "duplicate"
  | "coverage"
  | "safety"
  | "routed"
  | "slot_claimed"
  | "held"
  | "reminder_queued"

export type Step = {
  kind: StepKind
  detail: string
}

export type DecisionKind = "booked" | "moved" | "held" | "duplicate"

export type Decision = {
  kind: DecisionKind
  orderId: string | null
  headline: string
  steps: Step[]
  referral: Referral | null
  desk: Desk
  site: string | null
  hour: Hour | null
}

export function emptyDesk(): Desk {
  return { orders: [], nextId: 1001 }
}

export function isHour(value: string): value is Hour {
  return (HOURS as readonly string[]).includes(value)
}

export function studyKey(patient: string, dob: string, exam: string): string {
  return `${patient.trim().toLowerCase()}|${dob.trim()}|${exam.trim().toLowerCase()}`
}
