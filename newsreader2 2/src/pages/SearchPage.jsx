import { useState } from 'react'
import { searchArticles } from '../services/nytimes'
import ArticleCard from '../components/ArticleCard'
import '../styles/SearchPage.css'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  async function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setSearched(true)
    try {
      const data = await searchArticles(query)
      setResults(data)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search-page">
      <h1 className="page-title">🔍 Search Articles</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          className="search-input"
          type="text"
          placeholder="Search the New York Times…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button className="search-btn" type="submit" disabled={loading}>
          {loading ? '…' : 'Search'}
        </button>
      </form>

      {loading && <div className="status-msg">Searching…</div>}
      {searched && !loading && results.length === 0 && (
        <div className="status-msg">No results found for "{query}"</div>
      )}

      {results.length > 0 && (
        <div className="articles-grid">
          {results.map((a, i) => <ArticleCard key={(a.web_url || a.url) + i} article={a} />)}
        </div>
      )}
    </div>
  )
}
