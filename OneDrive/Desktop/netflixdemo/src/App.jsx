import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './auth/ProtectedRoute.jsx'
import { Navbar } from './components/Navbar.jsx'
import { useAuth } from './auth/AuthContext.jsx'
import { Home } from './pages/Home.jsx'
import { Login } from './pages/Login.jsx'
import { Signup } from './pages/Signup.jsx'
import { MovieDetails } from './pages/MovieDetails.jsx'
import { NotFound } from './pages/NotFound.jsx'

export default function App() {
  const { user } = useAuth()

  return (
    <div className="appShell">
      <Navbar />
      <main className="appMain">
        <Routes>
          <Route
            path="/"
            element={<Navigate to={user ? '/home' : '/login'} replace />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/movie/:imdbID"
            element={
              <ProtectedRoute>
                <MovieDetails />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
