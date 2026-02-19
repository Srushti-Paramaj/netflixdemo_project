import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMovieDetails } from '../api/omdb.js'
import { Spinner } from '../components/Spinner.jsx'

export function MovieDetails() {
  const { imdbID } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getMovieDetails(imdbID)
        if (!cancelled) setMovie(data)
      } catch (err) {
        if (!cancelled) {
          setMovie(null)
          setError(err?.message || 'Failed to load movie.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [imdbID])

  if (loading) return <Spinner label="Loading movie details…" />

  if (error) {
    return (
      <div className="panel" style={{ padding: 16 }}>
        <div className="errorText">{error}</div>
        <div className="subtleDivider" />
        <Link to="/home" className="linkAccent">
          Back to Home
        </Link>
      </div>
    )
  }

  const poster =
    movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : null

  return (
    <section className="detailsWrap panel">
      <Link to="/home" className="detailsBack linkAccent">
        ← Back
      </Link>

      <div className="detailsGrid">
        <div className="detailsPoster">
          {poster ? (
            <img src={poster} alt={`${movie.Title} poster`} />
          ) : (
            <div className="posterFallback">
              <div className="posterFallbackMark" />
              <div className="helpText">No poster</div>
            </div>
          )}
        </div>

        <div className="detailsMeta">
          <h1 className="detailsTitle">{movie.Title}</h1>
          <div className="detailsChips">
            <span className="chip">{movie.Year}</span>
            <span className="chip">{movie.Genre}</span>
            <span className="chip">Rated: {movie.Rated}</span>
            <span className="chip">IMDB: {movie.imdbRating}</span>
          </div>

          <div className="detailsBlock">
            <div className="detailsLabel">Plot</div>
            <div className="detailsText">{movie.Plot}</div>
          </div>

          <div className="detailsBlock">
            <div className="detailsLabel">Actors</div>
            <div className="detailsText">{movie.Actors}</div>
          </div>

          <div className="detailsBlock">
            <div className="detailsLabel">Type</div>
            <div className="detailsText">{movie.Type}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

