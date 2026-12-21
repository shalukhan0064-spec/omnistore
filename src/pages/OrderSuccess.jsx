import { Link, useParams } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'
import { money } from '../utils.js'

export default function OrderSuccess() {
  const { id } = useParams()
  const { orders } = useOrders()
  const order = orders.find((o) => o.id === id)

  if (!order) return <p className="empty">Order not found. <Link to="/orders">See your orders</Link></p>

  return (
    <div className="success">
      <div className="tick" aria-hidden="true">
        <svg viewBox="0 0 52 52"><path d="M14 27l8 8 16-17" /></svg>
      </div>
      <h1>Order placed</h1>
      <p>Your order number is <strong>{order.number}</strong></p>
      <p className="muted">{order.items.length} {order.items.length === 1 ? 'product' : 'products'} · {money(order.total)} · This was a practice order, so nothing was charged.</p>
      <div className="actions center">
        <Link to="/orders" className="btn btn-ghost">View orders</Link>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    </div>
  )
}