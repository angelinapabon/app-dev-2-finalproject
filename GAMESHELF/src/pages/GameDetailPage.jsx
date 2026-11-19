import { Link, useParams } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'
import useFetch from '../hooks/useFetch'
import { getGame } from '../services/rawg'
import { useShelf } from '../context/ShelfContext'

// GameDetailPage: dynamic route /games/:gameId. The id is read with useParams.
export default function GameDetailPage() {
  const { gameId } = useParams()
  const { data: game, loading, error } = useFetch(() => getGame(gameId), [gameId])
  const { addGame, removeGame, isOnShelf } = useShelf()

  if (loading || error) return <StatusMessage loading={loading} error={error} />
  const onShelf = isOnShelf(game.id)

  return (
    <article className="detail">
      <Link to="/games">← Back to games</Link>
      <div className="detail-top">
        {game.background_image && <img src={game.background_image} alt={`${game.name} cover`} />}
        <div>
          <h1>{game.name}</h1>
          <p className="meta">Released {game.released ?? 'unknown'}</p>
          <p><strong>Rating {game.rating} / 5</strong></p>
          <p>Platforms: {game.platforms?.map((p) => p.platform.name).join(', ') || 'n/a'}</p>
          <div className="chips">
            {game.genres?.map((g) => <span key={g.id} className="chip static">{g.name}</span>)}
          </div>
          <button className={onShelf ? 'btn secondary' : 'btn'} onClick={() => (onShelf ? removeGame(game.id) : addGame(game))}>
            {onShelf ? 'Remove from shelf' : '+ Add to shelf'}
          </button>
        </div>
      </div>
      <h2>About this game</h2>
      <p className="description">{game.description_raw}</p>
    </article>
  )
}
