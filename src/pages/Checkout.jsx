import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Field from '../components/Field.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useOrders } from '../context/OrdersContext.jsx'
import { digitsOnly, isPhone, isPincode, makeOrderNumber } from '../utils.js'

export default function Checkout() {
  const { items, total, subtotal, discount, coupon, clearCart } = useCart()
  const { user, addresses } = useAuth()
  const { addOrder } = useOrders()
  const navigate = useNavigate()
  const placed = useRef(false)

  const saved = addresses[0]
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.mobile || '',
    altPhone: user?.altMobile || '',
    address: saved?.address || '',
    pincode: saved?.pincode || '',
  })
  const [errors, setErrors] = useState({})

  if (items.length === 0 && !placed.current) return <Navigate to="/cart" replace />

  const set = (key, max) => (e) =>
    setForm((f) => ({ ...f, [key]: max ? digitsOnly(e.target.value, max) : e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Enter your full name.'
    if (!form.phone) e.phone = 'Enter your phone number.'
    else if (!isPhone(form.phone)) e.phone = 'Phone number must be exactly 10 digits.'
    if (form.altPhone && !isPhone(form.altPhone)) e.altPhone = 'Alternative number must be exactly 10 digits.'
    if (form.altPhone && form.altPhone === form.phone) e.altPhone = 'Use a different number from your main phone.'
    if (!form.address.trim()) e.address = 'Enter your delivery address.'
    if (!form.pincode) e.pincode = 'Enter your pincode.'
    else if (!isPincode(form.pincode)) e.pincode = 'Pincode must be exactly 6 digits.'
    return e
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0)
      return
    }
    const order = {
      id: Date.now().toString(),
      number: makeOrderNumber(),
      date: new Date().toISOString(),
      items,
      subtotal, discount, coupon, total,
      customer: { ...form },
    }
    placed.current = true
    addOrder(order)
    clearCart()
    navigate(`/order-success/${order.id}`, { replace: true })
  }

  const bind = (key) => ({
    id: key,
    value: form[key],
    onChange: set(key, key === 'phone' || key === 'altPhone' ? 10 : key === 'pincode' ? 6 : 0),
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? key + '-err' : undefined,
  })

  return (
    <div className="two-col">
      <form onSubmit={onSubmit} noValidate className="form">
        <h1>Checkout</h1>
        <p className="muted">Practice checkout. No real payment is taken.</p>
        <Field id="name" label="Full name" error={errors.name}>
          <input {...bind('name')} autoComplete="name" />
        </Field>
        <div className="form-row">
          <Field id="phone" label="Phone number" error={errors.phone}>
            <input {...bind('phone')} inputMode="numeric" autoComplete="tel-national" placeholder="10 digits" />
          </Field>
          <Field id="altPhone" label="Alternative number (optional)" error={errors.altPhone}>
            <input {...bind('altPhone')} inputMode="numeric" placeholder="10 digits" />
          </Field>
        </div>
        <Field id="address" label="Address" error={errors.address}>
          <textarea {...bind('address')} rows="3" autoComplete="street-address" />
        </Field>
        <Field id="pincode" label="Pincode" error={errors.pincode}>
          <input {...bind('pincode')} inputMode="numeric" autoComplete="postal-code" placeholder="6 digits" />
        </Field>
        <button className="btn wide" type="submit">Place order</button>
      </form>
      <OrderSummary />
    </div>
  )
}