import { formatPrice } from "../utils";

function Cart({ cart, total, onChangeQty, onRemove, onClose }) {
  return (
    <aside className="cart-panel">
      <div className="cart-head">
        <h2>Your Cart</h2>
        <button className="close-btn" onClick={onClose} aria-label="Close cart">
          ✕
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-info">
                  <p className="cart-title">{item.title}</p>
                  <p className="cart-price">{formatPrice(item.price)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => onChangeQty(item.id, -1)} aria-label={`Decrease ${item.title}`}>
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => onChangeQty(item.id, 1)} aria-label={`Increase ${item.title}`}>
                    +
                  </button>
                </div>
                <button className="remove-btn" onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </>
      )}
    </aside>
  );
}

export default Cart;
