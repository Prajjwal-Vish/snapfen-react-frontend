export default function HowToUse() {
  return (
    <section id="how-to-use" className="glass-section py-10 md:py-14 px-4 md:px-6 border-t border-white/10">
      <div className="max-w-[110rem] mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">How to Use</h2>
          <p className="text-sm md:text-lg text-gray-400">Five simple steps to perfect analysis.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          <div className="p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-xl md:text-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-upload" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-1.5 md:mb-2">1. Upload</h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Upload a clear screenshot of your chessboard from any site or app.
            </p>
          </div>
          <div className="p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 text-xl md:text-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-crop-simple" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-1.5 md:mb-2">2. Crop</h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Use the crop tool to remove UI elements. Mobile screenshots usually require manual
              cropping.
            </p>
          </div>
          <div className="p-4 md:p-6 rounded-2xl bg-white/5 border-2 border-orange-500/20 hover:bg-white/[0.08] transition relative overflow-hidden group">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[9px] md:text-[10px] font-bold px-2 py-1 rounded-bl-lg">
              IMPORTANT
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 text-xl md:text-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-toggle-on" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-1.5 md:mb-2">3. Perspective</h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Playing as <strong>Black</strong>? Toggle the switch. We assume White is at the
              bottom by default.
            </p>
          </div>
          <div className="p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-400 text-xl md:text-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-shuffle" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-1.5 md:mb-2">4. Whose Turn?</h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Set the <strong>Side to Move</strong> toggle. This ensures the analysis engine finds
              the correct next move.
            </p>
          </div>
          <div className="p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 text-xl md:text-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-chess" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-1.5 md:mb-2">5. Get FEN</h3>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Click <strong>Scan Board</strong>. The FEN is generated instantly for you to copy or
              analyze.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
