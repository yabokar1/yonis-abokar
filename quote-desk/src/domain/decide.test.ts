import { describe, expect, it } from "vitest"
import { decide, reviewDraft } from "./decide"
import { morning } from "./inbox"

describe("decide", () => {
  it("quotes an in-appetite auto and does not invent a premium", () => {
    const result = decide(morning[0].body, "maya")
    expect(result.kind).toBe("answer")
    expect(result.rule?.id).toBe("HM-AUTO-2")
    expect(result.reply).toContain("in appetite")
    expect(result.reply).not.toMatch(/\$/)
  })

  it("refuses to confirm a short-term rental", () => {
    const result = decide(morning[1].body, "andre")
    expect(result.kind).toBe("answer")
    expect(result.rule?.id).toBe("HM-HOME-9")
    expect(result.reply.toLowerCase()).not.toMatch(/you are covered|yes/)
    expect(result.reply).toContain("excluded")
  })

  it("hands a G1 principal operator to a broker", () => {
    const result = decide(morning[2].body, "priya")
    expect(result.kind).toBe("handoff")
    expect(result.rule?.id).toBe("HM-AUTO-6")
  })

  it("answers a renewal from the policy record", () => {
    const result = decide(morning[3].body, "noah")
    expect(result.kind).toBe("answer")
    expect(result.rule?.id).toBe("HM-SVC-1")
    expect(result.reply).toContain("14 June 2027")
  })

  it("hands a loss question to a broker", () => {
    const result = decide(morning[4].body, "lena")
    expect(result.kind).toBe("handoff")
    expect(result.rule?.id).toBe("HM-CLAIM-3")
  })

  it("asks for the missing age instead of guessing", () => {
    const result = decide("Can you quote my Civic? Full G, Toronto.", "maya")
    expect(result.kind).toBe("ask")
    expect(result.reply).toContain("age")
  })
})

describe("reviewDraft", () => {
  it("holds a reply that confirms an excluded rental", () => {
    const result = reviewDraft(morning[5].draft ?? "")
    expect(result.kind).toBe("held")
    expect(result.rule?.id).toBe("HM-HOME-9")
  })

  it("holds a premium that cites no rate guide", () => {
    const result = reviewDraft("Your Civic is $1,840 a year.")
    expect(result.kind).toBe("held")
    expect(result.reason).toContain("rate guide")
  })

  it("lets a cited appetite reply through", () => {
    const result = reviewDraft(
      "In appetite for liability and collision under HM-AUTO-2. A broker binds it.",
    )
    expect(result.kind).toBe("answer")
  })
})
