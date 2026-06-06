import { useRef, useEffect, useState } from 'react'
import Cropper from 'cropperjs'

export function useImageCropping() {
  const previewImgRef = useRef(null)
  const cropperRef = useRef(null)
  const [cropMode, setCropMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const isManualCropRef = useRef(false)

  // Init Cropper after cropMode state + DOM settle
  useEffect(() => {
    if (cropMode && previewImgRef.current) {
      if (cropperRef.current) {
        cropperRef.current.destroy()
        cropperRef.current = null
      }
      cropperRef.current = new Cropper(previewImgRef.current, {
        viewMode: 1,
        dragMode: 'move',
        autoCropArea: 0.8,
        background: false,
        guides: true,
        center: true,
        highlight: false,
        cropBoxMovable: true,
        cropBoxResizable: true,
        toggleDragModeOnDblclick: false,
      })
    }
    return () => {
      if (!cropMode && cropperRef.current) {
        cropperRef.current.destroy()
        cropperRef.current = null
      }
    }
  }, [cropMode])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (cropperRef.current) cropperRef.current.destroy()
    }
  }, [])

  const startCropping = () => setCropMode(true)

  const cancelCropping = () => {
    if (cropperRef.current) {
      cropperRef.current.destroy()
      cropperRef.current = null
    }
    setCropMode(false)
  }

  const applyCrop = (onCropApplied) => {
    if (!cropperRef.current) return
    cropperRef.current.getCroppedCanvas({ width: 1024, height: 1024 }).toBlob((blob) => {
      onCropApplied(blob)
      cancelCropping()
    }, 'image/png')
  }

  return {
    cropMode,
    setCropMode,
    loading,
    setLoading,
    previewImgRef,
    cropperRef,
    isManualCropRef,
    startCropping,
    cancelCropping,
    applyCrop,
  }
}
