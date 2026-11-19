import { createContext, useContext, useEffect, useState } from 'react'

// ShelfContext: global shelf state shared by GameCard, GameDetailPage and ShelfPage.
// Items look like { id, name, image, rating, status } where status is want | playing | done.
const ShelfContext = createContext(null)
const STORAGE_KEY = 'gameshelf:items'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function ShelfProvider({ children }) {
  const [items, setItems] = useState(load)

  // Keep the shelf across refreshes (simple persistence for the MVP).
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable: ignore */
    }
  }, [items])

  // All updates return new arrays/objects (no mutation).
  const addGame = (game) =>
    setItems((prev) =>
      prev.some((i) => i.id === game.id)
        ? prev
        : [...prev, { id: game.id, name: game.name, image: game.background_image, rating: game.rating, status: 'want' }]
    )
  const removeGame = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const updateStatus = (id, status) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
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
