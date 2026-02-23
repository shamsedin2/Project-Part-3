import { useAuth } from '../context/AuthContext'
import { useArticles } from '../context/ArticlesContext'
import ArticleCard from '../components/ArticleCard'
import '../styles/SavedArticlesPage.css'

export default function SavedArticlesPage() {
  const { user } = useAuth()
  const { getUserSavedArticles } = useArticles()
  const articles = getUserSavedArticles(user.username)

  return (
    <div className="saved-page">
      <h1 className="page-title">🔖 Saved Articles</h1>
      {articles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No saved articles yet</h3>
          <p>Browse the home page and click "Save" on articles you want to read later.</p>
        </div>
      ) : (
        <div className="articles-grid">
          {articles.map((a, i) => <ArticleCard key={a.url + i} article={a} />)}
        </div>
      )}
    </div>
  )
}
