import { taken, slotLabel } from "./book"
import { offers, sites } from "./scanners"
import { DAY, HOURS, type Desk, type Hour, type Modality, type Referral } from "./types"

export type Placement = {
  site: string
  hour: Hour
  moved: boolean
  why: string
  detail: string
}

export function place(desk: Desk, referral: Referral): Placement | null {
  const slot = findSlot(desk, referral.modality, referral.site, referral.hour)
  if (!slot) return null

  const moved = slot.site !== referral.site || slot.hour !== referral.hour
  const where = slotLabel(slot.site, referral.modality, slot.hour)
  if (!moved) {
    return {
      ...slot,
      moved: false,
      why: "",
      detail: `Claimed ${where}.`,
    }
  }

  const capable = offers(referral.site, referral.modality)
  const requested = slotLabel(referral.site, referral.modality, referral.hour)
  const why = !capable
    ? `${referral.site} has no ${referral.modality} scanner.`
    : slot.site === referral.site
      ? `${DAY} ${referral.hour} is already claimed.`
      : `${requested} is already claimed.`

  return {
    ...slot,
    moved: true,
    why,
    detail: `${why} Claimed ${where}.`,
  }
}

function findSlot(
  desk: Desk,
  modality: Modality,
  requestedSite: string,
  requestedHour: Hour,
): { site: string; hour: Hour } | null {
  const capable = sites.filter((site) => site.modalities.includes(modality))
  const preferred = offers(requestedSite, modality) ? requestedSite : null
  const others = capable.filter((site) => site.site !== preferred).map((site) => site.site)
  const later = HOURS.slice(HOURS.indexOf(requestedHour) + 1)
  const earlier = HOURS.slice(0, HOURS.indexOf(requestedHour))

  if (preferred && !taken(desk, preferred, modality, requestedHour)) {
    return { site: preferred, hour: requestedHour }
  }
  if (preferred) {
    for (const hour of later) {
      if (!taken(desk, preferred, modality, hour)) return { site: preferred, hour }
    }
  }
  for (const site of others) {
    if (!taken(desk, site, modality, requestedHour)) return { site, hour: requestedHour }
  }
  for (const site of others) {
    for (const hour of later) {
      if (!taken(desk, site, modality, hour)) return { site, hour }
    }
  }
  const anySite = preferred ? [preferred, ...others] : others
  for (const site of anySite) {
    for (const hour of earlier) {
      if (!taken(desk, site, modality, hour)) return { site, hour }
    }
  }
  return null
}

export function prepFor(modality: Modality, contrast: boolean): string {
  if (contrast) return "Contrast exam. Arrive 30 minutes early."
  if (modality === "Ultrasound") return "Nothing to eat for 6 hours."
  if (modality === "MRI") return "No metal. Arrive 20 minutes early."
  if (modality === "CT") return "Arrive 20 minutes early."
  return "Arrive 15 minutes early."
}
