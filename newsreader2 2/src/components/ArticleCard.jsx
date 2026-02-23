import { useAuth } from '../context/AuthContext'
import { useArticles } from '../context/ArticlesContext'
import '../styles/ArticleCard.css'

export default function ArticleCard({ article }) {
  const { user, isAuthenticated } = useAuth()
  const { saveArticle, removeArticle, isArticleSaved } = useArticles()

  // Normalize between top stories and search results
  const title = article.title || article.headline?.main || 'Untitled'
  const abstract = article.abstract || article.snippet || ''
  const section = (article.section || article.news_desk || '').toLowerCase()
  const published = article.published_date || article.pub_date || ''
  const url = article.url || article.web_url || '#'

  // Image handling
  const multimedia = article.multimedia || []
  let imgUrl = null
  if (multimedia.length > 0) {
    const src = multimedia[0].url || ''
    imgUrl = src.startsWith('http') ? src : `https://www.nytimes.com/${src}`
  }

  const date = published
    ? new Date(published).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : ''

  const saved = isAuthenticated() && isArticleSaved(user.username, url)

  function handleSave(e) {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated()) return
    if (saved) {
      removeArticle(user.username, url)
    } else {
      saveArticle(user.username, { title, abstract, section, published_date: published, url, multimedia })
    }
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="card">
      {imgUrl && (
        <div className="card-img">
          <img src={imgUrl} alt={title} loading="lazy" />
        </div>
      )}
      <div className="card-body">
        <div className="card-meta">
          {section && <span className="card-section">{section}</span>}
          {date && <span className="card-date">🕐 {date}</span>}
        </div>
        <h2 className="card-title">{title}</h2>
        {abstract && (
          <p className="card-abstract">
            {abstract.length > 130 ? abstract.slice(0, 130) + '…' : abstract}
          </p>
        )}
      </div>
      {isAuthenticated() && (
        <button className={`card-save-btn ${saved ? 'saved' : ''}`} onClick={handleSave}>
          🔖 {saved ? 'Saved' : 'Save'}
        </button>
      )}
    </a>
  )
}
