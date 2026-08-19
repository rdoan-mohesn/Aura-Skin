import catalog from '../../data/products.json'
import './Categories.css'

const notes = {
  Serums: 'Brightening concentrates for a quieter glow.',
  Moisturizers: 'Daily hydration that stays with the skin.',
  Cleansers: 'A gentle start to every ritual.',
  Oils: 'A silk finish of botanicals.',
  'Sun Care': 'Sheer daylight protection.',
  'Eye Care': 'Care for the most delicate line.',
  Masks: 'A weekly pause to reset.',
  Toners: 'Balance, then the rest of the ritual.',
  Exfoliants: 'Smoother texture, without harshness.',
  Lips: 'Soft color, quiet comfort.',
  Body: 'The same calm, beyond the face.',
}

const groups = [...new Set(catalog.products.map((product) => product.category))].map(
  (name) => {
    const products = catalog.products.filter((product) => product.category === name)
    return {
      name,
      count: products.length,
      image: products[0].image,
      note: notes[name] ?? 'Organic formulas for this ritual.',
    }
  },
)

function mdSize(index, total) {
  const leftover = total % 4
  if (index === total - 1 && (leftover === 1 || leftover === 3)) return 12
  return [8, 4, 4, 8][index % 4]
}

function openShopCategory(name) {
  window.dispatchEvent(new CustomEvent('aura-category', { detail: name }))
}

export default function Categories() {
  return (
    <section id="categories" className="categories">
      <p className="section-watermark" aria-hidden="true">
        care
      </p>
      <p className="section-spine">The map · By ritual</p>

      <header className="categories__head">
        <div>
          <p>The map</p>
          <h2>
            Categories
            <em>of care</em>
          </h2>
        </div>
        <p className="categories__lead">
          Choose a ritual by need: serums, moisture, sun, and quieter treatments
          for every skin.
        </p>
      </header>

      <div className="categories__grid">
        {groups.map((group, index) => (
          <a
            key={group.name}
            className={`categories-tile categories-tile--md${mdSize(index, groups.length)}`}
            href="#shop"
            onClick={() => openShopCategory(group.name)}
          >
            <span className="categories-tile__index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="categories-tile__media">
              <img src={group.image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="categories-tile__copy">
              <h3>{group.name}</h3>
              <p>{group.note}</p>
              <em>
                {group.count} {group.count === 1 ? 'formula' : 'formulas'}
              </em>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
