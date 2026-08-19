import { useEffect, useMemo, useState } from 'react'
import catalog from '../../data/products.json'
import { useCart } from '../../context/CartContext.jsx'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import './Product.css'

function labelize(value) {
  return String(value).replaceAll('-', ' ')
}

function LoveButton({ liked, onClick }) {
  return (
    <button
      className={`product-love${liked ? ' is-active' : ''}`}
      type="button"
      aria-pressed={liked}
      aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
      onClick={onClick}
    >
      <img src={liked ? '/icons/heart-fill.svg' : '/icons/heart.svg'} alt="" />
    </button>
  )
}

export default function Product({ slug }) {
  const product = catalog.products.find((entry) => entry.slug === slug)
  const { add } = useCart()
  const { has, toggle } = useFavorites()
  const [qty, setQty] = useState(1)
  const [notice, setNotice] = useState('')
  const [activeImage, setActiveImage] = useState('')

  const images = useMemo(() => {
    if (!product) return []
    return [...new Set([product.image, ...(product.gallery ?? [])].filter(Boolean))]
  }, [product])

  useEffect(() => {
    setQty(1)
    setActiveImage(images[0] ?? '')
  }, [slug, images])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  if (!product) {
    return (
      <section className="product product--page">
        <div className="product__empty">
          <p>This formula is not in the atelier.</p>
          <a href="#shop">Return to the shop</a>
        </div>
      </section>
    )
  }

  const related = catalog.products
    .filter((entry) => entry.category === product.category && entry.id !== product.id)
    .slice(0, 3)
  const saved = has(product.id)
  const notes = [
    product.rating != null
      ? `${product.rating.toFixed(1)} · ${product.reviewCount} notes`
      : null,
    product.volume,
  ]
    .filter(Boolean)
    .join(' · ')

  const onFavorite = () => {
    const added = toggle(product)
    setNotice(
      added
        ? `You added ${product.name} to favorites.`
        : `You removed ${product.name} from favorites.`,
    )
  }

  const onBuy = () => {
    add(product, qty)
    setNotice(
      qty > 1
        ? `You added ${qty} of ${product.name} to the cart.`
        : `You added ${product.name} to the cart.`,
    )
  }

  return (
    <section className="product product--page">
      <p className="section-watermark" aria-hidden="true">
        formula
      </p>
      <p className="section-spine">The formula · Organic</p>

      <a className="product__back" href="#shop">
        Back to the shop
      </a>

      <div className="product__hero">
        <div className="product__stage">
          <div className="product__media">
            <LoveButton liked={saved} onClick={onFavorite} />
            <div className="product__frame">
              <img src={activeImage || product.image} alt={product.name} />
            </div>
          </div>
          {images.length > 1 && (
            <div className="product__thumbs">
              {images.map((src) => (
                <button
                  key={src}
                  type="button"
                  className={src === activeImage ? 'is-active' : ''}
                  onClick={() => setActiveImage(src)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product__copy">
          <p>{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product__notes">{notes}</p>
          <p className="product__text">{product.shortDescription || product.description}</p>
          <div className="product__price">
            <strong>${product.price}</strong>
            {product.compareAtPrice ? <s>${product.compareAtPrice}</s> : null}
          </div>
          <div className="product__actions">
            <div className="product__qty">
              <button
                type="button"
                aria-label="Fewer"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                aria-label="More"
                onClick={() => setQty((value) => Math.min(12, value + 1))}
              >
                +
              </button>
            </div>
            <button className="product-buy" type="button" onClick={onBuy}>
              Add to bag
            </button>
            <button
              className={`product-save${saved ? ' is-active' : ''}`}
              type="button"
              aria-pressed={saved}
              onClick={onFavorite}
            >
              <img src={saved ? '/icons/heart-fill.svg' : '/icons/heart.svg'} alt="" />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
          <ul className="product__traits">
            {product.isOrganic && <li>Organic</li>}
            {product.isCrueltyFree && <li>Cruelty free</li>}
            {product.isVegan && <li>Vegan</li>}
            {product.madeIn && <li>Made in {product.madeIn}</li>}
          </ul>
        </div>
      </div>

      <div className="product__details">
        <article>
          <p>The story</p>
          <h2>A quieter ritual</h2>
          <p>{product.description}</p>
        </article>
        {product.benefits?.length ? (
          <article>
            <p>Benefits</p>
            <h2>What it offers</h2>
            <ul>
              {product.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ) : null}
        {product.keyIngredients?.length ? (
          <article>
            <p>Botanicals</p>
            <h2>Key ingredients</h2>
            <ul className="product__pills">
              {product.keyIngredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ) : null}
        {product.howToUse && (
          <article>
            <p>The ritual</p>
            <h2>How to use</h2>
            <p>{product.howToUse}</p>
          </article>
        )}
        {(product.skinTypes?.length || product.concerns?.length) && (
          <article>
            <p>For skin</p>
            <h2>Types & concerns</h2>
            <ul className="product__pills">
              {(product.skinTypes ?? []).map((item) => (
                <li key={item}>{labelize(item)}</li>
              ))}
              {(product.concerns ?? []).map((item) => (
                <li key={`c-${item}`}>{labelize(item)}</li>
              ))}
            </ul>
          </article>
        )}
      </div>

      {related.length > 0 && (
        <div className="product__related">
          <p>Also in {product.category}</p>
          <h2>Kindred formulas</h2>
          <div className="product__shelf">
            {related.map((entry) => (
              <a key={entry.id} className="product-card" href={`#${entry.slug}`}>
                <div className="product-card__frame">
                  <img src={entry.image} alt="" loading="lazy" decoding="async" />
                </div>
                <span>{entry.category}</span>
                <strong>{entry.name}</strong>
                <em>${entry.price}</em>
              </a>
            ))}
          </div>
        </div>
      )}

      {notice && (
        <div className="product__toast" role="status">
          {notice}
        </div>
      )}
    </section>
  )
}
