import { Link, useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import GameGrid from '../components/GameGrid'
import StatusMessage from '../components/StatusMessage'
import useFetch from '../hooks/useFetch'
import { getGenres, getTopRated } from '../services/rawg'

// HomePage: search, genre links, and top rated games from RAWG.
export default function HomePage() {
  const navigate = useNavigate()
  const top = useFetch(getTopRated, [])
  const genres = useFetch(getGenres, [])

  return (
    <>
      <section className="hero">
        <h1>Find your next game</h1>
        <p>Explore games and keep a personal shelf of what you want to play, are playing, and have finished.</p>
        <SearchBar onSearch={(q) => navigate(`/games?search=${encodeURIComponent(q)}`)} />
      </section>

      <section>
        <h2>Browse by genre</h2>
        <StatusMessage loading={genres.loading} error={genres.error} />
        <div className="chips">
          {genres.data?.results.map((g) => (
            <Link key={g.id} className="chip" to={`/games?genre=${g.slug}`}>{g.name}</Link>
          ))}
        </div>
      </section>

      <section>
        <div className="row"><h2>Top rated</h2><Link to="/games">View all</Link></div>
        <StatusMessage loading={top.loading} error={top.error} />
        {top.data && <GameGrid games={top.data.results} />}
      </section>
    </>
  )
}
