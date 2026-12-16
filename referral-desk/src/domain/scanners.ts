import type { Modality } from "./types"

export type Site = {
  site: string
  modalities: Modality[]
}

export const sites: Site[] = [
  { site: "Northline Imaging", modalities: ["MRI", "CT"] },
  { site: "Harbour View Imaging", modalities: ["Ultrasound", "X-ray"] },
  { site: "Eastline Imaging", modalities: ["MRI", "CT"] },
]

export function canonicalSite(value: string): string {
  const lower = value.trim().toLowerCase()
  for (const site of sites) {
    const token = site.site.toLowerCase().replace(" imaging", "")
    if (lower === site.site.toLowerCase() || lower.includes(token)) return site.site
  }
  return value.trim()
}

export function offers(site: string, modality: Modality): boolean {
  return sites.some((item) => item.site === site && item.modalities.includes(modality))
}

export function scanners(): { site: string; modality: Modality }[] {
  return sites.flatMap((site) => site.modalities.map((modality) => ({ site: site.site, modality })))
}
