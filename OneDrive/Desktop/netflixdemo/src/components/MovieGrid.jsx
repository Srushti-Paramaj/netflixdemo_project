import { MovieCard } from './MovieCard.jsx'
import { SkeletonCard } from './SkeletonCard.jsx'

export function MovieGrid({ items, loading = false, skeletonCount = 10 }) {
  if (loading) {
    return (
      <div className="movieGrid" aria-busy="true">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="movieGrid">
      {items.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  )
}

