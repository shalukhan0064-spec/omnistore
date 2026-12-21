import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
export const COUPON_CODE = 'SKILLME10'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('omni_cart')) || [] } catch { return [] }
  })
  const [coupon, setCoupon] = useState(() => localStorage.getItem('omni_coupon') || '')

  useEffect(() => { localStorage.setItem('omni_cart', JSON.stringify(items)) }, [items])
  useEffect(() => { localStorage.setItem('omni_coupon', coupon) }, [coupon])

  const addToCart = (product, qty = 1) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id)
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { id: product.id, name: product.name, price: product.price, emoji: product.emoji, image: product.image, qty }]
    })

  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  const updateQty = (id, qty) =>
    setItems((prev) =>
      qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    )

  const clearCart = () => { setItems([]); setCoupon('') }

  const applyCoupon = (code) => {
    if (code.trim().toUpperCase() === COUPON_CODE) { setCoupon(COUPON_CODE); return true }
    return false
  }
  const removeCoupon = () => setCoupon('')

  const totals = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
    const discount = coupon === COUPON_CODE ? Math.round(subtotal * 0.1) : 0
    return { count, subtotal, discount, total: subtotal - discount }
  }, [items, coupon])

  const value = { items, coupon, ...totals, addToCart, removeFromCart, updateQty, clearCart, applyCoupon, removeCoupon }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
export default CartContext