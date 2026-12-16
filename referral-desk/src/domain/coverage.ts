export type Coverage = "active" | "inactive" | "missing" | "unknown"

const members: Record<string, "active" | "inactive"> = {
  "PH-10482": "active",
  "PH-22819": "active",
  "PH-33014": "active",
  "PH-44190": "active",
  "PH-55201": "active",
  "PH-66008": "inactive",
  "PH-77110": "active",
  "PH-88320": "active",
}

export function coverageOf(memberId: string): Coverage {
  const id = memberId.trim().toUpperCase()
  if (!id) return "missing"
  return members[id] ?? "unknown"
}
