import { Link } from 'react-router-dom'

export function MovieCard({ movie }) {
  const poster =
    movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : null

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movieCard">
      <div className="moviePoster">
        {poster ? (
          <img src={poster} alt={`${movie.Title} poster`} loading="lazy" />
        ) : (
          <div className="posterFallback">
            <div className="posterFallbackMark" />
            <div className="helpText">No poster</div>
          </div>
        )}
      </div>

      <div className="movieMeta">
        <div className="movieTitle" title={movie.Title}>
          {movie.Title}
        </div>
        <div className="movieSub">
          <span>{movie.Year}</span>
          <span className="dot" aria-hidden="true">
            •
          </span>
          <span>{movie.Type}</span>
        </div>
      </div>
    </Link>
  )
}

