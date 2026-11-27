import { Menu, Search, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { brand } from '../../data/catalog'
import BrandLogo from '../ui/BrandLogo'
import SearchDialog from './SearchDialog'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const routeKey = `${location.pathname}${location.search}`
  const [routeSeen, setRouteSeen] = useState(routeKey)
  if (routeSeen !== routeKey) {
    setRouteSeen(routeKey)
    setOpen(false)
    setSearchOpen(false)
  }
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, searchOpen])

  const linkClass = ({ isActive }) =>
    `text-[12px] font-semibold tracking-[0.12em] uppercase transition ${isActive ? 'text-ink' : 'text-ink/70 hover:text-ink'}`

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-[60] bg-paper text-ink">
        <div className="flex h-8 items-center justify-between bg-ink px-4 text-[10px] font-medium tracking-[0.16em] text-paper uppercase md:px-8">
          <p>Fashion that moves with you</p>
          <p className="hidden sm:block">{brand.city}</p>
        </div>
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center border-b border-stone px-4 md:h-[72px] md:px-8">
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <NavLink to="/" end className="justify-self-center" aria-label={`${brand.name} home`}>
            <BrandLogo className="h-6 md:h-7" />
          </NavLink>

          <div className="flex items-center justify-end">
            <button
              type="button"
              className="inline-flex h-11 items-center gap-2 px-2 text-[12px] font-semibold tracking-[0.12em] uppercase"
              aria-label="Search products"
              aria-expanded={searchOpen}
              onClick={() => {
                setOpen(false)
                setSearchOpen(true)
              }}
            >
              <Search size={16} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-paper text-ink transition duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav className="shell flex h-full flex-col justify-start gap-5 overflow-y-auto pt-28 pb-16" aria-label="Mobile">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="text-4xl font-bold tracking-tight uppercase">
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  )
}
