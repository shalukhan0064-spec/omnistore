import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => { setOpen(false) }, [location.pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <>
      <header className="header">
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/" className="brand">OmniStore</Link>
        <div className="header-right">
          <ThemeToggle />
          <Link to="/cart" className="icon-btn cart-link" aria-label={`Cart, ${count} items`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" />
            </svg>
            {count > 0 && <span className="badge">{count}</span>}
          </Link>
        </div>
      </header>

      <div className={'scrim' + (open ? ' show' : '')} onClick={() => setOpen(false)} />
      <nav className={'drawer' + (open ? ' open' : '')} aria-hidden={!open} aria-label="Main menu">
        <div className="drawer-head">
          <div>
            <strong>{user ? user.name : 'Welcome'}</strong>
            <span className="muted">{user ? '+91 ' + user.mobile : 'You are not logged in'}</span>
          </div>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/address">Address</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
        {user ? (
          <button className="drawer-logout" onClick={handleLogout}>Log out</button>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </>
  )
}