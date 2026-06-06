import { forwardRef } from 'react'

export default forwardRef(function UploadSection(
  {
    showPreview,
    previewUrl,
    onClickDropZone,
    onDragOver,
    onDrop,
    children,
  },
  previewImgRef
) {
  return (
    <div className="w-full md:w-1/2 p-4 md:p-8 lg:p-10 flex flex-col border-b md:border-b-0 md:border-r border-white/10 pt-4 md:pt-10">
      <div className="mb-2 md:mb-4 text-center">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-200 leading-snug">
          Upload a screenshot.
          <span className="text-blue-400 block sm:inline"> We'll handle the rest.</span>
        </h2>
      </div>

      {!showPreview && (
        <div
          onClick={onClickDropZone}
          onDragOver={onDragOver}
          onDrop={onDrop}
          className="w-full min-h-[40vh] md:min-h-[50vh] flex flex-col justify-center items-center border-4 border-dashed border-white/20 rounded-2xl bg-white/5 hover:bg-white/[0.08] transition-all cursor-pointer relative group mt-2"
        >
          <div className="text-center space-y-3 md:space-y-4 pointer-events-none px-4">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <i className="fa-solid fa-cloud-arrow-up text-3xl md:text-4xl text-blue-400" />
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-gray-200">Drag & drop or click</p>
              <p className="text-sm md:text-base text-gray-500 mt-1">PNG, JPG, JPEG</p>
            </div>
          </div>
        </div>
      )}

      {showPreview && (
        <div className="w-full max-w-3xl mx-auto flex flex-col mt-2 md:mt-4">
          <div className="w-full relative rounded-2xl overflow-hidden border border-white/20 bg-black/40 flex items-center justify-center p-2 min-h-[100px]">
            <div className="w-full h-full flex justify-center">
              <img
                ref={previewImgRef}
                src={previewUrl}
                className="max-w-full max-h-[22vh] sm:max-h-[32vh] md:max-h-[48vh] object-contain shadow-xl rounded-lg block"
                alt="Preview"
              />
            </div>
          </div>
          {children}
        </div>
      )}
    </div>
  )
})
