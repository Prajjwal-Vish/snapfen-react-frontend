import { useState, useRef } from 'react'

export function useErrorToast() {
  const [errorMsg, setErrorMsg] = useState(null)
  const errorTimerRef = useRef(null)

  const showError = (msg) => {
    setErrorMsg(msg)
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current)
    errorTimerRef.current = setTimeout(() => setErrorMsg(null), 5000)
  }

  const clearError = () => {
    setErrorMsg(null)
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current)
  }

  return { errorMsg, setErrorMsg, showError, clearError }
}
