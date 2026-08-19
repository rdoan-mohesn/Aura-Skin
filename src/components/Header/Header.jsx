import { useEffect, useMemo, useRef, useState } from 'react'
import catalog from '../../data/products.json'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import './Header.css'

const sectionLinks = [
  { href: '#home', label: 'Home' },
  { href: '#shop', label: 'Shop' },
  { href: '#categories', label: 'Categories' },
  { href: '#offers', label: 'Offers' },
  { href: '#blog', label: 'Blog' },
]

export default function Header({ page = 'store' }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef(null)
  const { count } = useFavorites()
  const { count: bagCount } = useCart()
  const dockHidden = page !== 'store'

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []

    return catalog.products
      .filter((product) => {
        const haystack = [
          product.name,
          product.category,
          product.shortDescription,
          ...(product.tags ?? []),
          ...(product.keyIngredients ?? []),
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(term)
      })
      .slice(0, 6)
  }, [query])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <>
      <header
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}${
          open && query.trim() ? ' navbar--searching' : ''
        }`}
      >
        <div className="navbar__inner">

          <a className="navbar__brand" href="#home" aria-label="Aura Skin">
            <img className="navbar__icon" src="/favicon.svg" alt="" />
            <span>Aura Skin</span>
          </a>

          <form
            className="navbar__search"
            ref={searchRef}
            onSubmit={(event) => {
              event.preventDefault()
              setOpen(true)
            }}
          >
            <label className="sr-only" htmlFor="product-search">
              Search products
            </label>
            <img className="navbar__search-icon" src="/icons/search.svg" alt="" />
            <input
              id="product-search"
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              autoComplete="off"
            />
            {open && query.trim() && (
              <div className="navbar__results" role="listbox">
                {results.length === 0 ? (
                  <p className="navbar__empty">No products found</p>
                ) : (
                  results.map((product) => (
                    <a
                      key={product.id}
                      className="navbar__result"
                      href={`#${product.slug}`}
                      onClick={() => setOpen(false)}
                    >
                      <img src={product.image} alt="" />
                      <span>
                        <strong>{product.name}</strong>
                        <em>{product.category} · ${product.price}</em>
                      </span>
                    </a>
                  ))
                )}
              </div>
            )}
          </form>

          <div className="navbar__actions">
            <a
              className={`navbar__action${page === 'favorites' ? ' is-current' : ''}`}
              href="#favorites"
              aria-current={page === 'favorites' ? 'page' : undefined}
              aria-label={count ? `Favorites, ${count} saved` : 'Favorites'}
            >
              <img src={count ? '/icons/heart-fill.svg' : '/icons/heart.svg'} alt="" />
              {count > 0 && <span className="navbar__badge">{count}</span>}
            </a>
            <a
              className={`navbar__action${page === 'checkout' ? ' is-current' : ''}`}
              href="#checkout"
              aria-current={page === 'checkout' ? 'page' : undefined}
              aria-label={bagCount ? `Bag, ${bagCount} items` : 'Shopping bag'}
            >
              <img src="/icons/cart.svg" alt="" />
              {bagCount > 0 && <span className="navbar__badge">{bagCount}</span>}
            </a>
          </div>

        </div>

        <nav className="navbar__links" aria-label="Main">
          {sectionLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>
      <div className="navbar-spacer" aria-hidden="true" />
      <nav
        className={`navbar__dock${scrolled && !dockHidden ? ' is-visible' : ''}`}
        aria-label="Page sections"
        aria-hidden={!scrolled || dockHidden}
      >
        {sectionLinks.map((link) => (
          <a key={link.href} href={link.href} tabIndex={scrolled && !dockHidden ? 0 : -1}>
            {link.label}
          </a>
        ))}
      </nav>
    </>
  )
}
