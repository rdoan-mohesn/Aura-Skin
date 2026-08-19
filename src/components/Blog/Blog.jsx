import { useState } from 'react'
import './Blog.css'

const posts = [
  {
    slug: 'morning-ritual',
    tag: 'Ritual',
    date: '12 Aug 2026',
    title: 'A morning that does less',
    lede: 'Three steps. No rush. Skin that feels calm before the day begins.',
    body: 'Start with a cream cleanser, then a few drops of vitamin C, then mineral SPF. That is the whole morning. The rest is water, light, and leaving the skin alone. A quieter glow is not another product. It is the time you do not spend correcting what was already enough.',
    image: '/images/products/cleanser-gentle.jpg',
  },
  {
    slug: 'vitamin-c',
    tag: 'Ingredients',
    date: '3 Aug 2026',
    title: 'Vitamin C, without the sting',
    lede: 'How a 15% serum brightens when the formula stays kind.',
    body: 'Stabilized vitamin C can fade the look of dark spots and help the skin hold light. Pair it with ferulic acid and a calm base, and it belongs in the morning, under sunscreen, not in a harsh extra step. If the skin feels tight, the ritual is too loud. Soften, then glow.',
    image: '/images/products/serum-vitamin-c.jpg',
  },
  {
    slug: 'uae-dry-air',
    tag: 'Climate',
    date: '21 Jul 2026',
    title: 'Dry air, quiet moisture',
    lede: 'What indoor cooling and desert heat ask of a moisturizer.',
    body: 'Air conditioning lifts water from the surface of the skin. A cloud-light cream with hyaluronic acid brings it back without weight. In the UAE, moisture is not a winter-only need. It is the middle of the ritual, every day, before the sun.',
    image: '/images/products/moisturizer-hyaluronic.jpg',
  },
  {
    slug: 'bakuchiol-night',
    tag: 'Night',
    date: '8 Jul 2026',
    title: 'Bakuchiol after dark',
    lede: 'A slower path to overnight repair, without retinol’s edge.',
    body: 'Bakuchiol is a plant alternative for those who want overnight renewal without irritation. Apply it to clean, dry skin. Follow with a richer cream. Sleep is the other active. The night cream only asks you to stay still long enough for it to work.',
    image: '/images/products/night-cream.jpg',
  },
  {
    slug: 'clay-pause',
    tag: 'Ritual',
    date: '19 Jun 2026',
    title: 'Clay that does not tighten',
    lede: 'A weekly mask as a pause, not a punishment.',
    body: 'Ghassoul and kaolin can clarify pores without leaving the face taut. Ten minutes, once a week, on clean skin. Rinse before it fully dries. The mask is a rest in the week, not a correction for using everything else.',
    image: '/images/products/clay-mask.jpg',
  },
  {
    slug: 'mineral-spf',
    tag: 'Daylight',
    date: '2 Jun 2026',
    title: 'Mineral SPF in the city',
    lede: 'Sheer zinc that stays wearable from desk to late light.',
    body: 'A mineral sunscreen with zinc oxide belongs in every morning, including days spent indoors by windows. Choose a sheer finish so it is actually worn. Glow from vitamin C is only as lasting as the shield that follows it.',
    image: '/images/products/sunscreen-spf50.jpg',
  },
]

const [featured, ...notes] = posts

function mdSize(index, total) {
  const leftover = total % 4
  if (index === total - 1 && (leftover === 1 || leftover === 3)) return 12
  return [8, 4, 4, 8][index % 4]
}

export default function Blog() {
  const [open, setOpen] = useState(featured.slug)
  const reading = posts.find((post) => post.slug === open) ?? featured

  return (
    <section id="blog" className="blog">
      <p className="section-watermark" aria-hidden="true">
        notes
      </p>
      <p className="section-spine">Skin notes · Slow reading</p>

      <header className="blog__head">
        <div>
          <p>The journal</p>
          <h2>
            Blog
            <em>slow notes</em>
          </h2>
        </div>
        <p className="blog__lead">
          Guides on ingredients, climate, and the quieter ways to care for skin
          in the UAE and beyond.
        </p>
      </header>

      <article className="blog-feature">
        <div className="blog-feature__media">
          <img src={featured.image} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="blog-feature__copy">
          <p>
            {featured.tag} · {featured.date}
          </p>
          <h3>{featured.title}</h3>
          <p className="blog-feature__lede">{featured.lede}</p>
          <p className="blog-feature__body">{featured.body}</p>
        </div>
      </article>

      <div className="blog__grid">
        {notes.map((post, index) => (
          <button
            key={post.slug}
            className={`blog-note blog-note--md${mdSize(index, notes.length)}${
              open === post.slug ? ' is-open' : ''
            }`}
            type="button"
            onClick={() => setOpen(post.slug)}
          >
            <span className="blog-note__index">{String(index + 2).padStart(2, '0')}</span>
            <div className="blog-note__media">
              <img src={post.image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="blog-note__copy">
              <p>
                {post.tag} · {post.date}
              </p>
              <h3>{post.title}</h3>
              <em>{post.lede}</em>
              <span className="blog-note__read">Read the note</span>
            </div>
          </button>
        ))}
      </div>

      {open !== featured.slug && (
        <article className="blog-read" key={reading.slug}>
          <p>
            {reading.tag} · {reading.date}
          </p>
          <h3>{reading.title}</h3>
          <p>{reading.body}</p>
        </article>
      )}
    </section>
  )
}
