export type Policy = {
  name: string
  renewal: string | null
}

export const policies: Record<string, Policy> = {
  maya: { name: "Maya Chen", renewal: "1 March 2027" },
  andre: { name: "Andre Blake", renewal: "20 August 2027" },
  priya: { name: "Priya Shah", renewal: "4 January 2027" },
  noah: { name: "Noah Berg", renewal: "14 June 2027" },
  lena: { name: "Lena Ortiz", renewal: "9 November 2026" },
}
