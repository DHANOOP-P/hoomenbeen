export const PAGE_SIZE = 9

export function formatPrice(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function shopHref(filters = {}) {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  const query = params.toString()
  return query ? `/shop?${query}` : '/shop'
}

export function availabilityLabel(inStock) {
  if (inStock === true) return 'In stock'
  if (inStock === false) return 'Sold out'
  return 'Availability not listed'
}
