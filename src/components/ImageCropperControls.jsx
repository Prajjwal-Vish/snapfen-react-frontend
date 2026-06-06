import { forwardRef } from 'react'

export default forwardRef(function ImageCropperControls(
  {
    cropMode,
    loading,
    onStartCrop,
    onCancelCrop,
    onApplyCrop,
    onNewImage,
    onScan,
  },
  previewImgRef
) {
  return (
    <>
      {!cropMode && (
        <div className="grid grid-cols-3 gap-2 md:gap-4 mt-4 md:mt-6">
          <button
            onClick={onNewImage}
            className="py-3 px-3 md:py-4 md:px-6 bg-emerald-600 hover:bg-emerald-500 text-white text-sm md:text-base rounded-xl font-bold transition shadow-lg border border-white/10 flex items-center justify-center gap-1.5 md:gap-2"
          >
            <i className="fa-solid fa-plus" />
            <span>New</span>
          </button>
          <button
            onClick={onStartCrop}
            className="py-3 px-3 md:py-4 md:px-6 bg-gray-800 hover:bg-gray-700 text-white text-sm md:text-base rounded-xl font-bold transition shadow-lg border border-white/10 flex items-center justify-center gap-1.5 md:gap-2"
          >
            <i className="fa-solid fa-crop-simple" />
            <span>Crop</span>
          </button>
          <button
            onClick={onScan}
            disabled={loading}
            className="py-3 px-3 md:py-4 md:px-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm md:text-base rounded-xl font-bold transition shadow-lg shadow-blue-500/20 flex items-center justify-center gap-1.5 md:gap-2"
          >
            {loading ? (
              <div className="loader w-5 h-5 border-2" />
            ) : (
              <>
                <i className="fa-solid fa-bolt" />
                <span>Scan</span>
              </>
            )}
          </button>
        </div>
      )}

      {cropMode && (
        <div className="grid grid-cols-2 gap-2 md:gap-4 mt-4 md:mt-6">
          <button
            onClick={onCancelCrop}
            className="py-3 px-3 md:py-4 md:px-6 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm md:text-base rounded-xl font-bold transition border border-red-500/30 flex items-center justify-center gap-1.5 md:gap-2"
          >
            <i className="fa-solid fa-xmark" />
            <span>Cancel</span>
          </button>
          <button
            onClick={onApplyCrop}
            disabled={loading}
            className="py-3 px-3 md:py-4 md:px-6 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white text-sm md:text-base rounded-xl font-bold transition shadow-lg shadow-green-500/20 flex items-center justify-center gap-1.5 md:gap-2"
          >
            {loading ? (
              <div className="loader w-5 h-5 border-2" />
            ) : (
              <>
                <i className="fa-solid fa-check" />
                <span>Apply Crop</span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  )
})
