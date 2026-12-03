import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '../components/Navbar'
import { renderWithProviders } from './utils'

describe('Navbar', () => {
  it('renders navigation links', () => {
    renderWithProviders(<Navbar />)
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Browse games' })).toHaveAttribute('href', '/games')
    expect(screen.getByRole('link', { name: /My Shelf/ })).toHaveAttribute('href', '/shelf')
  })

  it('opens and closes the mobile menu', async () => {
    renderWithProviders(<Navbar />)
    const btn = screen.getByRole('button', { name: /toggle menu/i })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(btn)
    expect(btn).toHaveAttribute('aria-expanded', 'true')
  })
})
