import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useArticles } from '../context/ArticlesContext'
import '../styles/Navigation.css'

export default function Navigation() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const { getUserSavedArticles } = useArticles()
  const location = useLocation()
  const navigate = useNavigate()

  const savedCount = user ? getUserSavedArticles(user.username).length : 0

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        <span className="nav-brand-icon">📰</span>
        <span className="nav-brand-text">NewsReader</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" label="Home" current={location.pathname} exact />
        <NavLink to="/search" label="Search" current={location.pathname} />
        {isAuthenticated() && (
          <NavLink to="/saved" label={`Saved Articles (${savedCount})`} current={location.pathname} />
        )}
        {isAdmin() && (
          <NavLink to="/admin" label="Admin" current={location.pathname} />
        )}
      </div>

      <div className="nav-right">
        {isAuthenticated() ? (
          <>
            <div className="nav-user">
              <span className="nav-user-icon">👤</span>
              <span className="nav-username">{user.username}</span>
              {isAdmin() && <span className="admin-pill">Admin</span>}
            </div>
            <button className="nav-logout" onClick={handleLogout}>
              ⤴ Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-login-btn">Login</Link>
        )}
      </div>
    </nav>
  )
}

function NavLink({ to, label, current, exact }) {
  const active = exact ? current === to : current.startsWith(to)
  return (
    <Link to={to} className={`nav-link ${active ? 'active' : ''}`}>
      {label}
    </Link>
  )
}
