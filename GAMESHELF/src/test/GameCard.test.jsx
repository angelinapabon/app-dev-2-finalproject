import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GameCard from '../components/GameCard'
import { renderWithProviders, sampleGame } from './utils'

describe('GameCard', () => {
  it('renders game name, rating and link to detail page', () => {
    renderWithProviders(<GameCard game={sampleGame} />)
    expect(screen.getByRole('link', { name: 'Hades' })).toHaveAttribute('href', '/games/1')
    expect(screen.getByText(/Rating 4.6/)).toBeInTheDocument()
  })

  it('toggles between add and remove when clicked (context state)', async () => {
    renderWithProviders(<GameCard game={sampleGame} />)
    await userEvent.click(screen.getByRole('button', { name: /add to shelf/i }))
    expect(screen.getByRole('button', { name: /remove from shelf/i })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /remove from shelf/i }))
    expect(screen.getByRole('button', { name: /add to shelf/i })).toBeInTheDocument()
  })
})
