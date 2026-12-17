import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setError('Email aur password dono zaroori hain'); return }
    const { error } = await login(email, password)
    if (error) setError(error.message)
    else navigate('/')
  }

  return (
    <div className="authBox">
      <h1>Welcome Back</h1><p>ShopDash me login karein</p>
      {error && <p className="err">{error}</p>}
      <form onSubmit={submit}>
        <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <p>Account nahi hai? <Link to="/signup">Signup karo</Link></p>
      <p className="note">Pehle Supabase me signup karo, phir login hoga.</p>
    </div>
  )
}
