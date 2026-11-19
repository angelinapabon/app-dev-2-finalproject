import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Clean the DOM and storage between tests so shelf state never leaks.
afterEach(() => {
  cleanup()
  localStorage.clear()
})
