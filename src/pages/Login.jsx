
import { useState } from 'react'
import { api } from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    await api.post('/api/auth/login', { username, password })
    navigate('/dashboard')
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <Link to="/register">Register</Link>
    </div>
  )
}
