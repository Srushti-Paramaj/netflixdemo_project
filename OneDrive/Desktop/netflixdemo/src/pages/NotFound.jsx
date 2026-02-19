import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="panel" style={{ padding: 18 }}>
      <h1 className="title" style={{ marginBottom: 8 }}>
        Page not found
      </h1>
      <p className="helpText" style={{ marginTop: 0 }}>
        The page you’re looking for doesn’t exist.
      </p>
      <div className="subtleDivider" />
      <Link to="/" className="linkAccent">
        Go home
      </Link>
    </section>
  )
}

