import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

export default function Categories() {
  const [cats, setCats] = useLocalStorage('categories', [
    { id: 1, name: 'Fashion' },
    { id: 2, name: 'Electronics' }
  ])
  const [name, setName] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!name) return
    setCats([{ id: Date.now(), name }, ...cats])
    setName('')
  }

  return (
    <div>
      <h1>Categories Management</h1>
      <form className="form" onSubmit={submit}>
        <input placeholder="New Category" value={name} onChange={e => setName(e.target.value)} />
        <button>Add Category</button>
      </form>
      <div className="grid">
        {cats.map(c => (
          <div key={c.id} className="itemCard">
            <h3>{c.name}</h3>
            <button className="del" onClick={() => setCats(cats.filter(x => x.id !== c.id))}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
