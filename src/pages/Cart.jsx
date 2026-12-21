import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { money } from '../utils.js'

export default function Cart() {
  const { items, updateQty, removeFromCart, subtotal, discount, total, coupon, applyCoupon, removeCoupon } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')

  if (items.length === 0)
    return (
      <div className="empty">
        <p>Your cart is empty.</p>
        <Link to="/" className="btn">Start shopping</Link>
      </div>
    )

  const submitCoupon = (e) => {
    e.preventDefault()
    setMsg(applyCoupon(code) ? '' : 'That code is not valid.')
    setCode('')
  }

  const checkout = () => navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } })

  return (
    <div className="two-col">
      <section>
        <h1>Your cart</h1>
        <ul className="lines">
          {items.map((i) => (
            <li key={i.id}>
              <Link to={`/product/${i.id}`} className="line-name">
                <span className="mini">{i.image ? <img src={i.image} alt="" /> : i.emoji}</span>
                <span>{i.name}<small className="muted">{money(i.price)} each</small></span>
              </Link>
              <div className="stepper">
                <button onClick={() => updateQty(i.id, i.qty - 1)} aria-label={`Decrease ${i.name}`}>−</button>
                <span>{i.qty}</span>
                <button onClick={() => updateQty(i.id, i.qty + 1)} aria-label={`Increase ${i.name}`}>+</button>
              </div>
              <strong>{money(i.price * i.qty)}</strong>
              <button className="link-btn" onClick={() => removeFromCart(i.id)}>Remove</button>
            </li>
          ))}
        </ul>
      </section>

      <aside className="summary">
        <h2>Price details</h2>
        <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        {discount > 0 && <div className="row save"><span>Coupon {coupon}</span><span>− {money(discount)}</span></div>}
        <div className="row total"><span>Total</span><span>{money(total)}</span></div>

        {coupon ? (
          <p className="muted">10% coupon applied. <button className="link-btn" onClick={removeCoupon}>Remove</button></p>
        ) : (
          <form onSubmit={submitCoupon} className="coupon">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
            <button className="btn btn-ghost" disabled={!code.trim()}>Apply</button>
          </form>
        )}
        {msg && <small className="error" role="alert">{msg}</small>}
        <button className="btn wide" onClick={checkout}>{user ? 'Go to checkout' : 'Log in to checkout'}</button>
      </aside>
    </div>
  )
}