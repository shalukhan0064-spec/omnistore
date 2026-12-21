import { Link } from 'react-router-dom'
import products from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

export default function Wishlist() {
  const { ids } = useWishlist()
  const list = products.filter((p) => ids.includes(p.id))
  if (list.length === 0)
    return (
      <div className="empty">
        <p>Your wishlist is empty. Tap the heart on any product to save it.</p>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    )
  return (
    <>
      <h1>Wishlist</h1>
      <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  )
}