import { useState, useRef } from 'react'
import { authFetch } from '../utils/auth'
import API_BASE from '../utils/config'

export function useBugReport() {
  const [bugOpen, setBugOpen] = useState(false)
  const [bugText, setBugText] = useState('')
  const [bugLoading, setBugLoading] = useState(false)
  const [bugSent, setBugSent] = useState(false)
  const bugFileRef = useRef(null)

  const submitBug = async () => {
    setBugLoading(true)
    const formData = new FormData()
    formData.append('feedback', bugText)
    formData.append('tags', 'General Bug')
    const file = bugFileRef.current?.files[0]
    if (file) formData.append('attachment', file)
    try {
      await authFetch(`${API_BASE}/report_issue`, { method: 'POST', body: formData })
      setBugSent(true)
      setTimeout(() => {
        setBugOpen(false)
        setBugSent(false)
        setBugText('')
      }, 1500)
    } catch {
      // Error handled by parent
    } finally {
      setBugLoading(false)
    }
  }

  return {
    bugOpen,
    setBugOpen,
    bugText,
    setBugText,
    bugLoading,
    bugSent,
    bugFileRef,
    submitBug,
  }
}
