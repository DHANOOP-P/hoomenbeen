import { Link } from 'react-router-dom'
import { imagery } from '../../data/catalog'
import CoverImage from '../ui/CoverImage'
import Reveal from '../ui/Reveal'

export default function AboutPreview() {
  return (
    <section className="section pt-0">
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative min-h-[460px] overflow-hidden bg-charcoal lg:min-h-[640px]">
            <CoverImage
              src={imagery.about}
              alt="Man seated in a tailored jacket"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div>
            <p className="eyebrow text-ash">The house</p>
            <h2 className="h-section mt-3">Clothes with a point of view.</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-smoke">
              <p>
                Hoomen Been is a men's fashion house built around restraint. Black, ivory, charcoal, and the odd note of indigo. Nothing louder than the cut.
              </p>
              <p>
                The philosophy is simple: style is what remains after the trend leaves. We make shirts, tailoring, denim, and outerwear that can be worn hard and still look considered.
              </p>
              <p>
                Quality here is not a label. It is the shoulder that keeps its line, the cloth that softens instead of shining, and the stitch you do not have to think about.
              </p>
            </div>
            <Link to="/about" className="btn btn-line mt-8">
              Read more
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
