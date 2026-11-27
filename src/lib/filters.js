import { getCollection } from '../data/catalog'

export function applyFilters(products, filters) {
  const { category = '', collection = '', q = '', availability = 'all', sort = 'latest', spotlight = '' } = filters
  let list = products.slice()

  if (category) list = list.filter((item) => item.category === category)
  if (collection) list = list.filter((item) => item.collection === collection)
  if (spotlight === 'new') list = list.filter((item) => item.isNewArrival)
  if (spotlight === 'trending') list = list.filter((item) => item.isTrending)
  if (availability === 'in') list = list.filter((item) => item.inStock === true)
  if (availability === 'out') list = list.filter((item) => item.inStock === false)

  const needle = q.trim().toLowerCase()
  if (needle) {
    list = list.filter((item) => {
      const collectionTitle = getCollection(item.collection)?.title || ''
      return `${item.name} ${item.category} ${item.description} ${collectionTitle}`.toLowerCase().includes(needle)
    })
  }

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return list
}
