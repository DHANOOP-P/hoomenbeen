import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import CoverImage from '../components/ui/CoverImage'
import ProductCard, { ProductSkeleton } from '../components/ui/ProductCard'
import { collections } from '../data/catalog'
import { useCatalog } from '../hooks/useCatalog'
import { usePageMeta } from '../hooks/usePageMeta'
import { shopHref } from '../lib/format'

export default function CollectionsPage() {
  const { slug } = useParams()
  const { products, status } = useCatalog()
  usePageMeta(
    'Collections — Hoomen Been',
    'Explore the Casual, Premium, Everyday Essentials, and New Season collections.',
  )

  useEffect(() => {
    if (!slug) return
    const node = document.getElementById(slug)
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [slug, status])

  return (
    <div className="pb-8">
      <header className="shell pt-12 pb-4 md:pt-16">
        <p className="eyebrow text-ash">Collections</p>
        <h1 className="h-section mt-3 max-w-3xl">Four edits. One house.</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-smoke">
          Each collection is a way of dressing, not a sale category. Explore the cloth, then open the pieces that belong to it.
        </p>
      </header>

      {collections.map((collection, index) => {
        const pieces = products.filter((item) => item.collection === collection.slug)
        const reversed = index % 2 === 1
        return (
          <section id={collection.slug} key={collection.slug} className="section">
            <div className="shell">
              <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-10">
                <Link
                  to={shopHref({ collection: collection.slug })}
                  className={`group relative min-h-[420px] overflow-hidden bg-charcoal lg:min-h-[620px] ${reversed ? 'lg:order-2' : ''}`}
                >
                  <CoverImage
                    src={collection.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/30" />
                </Link>
                <div className={`flex flex-col justify-center py-4 lg:px-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="eyebrow text-ash">{collection.kicker}</p>
                  <h2 className="mt-3 font-display text-5xl leading-none md:text-6xl">{collection.title}</h2>
                  <p className="mt-5 max-w-md leading-relaxed text-smoke">{collection.description}</p>
                  <Link to={shopHref({ collection: collection.slug })} className="btn btn-line mt-8 w-fit">
                    Explore Collection
                  </Link>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
                {status === 'loading'
                  ? Array.from({ length: 4 }, (_, skeleton) => <ProductSkeleton key={skeleton} />)
                  : pieces.map((product) => <ProductCard key={product.id} product={product} />)}
                {status === 'ready' && pieces.length === 0 ? (
                  <p className="text-smoke">Pieces from this edit are being prepared.</p>
                ) : null}
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
