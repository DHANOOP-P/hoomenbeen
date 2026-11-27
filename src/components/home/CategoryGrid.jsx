import { Link } from 'react-router-dom'
import { categories } from '../../data/catalog'
import { shopHref } from '../../lib/format'
import CoverImage from '../ui/CoverImage'

const lines = {
  Shirts: 'Sharp collars, worn every day.',
  'T-Shirts': 'Heavyweight tees, cut clean.',
  Trousers: 'Tailored lines with easy cloth.',
  Jeans: 'Denim that keeps its shape.',
  Jackets: 'Outerwear with a quiet shoulder.',
  Accessories: 'The pieces that finish the look.',
}

export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-ink text-paper">
      <div className="shell grid gap-8 py-8 sm:grid-cols-2 xl:grid-cols-3 md:py-10">
        {categories.map((category) => (
          <Link key={category.name} to={shopHref({ category: category.name })} className="group flex items-center gap-4">
            <span className="relative h-28 w-[4.6rem] shrink-0 overflow-hidden bg-charcoal sm:h-32 sm:w-24">
              <CoverImage
                src={category.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-[0.14em] uppercase">{category.name}</span>
              <span className="mt-1 block max-w-[14rem] text-sm leading-snug text-white/70">{lines[category.name]}</span>
              <span className="mt-3 inline-block border-b border-white/70 pb-0.5 text-[11px] font-semibold tracking-[0.12em] uppercase">
                Shop {category.name}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
