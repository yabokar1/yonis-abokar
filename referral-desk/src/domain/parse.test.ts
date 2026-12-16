import { describe, expect, it } from "vitest"
import { parseReferral, readHour } from "./parse"
import { statesAllergy, usesContrast } from "./safety"

describe("readHour", () => {
  it("reads a 24-hour clock and morning words", () => {
    expect(readHour("Tuesday 09:00")).toBe("09:00")
    expect(readHour("2:00 pm")).toBe("14:00")
    expect(readHour("next morning slot")).toBe("09:00")
    expect(readHour("Tuesday 07:00")).toBeNull()
  })
})

describe("parseReferral", () => {
  it("strips the clinic name off the referring physician", () => {
    const parsed = parseReferral(`From: Dr. Lena Cho, Harbour Family Medicine
To: Northline Imaging
Re: MRI right knee
Patient: Avery Quinn
DOB: 1992-04-18
Phone: 416-555-0148
Member: PH-10482
When: Tuesday 09:00
Knee pain after a fall. No contrast.`)
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    expect(parsed.referral.referrer).toBe("Dr. Lena Cho")
    expect(parsed.referral.site).toBe("Northline Imaging")
    expect(parsed.referral.memberId).toBe("PH-10482")
    expect(parsed.referral.contrast).toBe(false)
    expect(parsed.referral.allergy).toBe(false)
  })
})

describe("safety flags", () => {
  it("treats a stated no-contrast line as safe", () => {
    expect(usesContrast("MRI right knee", "No contrast.")).toBe(false)
    expect(statesAllergy("No allergy stated.")).toBe(false)
  })

  it("flags contrast plus a gadolinium allergy", () => {
    expect(usesContrast("MRI brain with contrast", "Headaches.")).toBe(true)
    expect(statesAllergy("Allergy to gadolinium.")).toBe(true)
  })
})
