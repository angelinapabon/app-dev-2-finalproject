import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider, createToken } from '../context/AuthContext'
import { ShelfProvider } from '../context/ShelfContext'

// Renders a UI inside router + auth + shelf context, like the real app.
// By default the test user is logged in as "testuser".
//   renderWithProviders(<Foo />)                  -> logged in
//   renderWithProviders(<Foo />, { user: null })  -> logged out
//   renderWithProviders(<Foo />, { route: '/shelf' })
export function renderWithProviders(
  ui,
  { route = '/', user = { username: 'testuser', role: 'regular' } } = {}
) {
  // Seed a valid token BEFORE rendering so AuthProvider starts logged in.
  if (user) sessionStorage.setItem('authToken', createToken(user))

  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <ShelfProvider>{ui}</ShelfProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

export const sampleGame = { id: 1, name: 'Hades', rating: 4.6, released: '2020-09-17', background_image: 'https://example.com/h.jpg' }