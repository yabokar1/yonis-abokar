import { canonicalSite } from "./scanners"
import { statesAllergy, usesContrast } from "./safety"
import { isHour, studyKey, type Hour, type Modality, type ParseResult } from "./types"

const FIELD =
  /^(from|to|re|patient|dob|phone|when|exam|site|referring|member|allergy)\s*:\s*(.+)$/i

export function parseReferral(text: string): ParseResult {
  const fields = new Map<string, string>()
  const notes: string[] = []
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.toUpperCase() === "FAX") continue
    const match = line.match(FIELD)
    if (!match) {
      notes.push(line)
      continue
    }
    const key = match[1].toLowerCase()
    const value = match[2].trim()
    if (key === "re" || key === "exam") fields.set("exam", value)
    else if (key === "to" || key === "site") fields.set("site", value)
    else if (key === "from" || key === "referring") fields.set("referrer", value)
    else fields.set(key, value)
  }

  const patient = fields.get("patient") ?? ""
  const dob = fields.get("dob") ?? ""
  const phone = fields.get("phone") ?? ""
  const exam = fields.get("exam") ?? ""
  const site = fields.has("site") ? canonicalSite(fields.get("site") ?? "") : ""
  const referrer = cleanReferrer(fields.get("referrer") ?? "")
  const hour = fields.has("when") ? readHour(fields.get("when") ?? "") : null
  const modality = exam ? modalityOf(exam) : null
  const note = [fields.get("allergy"), ...notes].filter(Boolean).join(" ")

  const missing: string[] = []
  if (!patient) missing.push("patient")
  if (!dob) missing.push("date of birth")
  if (!phone) missing.push("phone")
  if (!exam) missing.push("exam")
  else if (!modality) missing.push("modality")
  if (!site) missing.push("site")
  if (!referrer) missing.push("referrer")
  if (!hour) missing.push("hour")

  if (missing.length > 0 || !modality || !hour) {
    return { ok: false, missing }
  }

  return {
    ok: true,
    referral: {
      patient,
      dob,
      phone,
      exam,
      modality,
      site,
      referrer,
      hour,
      memberId: (fields.get("member") ?? "").toUpperCase(),
      contrast: usesContrast(exam, note),
      allergy: statesAllergy(note),
      studyKey: studyKey(patient, dob, exam),
      note,
    },
  }
}

export function modalityOf(exam: string): Modality | null {
  if (/mri/i.test(exam)) return "MRI"
  if (/\bct\b|cat scan/i.test(exam)) return "CT"
  if (/ultrasound|sonogram/i.test(exam)) return "Ultrasound"
  if (/x-?ray/i.test(exam)) return "X-ray"
  return null
}

function cleanReferrer(value: string): string {
  const name = value.split(",")[0]?.trim() ?? ""
  return name.replace(/^dr\.?\s+/i, "Dr. ")
}

export function readHour(value: string): Hour | null {
  if (/morning/i.test(value) && !/\d/.test(value)) return "09:00"
  if (/afternoon/i.test(value) && !/\d/.test(value)) return "13:00"

  const clock = value.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i)
  if (!clock) return null

  let hour = Number(clock[1])
  const minute = clock[2] ?? "00"
  const meridiem = clock[3]?.toLowerCase()
  if (meridiem === "pm" && hour < 12) hour += 12
  if (meridiem === "am" && hour === 12) hour = 0
  if (!Number.isInteger(hour) || hour > 23) return null

  const formatted = `${String(hour).padStart(2, "0")}:${minute}`
  return isHour(formatted) ? formatted : null
}
