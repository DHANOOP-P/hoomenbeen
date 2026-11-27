import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, shopHref } from '../../lib/format'
import { fetchProducts } from '../../services/catalog'
import CoverImage from '../ui/CoverImage'

export default function SearchDialog({ open, onClose }) {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setStatus(items.length ? 'ready' : 'loading')
  }

  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) return undefined
    let live = true
    fetchProducts()
      .then((list) => {
        if (!live) return
        setItems(list)
        setStatus('ready')
      })
      .catch(() => {
        if (!live) return
        setStatus('error')
      })
    return () => {
      live = false
    }
  }, [open])

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items.filter((item) => item.isNewArrival).slice(0, 4)
    return items
      .filter((item) => `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(needle))
      .slice(0, 6)
  }, [items, query])

  return (
    <div
      className={`fixed inset-0 z-[80] bg-paper text-ink transition duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      hidden={!open}
    >
      <div className="shell flex h-full flex-col py-6 md:py-10">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-ash">Search the edit</p>
          <button type="button" className="grid h-11 w-11 place-items-center" onClick={onClose} aria-label="Close search">
            <X size={20} />
          </button>
        </div>
        <form
          className="mt-8 border-b border-ink"
          onSubmit={(event) => {
            event.preventDefault()
            const term = query.trim()
            if (!term) return
            navigate(shopHref({ q: term }))
            onClose()
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            id="site-search"
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Shirts, denim, outerwear"
            className="w-full bg-transparent py-4 font-display text-4xl outline-none placeholder:text-stone md:text-6xl"
          />
        </form>

        <div className="mt-8 flex-1 overflow-y-auto">
          <p className="eyebrow text-ash">{query.trim() ? 'Results' : 'New arrivals'}</p>
          {status === 'loading' ? <p className="mt-6 text-smoke">Looking through the edit…</p> : null}
          {status === 'error' ? (
            <p className="mt-6 text-smoke" role="alert">
              Search is unavailable right now.
            </p>
          ) : null}
          {status === 'ready' && results.length === 0 ? (
            <p className="mt-6 text-smoke">Nothing matches that search.</p>
          ) : null}
          <ul className="mt-4 divide-y divide-stone">
            {status === 'ready'
              ? results.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={onClose}
                      className="flex items-center gap-4 py-4 transition hover:bg-mist"
                    >
                      <span className="relative h-20 w-16 shrink-0 overflow-hidden bg-mist">
                        <CoverImage src={item.images?.[0]} alt="" className="h-full w-full object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block eyebrow text-ash">{item.category}</span>
                        <span className="mt-1 block truncate font-display text-2xl">{item.name}</span>
                        <span className="mt-1 block text-sm">{formatPrice(item.price)}</span>
                      </span>
                      <ArrowUpRight size={16} />
                    </Link>
                  </li>
                ))
              : null}
          </ul>
          {query.trim() && status === 'ready' ? (
            <Link to={shopHref({ q: query.trim() })} onClick={onClose} className="btn btn-line mt-6">
              View all results
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  )
}
