import { Link } from 'react-router-dom'
import { isLoggedIn } from '../utils/auth'

export default function HistoryDrawer({
  isOpen,
  items,
  loading,
  onClose,
  onSelectItem,
}) {
  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[#1a1c2c] border-l border-white/10 z-[60] shadow-2xl flex flex-col pt-[90px] px-4 pb-4 backdrop-blur-xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">
            <i className="fa-solid fa-clock-rotate-left mr-2 text-purple-400" />
            Recent Scans
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <i className="fa-solid fa-xmark text-xl" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {loading && (
            <div className="flex flex-col items-center justify-center h-32 text-gray-500 gap-2">
              <div className="loader w-6 h-6 border-2" />
              <span className="text-xs">Loading...</span>
            </div>
          )}
          {!loading && !isLoggedIn() && (
            <div className="flex flex-col items-center justify-center h-32 text-gray-500 gap-2">
              <p className="text-sm">Please log in to see your history.</p>
              <Link to="/login" className="text-blue-400 text-xs hover:underline">
                Go to Login
              </Link>
            </div>
          )}
          {!loading && isLoggedIn() && items?.length === 0 && (
            <p className="text-gray-500 text-center mt-10 text-sm">No scans yet.</p>
          )}
          {!loading &&
            items?.map((item, i) => (
              <div
                key={i}
                onClick={() => onSelectItem(item)}
                className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 cursor-pointer transition flex gap-3 items-center"
              >
                <img
                  src={item.image}
                  className="w-12 h-12 rounded-lg object-cover border border-white/20"
                  alt=""
                />
                <div className="overflow-hidden flex-1">
                  <p className="text-[10px] text-gray-400 mb-1">{item.date}</p>
                  <p className="text-xs font-mono text-blue-300 truncate w-full bg-black/30 p-1 rounded">
                    {item.fen}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-[55] backdrop-blur-sm"
        />
      )}
    </>
  )
}
