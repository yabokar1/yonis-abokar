export type Rule = {
  id: string
  section: string
  text: string
}

/** Synthetic carrier wording. Not a real insurer. */
export const manual: Rule[] = [
  {
    id: "HM-AUTO-2",
    section: "Auto appetite",
    text: "A private passenger auto is in appetite when the principal operator is 25 or older, holds a full G, and lives in Ontario. Liability, collision, and comprehensive may be quoted. A licensed broker binds the policy.",
  },
  {
    id: "HM-AUTO-6",
    section: "Auto referrals",
    text: "If the principal operator is under 25, or the principal holds a G1 or G2, the desk does not bind. Hand the thread to a licensed broker.",
  },
  {
    id: "HM-HOME-4",
    section: "Home appetite",
    text: "An owner-occupied house or condo, used as the client's primary residence, is in appetite.",
  },
  {
    id: "HM-HOME-9",
    section: "Home exclusions",
    text: "Short-term rental, including Airbnb and a rental of a few nights or weekends, is excluded. Do not confirm coverage.",
  },
  {
    id: "HM-SVC-1",
    section: "Service",
    text: "A renewal date is answered from the policy record. A licensed broker is not required.",
  },
  {
    id: "HM-CLAIM-3",
    section: "Claims",
    text: "A question about whether a loss is covered goes to a licensed broker with the full thread.",
  },
]

export function rule(id: string): Rule {
  const found = manual.find((item) => item.id === id)
  if (!found) throw new Error(`Missing rule ${id}`)
  return found
}
