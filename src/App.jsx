import { useEffect, useState } from 'react'
import './App.css'
import { CartProvider } from './context/CartContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import Header from './components/Header/Header.jsx'
import Home from './components/Home/Home.jsx'
import Collection from './components/Collection/Collection.jsx'
import Shop from './components/Shop/Shop.jsx'
import Categories from './components/Categories/Categories.jsx'
import Offers from './components/Offers/Offers.jsx'
import Blog from './components/Blog/Blog.jsx'
import Favorites from './components/Favorites/Favorites.jsx'
import Checkout from './components/Checkout/Checkout.jsx'
import Product from './components/Product/Product.jsx'
import Footer from './components/Footer/Footer.jsx'
import Loader from './components/Loader/Loader.jsx'
import Skeleton from './components/Skeleton/Skeleton.jsx'
import catalog from './data/products.json'

const LOAD_MS = 800
const SKELETON_MS = 600

function hashSlug(hash) {
  const raw = String(hash || '').replace(/^#/, '')
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

function pageFromHash(hash) {
  const slug = hashSlug(hash)
  if (slug === 'favorites') return 'favorites'
  if (slug === 'checkout') return 'checkout'
  if (catalog.products.some((product) => product.slug === slug)) return `product:${slug}`
  return 'store'
}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return hash
}

function App() {
  const hash = useHash()
  const page = pageFromHash(hash)
  const view = page.startsWith('product:') ? 'product' : page
  const productSlug = view === 'product' ? page.slice('product:'.length) : ''
  const [phase, setPhase] = useState('loader')
  const loading = phase === 'loader'
  const ready = phase === 'ready'

  useEffect(() => {
    document.getElementById('boot-loader')?.remove()
    const loaderTimer = window.setTimeout(() => setPhase('skeleton'), LOAD_MS)
    return () => window.clearTimeout(loaderTimer)
  }, [])

  useEffect(() => {
    if (phase !== 'skeleton') return undefined
    const skeletonTimer = window.setTimeout(() => setPhase('ready'), SKELETON_MS)
    return () => window.clearTimeout(skeletonTimer)
  }, [phase])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  useEffect(() => {
    if (!ready) return undefined

    if (view !== 'store') {
      window.scrollTo(0, 0)
      return undefined
    }

    const id = hashSlug(hash)
    if (!id) return undefined

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash, view, ready])

  return (
    <FavoritesProvider>
      <CartProvider>
        <Loader visible={loading} />
        <Header page={view} />
        <main>
          {ready ? (
            view === 'favorites' ? (
              <Favorites />
            ) : view === 'checkout' ? (
              <Checkout />
            ) : view === 'product' ? (
              <Product slug={productSlug} />
            ) : (
              <>
                <Home />
                <Collection />
                <Shop />
                <Categories />
                <Offers />
                <Blog />
              </>
            )
          ) : (
            <Skeleton />
          )}
        </main>
        {ready ? <Footer /> : null}
      </CartProvider>
    </FavoritesProvider>
  )
}

export default App
