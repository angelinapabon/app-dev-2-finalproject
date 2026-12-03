import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useShelf } from '../context/ShelfContext'
import { renderWithProviders, sampleGame } from './utils'

function Probe() {
  const { items, addGame, updateStatus, removeGame } = useShelf()
  return (
    <div>
      <p data-testid="count">{items.length}</p>
      <p data-testid="status">{items[0]?.status ?? 'none'}</p>
      <button onClick={() => addGame(sampleGame)}>add</button>
      <button onClick={() => updateStatus(1, 'done')}>finish</button>
      <button onClick={() => removeGame(1)}>remove</button>
    </div>
  )
}

describe('ShelfContext', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })

  it('adds (without duplicates), updates status and removes games', async () => {
    renderWithProviders(<Probe />)
    await userEvent.click(screen.getByText('add'))
    await userEvent.click(screen.getByText('add'))
    expect(screen.getByTestId('count')).toHaveTextContent('1')
    expect(screen.getByTestId('status')).toHaveTextContent('want')
    await userEvent.click(screen.getByText('finish'))
    expect(screen.getByTestId('status')).toHaveTextContent('done')

    await userEvent.click(screen.getByText('remove'))
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('throws a clear error when used outside the provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Probe />)).toThrow(/ShelfProvider/)
    spy.mockRestore()
  })
})