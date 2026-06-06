import { useState } from 'react'
import { isLoggedIn, clearAuth, authFetch } from '../utils/auth'
import API_BASE from '../utils/config'

export function useHistory() {
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyItems, setHistoryItems] = useState(null)
  const [historyLoading, setHistoryLoading] = useState(false)

  const openHistory = async () => {
    setHistoryOpen(true)
    setHistoryLoading(true)
    if (!isLoggedIn()) {
      setHistoryLoading(false)
      return
    }
    try {
      const res = await authFetch(`${API_BASE}/api/history`)
      if (res.status === 401) {
        clearAuth()
        setHistoryItems([])
        return
      }
      setHistoryItems(await res.json())
    } catch {
      setHistoryItems([])
    } finally {
      setHistoryLoading(false)
    }
  }

  return {
    historyOpen,
    setHistoryOpen,
    historyItems,
    historyLoading,
    openHistory,
  }
}
