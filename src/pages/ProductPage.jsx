import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CoverImage from '../components/ui/CoverImage'
import ProductCard from '../components/ui/ProductCard'
import { getCollection } from '../data/catalog'
import { useCatalog } from '../hooks/useCatalog'
import { usePageMeta } from '../hooks/usePageMeta'
import { availabilityLabel, formatPrice, shopHref } from '../lib/format'

const swatches = {
  Black: '#111111',
  Ivory: '#f3eee6',
  White: '#ffffff',
  Charcoal: '#2e2e2e',
  Stone: '#b7b1a8',
  Indigo: '#1d2944',
  Ecru: '#e4d8c4',
  Sand: '#cbbda6',
  Steel: '#9aa0a6',
  Tobacco: '#6a4b34',
  Olive: '#5d6249',
  Tortoise: '#6d4b32',
}

export default function ProductPage() {
  const { id } = useParams()
  const { products, status, error, reload } = useCatalog()
  const product = products.find((item) => item.id === id)
  const [picked, setPicked] = useState(null)
  const usingPick = picked?.id === product?.id
  const imageIndex = usingPick ? picked.imageIndex : 0
  const size = usingPick ? picked.size : product?.sizes?.[0] || ''
  const color = usingPick ? picked.color : product?.colors?.[0] || ''

  function choose(partial) {
    setPicked({ id: product.id, imageIndex, size, color, ...partial })
  }

  usePageMeta(
    product ? `${product.name} — Hoomen Been` : 'Product — Hoomen Been',
    product?.description || 'View this piece from the Hoomen Been edit.',
  )

  const related = product
    ? [
        ...products.filter((item) => item.id !== product.id && item.category === product.category),
        ...products.filter(
          (item) => item.id !== product.id && item.category !== product.category && item.collection === product.collection,
        ),
      ].slice(0, 4)
    : []

  if (status === 'loading') return <ProductSkeleton />

  if (status === 'error') {
    return (
      <div className="shell py-24 text-center" role="alert">
        <h1 className="font-display text-5xl">This piece could not be loaded.</h1>
        <p className="mt-4 text-smoke">{error}</p>
        <button type="button" onClick={reload} className="btn btn-solid mt-8">
          Try again
        </button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shell py-24 text-center">
        <p className="eyebrow text-ash">Missing piece</p>
        <h1 className="mt-4 font-display text-5xl">This piece is not in the edit.</h1>
        <Link to="/shop" className="btn btn-line mt-8">
          Back to shop
        </Link>
      </div>
    )
  }

  const images = product.images?.length ? product.images : ['']
  const activeImage = images[Math.min(imageIndex, images.length - 1)]
  const collection = getCollection(product.collection)

  return (
    <article className="section pt-8 md:pt-12">
      <div className="shell">
        <nav className="eyebrow flex flex-wrap gap-2 text-ash" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-ink">Shop</Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-mist">
              <CoverImage key={activeImage} src={activeImage} alt={product.name} priority className="page-enter h-full w-full object-cover" />
            </div>
            {images.length > 1 ? (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    aria-label={`Show image ${index + 1}`}
                    aria-pressed={index === imageIndex}
                    onClick={() => choose({ imageIndex: index })}
                    className={`relative aspect-[3/4] overflow-hidden bg-mist ${index === imageIndex ? 'ring-1 ring-ink' : 'opacity-70'}`}
                  >
                    <CoverImage src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-wrap gap-2">
              {product.isNewArrival ? <span className="eyebrow border border-ink px-2 py-1">New arrival</span> : null}
              {product.isTrending ? <span className="eyebrow border border-ink px-2 py-1">Trending</span> : null}
            </div>
            <p className="eyebrow mt-5 text-ash">{product.category}</p>
            <h1 className="mt-3 text-4xl leading-none font-bold tracking-tight uppercase md:text-6xl">{product.name}</h1>
            <p className="mt-5 font-display text-4xl">{formatPrice(product.price)}</p>
            <p className={`mt-3 text-sm ${product.inStock === false ? 'text-ash' : 'text-smoke'}`}>
              {availabilityLabel(product.inStock)}
            </p>

            {product.description ? (
              <p className="mt-8 max-w-md leading-relaxed text-smoke">{product.description}</p>
            ) : (
              <p className="mt-8 text-smoke">No description has been provided for this piece.</p>
            )}

            {product.sizes.length > 0 ? (
              <fieldset className="mt-8">
                <legend className="eyebrow text-ash">Sizes</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={size === item}
                      onClick={() => choose({ size: item })}
                      className={`min-h-11 min-w-11 border px-3 py-2 text-sm ${size === item ? 'border-ink bg-ink text-paper' : 'border-stone'}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            {product.colors.length > 0 ? (
              <fieldset className="mt-8">
                <legend className="eyebrow text-ash">Colours {color ? `— ${color}` : ''}</legend>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colors.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-label={item}
                      aria-pressed={color === item}
                      onClick={() => choose({ color: item })}
                      className={`grid h-11 w-11 place-items-center border ${color === item ? 'border-ink' : 'border-stone'}`}
                    >
                      <span
                        className="h-6 w-6 border border-black/10"
                        style={{ background: swatches[item] || '#d0d0d0' }}
                      />
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <dl className="mt-8 grid gap-3 border-t border-stone pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ash">Category</dt>
                <dd>
                  <Link to={shopHref({ category: product.category })} className="underline underline-offset-4">
                    {product.category}
                  </Link>
                </dd>
              </div>
              {collection ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-ash">Collection</dt>
                  <dd>
                    <Link to={`/collections/${collection.slug}`} className="underline underline-offset-4">
                      {collection.title}
                    </Link>
                  </dd>
                </div>
              ) : null}
            </dl>

            <Link to={shopHref({ category: product.category })} className="btn btn-solid mt-8">
              Continue browsing
            </Link>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 md:mt-28">
            <h2 className="h-section">Related pieces</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}

function ProductSkeleton() {
  return (
    <div className="shell py-12" aria-hidden="true">
      <div className="grid animate-pulse gap-10 lg:grid-cols-12">
        <div className="aspect-[4/5] bg-mist lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <div className="h-3 w-24 bg-stone" />
          <div className="h-14 w-4/5 bg-mist" />
          <div className="h-8 w-32 bg-stone" />
          <div className="h-24 w-full bg-mist" />
        </div>
      </div>
    </div>
  )
}
