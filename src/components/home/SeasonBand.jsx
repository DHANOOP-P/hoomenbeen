import { BadgeCheck, Ruler, Scissors, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { imagery } from '../../data/catalog'
import CoverImage from '../ui/CoverImage'

const points = [
  { icon: Scissors, title: 'Precise cut', text: 'Shoulders and hems that keep their line.' },
  { icon: Ruler, title: 'Easy cloth', text: 'Fabric chosen for the days you actually have.' },
  { icon: BadgeCheck, title: 'Made to keep', text: 'Pieces that get better after the third wear.' },
  { icon: Store, title: 'Studio visits', text: 'The Bengaluru atelier, by appointment.' },
]

export default function SeasonBand() {
  return (
    <>
      <section className="bg-mist">
        <div className="grid items-center lg:grid-cols-2">
          <div className="px-6 py-14 md:px-16 md:py-20">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase">New season</p>
            <h2 className="mt-3 max-w-md text-5xl leading-[0.9] font-bold tracking-tight uppercase md:text-7xl">
              New
              <br />
              vibes
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-smoke md:text-base">
              Discover everything new right now. Longer lines, quieter colour, and clothes cut to move.
            </p>
            <Link to="/collections/season" className="btn btn-solid mt-8">
              Explore collection
            </Link>
          </div>
          <div className="relative min-h-[420px] bg-stone lg:min-h-[620px]">
            <CoverImage
              src={imagery.portrait}
              alt="Man in a dark overshirt"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>
      <section className="border-y border-stone bg-paper">
        <ul className="shell grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <item.icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="block text-[12px] font-bold tracking-[0.12em] uppercase">{item.title}</span>
                <span className="mt-1 block text-sm text-smoke">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
