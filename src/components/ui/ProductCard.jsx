import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { availabilityLabel, formatPrice } from '../../lib/format'
import CoverImage from './CoverImage'

export function ProductSkeleton({ tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className={`aspect-[3/4] ${dark ? 'bg-white/10' : 'bg-mist'}`} />
      <div className={`mt-4 h-2.5 w-16 ${dark ? 'bg-white/10' : 'bg-stone'}`} />
      <div className={`mt-3 h-4 w-3/4 ${dark ? 'bg-white/15' : 'bg-stone'}`} />
      <div className={`mt-3 h-3 w-24 ${dark ? 'bg-white/10' : 'bg-mist'}`} />
    </div>
  )
}

export default function ProductCard({ product, tone = 'light' }) {
  const dark = tone === 'dark'
  const image = product.images?.[0]

  return (
    <Link to={`/product/${product.id}`} className={`group block min-w-0 ${dark ? 'text-paper' : 'text-ink'}`}>
      <article>
        <div className="relative aspect-[3/4] overflow-hidden bg-mist">
          <CoverImage
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
            {product.isNewArrival ? (
              <span className="bg-paper px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-ink uppercase">
                New arrival
              </span>
            ) : null}
            {product.isTrending ? (
              <span className="border border-paper/80 bg-ink/35 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-paper uppercase backdrop-blur-sm">
                Trending
              </span>
            ) : null}
          </div>
        </div>
        <div className="pt-4">
          <p className={`eyebrow ${dark ? 'text-white/50' : 'text-ash'}`}>{product.category}</p>
          <h3 className="mt-2 text-sm font-semibold tracking-tight break-words">{product.name}</h3>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span>{formatPrice(product.price)}</span>
            <span className={product.inStock === false ? 'text-ash' : dark ? 'text-white/70' : 'text-smoke'}>
              {availabilityLabel(product.inStock)}
            </span>
          </div>
          <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase">
            View product
            <ArrowUpRight size={14} className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    </Link>
  )
}
