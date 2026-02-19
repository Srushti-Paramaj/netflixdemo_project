export function SkeletonCard() {
  return (
    <div className="movieCard skeleton" aria-hidden="true">
      <div className="moviePoster">
        <div className="sk skPoster" />
      </div>
      <div className="movieMeta">
        <div className="sk skLine" />
        <div className="sk skLine short" />
      </div>
    </div>
  )
}

