import { useEffect, useMemo, useState } from 'react'
import catalog from '../../data/products.json'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import './Shop.css'

const categories = ['All', ...new Set(catalog.products.map((product) => product.category))]

function LoveButton({ liked, onClick }) {
  return (
    <button
      className={`shop-love${liked ? ' is-active' : ''}`}
      type="button"
      aria-pressed={liked}
      aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
      onClick={onClick}
    >
      <img src={liked ? '/icons/heart-fill.svg' : '/icons/heart.svg'} alt="" />
    </button>
  )
}

function ProductPortrait({ product, index, liked, onBuy, onFavorite }) {
  return (
    <article className="shop-portrait">
      <span className="shop-portrait__index">{String(index + 1).padStart(2, '0')}</span>
      <div className="shop-portrait__media">
        {product.isBestseller && <span className="shop-badge">Bestseller</span>}
        {product.isNew && !product.isBestseller && (
          <span className="shop-badge shop-badge--new">New</span>
        )}
        <LoveButton liked={liked} onClick={() => onFavorite(product)} />
        <a className="shop-portrait__frame" href={`#${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </a>
      </div>
      <span className="shop-portrait__cat">{product.category}</span>
      <h3>
        <a href={`#${product.slug}`}>{product.name}</a>
      </h3>
      <div className="shop-portrait__price">
        <strong>${product.price}</strong>
        {product.compareAtPrice && <s>${product.compareAtPrice}</s>}
        <em>{product.volume}</em>
      </div>
      <button className="shop-buy" type="button" onClick={() => onBuy(product)}>
        Add to bag
      </button>
    </article>
  )
}

export default function Shop() {
  const [category, setCategory] = useState('All')
  const [notice, setNotice] = useState('')
  const { has, toggle } = useFavorites()
  const { add } = useCart()

  const products = useMemo(() => {
    if (category === 'All') return catalog.products
    return catalog.products.filter((product) => product.category === category)
  }, [category])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    const onCategory = (event) => {
      const name = event.detail
      if (name && categories.includes(name)) setCategory(name)
    }

    window.addEventListener('aura-category', onCategory)
    return () => window.removeEventListener('aura-category', onCategory)
  }, [])

  const notify = (message) => setNotice(message)

  const onFavorite = (product) => {
    const added = toggle(product)
    notify(
      added
        ? `You added ${product.name} to favorites.`
        : `You removed ${product.name} from favorites.`,
    )
  }

  const onBuy = (product) => {
    add(product)
    notify(`You added ${product.name} to the cart.`)
  }

  return (
    <section id="shop" className="shop">
      <p className="section-watermark" aria-hidden="true">
        ritual
      </p>
      <p className="section-spine">The catalog · Organic</p>

      <header className="shop__head">
        <div>
          <p>The catalog</p>
          <h2>
            Shop
            <em>the ritual</em>
          </h2>
        </div>
        <p className="shop__lead">
          Sixteen organic formulas, from cleanser to night cream. Choose a piece
          and add it to your bag.
        </p>
      </header>

      <div className="shop__toolbar">
        <div className="shop__filters" role="tablist" aria-label="Product categories">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className={category === name ? 'is-active' : ''}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="shop__count">{products.length} formulas</p>
      </div>

      <div className="shop__shelf">
        {products.map((product, index) => (
          <ProductPortrait
            key={product.id}
            product={product}
            index={index}
            liked={has(product.id)}
            onBuy={onBuy}
            onFavorite={onFavorite}
          />
        ))}
      </div>

      {notice && (
        <div className="shop__toast" role="status">
          {notice}
        </div>
      )}
    </section>
  )
}
