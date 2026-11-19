import GameCard from './GameCard'

// GameGrid: responsive grid (1 column mobile, 2 tablet, 4 desktop via CSS).
export default function GameGrid({ games }) {
  return (
    <div className="grid">
      {games.map((g) => <GameCard key={g.id} game={g} />)}
    </div>
  )
}
