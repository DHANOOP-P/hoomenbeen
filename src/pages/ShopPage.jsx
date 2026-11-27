import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard, { ProductSkeleton } from '../components/ui/ProductCard'
import { categories, getCollection } from '../data/catalog'
import { useCatalog } from '../hooks/useCatalog'
import { usePageMeta } from '../hooks/usePageMeta'
import { applyFilters } from '../lib/filters'
import { PAGE_SIZE } from '../lib/format'

const sorts = [
  { value: 'latest', label: 'Latest arrivals' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
]

export default function ShopPage() {
  const { products, status, error, reload } = useCatalog()
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') || ''
  const collection = searchParams.get('collection') || ''
  const q = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || 'latest'
  const availability = searchParams.get('availability') || 'all'
  const spotlight = searchParams.get('spotlight') || ''
  const page = Math.max(1, Number(searchParams.get('page') || 1))

  const collectionTitle = getCollection(collection)?.title
  const heading = category || collectionTitle || (spotlight === 'new' ? 'New arrivals' : spotlight === 'trending' ? 'Trending' : 'The shop')

  usePageMeta(
    `${heading} — Hoomen Been`,
    'Browse shirts, t-shirts, trousers, jeans, jackets, and accessories from Hoomen Been.',
  )

  const filtered = useMemo(
    () => applyFilters(products, { category, collection, q, sort, availability, spotlight }),
    [products, category, collection, q, sort, availability, spotlight],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE) || 1)

  function setFilter(key, value) {
    const params = new URLSearchParams(searchParams)
    const isDefault =
      value == null ||
      value === '' ||
      (key === 'sort' && value === 'latest') ||
      (key === 'availability' && value === 'all') ||
      (key === 'page' && String(value) === '1')
    if (isDefault) params.delete(key)
    else params.set(key, String(value))
    if (key !== 'page') params.delete('page')
    setSearchParams(params, { replace: key === 'q' })
  }

  useEffect(() => {
    if (status !== 'ready') return
    if (page > pageCount) setFilter('page', '1')
    // setFilter is recreated each render; page clamping only needs these values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageCount, status])

  const safePage = Math.min(page, pageCount)
  const start = (safePage - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  const chips = [
    category ? { key: 'category', label: category } : null,
    collectionTitle ? { key: 'collection', label: collectionTitle } : null,
    spotlight === 'new' ? { key: 'spotlight', label: 'New arrivals' } : null,
    spotlight === 'trending' ? { key: 'spotlight', label: 'Trending' } : null,
    availability === 'in' ? { key: 'availability', label: 'In stock' } : null,
    availability === 'out' ? { key: 'availability', label: 'Sold out' } : null,
    q ? { key: 'q', label: q } : null,
  ].filter(Boolean)

  return (
    <div className="section pt-10 md:pt-14">
      <div className="shell">
        <p className="eyebrow text-ash">Shop</p>
        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="h-section">{heading}</h1>
          <p className="text-sm text-smoke">
            {status === 'ready' ? `${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}` : 'Loading the edit'}
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <aside className="h-fit space-y-8 lg:sticky lg:top-28">
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                setFilter('q', String(data.get('q') || '').trim())
              }}
            >
              <label htmlFor="shop-search" className="eyebrow text-ash">
                Search
              </label>
              <input
                id="shop-search"
                name="q"
                key={q}
                defaultValue={q}
                placeholder="Search pieces"
                className="field mt-2"
              />
              <button type="submit" className="btn btn-line mt-4 w-full">
                Search
              </button>
            </form>

            <fieldset>
              <legend className="eyebrow text-ash">Category</legend>
              <div className="mt-3 grid gap-2">
                <FilterButton active={!category} onClick={() => setFilter('category', '')}>
                  All categories
                </FilterButton>
                {categories.map((item) => (
                  <FilterButton
                    key={item.name}
                    active={category === item.name}
                    onClick={() => setFilter('category', category === item.name ? '' : item.name)}
                  >
                    {item.name}
                  </FilterButton>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow text-ash">Availability</legend>
              <div className="mt-3 grid gap-2">
                {[
                  ['all', 'All pieces'],
                  ['in', 'In stock'],
                  ['out', 'Sold out'],
                ].map(([value, label]) => (
                  <FilterButton key={value} active={availability === value} onClick={() => setFilter('availability', value)}>
                    {label}
                  </FilterButton>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="eyebrow text-ash">Sort</span>
              <select
                value={sort}
                onChange={(event) => setFilter('sort', event.target.value)}
                className="field mt-2 bg-transparent"
              >
                {sorts.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </aside>

          <div id="catalogue">
            {chips.length > 0 ? (
              <div className="mb-8 flex flex-wrap items-center gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setFilter(chip.key, '')}
                    className="border border-stone px-3 py-2 text-[11px] tracking-[0.16em] uppercase"
                  >
                    {chip.label} ×
                  </button>
                ))}
                <button type="button" onClick={() => setSearchParams({})} className="px-3 py-2 text-[11px] tracking-[0.16em] uppercase">
                  Clear all
                </button>
              </div>
            ) : null}

            <p className="sr-only" aria-live="polite">
              {status === 'loading' ? 'Loading products' : `${filtered.length} products`}
            </p>

            {status === 'error' ? (
              <div className="border border-stone px-6 py-16 text-center" role="alert">
                <h2 className="font-display text-4xl">The edit could not be loaded.</h2>
                <p className="mx-auto mt-3 max-w-md text-smoke">{error}</p>
                <button type="button" onClick={reload} className="btn btn-solid mt-8">
                  Try again
                </button>
              </div>
            ) : null}

            {status === 'loading' ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </div>
            ) : null}

            {status === 'ready' && visible.length === 0 ? (
              <div className="border border-stone px-6 py-16 text-center">
                <h2 className="font-display text-4xl">No pieces match this edit.</h2>
                <p className="mx-auto mt-3 max-w-md text-smoke">
                  Try another category, or clear the filters to see everything currently in the house.
                </p>
                <button type="button" onClick={() => setSearchParams({})} className="btn btn-line mt-8">
                  Clear filters
                </button>
              </div>
            ) : null}

            {status === 'ready' && visible.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {pageCount > 1 ? (
                  <nav className="mt-14 flex flex-wrap items-center justify-between gap-4" aria-label="Pagination">
                    <button
                      type="button"
                      className="btn btn-line"
                      disabled={safePage === 1}
                      onClick={() => setFilter('page', String(safePage - 1))}
                    >
                      Previous
                    </button>
                    <p className="text-sm text-smoke">
                      {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}
                    </p>
                    <div className="flex gap-2">
                      {Array.from({ length: pageCount }, (_, index) => {
                        const number = index + 1
                        return (
                          <button
                            key={number}
                            type="button"
                            aria-current={number === safePage ? 'page' : undefined}
                            onClick={() => setFilter('page', String(number))}
                            className={`grid h-11 w-11 place-items-center border text-sm ${number === safePage ? 'border-ink bg-ink text-paper' : 'border-stone'}`}
                          >
                            {number}
                          </button>
                        )
                      })}
                    </div>
                    <button
                      type="button"
                      className="btn btn-line"
                      disabled={safePage === pageCount}
                      onClick={() => setFilter('page', String(safePage + 1))}
                    >
                      Next
                    </button>
                  </nav>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`py-1 text-left text-sm transition ${active ? 'text-ink' : 'text-ash hover:text-ink'}`}
    >
      {children}
    </button>
  )
}
