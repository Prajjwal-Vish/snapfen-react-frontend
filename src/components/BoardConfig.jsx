export default function BoardConfig({
  povChecked,
  onPovChange,
  turnChecked,
  onTurnChange,
}) {
  return (
    <div className="mb-6 p-4 md:p-5 bg-white/5 rounded-2xl border border-white/10">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <i className="fa-solid fa-sliders" /> Board Configuration
      </h3>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-300 font-bold text-base md:text-lg">Black's View?</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={povChecked}
              onChange={(e) => onPovChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600 transition-colors" />
          </label>
        </div>
        <div className="h-px w-full bg-white/10" />
        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-300 font-bold text-base md:text-lg">Side to Move</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={turnChecked}
              onChange={(e) => onTurnChange(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-indigo-600 transition-colors" />
            <span
              className={`ml-3 text-sm font-bold w-12 text-center ${
                turnChecked ? 'text-gray-400' : 'text-white'
              }`}
            >
              {turnChecked ? 'Black' : 'White'}
            </span>
          </label>
        </div>
      </div>
    </div>
  )
}
