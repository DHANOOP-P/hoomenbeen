import { Link } from 'react-router-dom'
import { brand, categories, collections } from '../../data/catalog'
import { shopHref } from '../../lib/format'
import BrandLogo from '../ui/BrandLogo'

const year = new Date().getFullYear()

const visit = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-paper text-ink">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-4">
        <div>
          <BrandLogo className="h-8" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-smoke">
            A men's fashion house for precise cuts and quiet colour. Clothes made to be worn, kept, and remembered.
          </p>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase">Visit</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {visit.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition hover:opacity-60">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase">Shop</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {categories.map((item) => (
              <li key={item.name}>
                <Link to={shopHref({ category: item.name })} className="transition hover:opacity-60">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm text-smoke">
            <li className="text-ink">{brand.city}</li>
            <li>{brand.visit}</li>
            <li>{brand.hours}</li>
            <li>
              <a href={`mailto:${brand.email}`} className="text-ink underline underline-offset-4">
                {brand.email}
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex gap-5 text-sm font-medium">
            {brand.socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell overflow-hidden border-t border-stone py-8">
        <BrandLogo className="w-full opacity-15" />
        <div className="mt-6 flex flex-col gap-2 text-xs tracking-[0.12em] text-ash uppercase sm:flex-row sm:justify-between">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <p>
            {collections.length} edits · {brand.city}
          </p>
        </div>
      </div>
    </footer>
  )
}
