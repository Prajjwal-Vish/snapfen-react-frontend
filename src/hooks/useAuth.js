import { useState } from 'react'
import { isLoggedIn, getUsername, clearAuth, authFetch } from '../utils/auth'
import API_BASE from '../utils/config'

export function useAuth() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn())
  const [username, setUsername] = useState(getUsername())

  const handleLogout = async () => {
    try {
      await authFetch(`${API_BASE}/logout`, { method: 'POST' })
    } catch {}
    clearAuth()
    setLoggedIn(false)
    setUsername(null)
  }

  return { loggedIn, setLoggedIn, username, setUsername, handleLogout }
}
