import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

const TOKEN_KEY = 'authToken'
const USERS_KEY = 'users'
const TOKEN_TTL_SECONDS = 30 * 60 // tokens last 30 minutes


const toBase64Url = (obj) =>
  btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

export function createToken({ username, role }) {
  const payload = {
    username,
    role,
    exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS,
  }
  return `${toBase64Url({ alg: 'none', typ: 'JWT' })}.${toBase64Url(payload)}.mock-signature`
} 

// Returns the payload if the token is well-formed and unexpired, else null.
export function decodeToken(token) {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(part))
    return payload.exp * 1000 > Date.now() ? payload : null
  } catch {
    return null
  }
}

// Never store plain-text passwords
async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const readUsers = () => JSON.parse(localStorage.getItem(USERS_KEY)) || {}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export function AuthProvider({ children }) {
  // Restore the session on load, but only if the stored token is still valid.
  const [user, setUser] = useState(() => {
    const payload = decodeToken(sessionStorage.getItem(TOKEN_KEY) || '')
    return payload ? { username: payload.username, role: payload.role, exp: payload.exp } : null
  })

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  // Auto-logout the moment the token expires.
  useEffect(() => {
    if (!user) return
    const msLeft = user.exp * 1000 - Date.now()
    const timer = setTimeout(logout, Math.max(msLeft, 0))
    return () => clearTimeout(timer)
  }, [user, logout])

  const startSession = ({ username, role }) => {
    const token = createToken({ username, role })
    sessionStorage.setItem(TOKEN_KEY, token) // sessionStorage: cleared when the tab closes
    const payload = decodeToken(token)
    setUser({ username, role, exp: payload.exp })
  }

  const register = async (username, password) => {
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      throw new Error('Username must be 3-20 letters, numbers, or underscores')
    }
    if (password.length < 8) throw new Error('Password must be at least 8 characters')

    const users = readUsers()
    if (users[username]) throw new Error('That username is already taken')

    users[username] = { passwordHash: await hashPassword(password), role: 'regular' }
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    startSession({ username, role: 'regular' })
  }

  const login = async (username, password) => {
    const record = readUsers()[username]
    const hash = await hashPassword(password)
    // Same message for both failures so we don't reveal which usernames exist.
    if (!record || record.passwordHash !== hash) {
      throw new Error('Invalid username or password')
    }
    startSession({ username, role: record.role })
  }

  const value = {
    user,
    isAuthenticated: user !== null,
    register,
    login,
    logout,
    hasRole: (role) => user?.role === role,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}