import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const WORD = 'HOOMENBEEN'

export default function Hero() {
  const pinRef = useRef(null)
  const stageRef = useRef(null)
  const letterRefs = useRef([])

  useEffect(() => {
    const pin = pinRef.current
    const stage = stageRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!pin || !stage || reduce) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0
      const runway = Math.max(pin.offsetHeight - stage.offsetHeight, 1)
      const traveled = Math.min(runway, Math.max(0, stickyTop - pin.getBoundingClientRect().top))
      const progress = traveled / runway
      const count = WORD.length
      letterRefs.current.forEach((el, index) => {
        if (!el) return
        const local = Math.min(1, Math.max(0, (progress - index / count) * count))
        const eased = local * local
        const tilt = index % 2 === 0 ? -11 : 11
        el.style.transform = `translate3d(0, ${eased * 170}%, 0) rotate(${eased * tilt}deg)`
        el.style.opacity = String(1 - eased)
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={pinRef} className="hero-pin">
      <div ref={stageRef} className="hero-stage">
        <div className="relative mx-auto h-full max-w-[1480px]">
        <p aria-hidden="true" className="hero-mark">
          {WORD.split('').map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              ref={(node) => {
                letterRefs.current[index] = node
              }}
              className="hero-letter"
            >
              {letter}
            </span>
          ))}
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
      </div>
    </section>
  )
}
