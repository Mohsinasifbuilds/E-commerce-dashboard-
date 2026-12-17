import { useState } from 'react'

export default function Checkout() {
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', address: '', payment: 'Cash on Delivery' })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.address) return alert('Naam aur Address zaroori hai')
    setDone(true)
    localStorage.removeItem('cart')
  }

  if (done) {
    return (
      <div className="whiteBox">
        <h1>Order Placed!</h1>
        <p>Shukriya {form.name}, apka order confirm ho gaya hai.</p>
        <p>Payment: {form.payment}</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Checkout Page</h1>
      <form className="form" onSubmit={submit}>
        <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Full Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <select value={form.payment} onChange={e => setForm({ ...form, payment: e.target.value })}>
          <option>Cash on Delivery</option>
          <option>JazzCash</option>
          <option>EasyPaisa</option>
          <option>Bank Transfer</option>
        </select>
        <button>Place Order</button>
      </form>

      <div className="whiteBox">
        <h3>Payments & Transactions</h3>
        <p>Txn #TXN123 - Rs 2500 - JazzCash - Success</p>
        <p>Txn #TXN124 - Rs 4500 - COD - Pending</p>
        <h3 style={{ marginTop: 15 }}>Reviews & Ratings</h3>
        <p>Kurti bohat achi hai - Fatima</p>
      </div>
    </div>
  )
}
