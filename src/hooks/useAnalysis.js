import { useState, useMemo } from 'react'
import { computeFen } from '../utils/fenUtils'
import { authFetch } from '../utils/auth'
import API_BASE from '../utils/config'

export function useAnalysis() {
  const [rawFenBase, setRawFenBase] = useState('')
  const [analyzedImage, setAnalyzedImage] = useState(null)
  const [hasResult, setHasResult] = useState(false)
  const [povChecked, setPovChecked] = useState(false)
  const [turnChecked, setTurnChecked] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  const computedFen = useMemo(
    () => computeFen(rawFenBase, povChecked, turnChecked),
    [rawFenBase, povChecked, turnChecked]
  )

  const sendToBackend = async (blob, isManualCrop, showError) => {
    const formData = new FormData()
    formData.append('file', blob, 'scan.png')
    formData.append('pov', povChecked ? 'b' : 'w')
    formData.append('is_manual', isManualCrop)
    try {
      const res = await authFetch(`${API_BASE}/predict`, { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Analysis failed')
      setRawFenBase(data.fen)
      setAnalyzedImage(data.cropped_image)
      setHasResult(true)
      return true
    } catch (err) {
      showError(err.message || 'Could not reach server.')
      return false
    }
  }

  const copyFen = () => {
    navigator.clipboard.writeText(computedFen).then(() => {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    })
  }

  return {
    rawFenBase,
    setRawFenBase,
    analyzedImage,
    setAnalyzedImage,
    hasResult,
    setHasResult,
    povChecked,
    setPovChecked,
    turnChecked,
    setTurnChecked,
    computedFen,
    copySuccess,
    copyFen,
    sendToBackend,
  }
}
