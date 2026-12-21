import { Link } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'
import { money } from '../utils.js'

export default function Orders() {
  const { orders } = useOrders()
  if (orders.length === 0)
    return (
      <div className="empty">
        <p>No orders yet. Orders you place will be saved here.</p>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    )
  return (
    <>
      <h1>Your orders</h1>
      <ul className="orders">
        {orders.map((o) => (
          <li key={o.id} className="order">
            <div className="order-head">
              <strong>{o.number}</strong>
              <span className="muted">{new Date(o.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
              <strong>{money(o.total)}</strong>
            </div>
            <ul>
              {o.items.map((i) => <li key={i.id}>{i.name} × {i.qty}</li>)}
            </ul>
            <p className="muted">
              Deliver to {o.customer.address}, {o.customer.pincode} · {o.customer.phone}
              {o.customer.altPhone && ` / ${o.customer.altPhone}`}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}