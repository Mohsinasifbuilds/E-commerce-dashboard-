import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
import Dashboard from './Dashboard.jsx'
import Vendors from './Vendors.jsx'
import Buyers from './Buyers.jsx'
import Products from './Products.jsx'
import Shipping from './Shipping.jsx'
import Orders from './Orders.jsx'
import Categories from './Categories.jsx'
import CartPage from './CartPage.jsx'
import Checkout from './Checkout.jsx'
import SettingsPage from './SettingsPage.jsx'
import Layout from './Layout.jsx'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <p style={{padding: 20}}>Loading...</p>
  if (!user) return <Navigate to="/login" />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Protected><Layout /></Protected>}>
        <Route index element={<Dashboard />} />
        <Route path="vendors" element={<Vendors />} />
        <Route path="buyers" element={<Buyers />} />
        <Route path="products" element={<Products />} />
        <Route path="shipping" element={<Shipping />} />
        <Route path="orders" element={<Orders />} />
        <Route path="categories" element={<Categories />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
