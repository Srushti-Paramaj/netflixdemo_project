const BASE_URL = 'https://www.omdbapi.com/'
const API_KEY = 'ca04d8c5'

async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Network error (${res.status})`)
  return res.json()
}

export async function searchMoviesByTitle(title) {
  const q = title.trim()
  if (!q) return { items: [] }

  const url = new URL(BASE_URL)
  url.searchParams.set('apikey', API_KEY)
  url.searchParams.set('s', q)

  const data = await getJson(url.toString())
  if (data?.Response === 'False') {
    return { items: [], error: data?.Error || 'No results.' }
  }

  const items = Array.isArray(data?.Search) ? data.Search : []
  return { items }
}

export async function getMovieDetails(imdbID) {
  const url = new URL(BASE_URL)
  url.searchParams.set('apikey', API_KEY)
  url.searchParams.set('i', imdbID)
  url.searchParams.set('plot', 'full')

  const data = await getJson(url.toString())
  if (data?.Response === 'False') throw new Error(data?.Error || 'Movie not found.')
  return data
}

