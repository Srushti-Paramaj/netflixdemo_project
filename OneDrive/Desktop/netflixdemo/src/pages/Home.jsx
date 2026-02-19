import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { searchMoviesByTitle } from '../api/omdb.js'
import { MovieGrid } from '../components/MovieGrid.jsx'
import { SearchBar } from '../components/SearchBar.jsx'

export function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const initialQuery = params.get('q') || 'Batman'

  const [query, setQuery] = useState(initialQuery)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  async function runSearch(nextQuery) {
    const q = nextQuery.trim()
    setError('')
    setLoading(true)
    setHasSearched(true)
    try {
      const res = await searchMoviesByTitle(q)
      setItems(res.items)
      if (res.error) setError(res.error)
    } catch (err) {
      setItems([])
      setError(err?.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(`/home?q=${encodeURIComponent(q)}`, { replace: true })
    runSearch(q)
  }

  useEffect(() => {
    // Load based on URL on first paint and when user shares a link.
    runSearch(initialQuery)
  }, [initialQuery])

  const emptyState =
    !loading && hasSearched && items.length === 0
      ? error || 'No movies found. Try another title.'
      : ''

  return (
    <section>
      <div style={{ display: 'grid', gap: 10, marginBottom: 8 }}>
        <h1 className="title" style={{ marginBottom: 0 }}>
          Discover movies
        </h1>
        <p className="helpText" style={{ marginTop: 0 }}>
          Search OMDB by title and open a movie for full details.
        </p>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={onSubmit}
        loading={loading}
      />

      {emptyState ? (
        <div className="panel" style={{ padding: 16, marginBottom: 16 }}>
          <div className="errorText">{emptyState}</div>
        </div>
      ) : null}

      <MovieGrid items={items} loading={loading} skeletonCount={12} />
    </section>
  )
}

