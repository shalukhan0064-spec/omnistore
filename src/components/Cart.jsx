import { useState } from "react";
import { formatPrice } from "../utils";

function Cart({ cart, subtotal, discount, total, coupon, percent, onApplyCoupon, onRemoveCoupon, onChangeQty, onRemove }) {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const apply = (e) => {
    e.preventDefault();
    if (onApplyCoupon(input)) {
      setInput("");
      setMessage("");
    } else {
      setMessage("This coupon code is not valid.");
    }
  };

  return (
    <section className="cart-page">
      <a className="back" href="#">← Continue shopping</a>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className="empty">Your cart is empty. Add a product to see it here.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt="" />
                <div>
                  <p className="cart-title">{item.title}</p>
                  <p>{formatPrice(item.price)} each</p>
                  <p className="price">{formatPrice(item.price * item.qty)}</p>
                  <div className="qty">
                    <button onClick={() => onChangeQty(item.id, -1)} aria-label={`Decrease ${item.title}`}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onChangeQty(item.id, 1)} aria-label={`Increase ${item.title}`}>+</button>
                    <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="coupon">
            {coupon ? (
              <p className="coupon-applied">
                <span>🏷️ <strong>{coupon}</strong> applied ({percent}% off)</span>
                <button className="link-btn" onClick={onRemoveCoupon}>Remove</button>
              </p>
            ) : (
              <form onSubmit={apply} className="coupon-form">
                <input className="search" placeholder="Coupon code (try SKILLME10)" aria-label="Coupon code"
                  value={input} onChange={(e) => setInput(e.target.value)} />
                <button className="add-btn">Apply</button>
              </form>
            )}
            {message && <p className="error" role="alert">{message}</p>}
          </div>

          <div className="summary">
            <p><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            {discount > 0 && <p className="saving"><span>Coupon discount</span><span>- {formatPrice(discount)}</span></p>}
            <p className="cart-total"><span>Total amount</span><span>{formatPrice(total)}</span></p>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
