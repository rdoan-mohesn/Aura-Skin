import { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext.jsx'
import './Checkout.css'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  notes: '',
}

export default function Checkout() {
  const { items, count, subtotal, setQty, remove, clear } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [placed, setPlaced] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!items.length) return
    setPlaced(true)
    clear()
    setForm(emptyForm)
  }

  if (placed) {
    return (
      <section id="checkout" className="checkout checkout--page">
        <p className="section-watermark" aria-hidden="true">
          sent
        </p>
        <p className="section-spine">The atelier · Thank you</p>
        <div className="checkout__done">
          <p>The order</p>
          <h2>
            Quietly
            <em>received</em>
          </h2>
          <p className="checkout__lead">
            We have your details. A note will follow to confirm the ritual on
            its way.
          </p>
          <a href="#shop">Return to the shop</a>
        </div>
      </section>
    )
  }

  return (
    <section id="checkout" className="checkout checkout--page">
      <p className="section-watermark" aria-hidden="true">
        bag
      </p>
      <p className="section-spine">The bag · Checkout</p>

      <header className="checkout__head">
        <div>
          <p>The bag</p>
          <h2>
            Checkout
            <em>a quiet close</em>
          </h2>
        </div>
        <p className="checkout__lead">
          Review the formulas you chose, then leave a few details. Shipping is
          complimentary.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="checkout__empty">
          <p>Your bag is still empty.</p>
          <a href="#shop">Find a formula</a>
        </div>
      ) : (
        <div className="checkout__layout">
          <div className="checkout__list">
            {items.map((item) => (
              <article key={item.id} className="checkout-line">
                <a className="checkout-line__frame" href={`#${item.slug}`}>
                  <img src={item.image} alt="" />
                </a>
                <div className="checkout-line__copy">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <em>{item.volume}</em>
                  <div className="checkout-line__qty">
                    <button
                      type="button"
                      aria-label={`Fewer ${item.name}`}
                      onClick={() => setQty(item.id, item.qty - 1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label={`More ${item.name}`}
                      onClick={() => setQty(item.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="checkout-line__side">
                  <strong>${item.price * item.qty}</strong>
                  <button type="button" onClick={() => remove(item.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="checkout__summary">
            <p>Order note</p>
            <h3>Summary</h3>
            <ul>
              <li>
                <span>{count} {count === 1 ? 'piece' : 'pieces'}</span>
                <strong>${subtotal}</strong>
              </li>
              <li>
                <span>Shipping</span>
                <strong>Complimentary</strong>
              </li>
              <li className="checkout__total">
                <span>Total</span>
                <strong>${subtotal}</strong>
              </li>
            </ul>

            <form className="checkout__form" onSubmit={onSubmit}>
              <label>
                Full name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={onChange}
                />
              </label>
              <label>
                Phone
                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={onChange}
                />
              </label>
              <label>
                Address
                <input
                  name="address"
                  required
                  autoComplete="street-address"
                  value={form.address}
                  onChange={onChange}
                />
              </label>
              <label>
                City
                <input
                  name="city"
                  required
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={onChange}
                />
              </label>
              <label>
                Notes
                <textarea
                  name="notes"
                  rows="3"
                  value={form.notes}
                  onChange={onChange}
                />
              </label>
              <button className="checkout-buy" type="submit">
                Place the order
              </button>
            </form>
          </aside>
        </div>
      )}
    </section>
  )
}
