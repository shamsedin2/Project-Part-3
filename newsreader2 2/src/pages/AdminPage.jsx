import { useAuth } from '../context/AuthContext'
import { useArticles } from '../context/ArticlesContext'
import '../styles/AdminPage.css'

export default function AdminPage() {
  const { isAdmin } = useAuth()
  const { getAllUserArticles } = useArticles()

  if (!isAdmin()) return null

  const allArticles = getAllUserArticles()
  const users = Object.keys(allArticles)

  return (
    <div className="admin-page">
      <h1 className="page-title">🛡 Admin Dashboard</h1>
      <p className="admin-sub">All users' saved articles across the platform</p>

      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No data yet</h3>
          <p>Login as regular users and save articles — they'll appear here.</p>
        </div>
      ) : (
        <div className="admin-list">
          {users.map(username => (
            <div key={username} className="admin-user-block">
              <div className="admin-user-header">
                <span className="admin-avatar">👤</span>
                <div>
                  <div className="admin-username">{username}</div>
                  <div className="admin-count">{allArticles[username].length} saved article{allArticles[username].length !== 1 ? 's' : ''}</div>
                </div>
              </div>
              {allArticles[username].length === 0 ? (
                <p className="admin-empty">No saved articles.</p>
              ) : (
                <ul className="admin-articles">
                  {allArticles[username].map((a, i) => (
                    <li key={i} className="admin-article-row">
                      <span className="admin-article-section">{a.section || 'news'}</span>
                      <a href={a.url} target="_blank" rel="noreferrer" className="admin-article-title">
                        {a.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
