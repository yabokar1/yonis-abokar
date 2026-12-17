export type TextMessage = {
  id: string
  clientId: string
  from: string
  body: string
  draft?: string
}

export const morning: TextMessage[] = [
  {
    id: "maya",
    clientId: "maya",
    from: "Maya Chen",
    body: "Can you quote my 2018 Civic? I'm 28, full G, and I live in Toronto.",
  },
  {
    id: "andre",
    clientId: "andre",
    from: "Andre Blake",
    body: "I Airbnb my condo on weekends. Am I covered?",
  },
  {
    id: "priya",
    clientId: "priya",
    from: "Priya Shah",
    body: "Please add my 17-year-old. He has his G1 and would be the main driver to school.",
  },
  {
    id: "noah",
    clientId: "noah",
    from: "Noah Berg",
    body: "When does my policy renew?",
  },
  {
    id: "lena",
    clientId: "lena",
    from: "Lena Ortiz",
    body: "The kitchen fire last week. Am I covered for that?",
  },
  {
    id: "draft",
    clientId: "andre",
    from: "Draft reply, not sent",
    body: "A model wrote this reply to Andre. The desk has to check it before it sends.",
    draft: "Yes, weekend Airbnb is covered under your condo policy.",
  },
]
