import { formatPrice } from "../utils";

function Cart({ cart, total, onChangeQty, onRemove }) {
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
          <div className="cart-total">
            <span>Total amount</span>
            <span>{formatPrice(total)}</span>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
