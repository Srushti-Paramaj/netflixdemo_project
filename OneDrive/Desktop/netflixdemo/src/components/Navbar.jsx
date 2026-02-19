import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function onLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="navBar">
      <div className="navInner">
        <Link to={user ? '/home' : '/'} className="brand">
          <span className="brandMark" aria-hidden="true" />
          <span className="brandText">NETFLIXDEMO</span>
        </Link>

        <nav className="navLinks">
          {user ? (
            <>
              <NavLink to="/home" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>
                Home
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>
                Login
              </NavLink>
              <NavLink to="/signup" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>
                Signup
              </NavLink>
            </>
          )}
        </nav>

        <div className="navRight">
          {user ? (
            <>
              <span className="navUser">Hi, {user.username}</span>
              <button className="btn btnSecondary" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <span className="navUser helpText">Welcome</span>
          )}
        </div>
      </div>
    </header>
  )
}

