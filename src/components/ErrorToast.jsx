export default function ErrorToast({ errorMsg, onDismiss, onRetry }) {
  return (
    errorMsg && (
      <div className="fixed top-24 right-6 z-[100] animate-fade-in">
        <div className="bg-[#1a1c2c]/90 backdrop-blur-xl border-l-4 border-red-500 text-white p-6 rounded-r-2xl shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-start gap-5 max-w-md">
          <div className="text-red-500 text-3xl animate-pulse">
            <i className="fa-solid fa-triangle-exclamation" />
          </div>
          <div>
            <h4 className="font-bold text-xl mb-1 text-red-100 tracking-wide">
              Analysis Failed
            </h4>
            <p className="text-sm text-gray-400 font-mono leading-relaxed">{errorMsg}</p>
            <div className="mt-3">
              <button
                onClick={onRetry}
                className="text-xs font-bold bg-red-500/20 hover:bg-red-500/40 text-red-300 px-3 py-1.5 rounded-lg transition uppercase tracking-wider"
              >
                Try Manual Crop
              </button>
            </div>
          </div>
          <button
            onClick={onDismiss}
            className="text-gray-500 hover:text-white transition"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>
      </div>
    )
  )
}
