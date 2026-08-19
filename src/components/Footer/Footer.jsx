import { useEffect, useState } from 'react'
import './Footer.css'

const visit = [
  { href: '#home', label: 'Home' },
  { href: '#collection', label: 'Collection' },
  { href: '#shop', label: 'Shop' },
  { href: '#categories', label: 'Categories' },
  { href: '#offers', label: 'Offers' },
  { href: '#blog', label: 'Blog' },
  { href: '#favorites', label: 'Favorites' },
  { href: '#checkout', label: 'Checkout' },
]

const care = [
  { href: '#shop', label: 'Shipping' },
  { href: '#shop', label: 'Returns' },
  { href: '#blog', label: 'Ingredients' },
  { href: '#offers', label: 'Gifting' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  const onSubscribe = (event) => {
    event.preventDefault()
    setNotice("You're on the list. We'll write when it matters.")
    setEmail('')
  }

  return (
    <footer id="footer" className="footer">
      <p className="section-watermark" aria-hidden="true">
        aura
      </p>
      <p className="section-spine">Colophon · Est. MMXXIV</p>

      <div className="footer__inner">
        <div className="footer__intro">
          <div>
            <p>Stay close</p>
            <h2>
              Notes from
              <em>the atelier</em>
            </h2>
          </div>
          <div>
            <p className="footer__lead">
              A few words, now and then, on formulas, climate, and slower rituals.
              No weekly noise.
            </p>
            <form className="footer__form" onSubmit={onSubscribe}>
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">Join the list</button>
            </form>
          </div>
        </div>

        <div className="footer__grid">
          <div>
            <p>The house</p>
            <a className="footer__brand" href="#home">
              <img src="/favicon.svg" alt="" />
              Aura Skin
            </a>
            <p className="footer__tag">Organic skincare. Made in the UAE.</p>
            <ul className="footer__traits">
              <li>Certified organic</li>
              <li>Cruelty free</li>
            </ul>
          </div>

          <nav aria-label="Visit">
            <p>Visit</p>
            {visit.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <nav aria-label="Care">
            <p>Care</p>
            {care.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <address>
            <p>Contact</p>
            <a href="mailto:rdoanmohesn945@gmail.com">rdoanmohesn945@gmail.com</a>
            <a href="tel:+963969139926">+963969139926</a>
          </address>
        </div>

        <div className="footer__bar">
          <p>© 2026 Aura Skin · Est. MMXXIV</p>
          <div>
            <a href="#footer">Privacy</a>
            <a href="#footer">Terms</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>

      {notice && <p className="footer__toast">{notice}</p>}
    </footer>
  )
}
