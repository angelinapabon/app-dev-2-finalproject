import { Route, Routes } from 'react-router-dom'
import Navbar from './components/NavBar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import GamesPage from './pages/GamesPage'
import GameDetailPage from './pages/GameDetailPage'
import ShelfPage from './pages/ShelfPage'
import NotFoundPage from './pages/NotFoundPage'

// App: shared shell (Navbar + Footer) around the route table.
export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/games/:gameId" element={<GameDetailPage />} />
          <Route path="/shelf" element={<ShelfPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
