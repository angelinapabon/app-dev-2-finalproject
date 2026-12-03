import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useShelf } from '../context/ShelfContext'
import { renderWithProviders, sampleGame } from './utils'
import ShelfPage from '../pages/ShelfPage'

const stored = [
  { id: 1, name: 'Hades', image: null, rating: 4.6, status: 'want' },
  { id: 2, name: 'Celeste', image: null, rating: 4.4, status: 'done' },
]

describe('ShelfPage', () => {
  it('shows an empty state with a link to browse', () => {
    renderWithProviders(<ShelfPage />)
    expect(screen.getByText(/shelf is empty/i)).toBeInTheDocument()
  })

  it('filters by status and removes a game', async () => {
    localStorage.setItem('gameshelf:itemsByUser', JSON.stringify({ testuser: stored }))
    renderWithProviders(<ShelfPage />)
    expect(screen.getByText('Hades')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Finished/ }))
    expect(screen.queryByText('Hades')).not.toBeInTheDocument()
    expect(screen.getByText('Celeste')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Remove Celeste' }))
    expect(screen.queryByText('Celeste')).not.toBeInTheDocument()
  })
})
