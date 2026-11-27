import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="relative mx-auto min-h-[640px] max-w-[1480px] md:min-h-[760px]">
        <p aria-hidden="true" className="hero-mark">
          Hoomenbeen
        </p>
        <img
          src="/brand/hero.png"
          alt="Man in a long coat and cap walking"
          className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[78%] w-auto max-w-[min(100%,720px)] -translate-x-1/2 object-contain object-bottom md:h-[90%]"
        />

        <div className="absolute top-8 left-5 z-20 md:top-12 md:left-10">
          <p className="max-w-[9rem] text-[12px] leading-snug font-medium tracking-[0.16em] text-ink uppercase">
            Fashion
            <br />
            that moves
            <br />
            with you.
          </p>
          <span className="mt-3 block h-px w-10 bg-ink" />
        </div>

        <p className="absolute top-[46%] right-5 z-20 text-right text-[11px] leading-relaxed font-medium tracking-[0.18em] text-ink uppercase md:right-10">
          New
          <br />
          collection
          <br />
          2026
        </p>

        <div className="absolute bottom-6 left-5 z-20 flex flex-wrap items-center gap-4 md:bottom-8 md:left-10">
          <Link to="/shop" className="btn btn-solid">
            Shop now
          </Link>
          <Link to="/collections" className="text-[12px] font-semibold tracking-[0.08em] uppercase underline decoration-ink underline-offset-4">
            Explore new in
          </Link>
        </div>
      </div>
    </section>
  )
}
