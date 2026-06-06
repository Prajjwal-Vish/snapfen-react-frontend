export default function FeedbackModal({
  isOpen,
  selectedTag,
  feedbackText,
  loading,
  sent,
  onClose,
  onTagSelect,
  onTextChange,
  onSubmit,
}) {
  return (
    isOpen && (
      <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in">
        <div className="bg-[#1a1c2c] border border-white/10 rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg flex flex-col animate-slide-up">
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#0f172a]">
            <h3 className="text-2xl font-bold text-gray-200 flex items-center gap-3">
              <i className="fa-solid fa-message text-blue-400" /> AI Feedback
            </h3>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 transition"
            >
              <i className="fa-solid fa-xmark text-xl" />
            </button>
          </div>
          <div className="p-8 space-y-6">
            <p className="text-gray-400">
              Did the AI get it wrong? Highlight the issue so we can train it better.
            </p>
            <div>
              <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">
                What went wrong?
              </label>
              <div className="flex flex-wrap gap-3">
                {['Wrong Piece', 'Wrong Color', 'Bad Crop', 'Other'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => onTagSelect(selectedTag === tag ? null : tag)}
                    className={`px-4 py-2 rounded-lg border transition ${
                      selectedTag === tag
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-white/10 bg-white/5 text-gray-300 hover:bg-blue-600 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">
                Details (Optional)
              </label>
              <textarea
                value={feedbackText}
                onChange={(e) => onTextChange(e.target.value)}
                rows={3}
                className="w-full p-4 bg-black/30 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-blue-500 transition resize-none"
                placeholder="e.g. The pawn on E4 is actually a Bishop..."
              />
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <i className="fa-solid fa-circle-info text-blue-400" />
              <span className="text-sm text-blue-300">We automatically attach the current board image.</span>
            </div>
          </div>
          <div className="p-6 border-t border-white/10 bg-[#0f172a] flex justify-end">
            <button
              onClick={onSubmit}
              disabled={loading || sent}
              className="py-3 px-8 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-lg rounded-xl font-bold transition shadow-lg flex items-center gap-2"
            >
              <span>{sent ? 'Sent!' : loading ? 'Sending...' : 'Send Report'}</span>
              {!loading && !sent && <i className="fa-regular fa-paper-plane" />}
            </button>
          </div>
        </div>
      </div>
    )
  )
}
