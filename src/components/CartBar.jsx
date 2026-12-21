import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { money } from '../utils.js'

const HIDDEN_ON = ['/cart', '/checkout', '/login', '/order-success']

export default function CartBar() {
  const { count, total } = useCart()
  const { pathname } = useLocation()
  const hidden = count === 0 || HIDDEN_ON.some((p) => pathname.startsWith(p))
  if (hidden) return null
  return (
    <div className="cartbar" role="status">
      <div>
        <strong>{count} {count === 1 ? 'item' : 'items'} selected</strong>
        <span className="muted">Total {money(total)}</span>
      </div>
      <Link to="/cart" className="btn btn-light">View cart</Link>
    </div>
  )
}
