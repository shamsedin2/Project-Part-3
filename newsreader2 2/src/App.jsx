import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ArticlesProvider } from './context/ArticlesContext'
import Navigation from './components/Navigation'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import SavedArticlesPage from './pages/SavedArticlesPage'
import AdminPage from './pages/AdminPage'
import Login from './pages/Login'

export default function App() {
  return (
    <AuthProvider>
      <ArticlesProvider>
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/saved" element={
              <ProtectedRoute><SavedArticlesPage /></ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute adminOnly><AdminPage /></ProtectedRoute>
            } />
          </Routes>
        </BrowserRouter>
      </ArticlesProvider>
    </AuthProvider>
  )
}
