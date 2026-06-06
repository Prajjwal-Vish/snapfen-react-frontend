import { useState } from 'react'
import { authFetch } from '../utils/auth'
import API_BASE from '../utils/config'

export function useFeedback() {
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [selectedFeedbackTag, setSelectedFeedbackTag] = useState(null)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [feedbackSent, setFeedbackSent] = useState(false)

  const submitFeedback = async (computedFen, currentBlob) => {
    setFeedbackLoading(true)
    const formData = new FormData()
    formData.append('feedback', feedbackText)
    formData.append('tags', selectedFeedbackTag || 'General Issue')
    formData.append('fen', computedFen)
    if (currentBlob) formData.append('original_image', currentBlob, 'original.png')
    try {
      await authFetch(`${API_BASE}/report_issue`, { method: 'POST', body: formData })
      setFeedbackSent(true)
      setTimeout(() => {
        setFeedbackOpen(false)
        setFeedbackSent(false)
        setFeedbackText('')
        setSelectedFeedbackTag(null)
      }, 1500)
    } catch {
      // Error handled by parent
    } finally {
      setFeedbackLoading(false)
    }
  }

  const resetFeedback = () => {
    setFeedbackOpen(false)
    setFeedbackSent(false)
    setFeedbackText('')
    setSelectedFeedbackTag(null)
  }

  return {
    feedbackOpen,
    setFeedbackOpen,
    selectedFeedbackTag,
    setSelectedFeedbackTag,
    feedbackText,
    setFeedbackText,
    feedbackLoading,
    feedbackSent,
    submitFeedback,
    resetFeedback,
  }
}
