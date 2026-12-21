import { useState } from 'react'
import products from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

const bannerCss = `
.ticket { display: flex; margin-bottom: 1.5rem; border-radius: 18px; overflow: hidden; color: #fff;
  background: linear-gradient(120deg, #6a11cb, #e5315d, #ff9f1c); box-shadow: 0 10px 25px rgba(229,49,93,.35); }
.ticket-left { flex: 1; padding: 1.25rem; }
.ticket-left small { background: #fff; color: #e5315d; padding: 3px 10px; border-radius: 99px; font-weight: 800; }
.ticket-left h2 { margin: .6rem 0 0; font-size: clamp(2rem, 9vw, 3.2rem); line-height: 1; }
.ticket-left p { margin: .4rem 0 0; }
.ticket-right { display: grid; place-content: center; justify-items: center; gap: .5rem; padding: 1rem;
  border-left: 3px dashed #fff; background: rgba(0,0,0,.25); }
.ticket-right b { font: 800 1.15rem monospace; color: #ffe500; }
.ticket-right button { border: 0; border-radius: 99px; padding: .5rem 1.1rem; font-weight: 700;
  background: #fff; color: #111; cursor: pointer; animation: beat 1.5s infinite; }
@keyframes beat { 50% { transform: scale(1.08); } }
`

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
      <style>{bannerCss}</style>
      <div className="ticket">
        <div className="ticket-left">
          <small>⚡ MEGA SALE</small>
          <h2>10% OFF</h2>
          <p>On your whole order 🛍️</p>
        </div>
        <div className="ticket-right">
          <span>USE CODE</span>
          <b>SKILLME10</b>
          <button onClick={copy}>{copied ? 'Copied ✓' : 'Copy code'}</button>
        </div>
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
        ? <p className="empty">No products found.</p>
        : <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
    </>
  )
}
