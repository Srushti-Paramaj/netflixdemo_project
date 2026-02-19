import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const next = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('next') || '/home'
  }, [location.search])

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login({ username, password })
      navigate(next, { replace: true })
    } catch (err) {
      setError(err?.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="authWrap">
      <div className="panel authCard">
        <h1 className="title">Login</h1>
        <p className="helpText">
          Welcome back. Sign in to browse movies.
        </p>

        <div className="subtleDivider" />

        <form className="authForm" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="login-username">
              Username
            </label>
            <input
              id="login-username"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error ? <div className="errorText">{error}</div> : null}

          <button className="btn" disabled={loading}>
            {loading ? 'Signing in…' : 'Login'}
          </button>
        </form>

        <div className="subtleDivider" />
        <p className="helpText">
          New here?{' '}
          <Link to="/signup" className="linkAccent">
            Create an account
          </Link>
          .
        </p>
      </div>
    </section>
  )
}

