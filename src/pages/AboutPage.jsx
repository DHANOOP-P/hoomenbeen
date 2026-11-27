import { Link } from 'react-router-dom'
import CoverImage from '../components/ui/CoverImage'
import Reveal from '../components/ui/Reveal'
import { imagery, principles } from '../data/catalog'
import { usePageMeta } from '../hooks/usePageMeta'

export default function AboutPage() {
  usePageMeta(
    'About — Hoomen Been',
    'The story, philosophy, and craft behind Hoomen Been, a men’s fashion house in Bengaluru.',
  )

  return (
    <>
      <section className="bg-mist">
        <div className="grid items-center lg:grid-cols-2">
          <div className="shell py-14 md:py-20">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase">The house</p>
            <h1 className="mt-3 max-w-xl text-5xl leading-[0.92] font-bold tracking-tight uppercase md:text-7xl">
              Style is what remains.
            </h1>
          </div>
          <div className="relative min-h-[360px] lg:min-h-[520px]">
            <CoverImage
              src={imagery.portrait}
              alt="Portrait of a man in a dark suit"
              priority
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="eyebrow text-ash">Brand story</p>
          </Reveal>
          <Reveal delay={60}>
            <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-smoke">
              <p className="text-3xl leading-snug font-bold tracking-tight text-ink uppercase md:text-4xl">
                Hoomen Been began as a small edit of shirts and trousers for men who were tired of choosing between costume and convenience.
              </p>
              <p>
                The house still works that way. A limited number of pieces, a narrow palette, and a cut that can go from a morning meeting to a late table without a change of clothes.
              </p>
              <p>
                We are based in Bengaluru and design for heat, travel, and rooms that do not need a logo to understand who walked in.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell section grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow text-ash">Philosophy</p>
              <h2 className="h-section mt-3">Quiet confidence, cut properly.</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-smoke">
                Fashion here is not a performance. A collar sits. A trouser breaks once. A jacket closes without pulling. The rest is taste, and taste is mostly editing.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-8">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="border-t border-stone pt-5">
                  <p className="eyebrow text-ash">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-4xl">{item.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-smoke">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col justify-between bg-ink p-8 text-paper md:p-12">
              <p className="eyebrow text-white/50">Mission</p>
              <div>
                <h2 className="mt-10 font-display text-4xl leading-none md:text-5xl">Dress the day you actually have.</h2>
                <p className="mt-5 max-w-md leading-relaxed text-white/70">
                  Make clothes men reach for without a decision. Fit first, cloth second, and no decoration that does not earn its place.
                </p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="flex h-full flex-col justify-between border border-stone p-8 md:p-12">
              <p className="eyebrow text-ash">Vision</p>
              <div>
                <h2 className="mt-10 font-display text-4xl leading-none md:text-5xl">A wardrobe edited down.</h2>
                <p className="mt-5 max-w-md leading-relaxed text-smoke">
                  Fewer pieces, worn more often. A house known for proportion and patience, not for a new colour every month.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative min-h-[420px] overflow-hidden bg-charcoal lg:min-h-[560px]">
              <CoverImage
                src={imagery.craft}
                alt="Rails of tailored clothing in a quiet studio"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={70}>
            <div>
              <p className="eyebrow text-ash">Craft</p>
              <h2 className="h-section mt-3">Quality you notice after the third wear.</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-smoke">
                <p>
                  Seams are set where the body moves. Linings are used only when they help. Buttons are sewn to stay. We would rather remake a shoulder than hide it with a louder fabric.
                </p>
                <p>
                  Craftsmanship, for us, is the unglamorous work: pressing, pattern, and the decision to stop adding.
                </p>
              </div>
              <Link to="/shop" className="btn btn-solid mt-8">
                Shop the edit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
