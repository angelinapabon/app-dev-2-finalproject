import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import GameGrid from '../components/GameGrid'
import StatusMessage from '../components/StatusMessage'
import useFetch from '../hooks/useFetch'
import { getGenres, searchGames } from '../services/rawg'

// GamesPage: search + filters. Filter values live in the URL so a refresh keeps results.
export default function GamesPage() {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const genre = params.get('genre') ?? ''
  const ordering = params.get('ordering') ?? '-rating'

  const games = useFetch(() => searchGames({ search, genre, ordering }), [search, genre, ordering])
  const genres = useFetch(getGenres, [])

  // Merge one changed value into the URL params.
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next)
  }

  const results = games.data?.results ?? []

  return (
    <>
      <h1>Explore games</h1>
      <SearchBar key={search} initial={search} onSearch={(q) => update('search', q)} />
      <div className="filters">
        <label>
          Genre
          <select value={genre} onChange={(e) => update('genre', e.target.value)}>
            <option value="">All genres</option>
            {genres.data?.results.map((g) => <option key={g.id} value={g.slug}>{g.name}</option>)}
          </select>
        </label>
        <label>
          Sort by
          <select value={ordering} onChange={(e) => update('ordering', e.target.value)}>
            <option value="-rating">Top rated</option>
            <option value="-released">Newest</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
      <StatusMessage
        loading={games.loading}
        error={games.error}
        empty={!games.loading && !games.error && results.length === 0}
        emptyText="No games found. Try a different search."
      />
      {!games.loading && !games.error && <GameGrid games={results} />}
    </>
  )
}
