
import { useState } from 'react'
import { api } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    await api.post('/api/auth/registration', { username, password })
    navigate('/')
  }

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button>Create Account</button>
      </form>
    </div>
  )
}
