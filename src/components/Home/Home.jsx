import catalog from '../../data/products.json'
import './Home.css'

const portraits = [
  catalog.products.find((p) => p.id === 'aura-001'),
  catalog.products.find((p) => p.id === 'aura-002'),
  catalog.products.find((p) => p.id === 'aura-003'),
].filter(Boolean)

const ticker = [
  'Vitamin C',
  'Rose',
  'Bakuchiol',
  'Centella',
  'Hyaluronic Acid',
  'Niacinamide',
  'Ghassoul Clay',
  'Ceramides',
]

export default function Home() {
  return (
    <section id="home" className="home">
      <p className="section-watermark" aria-hidden="true">glow</p>
      <p className="section-spine">Slow beauty · Est. MMXXIV</p>

      <div className="home__hero">
        <div className="home__copy">
          <p className="home__eyebrow">Organic Skincare</p>
          <h1>
            A quieter kind
            <br />
            of <em>glow</em>
          </h1>
          <p className="home__lead">
            Botanical formulas for skin that feels calm, hydrated, and lit from within.
            Pure ingredients. A slower ritual.
          </p>
          <div className="home__cta">
            <a className="home__btn home__btn--gold" href="#collection">
              Shop the collection
            </a>
            <a className="home__btn home__btn--ghost" href="#categories">
              Explore rituals
            </a>
          </div>
          <ul className="home__traits">
            <li>Certified organic</li>
            <li>Cruelty free</li>
            <li>Made in the UAE</li>
          </ul>
        </div>

        <div className="home__stage">
          <span className="home__plinth" aria-hidden="true" />
          <div className="home__seal" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="aura-seal" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
              </defs>
              <text>
                <textPath href="#aura-seal">AURA SKIN · ORGANIC · CRUELTY FREE · </textPath>
              </text>
            </svg>
          </div>
          {portraits.map((product, index) => (
            <a
              key={product.id}
              className={`home__card home__card--${index + 1}`}
              href={`#${product.slug}`}
            >
              <span className="home__card-index">0{index + 1}</span>
              <div className="home__card-frame">
                <img src={product.image} alt="" fetchPriority="high" decoding="async" />
              </div>
              <span className="home__card-meta">
                <strong>{product.name}</strong>
                <em>{product.volume} · ${product.price}</em>
              </span>
            </a>
          ))}
        </div>

      </div>

      <div className="home__ticker" aria-hidden="true">
        <div className="home__ticker-track">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
