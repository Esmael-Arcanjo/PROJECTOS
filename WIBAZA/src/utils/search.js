export function normalizeText(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function productMatches(product, query) {
  const normalizedQuery = normalizeText(query)
  if (!normalizedQuery) return true

  const searchable = normalizeText(
    `${product.name} ${product.category} ${product.alt}`,
  )

  return normalizedQuery
    .split(/\s+/)
    .every((term) => searchable.includes(term))
}
