import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export default function Shipping() {
  const [list, setList] = useLocalStorage('shipping', [
    { id: 1, name: 'Standard Delivery', charge: 200, days: '3-5 Days', type: 'Standard' },
    { id: 2, name: 'Express Delivery', charge: 500, days: '1-2 Days', type: 'Express' },
    { id: 3, name: 'Free Delivery', charge: 0, days: '5-7 Days', type: 'Free' },
  ])
  const [form, setForm] = useState({ name: '', charge: '', days: '', type: 'Standard' })
  const [editId, setEditId] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if (!form.name) return alert('Name zaroori hai')
    if (editId) setList(list.map(s => s.id === editId ? { ...form, id: editId } : s))
    else setList([{ ...form, id: Date.now() }, ...list])
    setEditId(null); setForm({ name: '', charge: '', days: '', type: 'Standard' })
  }

  return (
    <div>
      <h1>Shipping Methods</h1>
      <form className="form" onSubmit={submit}>
        <input placeholder="Method Name e.g Express" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Charge Rs" type="number" value={form.charge} onChange={e => setForm({ ...form, charge: e.target.value })} />
        <input placeholder="Delivery Days e.g 2-3 Days" value={form.days} onChange={e => setForm({ ...form, days: e.target.value })} />
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Standard</option><option>Express</option><option>Free</option></select>
        <button>{editId ? 'Update' : '+ Add Method'}</button>
      </form>
      <div className="grid">{list.map(s => (
        <div key={s.id} className="itemCard"><h3>{s.name}</h3><p>Charge: Rs {s.charge}</p><p>Time: {s.days}</p><p>Type: {s.type}</p>
          <button className="edit" onClick={() => { setForm(s); setEditId(s.id) }}>Edit</button>
          <button className="del" onClick={() => setList(list.filter(x => x.id !== s.id))}>Delete</button>
        </div>))}
      </div>
    </div>
  )
}
