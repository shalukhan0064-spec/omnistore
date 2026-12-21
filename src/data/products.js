const products = []
const RATE = 90 // approximate dollar to rupee rate

export async function loadProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=0')
  const data = await res.json()
  products.push(...data.products.map((p) => ({
    id: p.id,
    name: p.title,
    price: Math.round(p.price * RATE),
    category: p.category.replace(/-/g, ' '),
    description: p.description,
    image: p.thumbnail,
    emoji: '📦',
  })))
}

export default products
