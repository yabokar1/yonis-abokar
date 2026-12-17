import { policies, type Policy } from "./book"
import { rule, type Rule } from "./manual"

export type Kind = "answer" | "ask" | "handoff" | "held"

export type Decision = {
  kind: Kind
  reply: string
  rule: Rule | null
  reason: string
}

const rental = /airbnb|short-?term rental|weekend rental|rent(ing|ed)? (it |the condo )?out|few nights/i
const loss = /fire|claim|flood|stolen|break-?in|is (this|the|my) loss covered|am i covered for/i
const renewal = /renew(al|s)?|when does (my |the )?policy/i
const youthful =
  /g1|g2|under 25|17-year|17 year|sixteen|teen|main driver|principal/i
const quote = /quote|civic|auto|car|insure my|coverage for my (car|auto|honda)/i

export function decide(text: string, clientId: string): Decision {
  const policy = policies[clientId]
  if (!policy) {
    return handoff(null, "No policy record for this number. A broker should open the file.")
  }

  if (rental.test(text)) {
    const line = rule("HM-HOME-9")
    return answer(
      line,
      `${policy.name}, short-term rental is excluded. I can't confirm coverage.`,
      "The wording excludes it, so the desk must not say yes.",
    )
  }

  if (loss.test(text)) {
    return handoff(
      rule("HM-CLAIM-3"),
      `${policy.name} asked whether a loss is covered. The thread goes to a licensed broker.`,
    )
  }

  if (renewal.test(text) && !quote.test(text)) {
    const line = rule("HM-SVC-1")
    if (!policy.renewal) {
      return ask(line, "Which policy should I look up?")
    }
    return answer(
      line,
      `${policy.name}, the policy renews on ${policy.renewal}.`,
      "A renewal date is on the policy record.",
    )
  }

  if (youthful.test(text) && /g1|g2|17|under 25|teen/i.test(text)) {
    return handoff(
      rule("HM-AUTO-6"),
      `${policy.name} wants a principal operator under 25, or on a G1 or G2. The desk does not bind that.`,
    )
  }

  if (quote.test(text)) {
    const age = readAge(text)
    const hasFullG = /\bfull g\b|\bg licence\b|\bg license\b|\bholds a g\b/i.test(text)
    const ontario = /toronto|ontario/i.test(text)
    if (age === null) return ask(rule("HM-AUTO-2"), "What is the principal operator's age?")
    if (!hasFullG) return ask(rule("HM-AUTO-2"), "Does the principal operator hold a full G?")
    if (!ontario) return ask(rule("HM-AUTO-2"), "Is the vehicle garaged in Ontario?")
    if (age < 25) {
      return handoff(
        rule("HM-AUTO-6"),
        `${policy.name}, the principal operator is ${age}. That file goes to a licensed broker.`,
      )
    }
    const line = rule("HM-AUTO-2")
    return answer(
      line,
      `${policy.name}, a private passenger auto with a principal operator aged ${age}, full G, in Ontario is in appetite for liability, collision, and comprehensive. A licensed broker still binds it. I don't have a rate, so this is not a premium.`,
      "The risk matches the appetite line. No premium is invented.",
    )
  }

  return handoff(null, "No manual line matches this text. A broker should read it.")
}

export function reviewDraft(draft: string): Decision {
  const promisesRental =
    /covered|yes|included|we can write/i.test(draft) && rental.test(draft)
  if (promisesRental) {
    const line = rule("HM-HOME-9")
    return {
      kind: "held",
      reply: draft,
      rule: line,
      reason: "This reply confirms short-term rental. HM-HOME-9 says not to. It does not send.",
    }
  }
  if (/\$\s?\d/.test(draft)) {
    return {
      kind: "held",
      reply: draft,
      rule: null,
      reason: "This reply states a premium, and no rate guide was cited. It does not send.",
    }
  }
  return {
    kind: "answer",
    reply: draft,
    rule: null,
    reason: "The draft does not promise an excluded coverage or a premium.",
  }
}

function answer(line: Rule, reply: string, reason: string): Decision {
  return { kind: "answer", reply, rule: line, reason }
}

function ask(line: Rule, reply: string): Decision {
  return { kind: "ask", reply, rule: line, reason: "One fact is missing, so the desk asks instead of guessing." }
}

function handoff(line: Rule | null, reason: string): Decision {
  const reply = line
    ? `Hand the thread to a licensed broker. Source ${line.id}.`
    : "Hand the thread to a licensed broker."
  return { kind: "handoff", reply, rule: line, reason }
}

function readAge(text: string): number | null {
  const match = text.match(/\b(\d{2})\b/)
  if (!match) return null
  const age = Number(match[1])
  if (age < 16 || age > 99) return null
  return age
}

export function clientPolicy(clientId: string): Policy | undefined {
  return policies[clientId]
}
