import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { OrdersProvider } from './context/OrdersContext.jsx'
import { loadProducts } from './data/products.js'
import './index.css'

const root = document.getElementById('root')
root.textContent = 'Loading products...'

loadProducts().catch(console.error).finally(() => {
  ReactDOM.createRoot(root).render(
    <HashRouter>
      <ThemeProvider><AuthProvider><CartProvider><WishlistProvider><OrdersProvider>
        <App />
      </OrdersProvider></WishlistProvider></CartProvider></AuthProvider></ThemeProvider>
    </HashRouter>
  )
})