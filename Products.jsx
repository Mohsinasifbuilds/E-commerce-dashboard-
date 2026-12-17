import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export default function Products() {
  const [products, setProducts] = useLocalStorage('products', [
    { id: 1, name: 'Kurti', price: 2500, category: 'Fashion', stock: 20, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
    { id: 2, name: 'Sneakers', price: 4500, category: 'Fashion', stock: 15, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { id: 3, name: 'Watch', price: 3200, category: 'Accessories', stock: 10, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { id: 4, name: 'Headphones', price: 6500, category: 'Electronics', stock: 8, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  ])
  const [form, setForm] = useState({ name: '', price: '', category: 'Fashion', stock: '', image: '' })
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const perPage = 4

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.price) return alert('Name aur Price zaroori hai')
    if (editId) setProducts(products.map(p => p.id === editId ? { ...form, id: editId } : p))
    else setProducts([{ ...form, id: Date.now() }, ...products])
    setEditId(null); setForm({ name: '', price: '', category: 'Fashion', stock: '', image: '' })
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || p.category === filter))
  const totalPages = Math.ceil(filtered.length / perPage) || 1
  const show = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div>
      <h1>Product Management</h1>
      <div className="flex">
        <input className="search" placeholder="🔍 Search product..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option><option>Fashion</option><option>Electronics</option><option>Accessories</option><option>Home</option>
        </select>
      </div>
      <form className="form" onSubmit={submit}>
        <h3>{editId ? 'Edit Product' : 'Add New Product'}</h3>
        <input placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Fashion</option><option>Electronics</option><option>Accessories</option><option>Home</option></select>
        <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
        <input placeholder="Image URL (optional)" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
        <button>{editId ? 'Update' : '+ Add Product'}</button>
      </form>
      <div className="grid">
        {show.map(p => (
          <div key={p.id} className="itemCard">
            {p.image && <img src={p.image} alt={p.name} />}
            <h3>{p.name}</h3><p>Rs {p.price} | {p.category}</p><p>Stock: {p.stock}</p>
            <button className="edit" onClick={() => { setForm(p); setEditId(p.id) }}>Edit</button>
            <button className="del" onClick={() => setProducts(products.filter(x => x.id !== p.id))}>Delete</button>
            <button className="view" onClick={() => { let c = JSON.parse(localStorage.getItem('cart') || '[]'); localStorage.setItem('cart', JSON.stringify([...c, p])); alert('Cart me add ho gaya!') }}>Add to Cart</button>
          </div>
        ))}
      </div>
      <div className="flex"><button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button><span>Page {page} / {totalPages}</span><button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button></div>
    </div>
  )
}
