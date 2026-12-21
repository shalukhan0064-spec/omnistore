import { useCart } from '../context/CartContext.jsx'
import { money } from '../utils.js'

export default function OrderSummary() {
  const { items, subtotal, discount, total, coupon } = useCart()
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <ul>
        {items.map((i) => (
          <li key={i.id}><span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span></li>
        ))}
      </ul>
      <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
      {discount > 0 && <div className="row save"><span>Coupon {coupon}</span><span>− {money(discount)}</span></div>}
      <div className="row total"><span>Total</span><span>{money(total)}</span></div>
    </aside>
  )
}