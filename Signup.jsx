import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    if (!name || !email || password.length < 6) { setError('Naam likho aur password 6 se bara rakho'); return }
    const { error } = await signup(email, password)
    if (error) setError(error.message)
    else { setDone(true); setTimeout(() => navigate('/login'), 1500) }
  }

  return (
    <div className="authBox">
      <h1>Create Account</h1><p>Vendor ya Buyer signup</p>
      {error && <p className="err">{error}</p>}
      {done && <p className="ok">Account ban gaya! Login page pe ja rahe hain...</p>}
      <form onSubmit={submit}>
        <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password (min 6)" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button>Signup</button>
      </form>
      <p>Pehle se account hai? <Link to="/login">Login karo</Link></p>
    </div>
  )
}
