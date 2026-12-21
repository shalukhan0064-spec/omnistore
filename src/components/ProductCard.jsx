import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { money } from '../utils.js'

export function Thumb({ product, large }) {
  return (
    <div className={'thumb' + (large ? ' thumb-lg' : '')}>
      {product.image ? <img src={product.image} alt={product.name} loading="lazy" /> : <span aria-hidden="true">{product.emoji}</span>}
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addToCart, items, updateQty } = useCart()
  const { isWished, toggleWish } = useWishlist()
  const inCart = items.find((i) => i.id === product.id)
  const wished = isWished(product.id)

  return (
    <article className="card">
      <button
        className={'heart' + (wished ? ' on' : '')}
        onClick={() => toggleWish(product.id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
      >
        {wished ? '♥' : '♡'}
      </button>
      <Link to={`/product/${product.id}`} className="card-link">
        <Thumb product={product} />
        <h3>{product.name}</h3>
        <p className="muted">{product.category}</p>
        <p className="price">{money(product.price)}</p>
      </Link>
      {inCart ? (
        <div className="stepper">
          <button onClick={() => updateQty(product.id, inCart.qty - 1)} aria-label="Decrease quantity">−</button>
          <span>{inCart.qty}</span>
          <button onClick={() => updateQty(product.id, inCart.qty + 1)} aria-label="Increase quantity">+</button>
        </div>
      ) : (
        <button className="btn" onClick={() => addToCart(product)}>Add to cart</button>
      )}
    </article>
  )
}