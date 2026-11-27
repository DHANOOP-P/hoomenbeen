import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Loader from './components/layout/Loader'
import SiteLayout from './components/layout/SiteLayout'
import AboutPage from './pages/AboutPage'
import CollectionsPage from './pages/CollectionsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import ShopPage from './pages/ShopPage'

export default function App() {
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const leave = window.setTimeout(() => setPhase('leaving'), 620)
    const done = window.setTimeout(() => setPhase('done'), 1080)
    return () => {
      window.clearTimeout(leave)
      window.clearTimeout(done)
    }
  }, [])

  return (
    <>
      {phase !== 'done' ? <Loader leaving={phase === 'leaving'} /> : null}
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="collections/:slug" element={<CollectionsPage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
