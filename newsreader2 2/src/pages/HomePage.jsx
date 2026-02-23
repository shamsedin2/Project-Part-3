import { useState, useEffect } from 'react'
import { getTopStories } from '../services/nytimes'
import ArticleCard from '../components/ArticleCard'
import '../styles/HomePage.css'


const DEMO_ARTICLES = [
  { title: 'Global Tech Leaders Announce New AI Safety Standards', abstract: 'Major technology companies have agreed to implement new safety guidelines for artificial intelligence development, marking a significant step forward.', section: 'technology', published_date: '2026-02-17T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80' }] },
  { title: 'Climate Summit Reaches Historic Agreement on Carbon Emissions', abstract: 'World leaders have agreed to ambitious new targets for reducing carbon emissions, with developed nations committing to significant reductions by 2035.', section: 'world', published_date: '2026-02-16T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&q=80' }] },
  { title: 'Stock Markets Rally on Positive Economic Data', abstract: 'Major stock indices reached new highs following the release of better-than-expected employment figures and consumer spending data.', section: 'business', published_date: '2026-02-16T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80' }] },
  { title: 'Breakthrough in Quantum Computing Announced', abstract: 'Scientists have achieved a major milestone in quantum computing, demonstrating a system capable of solving problems in minutes that would take supercomputers years.', section: 'science', published_date: '2026-02-15T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80' }] },
  { title: 'Space Agency Announces Next Moon Mission Timeline', abstract: 'Officials confirmed an accelerated timeline for the next crewed lunar landing, with preparations entering a critical new phase this spring.', section: 'science', published_date: '2026-02-15T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&q=80' }] },
  { title: 'Record Attendance at World Series Opens New Chapter for Baseball', abstract: 'The sport saw unprecedented viewership this season as younger fans embraced the faster pace of play introduced by new rule changes.', section: 'sports', published_date: '2026-02-14T00:00:00-05:00', url: '#', multimedia: [{ url: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800&q=80' }] },
]

export default function HomePage() {
  const [category, setCategory] = useState('home')
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDemo, setIsDemo] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const key = import.meta.env.VITE_NY_TIMES_API_KEY
      if (!key || key === 'your_nytimes_api_key_here') throw new Error('no key')
      const data = await getTopStories(category)
      setArticles(data.slice(0, 12))
      setIsDemo(false)
    } catch {
      setArticles(DEMO_ARTICLES)
      setIsDemo(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [category])

  return (
    <div className="home-page">
      <div className="home-header">
        <div>
          <h1 className="home-title"><span>📈</span> Top Stories</h1>
          <p className="home-sub">Stay informed with the latest news</p>
        </div>
        <button className="refresh-btn" onClick={load}>🔄 Refresh</button>
      </div>

      {isDemo && (
        <div className="demo-notice">
          <p></p>
        </div>
      )}

      <div className="category-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`cat-tab ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-wrap">
          <div className="spinner" />
          <p>Loading stories…</p>
        </div>
      ) : (
        <div className="articles-grid">
          {articles.map((a, i) => <ArticleCard key={a.url + i} article={a} />)}
        </div>
      )}
    </div>
  )
}
