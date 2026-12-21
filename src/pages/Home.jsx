import { useState } from 'react'
import products from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import PromoBanner from '../components/PromoBanner.jsx'

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [copied, setCopied] = useState(false)
  const categories = [...new Set(products.map((p) => p.category))]
  const q = query.trim().toLowerCase()
  const list = products.filter((p) =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.category}`.toLowerCase().includes(q))

  const copy = () => navigator.clipboard.writeText('SKILLME10').then(() => setCopied(true))

  return (
    <>
      <div className="promo">
        <div>
          <small>LIMITED TIME OFFER</small>
          <strong>Flat 10% off your order</strong>
          <span>Use code <b>SKILLME10</b> in your cart</span>
        </div>
        <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy code'}</button>
      </div>

      <h1>All Products</h1>
      <section className="toolbar">
        <input type="search" placeholder="Search products or categories"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </section>

      {list.length === 0
        ? <p className="empty">No products found. Check your search or internet connection.</p>
        : <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
    </>
  )
}
