import { screen } from '@testing-library/react'
import GamesPage from '../pages/GamesPage'
import NotFoundPage from '../pages/NotFoundPage'
import { renderWithProviders, sampleGame } from './utils'
import * as rawg from '../services/rawg'

vi.mock('../services/rawg')

describe('GamesPage (API integration)', () => {
  it('shows loading, then games from the API', async () => {
    rawg.getGenres.mockResolvedValue({ results: [] })
    rawg.searchGames.mockResolvedValue({ results: [sampleGame] })
    renderWithProviders(<GamesPage />, { route: '/games?search=hades' })
    expect(screen.getByRole('status')).toHaveTextContent(/loading/i)
    expect(await screen.findByText('Hades')).toBeInTheDocument()
    expect(rawg.searchGames).toHaveBeenCalledWith(expect.objectContaining({ search: 'hades' }))
  })

  it('shows an error message when the API fails', async () => {
    rawg.getGenres.mockResolvedValue({ results: [] })
    rawg.searchGames.mockRejectedValue(new Error('boom'))
    renderWithProviders(<GamesPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent(/boom/)
  })
})

describe('NotFoundPage', () => {
  it('renders the 404 message', () => {
    renderWithProviders(<NotFoundPage />)
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })
})
