import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      await signup({ username, password })
      navigate('/home', { replace: true })
    } catch (err) {
      setError(err?.message || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="authWrap">
      <div className="panel authCard">
        <h1 className="title">Create account</h1>
        <p className="helpText">
          Frontend-only demo auth. Your password is stored as a hash in
          localStorage (not plaintext).
        </p>

        <div className="subtleDivider" />

        <form className="authForm" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="signup-username">
              Username
            </label>
            <input
              id="signup-username"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="pick a username"
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="signup-confirm">
              Confirm password
            </label>
            <input
              id="signup-confirm"
              className="input"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>

          {error ? <div className="errorText">{error}</div> : null}

          <button className="btn" disabled={loading}>
            {loading ? 'Creating…' : 'Signup'}
          </button>
        </form>

        <div className="subtleDivider" />
        <p className="helpText">
          Already have an account?{' '}
          <Link to="/login" className="linkAccent">
            Login
          </Link>
          .
        </p>
      </div>
    </section>
  )
}

