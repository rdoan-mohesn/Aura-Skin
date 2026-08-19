import { useEffect, useState } from 'react'
import catalog from '../../data/products.json'
import { useCart } from '../../context/CartContext.jsx'
import './Offers.css'

function byId(id) {
  return catalog.products.find((product) => product.id === id)
}

function totals(items) {
  const price = items.reduce((sum, item) => sum + item.price, 0)
  const compare = items.reduce(
    (sum, item) => sum + (item.compareAtPrice ?? item.price),
    0,
  )
  return { price, compare, save: compare - price }
}

const glowItems = [byId('aura-003'), byId('aura-001'), byId('aura-002')].filter(Boolean)
const nightItems = [byId('aura-004'), byId('aura-016')].filter(Boolean)
const dayItems = [byId('aura-006'), byId('aura-009')].filter(Boolean)

const sets = [
  {
    id: 'glow-set',
    eyebrow: 'This season',
    name: 'The Glow Set',
    text: 'Cleanse, brighten, then seal. Three morning formulas at a quieter price.',
    items: glowItems,
    featured: true,
  },
  {
    id: 'night-set',
    eyebrow: 'After dark',
    name: 'Moonlight Pair',
    text: 'Night cream and sleeping mask for slower overnight repair.',
    items: nightItems,
  },
  {
    id: 'day-set',
    eyebrow: 'Daylight',
    name: 'Shield & Mist',
    text: 'Mineral SPF and rose toner for a calm city day.',
    items: dayItems,
  },
].map((set) => ({ ...set, ...totals(set.items) }))

const marked = catalog.products
  .map((product) => ({
    ...product,
    save: (product.compareAtPrice ?? product.price) - product.price,
  }))
  .filter((product) => product.save > 0)
  .sort((a, b) => b.save - a.save)
  .slice(0, 6)

export default function Offers() {
  const [notice, setNotice] = useState('')
  const { add } = useCart()
  const featured = sets[0]
  const rest = sets.slice(1)

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  const onBuySet = (set) => {
    set.items.forEach((item) => add(item))
    setNotice(`You added ${set.name} to the cart.`)
  }

  const onBuyProduct = (product) => {
    add(product)
    setNotice(`You added ${product.name} to the cart.`)
  }

  return (
    <section id="offers" className="offers">
      <p className="section-watermark" aria-hidden="true">
        quiet
      </p>
      <p className="section-spine">Limited sets · Seasonal</p>

      <header className="offers__head">
        <div>
          <p>The season</p>
          <h2>
            Offers
            <em>a quieter price</em>
          </h2>
        </div>
        <p className="offers__lead">
          Limited sets and marked formulas. The same organic ritual, with a little
          more room to begin.
        </p>
      </header>

      {featured && (
        <article className="offers-hero">
          <div className="offers-hero__stage">
            {featured.items.map((item, index) => (
              <a
                key={item.id}
                className={`offers-hero__frame offers-hero__frame--${index + 1}`}
                href={`#${item.slug}`}
              >
                <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
              </a>
            ))}
          </div>
          <div className="offers-hero__copy">
            <p>{featured.eyebrow}</p>
            <h3>{featured.name}</h3>
            <p className="offers-hero__text">{featured.text}</p>
            <ul>
              {featured.items.map((item) => (
                <li key={item.id}>{item.name}</li>
              ))}
            </ul>
            <div className="offers-hero__price">
              <strong>${featured.price}</strong>
              <s>${featured.compare}</s>
              <span>Save ${featured.save}</span>
            </div>
            <button className="offers-buy" type="button" onClick={() => onBuySet(featured)}>
              Add the set
            </button>
          </div>
        </article>
      )}

      <div className="offers__sets">
        {rest.map((set) => (
          <article key={set.id} className="offers-set">
            <div className="offers-set__thumbs">
              {set.items.map((item) => (
                <a key={item.id} href={`#${item.slug}`}>
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                </a>
              ))}
            </div>
            <p>{set.eyebrow}</p>
            <h3>{set.name}</h3>
            <p className="offers-set__text">{set.text}</p>
            <div className="offers-set__price">
              <strong>${set.price}</strong>
              <s>${set.compare}</s>
              <span>Save ${set.save}</span>
            </div>
            <button className="offers-buy" type="button" onClick={() => onBuySet(set)}>
              Add the set
            </button>
          </article>
        ))}
      </div>

      <div className="offers__marked">
        <div className="offers__marked-head">
          <p>Quietly marked</p>
          <h3>Formulas with more room</h3>
        </div>
        <div className="offers__grid">
          {marked.map((product) => (
            <article key={product.id} className="offers-card">
              <a className="offers-card__frame" href={`#${product.slug}`}>
                <span className="offers-card__save">Save ${product.save}</span>
                <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
              </a>
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <div className="offers-card__price">
                <strong>${product.price}</strong>
                {product.compareAtPrice ? <s>${product.compareAtPrice}</s> : null}
              </div>
              <button className="offers-buy" type="button" onClick={() => onBuyProduct(product)}>
                Add to bag
              </button>
            </article>
          ))}
        </div>
      </div>

      {notice && (
        <div className="offers__toast" role="status">
          {notice}
        </div>
      )}
    </section>
  )
}
