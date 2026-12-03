import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import App from './App'
import { ShelfProvider } from './context/ShelfContext'
import './index.css'

// ShelfProvider wraps the whole app so shelf data survives route changes.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ShelfProvider>
          <App />
        </ShelfProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
