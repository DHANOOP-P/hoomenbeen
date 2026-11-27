import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Page not found — Hoomen Been', 'This page is not part of the Hoomen Been edit.')

  return (
    <div className="shell py-28 text-center">
      <p className="eyebrow text-ash">404</p>
      <h1 className="mt-4 font-display text-6xl">This page is not in the edit.</h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-solid">
          Home
        </Link>
        <Link to="/shop" className="btn btn-line">
          Shop
        </Link>
      </div>
    </div>
  )
}
