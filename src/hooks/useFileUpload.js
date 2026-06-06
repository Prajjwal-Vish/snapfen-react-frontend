import { useRef, useEffect, useState } from 'react'

export function useFileUpload() {
  const fileInputRef = useRef(null)
  const currentBlobRef = useRef(null)
  const [showPreview, setShowPreview] = useState(false)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [hasResult, setHasResult] = useState(false)

  // Paste to upload
  useEffect(() => {
    function handlePaste(e) {
      const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items
      if (!items) return
      for (const item of items) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const blob = item.getAsFile()
          handleImageSelected(blob, false)
          break
        }
      }
    }
    document.addEventListener('paste', handlePaste)
    return () => document.removeEventListener('paste', handlePaste)
  }, [])

  const handleImageSelected = (blob, resetCrop = true) => {
    currentBlobRef.current = blob
    setPreviewUrl(URL.createObjectURL(blob))
    setShowPreview(true)
    if (resetCrop) setHasResult(false)
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    handleImageSelected(file)
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      handleImageSelected(file)
    }
  }

  const resetPreview = () => {
    setShowPreview(false)
    setPreviewUrl(null)
    setHasResult(false)
    currentBlobRef.current = null
  }

  return {
    fileInputRef,
    currentBlobRef,
    showPreview,
    previewUrl,
    setPreviewUrl,
    hasResult,
    setHasResult,
    handleFileSelect,
    handleDrop,
    resetPreview,
  }
}
