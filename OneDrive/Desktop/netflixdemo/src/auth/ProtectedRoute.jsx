import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export function ProtectedRoute({ children }) {
  const { user, bootstrapped } = useAuth()
  const location = useLocation()

  if (!bootstrapped) {
    return <div className="helpText">Loading…</div>
  }

  if (!user) {
    const next = `${location.pathname}${location.search}${location.hash}`
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />
  }

  return children
}

