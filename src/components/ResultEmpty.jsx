export default function ResultEmpty() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-gray-500 min-h-[240px] md:min-h-[300px]">
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/5 flex items-center justify-center mb-4 md:mb-6 animate-pulse">
        <i className="fa-solid fa-chess-board text-5xl md:text-7xl opacity-30" />
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-400 text-center">Ready to Analyze</h3>
      <p className="text-sm md:text-base opacity-60 mt-2 text-center max-w-xs">
        Configure options & upload.
      </p>
    </div>
  )
}
