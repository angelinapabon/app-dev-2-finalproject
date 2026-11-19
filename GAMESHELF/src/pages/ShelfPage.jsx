import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShelf } from '../context/ShelfContext'

const STATUSES = { want: 'Want to play', playing: 'Playing', done: 'Finished' }

// ShelfPage: shows saved games, filter tabs (local state), status change and remove.
export default function ShelfPage() {
  const { items, updateStatus, removeGame } = useShelf()
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? items : items.filter((i) => i.status === filter)
  const count = (s) => (s === 'all' ? items.length : items.filter((i) => i.status === s).length)

  return (
    <>
      <h1>My Shelf</h1>
      <div className="tabs" role="group" aria-label="Filter shelf">
        {['all', ...Object.keys(STATUSES)].map((s) => (
          <button key={s} className={filter === s ? 'tab active' : 'tab'} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {s === 'all' ? 'All' : STATUSES[s]} ({count(s)})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="status">
          {items.length === 0 ? 'Your shelf is empty.' : 'No games with this status.'}{' '}
          <Link to="/games">Find a game to add</Link>
        </p>
      ) : (
        <div className="grid">
          {shown.map((item) => (
            <article className="card" key={item.id}>
              {item.image && <img src={item.image} alt={`${item.name} cover`} loading="lazy" />}
              <div className="card-body">
                <h3><Link to={`/games/${item.id}`}>{item.name}</Link></h3>
                <label className="meta">
                  Status
                  <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}>
                    {Object.entries(STATUSES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <button className="btn secondary" onClick={() => removeGame(item.id)}>Remove {item.name}</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
