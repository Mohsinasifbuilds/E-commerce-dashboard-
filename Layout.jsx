import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import './Layout.css'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = async () => { await logout(); navigate('/login') }

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>🛍️ ShopDash</h2>
        <p className="userEmail">{user?.email}</p>
        <Link to="/">📊 Dashboard</Link>
        <Link to="/vendors">🏪 Vendors</Link>
        <Link to="/buyers">👥 Buyers</Link>
        <Link to="/products">📦 Products</Link>
        <Link to="/categories">📂 Categories</Link>
        <Link to="/orders">🧾 Orders</Link>
        <Link to="/shipping">🚚 Shipping</Link>
        <Link to="/cart">🛒 Cart & Wishlist</Link>
        <Link to="/checkout">💳 Checkout</Link>
        <Link to="/settings">⚙️ Settings</Link>
        <button onClick={handleLogout} className="logoutBtn">Logout</button>
      </div>
      <div className="main"><Outlet /></div>
    </div>
  )
}
