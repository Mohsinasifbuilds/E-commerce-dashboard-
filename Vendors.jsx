import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export default function Vendors() {
  const [vendors, setVendors] = useLocalStorage('vendors', [{ id: 1, name: 'Ali Store', phone: '03001234567', city: 'Karachi', shop: 'Clothes' }])
  const [form, setForm] = useState({ name: '', phone: '', city: '', shop: '' })
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) return alert('Naam aur Phone zaroori hai')
    if (editId) {
      setVendors(vendors.map(v => v.id === editId ? { ...form, id: editId } : v))
      setEditId(null)
    } else setVendors([{ ...form, id: Date.now() }, ...vendors])
    setForm({ name: '', phone: '', city: '', shop: '' })
  }

  const filtered = vendors.filter(v => v.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <h1>Vendor Management</h1>
      <input className="search" placeholder="🔍 Vendor search..." value={search} onChange={e => setSearch(e.target.value)} />
      <form className="form" onSubmit={submit}>
        <h3>{editId ? 'Edit Vendor' : 'Add New Vendor'}</h3>
        <input placeholder="Vendor / Shop Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
        <input placeholder="Shop Type e.g Clothes" value={form.shop} onChange={e => setForm({ ...form, shop: e.target.value })} />
        <button>{editId ? 'Update' : '+ Add Vendor'}</button>
        {editId && <button type="button" className="cancel" onClick={() => { setEditId(null); setForm({ name: '', phone: '', city: '', shop: '' }) }}>Cancel</button>}
      </form>
      <div className="grid">
        {filtered.map(v => (
          <div key={v.id} className="itemCard">
            <h3>{v.name}</h3><p>📞 {v.phone}</p><p>📍 {v.city}</p><p>🏪 {v.shop}</p>
            <button className="edit" onClick={() => { setForm(v); setEditId(v.id) }}>Edit</button>
            <button className="del" onClick={() => setVendors(vendors.filter(x => x.id !== v.id))}>Delete</button>
            <button className="view" onClick={() => alert(`Vendor: ${v.name}\nPhone: ${v.phone}\nCity: ${v.city}\nShop: ${v.shop}`)}>View Profile</button>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p>No vendor found</p>}
    </div>
  )
}
