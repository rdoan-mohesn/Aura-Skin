import { useEffect, useState } from 'react'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import './Favorites.css'

export default function Favorites() {
  const { items, count, toggle } = useFavorites()
  const { add } = useCart()
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  const onFavorite = (product) => {
    const added = toggle(product)
    setNotice(
      added
        ? `You added ${product.name} to favorites.`
        : `You removed ${product.name} from favorites.`,
    )
  }

  const onBuy = (product) => {
    add(product)
    setNotice(`You added ${product.name} to the cart.`)
  }

  return (
    <section id="favorites" className="favorites favorites--page">
      <p className="section-watermark" aria-hidden="true">
        kept
      </p>
      <p className="section-spine">Saved pieces · Yours</p>

      <header className="favorites__head">
        <div>
          <p>The list</p>
          <h2>
            Favorites
            <em>kept close</em>
          </h2>
        </div>
        <p className="favorites__lead">
          Formulas you want to return to. Add a piece from the shop, then find
          it here.
        </p>
      </header>

      <p className="favorites__count">
        {count === 0
          ? 'No saved formulas'
          : `${count} saved ${count === 1 ? 'formula' : 'formulas'}`}
      </p>

      {items.length === 0 ? (
        <div className="favorites__empty">
          <p>Your list is still quiet.</p>
          <a href="#shop">Find a formula</a>
        </div>
      ) : (
        <div className="favorites__shelf">
          {items.map((product, index) => (
            <article key={product.id} className="favorites-card">
              <span className="favorites-card__index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="favorites-card__media">
                <button
                  className="favorites-love is-active"
                  type="button"
                  aria-pressed="true"
                  aria-label={`Remove ${product.name} from favorites`}
                  onClick={() => onFavorite(product)}
                >
                  <img src="/icons/heart-fill.svg" alt="" />
                </button>
                <a className="favorites-card__frame" href={`#${product.slug}`}>
                  <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
                </a>
              </div>
              <span className="favorites-card__cat">{product.category}</span>
              <h3>
                <a href={`#${product.slug}`}>{product.name}</a>
              </h3>
              <div className="favorites-card__price">
                <strong>${product.price}</strong>
                {product.compareAtPrice ? <s>${product.compareAtPrice}</s> : null}
                <em>{product.volume}</em>
              </div>
              <button
                className="favorites-buy"
                type="button"
                onClick={() => onBuy(product)}
              >
                Add to bag
              </button>
            </article>
          ))}
        </div>
      )}

      {notice && (
        <div className="favorites__toast" role="status">
          {notice}
        </div>
      )}
    </section>
  )
}
