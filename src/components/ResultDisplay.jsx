import { Link } from 'react-router-dom'

export default function ResultDisplay({
  computedFen,
  analyzedImage,
  copySuccess,
  rawFenBase,
  onCopyFen,
}) {
  return (
    <div className="space-y-5 md:space-y-7 animate-fade-in">
      <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-5 py-2.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
        <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
        <span className="text-xs md:text-sm font-bold uppercase tracking-wider">
          Analysis Complete
        </span>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-bold text-blue-400 uppercase tracking-widest">
          Generated FEN
        </label>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
          <div className="flex flex-1 min-w-0">
            <input
              type="text"
              readOnly
              value={computedFen}
              className="flex-1 min-w-0 p-3 md:p-4 bg-gray-900/80 border border-gray-700 border-r-0 rounded-l-xl font-mono text-xs sm:text-sm text-blue-300 focus:outline-none focus:border-blue-500 transition overflow-hidden"
            />
            <button
              onClick={onCopyFen}
              className="bg-gray-800 border border-gray-700 border-l-0 text-gray-300 px-4 md:px-6 rounded-r-xl hover:bg-gray-700 hover:text-white transition active:bg-gray-600 shrink-0"
            >
              <i
                className={
                  copySuccess
                    ? 'fa-solid fa-check text-green-400 text-base md:text-xl'
                    : 'fa-regular fa-copy text-base md:text-xl'
                }
              />
            </button>
          </div>
          <Link
            to={`/analysis?fen=${encodeURIComponent(rawFenBase)}`}
            target="_blank"
            rel="noreferrer"
            className="sm:ml-3 py-3 px-4 md:px-5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition flex items-center justify-center gap-2 text-sm shrink-0"
          >
            <i className="fa-solid fa-magnifying-glass-chart" />
            <span>Analyze</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        <a
          href={`https://lichess.org/analysis/${computedFen}`}
          target="_blank"
          rel="noreferrer"
          className="group py-3 px-3 md:py-4 md:px-5 bg-[#252529] hover:bg-[#303036] border border-white/10 rounded-xl flex items-center justify-center gap-2 md:gap-3 transition shadow-lg"
        >
          <img
            src="https://lichess1.org/assets/logo/lichess-favicon-32.png"
            className="w-5 md:w-6 opacity-80 group-hover:opacity-100"
            alt=""
          />
          <span className="text-sm md:text-base font-bold text-gray-300 group-hover:text-white">
            Lichess
          </span>
        </a>
        <a
          href={`https://www.chess.com/analysis?fen=${encodeURIComponent(computedFen)}`}
          target="_blank"
          rel="noreferrer"
          className="group py-3 px-3 md:py-4 md:px-5 bg-[#312e2b] hover:bg-[#403d39] border border-white/10 rounded-xl flex items-center justify-center gap-2 md:gap-3 transition shadow-lg"
        >
          <img
            src="https://www.google.com/s2/favicons?domain=chess.com&sz=32"
            className="w-5 h-5 md:w-6 md:h-6 object-contain opacity-80 group-hover:opacity-100"
            alt=""
          />
          <span className="text-sm md:text-base font-bold text-gray-300 group-hover:text-white">
            Chess.com
          </span>
        </a>
      </div>

      <div className="pt-5 md:pt-6 border-t border-white/10 flex flex-col items-center">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
          Verify Board Crop
        </p>
        <img
          src={analyzedImage}
          className="h-36 md:h-44 w-auto object-contain rounded-xl border border-white/10 shadow-lg"
          alt="Cropped board"
        />
      </div>
    </div>
  )
}
