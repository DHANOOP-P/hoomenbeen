import { useCallback, useEffect, useState } from 'react'
import { fetchProducts, peekProducts } from '../services/catalog'

export function useCatalog() {
  const [products, setProducts] = useState(() => peekProducts() ?? [])
  const [status, setStatus] = useState(() => (peekProducts() ? 'ready' : 'loading'))
  const [error, setError] = useState('')

  useEffect(() => {
    if (peekProducts()) return undefined
    let live = true
    fetchProducts()
      .then((list) => {
        if (!live) return
        setProducts(list)
        setStatus('ready')
      })
      .catch((err) => {
        if (!live) return
        setError(err.message || 'The collection could not be loaded.')
        setStatus('error')
      })
    return () => {
      live = false
    }
  }, [])

  const reload = useCallback(async () => {
    setStatus('loading')
    setError('')
    try {
      const list = await fetchProducts({ force: true })
      setProducts(list)
      setStatus('ready')
    } catch (err) {
      setError(err.message || 'The collection could not be loaded.')
      setStatus('error')
    }
  }, [])

  return { products, status, error, reload }
}
