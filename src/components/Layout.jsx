import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import CartBar from './CartBar.jsx'

export default function Layout() {
  return (
    <>
      <Header />
      <main className="page">
        <Outlet />
      </main>
      <CartBar />
    </>
  )
}