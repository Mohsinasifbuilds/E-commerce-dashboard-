import { useLocalStorage } from './useLocalStorage.js'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [vendors] = useLocalStorage('vendors', [{ id: 1, name: 'Ali Store', phone: '03001234567', city: 'Karachi' }, { id: 2, name: 'Sara Boutique', phone: '03331234567', city: 'Lahore' }])
  const [buyers] = useLocalStorage('buyers', [{ id: 1, name: 'Ahmed', email: 'ahmed@gmail.com' }, { id: 2, name: 'Fatima', email: 'fatima@gmail.com' }])
  const [products] = useLocalStorage('products', [{ id: 1, name: 'Kurti', price: 2500, category: 'Fashion', stock: 20 }, { id: 2, name: 'Shoes', price: 4500, category: 'Fashion', stock: 15 }])

  return (
    <div>
      <h1>Dashboard Overview</h1>
      <p className="sub">Aaj ka summary</p>
      <div className="cards">
        <div className="card"><span>Total Vendors</span><h2>{vendors.length}</h2><Link to="/vendors">View →</Link></div>
        <div className="card"><span>Total Buyers</span><h2>{buyers.length}</h2><Link to="/buyers">View →</Link></div>
        <div className="card"><span>Total Products</span><h2>{products.length}</h2><Link to="/products">View →</Link></div>
        <div className="card"><span>Total Revenue</span><h2>Rs 45,800</h2><Link to="/orders">Orders →</Link></div>
      </div>
      <div className="whiteBox">
        <h3>Recent Orders</h3>
        <p>Order #1023 - Kurti - Rs 2500 - Delivered ✅</p>
        <p>Order #1024 - Shoes - Rs 4500 - Pending ⏳</p>
        <p>Order #1025 - Watch - Rs 3200 - Shipped 🚚</p>
      </div>
      <div className="whiteBox">
        <h3>Top Reviews</h3>
        <p>⭐⭐⭐⭐⭐ "Bohat achi quality hai" - Fatima</p>
        <p>⭐⭐⭐⭐ "Delivery fast thi" - Ahmed</p>
      </div>
    </div>
  )
}
