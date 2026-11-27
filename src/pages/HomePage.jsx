import AboutPreview from '../components/home/AboutPreview'
import CategoryGrid from '../components/home/CategoryGrid'
import CollectionBanners from '../components/home/CollectionBanners'
import Hero from '../components/home/Hero'
import ProductSection from '../components/home/ProductSection'
import SeasonBand from '../components/home/SeasonBand'
import FaqList from '../components/ui/FaqList'
import Reveal from '../components/ui/Reveal'
import { faqs } from '../data/catalog'
import { useCatalog } from '../hooks/useCatalog'
import { usePageMeta } from '../hooks/usePageMeta'
import { shopHref } from '../lib/format'

export default function HomePage() {
  usePageMeta(
    'Hoomen Been — Defined by Style',
    "Hoomen Been is a premium men's fashion house. Explore shirts, tailoring, denim, outerwear, and accessories.",
  )
  const { products, status } = useCatalog()
  const arrivals = products
    .filter((item) => item.isNewArrival)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)
  const trending = products
    .filter((item) => item.isTrending)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)

  return (
    <>
      <Hero />
      <CategoryGrid />
      <SeasonBand />
      <ProductSection
        id="new-arrivals"
        eyebrow="Just in"
        title="New arrivals"
        text="The latest pieces to enter the house. Same palette, new proportions."
        products={arrivals}
        status={status}
        viewAll={shopHref({ spotlight: 'new' })}
      />
      <ProductSection
        id="trending"
        eyebrow="Trending now"
        title="Best of Hoomenbeen"
        text="Pieces asked for most often this month. A trending mark appears only when the piece is marked as such."
        products={trending}
        status={status}
        viewAll={shopHref({ spotlight: 'trending' })}
      />
      <CollectionBanners />
      <AboutPreview />
      <section className="section pt-0">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow text-ash">Questions</p>
              <h2 className="h-section mt-3">Before you visit the edit.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
