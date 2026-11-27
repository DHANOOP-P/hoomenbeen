import { Link } from 'react-router-dom'
import { collections } from '../../data/catalog'
import CoverImage from '../ui/CoverImage'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function CollectionBanners() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="The edits"
            title="Our collections"
            text="Four ways of dressing. Each one is a complete idea, from cloth to colour."
          />
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-2">
          {collections.map((collection, index) => (
            <Reveal key={collection.slug} className={index === 0 ? 'lg:col-span-2' : ''} delay={index * 50}>
              <Link
                to={`/collections/${collection.slug}`}
                className={`group relative block overflow-hidden bg-charcoal ${index === 0 ? 'h-[72vh] min-h-[460px]' : 'h-[58vh] min-h-[380px]'}`}
              >
                <CoverImage
                  src={collection.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 text-paper md:p-10">
                  <p className="eyebrow text-white/65">{collection.kicker}</p>
                  <h3 className="max-w-xl text-4xl leading-none font-bold tracking-tight uppercase md:text-6xl">{collection.title}</h3>
                  <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">{collection.description}</p>
                  <span className="btn btn-ghost w-fit">Explore Collection</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
