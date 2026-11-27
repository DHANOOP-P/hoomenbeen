import { products as localProducts } from '../data/catalog'
import { api, remoteApiConfigured } from './api'

/**
 * Product integration.
 * There is no backend in this folder, so the local catalog is the source of truth.
 * When VITE_API_URL is set, the client calls GET /api/products on that origin.
 * No contact endpoint is called.
 */

let cache = null
let inflight = null

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function asText(value) {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'object') return value.name || value.title || value.slug || ''
  return String(value)
}

function readStock(raw) {
  if (typeof raw.inStock === 'boolean') return raw.inStock
  if (typeof raw.isAvailable === 'boolean') return raw.isAvailable
  if (typeof raw.availability === 'boolean') return raw.availability
  if (typeof raw.availability === 'string') {
    const value = raw.availability.toLowerCase()
    if (['in', 'in stock', 'instock', 'available'].includes(value)) return true
    if (['out', 'sold out', 'soldout', 'unavailable', 'out of stock'].includes(value)) return false
  }
  if (typeof raw.stock === 'number') return raw.stock > 0
  return null
}

export function normalizeProduct(raw) {
  if (!raw || typeof raw !== 'object') return null
  const images = Array.isArray(raw.images)
    ? raw.images.filter(Boolean)
    : [raw.image, raw.imageUrl, raw.thumbnail].filter(Boolean)
  const colors = Array.isArray(raw.colors)
    ? raw.colors
    : Array.isArray(raw.colours)
      ? raw.colours
      : []

  return {
    id: String(raw._id || raw.id || ''),
    name: raw.name || raw.title || 'Untitled piece',
    price: Number(raw.price) || 0,
    category: asText(raw.category) || 'Uncategorised',
    collection: typeof raw.collection === 'string' ? raw.collection : raw.collection?.slug || asText(raw.collection),
    description: typeof raw.description === 'string' ? raw.description : '',
    images,
    sizes: Array.isArray(raw.sizes) ? raw.sizes.map(asText).filter(Boolean) : [],
    colors: colors.map(asText).filter(Boolean),
    inStock: readStock(raw),
    isNewArrival: Boolean(raw.isNewArrival ?? raw.newArrival),
    isTrending: Boolean(raw.isTrending ?? raw.trending),
    createdAt: raw.createdAt || raw.created_at || '',
  }
}

async function loadLocal() {
  await wait(220)
  return localProducts.map(normalizeProduct).filter((item) => item?.id)
}

async function loadRemote() {
  let data
  try {
    const response = await api.get('/api/products')
    data = response.data
  } catch (err) {
    const message = err.response?.data?.message || 'The collection could not be reached.'
    throw new Error(message)
  }

  const list = Array.isArray(data) ? data : data?.products || data?.data || null
  if (!Array.isArray(list)) throw new Error('The product response was not a list.')
  return list.map(normalizeProduct).filter((item) => item?.id)
}

export function peekProducts() {
  return cache
}

export function clearCatalogCache() {
  cache = null
}

export async function fetchProducts({ force = false } = {}) {
  if (force) cache = null
  if (cache) return cache
  if (inflight) return inflight

  inflight = (remoteApiConfigured ? loadRemote() : loadLocal())
    .then((list) => {
      cache = list
      return list
    })
    .finally(() => {
      inflight = null
    })

  return inflight
}
