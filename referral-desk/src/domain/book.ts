import { DAY, HOURS, type Board, type Claim, type Hour, type Modality } from "./types"

export function slotKey(site: string, modality: Modality, hour: Hour): string {
  return `${site}|${modality}|${hour}`
}

export function taken(board: Board, site: string, modality: Modality, hour: Hour): boolean {
  const key = slotKey(site, modality, hour)
  return board.claims.some((claim) => slotKey(claim.site, claim.modality, claim.hour) === key)
}

export function nextOpenHour(
  board: Board,
  site: string,
  modality: Modality,
  after: Hour,
): Hour | null {
  const start = HOURS.indexOf(after)
  for (const hour of HOURS.slice(start + 1)) {
    if (!taken(board, site, modality, hour)) return hour
  }
  return null
}

export function claimHour(
  board: Board,
  claim: Omit<Claim, "orderId">,
): { board: Board; orderId: string; claimed: boolean } {
  const orderId = `ORD-${board.nextId}`
  const next: Board = { ...board, nextId: board.nextId + 1 }
  if (taken(board, claim.site, claim.modality, claim.hour)) {
    return { board: next, orderId, claimed: false }
  }
  return {
    board: { ...next, claims: [...board.claims, { ...claim, orderId }] },
    orderId,
    claimed: true,
  }
}

export function slotLabel(site: string, modality: Modality, hour: Hour): string {
  return `${site} ${modality} · ${DAY} ${hour}`
}
