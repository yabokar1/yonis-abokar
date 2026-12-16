export function usesContrast(exam: string, note: string): boolean {
  const text = `${exam} ${note}`
  if (/no contrast/i.test(text)) return false
  return /with contrast|\bcontrast\b/i.test(text)
}

export function statesAllergy(note: string): boolean {
  if (/no known allerg|no allerg/i.test(note)) return false
  if (/gadolinium/i.test(note)) return true
  return /allerg(?:y|ic)/i.test(note) && /contrast|gadolinium/i.test(note)
}
