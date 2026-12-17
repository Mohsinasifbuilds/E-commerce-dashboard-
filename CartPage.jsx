import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const [wish, setWish] = useState(['Kurti', 'Watch'])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const total = cart.reduce((s, p) => s + Number(p.price || 0), 0)

  return (
    <div>
      <h1>Cart & Wishlist</h1>
      <h3>Cart ({cart.length}) - Total: Rs {total}</h3>

      {cart.map((p, i) => (
        <div key={i} className="whiteBox">
          <b>{p.name}</b> - Rs {p.price}
          <button className="del" onClick={() => setCart(cart.filter((_, idx) => idx !== i))}>Remove</button>
        </div>
      ))}

      {cart.length === 0 && <p>Cart khali hai. Products page se add karo.</p>}

      <h3 style={{ marginTop: 20 }}>Wishlist</h3>
      {wish.map((w, i) => (
        <p key={i} className="whiteBox">
          {w}
          <button className="del" onClick={() => setWish(wish.filter((_, idx) => idx !== i))}>Remove</button>
        </p>
      ))}

      <Link to="/checkout">
        <button className="blackBtn">Go to Checkout</button>
      </Link>
    </div>
  )
}
