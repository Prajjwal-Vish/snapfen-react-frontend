export default function BugReportModal({
  isOpen,
  bugText,
  loading,
  sent,
  bugFileRef,
  onClose,
  onTextChange,
  onSubmit,
}) {
  return (
    isOpen && (
      <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md">
        <div className="bg-[#1a1c2c] p-6 rounded-3xl w-full max-w-md border border-white/10">
          <div className="flex justify-between mb-4">
            <h3 className="text-xl font-bold text-red-400">
              <i className="fa-solid fa-bug mr-2" />
              Report a Bug
            </h3>
            <button onClick={onClose}>
              <i className="fa-solid fa-xmark text-gray-400" />
            </button>
          </div>
          <p className="text-gray-400 text-xs mb-3">Describe the glitch or issue you encountered.</p>
          <textarea
            value={bugText}
            onChange={(e) => onTextChange(e.target.value)}
            rows={4}
            className="w-full bg-black/30 text-white rounded-xl p-3 mb-4 border border-white/10 focus:border-red-500 focus:outline-none transition text-sm"
            placeholder="I clicked upload and nothing happened..."
          />
          <div className="mb-4">
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
              Screenshot (Optional)
            </label>
            <input
              ref={bugFileRef}
              type="file"
              className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20 transition cursor-pointer"
            />
          </div>
          <button
            onClick={onSubmit}
            disabled={loading || sent}
            className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white py-2 rounded-xl font-bold transition text-sm"
          >
            {sent ? 'Report Sent!' : loading ? 'Sending...' : 'Submit Bug Report'}
          </button>
        </div>
      </div>
    )
  )
}
