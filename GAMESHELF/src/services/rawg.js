// RAWG API service functions. All network calls live here so components stay simple.
const BASE = 'https://api.rawg.io/api'
const KEY = import.meta.env.VITE_RAWG_API_KEY

async function request(path, params = {}) {
  const query = new URLSearchParams({ key: KEY ?? '', ...params })
  const res = await fetch(`${BASE}${path}?${query}`)
  if (!res.ok) throw new Error(`RAWG request failed (${res.status})`)
  return res.json()
}

// GET /games?search=&genres=&ordering=&page_size=20
export function searchGames({ search = '', genre = '', ordering = '-rating' } = {}) {
  const params = { page_size: 20, ordering }
  if (search) params.search = search
  if (genre) params.genres = genre
  return request('/games', params)
}

// GET /games?ordering=-rating&page_size=8  (home page)
export const getTopRated = () => request('/games', { ordering: '-rating', page_size: 8, metacritic: '1,100'})

// GET /games/{id}
export const getGame = (id) => request(`/games/${id}`)

// GET /genres
export const getGenres = () => request('/genres')
