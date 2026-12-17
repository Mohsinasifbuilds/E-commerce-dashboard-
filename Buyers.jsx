import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export default function Buyers() {
  const [buyers, setBuyers] = useLocalStorage('buyers', [{ id: 1, name: 'Ahmed Khan', email: 'ahmed@gmail.com', phone: '03121234567', address: 'Gulshan, Karachi' }])
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [editId, setEditId] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return alert('Naam aur Email zaroori hai')
    if (editId) setBuyers(buyers.map(b => b.id === editId ? { ...form, id: editId } : b))
    else setBuyers([{ ...form, id: Date.now() }, ...buyers])
    setEditId(null); setForm({ name: '', email: '', phone: '', address: '' })
  }

  return (
    <div>
      <h1>Buyer Management</h1>
      <form className="form" onSubmit={submit}>
        <h3>{editId ? 'Edit Buyer' : 'Add New Buyer'}</h3>
        <input placeholder="Buyer Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <button>{editId ? 'Update' : '+ Add Buyer'}</button>
      </form>
      <div className="grid">
        {buyers.map(b => (
          <div key={b.id} className="itemCard">
            <h3>{b.name}</h3><p>📧 {b.email}</p><p>📞 {b.phone}</p><p>📍 {b.address}</p>
            <button className="edit" onClick={() => { setForm(b); setEditId(b.id) }}>Edit</button>
            <button className="del" onClick={() => setBuyers(buyers.filter(x => x.id !== b.id))}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
