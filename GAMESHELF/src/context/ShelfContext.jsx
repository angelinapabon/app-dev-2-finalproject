import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

// ShelfContext: global shelf state shared by GameCard, GameDetailPage and ShelfPage.
// Items look like { id, name, image, rating, status } where status is want | playing | done.
// Shelves are stored per user: { alice: [...items], bob: [...items] }.
const ShelfContext = createContext(null)
const STORAGE_KEY = 'gameshelf:itemsByUser'

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export function ShelfProvider({ children }) {
  const { user } = useAuth()
  const username = user?.username

  // Every user's shelf, keyed by username.
  const [shelves, setShelves] = useState(loadAll)

  // Only the logged-in user's shelf is exposed. Logged out = empty shelf.
  const items = username ? shelves[username] ?? [] : []

  // Keep all shelves across refreshes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shelves))
    } catch {
      /* storage unavailable: ignore */
    }
  }, [shelves])

  // Update only the current user's shelf. Returns new objects (no mutation).
  const updateItems = (fn) => {
    if (!username) return
    setShelves((prev) => ({ ...prev, [username]: fn(prev[username] ?? []) }))
  }

  const addGame = (game) =>
    updateItems((prev) =>
      prev.some((i) => i.id === game.id)
        ? prev
        : [...prev, { id: game.id, name: game.name, image: game.background_image, rating: game.rating, status: 'want' }]
    )
  const removeGame = (id) => updateItems((prev) => prev.filter((i) => i.id !== id))
  const updateStatus = (id, status) =>
    updateItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
  const isOnShelf = (id) => items.some((i) => i.id === id)

  return (
    <ShelfContext.Provider value={{ items, addGame, removeGame, updateStatus, isOnShelf }}>
      {children}
    </ShelfContext.Provider>
  )
}

export function useShelf() {
  const ctx = useContext(ShelfContext)
  if (!ctx) throw new Error('useShelf must be used inside <ShelfProvider>')
  return ctx
}