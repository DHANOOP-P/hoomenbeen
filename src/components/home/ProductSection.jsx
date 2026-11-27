import { Link } from 'react-router-dom'
import ProductCard, { ProductSkeleton } from '../ui/ProductCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function ProductSection({
  id,
  eyebrow,
  title,
  text,
  products,
  status,
  viewAll,
  tone = 'light',
}) {
  const dark = tone === 'dark'
  return (
    <section id={id} className={`section ${dark ? 'bg-ink text-paper' : ''}`}>
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            text={text}
            tone={tone}
            action={
              <Link to={viewAll} className={`btn ${dark ? 'btn-ghost' : 'btn-line'}`}>
                View all
              </Link>
            }
          />
        </Reveal>
        {status === 'error' ? (
          <p role="alert" className={dark ? 'text-white/70' : 'text-smoke'}>
            These pieces could not be loaded.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {status === 'loading'
              ? Array.from({ length: 4 }, (_, index) => <ProductSkeleton key={index} tone={tone} />)
              : products.map((product, index) => (
                  <Reveal key={product.id} delay={index * 70}>
                    <ProductCard product={product} tone={tone} />
                  </Reveal>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
