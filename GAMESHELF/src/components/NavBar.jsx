import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useShelf } from '../context/ShelfContext'

// Navbar: hamburger menu on mobile (local state), full bar on tablet/desktop.
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { items } = useShelf()
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={close}>GameShelf</Link>
      <button
        className="menu-btn"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/games" onClick={close}>Browse games</NavLink>
        <NavLink to="/shelf" onClick={close}>My Shelf ({items.length})</NavLink>
      </nav>
    </header>
  )
}