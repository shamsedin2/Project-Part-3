import { createContext, useContext, useState, useEffect } from 'react'

const ArticlesContext = createContext(null)

export function ArticlesProvider({ children }) {
  const [savedByUser, setSavedByUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nr_saved')) || {} } catch { return {} }
  })

  useEffect(() => {
    localStorage.setItem('nr_saved', JSON.stringify(savedByUser))
  }, [savedByUser])

  function getUserSavedArticles(username) {
    return savedByUser[username] || []
  }

  function getAllUserArticles() {
    return savedByUser
  }

  function saveArticle(username, article) {
    setSavedByUser(prev => ({
      ...prev,
      [username]: [...(prev[username] || []), article]
    }))
  }

  function removeArticle(username, url) {
    setSavedByUser(prev => ({
      ...prev,
      [username]: (prev[username] || []).filter(a => a.url !== url)
    }))
  }

  function isArticleSaved(username, url) {
    return (savedByUser[username] || []).some(a => a.url === url)
  }

  return (
    <ArticlesContext.Provider value={{ getUserSavedArticles, getAllUserArticles, saveArticle, removeArticle, isArticleSaved }}>
      {children}
    </ArticlesContext.Provider>
  )
}

export const useArticles = () => useContext(ArticlesContext)
