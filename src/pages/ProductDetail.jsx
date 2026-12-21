import { Link, useParams } from 'react-router-dom'
import products from '../data/products.js'
import { Thumb } from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { money } from '../utils.js'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => String(p.id) === id)
  const { addToCart, items } = useCart()
  const { isWished, toggleWish } = useWishlist()

  if (!product) return <p className="empty">Product not found. <Link to="/">Back to shop</Link></p>
  const inCart = items.find((i) => i.id === product.id)

  return (
    <div className="detail">
      <Thumb product={product} large />
      <div>
        <p className="muted">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="price big">{money(product.price)}</p>
        <p>{product.description}</p>
        <div className="actions">
          <button className="btn" onClick={() => addToCart(product)}>
            {inCart ? `Add another (${inCart.qty} in cart)` : 'Add to cart'}
          </button>
          <button className="btn btn-ghost" onClick={() => toggleWish(product.id)}>
            {isWished(product.id) ? '♥ In wishlist' : '♡ Add to wishlist'}
          </button>
        </div>
        <Link to="/" className="back">← Continue shopping</Link>
      </div>
    </div>
  )
}