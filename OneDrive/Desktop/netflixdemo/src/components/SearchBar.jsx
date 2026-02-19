import { useId } from 'react'

export function SearchBar({
  value,
  onChange,
  onSubmit,
  loading = false,
  placeholder = 'Search movies by title…',
}) {
  const id = useId()

  return (
    <form className="searchBar panel" onSubmit={onSubmit}>
      <label className="srOnly" htmlFor={id}>
        Search
      </label>
      <input
        id={id}
        className="input searchInput"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      <button className="btn" disabled={loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  )
}

