import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ShelfProvider } from '../context/ShelfContext'

// Renders a UI inside the router + shelf context, like the real app.
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ShelfProvider>{ui}</ShelfProvider>
    </MemoryRouter>
  )
}

export const sampleGame = { id: 1, name: 'Hades', rating: 4.6, released: '2020-09-17', background_image: 'https://example.com/h.jpg' }
