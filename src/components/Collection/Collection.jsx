import { useEffect, useState } from 'react'
import catalog from '../../data/products.json'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import './Collection.css'

const heroProduct = catalog.products.find((product) => product.isFeatured)

function notes(product) {
  if (!product.rating) return product.volume
  return `${product.rating.toFixed(1)} · ${product.reviewCount} notes`
}

function LoveButton({ liked, onClick }) {
  return (
    <button
      className={`collection-love${liked ? ' is-active' : ''}`}
      type="button"
      aria-pressed={liked}
      aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
      onClick={onClick}
    >
      <img src={liked ? '/icons/heart-fill.svg' : '/icons/heart.svg'} alt="" />
    </button>
  )
}

export default function Collection() {
  const [notice, setNotice] = useState('')
  const { has, toggle } = useFavorites()
  const { add } = useCart()

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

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
    <section id="collection" className="collection">
      <p className="section-watermark" aria-hidden="true">
        atelier
      </p>
      <p className="section-spine">Quiet edit · Sixteen</p>

      <header className="collection__head">
        <div>
          <p>The collection</p>
          <h2>
            Start <em>with these</em>
          </h2>
        </div>
        <p className="collection__lead">
          A quiet edit of Aura Skin: botanicals, slow rituals, and pieces loved first.
        </p>
      </header>

      {heroProduct && (
        <article className="collection-hero">
          <div className="collection-hero__stage">
            <span className="collection-hero__plinth" aria-hidden="true" />
            <span className="collection-hero__index">01</span>
            <div className="collection-hero__frame">
              <a href={`#${heroProduct.slug}`}>
                <img src={heroProduct.image} alt={heroProduct.name} decoding="async" />
              </a>
              <LoveButton
                liked={has(heroProduct.id)}
                onClick={() => onFavorite(heroProduct)}
              />
            </div>
            <div className="collection-hero__seal" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path id="collection-seal" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
                </defs>
                <text>
                  <textPath href="#collection-seal">AURA SKIN · ORGANIC · CRUELTY FREE · </textPath>
                </text>
              </svg>
            </div>
          </div>
          <div className="collection-hero__copy">
            <p>Beloved formula</p>
            <h3>
              <a href={`#${heroProduct.slug}`}>{heroProduct.name}</a>
            </h3>
            <p className="collection-hero__notes">{notes(heroProduct)}</p>
            <p className="collection-hero__text">{heroProduct.description}</p>
            <ul className="collection-hero__ingredients">
              {(heroProduct.keyIngredients ?? []).slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="collection-hero__use">{heroProduct.howToUse}</p>
            <div className="collection-hero__price">
              <strong>${heroProduct.price}</strong>
              {heroProduct.compareAtPrice && <s>${heroProduct.compareAtPrice}</s>}
              <span>{heroProduct.volume}</span>
            </div>
            <button
              className="collection-buy collection-buy--wide"
              type="button"
              onClick={() => onBuy(heroProduct)}
            >
              Add to bag
            </button>
          </div>
        </article>
      )}

      {notice && (
        <div className="collection__toast" role="status">
          {notice}
        </div>
      )}
    </section>
  )
}
