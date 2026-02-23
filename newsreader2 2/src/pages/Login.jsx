import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/Login.css'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('regular')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.')
      return
    }
    if (login(username, password, role)) {
      navigate('/')
    } else {
      setError('Login failed. Please try again.')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">📰</div>
        <h1 className="login-title">NewsReader</h1>
        <p className="login-sub">Sign in to save and manage your articles</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Any username (e.g. john)"
              autoFocus
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Any password"
            />
          </div>
          <div className="field">
            <label>Account Type</label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="role-select"
            >
              <option value="regular">Regular User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-btn">Sign In</button>
        </form>

        <div className="login-hint">
          <p>Enter any username and password to test. Select <strong>Admin</strong> to access the admin dashboard.</p>
        </div>
      </div>
    </div>
  )
}
