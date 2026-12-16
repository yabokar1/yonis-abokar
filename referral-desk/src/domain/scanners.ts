import type { Modality } from "./types"

export type Scanner = {
  site: string
  modality: Modality
}

export const scanners: Scanner[] = [
  { site: "Northline Imaging", modality: "MRI" },
  { site: "Northline Imaging", modality: "CT" },
  { site: "Harbour View Imaging", modality: "Ultrasound" },
]
