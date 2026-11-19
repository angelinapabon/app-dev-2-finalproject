import { Link } from 'react-router-dom'
import { useShelf } from '../context/ShelfContext'

// GameCard: reusable card. Receives a RAWG game via props, reads/writes shelf via context.
export default function GameCard({ game }) {
  const { addGame, removeGame, isOnShelf } = useShelf()
  const onShelf = isOnShelf(game.id)

  return (
    <article className="card">
      {game.background_image ? (
        <img src={game.background_image} alt={`${game.name} cover`} loading="lazy" />
      ) : (
        <div className="img-placeholder">No image</div>
      )}
      <div className="card-body">
        <h3><Link to={`/games/${game.id}`}>{game.name}</Link></h3>
        <p className="meta">Rating {game.rating ?? 'n/a'} / 5{game.released ? ` · Released ${game.released}` : ''}</p>
        <button
          className={onShelf ? 'btn secondary' : 'btn'}
          onClick={() => (onShelf ? removeGame(game.id) : addGame(game))}
        >
          {onShelf ? 'Remove from shelf' : '+ Add to shelf'}
        </button>
      </div>
    </article>
  )
}