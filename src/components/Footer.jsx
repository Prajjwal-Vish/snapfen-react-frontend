export default function Footer({ onUploadClick, onBugClick }) {
  return (
    <footer className="bg-[#0b1120] border-t border-white/10 pt-10 md:pt-12 pb-6 md:pb-8 px-4 md:px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="space-y-4">
            <h4 className="text-xl md:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              SnapFen
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Bridging the gap between physical boards and digital analysis. The fastest way to
              digitize your chess games.
            </p>
            <div className="pt-3 md:pt-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                Connect with the Developer
              </p>
              <div className="flex gap-3">
                <a
                  href="https://x.com/prajjwal_vish"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-400 hover:text-white hover:-translate-y-1 transition-all shadow-lg"
                >
                  <i className="fa-brands fa-twitter text-base md:text-lg" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-pink-600 hover:text-white hover:-translate-y-1 transition-all shadow-lg"
                >
                  <i className="fa-brands fa-instagram text-base md:text-lg" />
                </a>
                <a
                  href="https://www.linkedin.com/in/prajjwal-vishwakarma-1564b1230/"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-700 hover:text-white hover:-translate-y-1 transition-all shadow-lg"
                >
                  <i className="fa-brands fa-linkedin-in text-base md:text-lg" />
                </a>
              </div>
            </div>
          </div>
          <div className="space-y-4 md:space-y-6 lg:pl-10">
            <h5 className="text-sm font-extrabold text-white uppercase tracking-widest">
              Product
            </h5>
            <ul className="space-y-2.5 md:space-y-3 text-sm text-gray-400">
              <li>
                <button
                  onClick={onUploadClick}
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  Upload Image
                </button>
              </li>
              <li>
                <a
                  href="#how-to-use"
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  How it Works
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  API Access
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-4 md:space-y-6">
            <h5 className="text-sm font-extrabold text-white uppercase tracking-widest">
              Support
            </h5>
            <ul className="space-y-2.5 md:space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  Documentation
                </a>
              </li>
              <li>
                <button
                  onClick={onBugClick}
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  Report a Bug
                </button>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  Community
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:pl-1 transition-all duration-300"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-5 md:pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 md:gap-4 text-gray-600 text-xs">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span>&copy; 2025 SnapFen. v1.2.0</span>
            <div className="h-1 w-1 bg-gray-600 rounded-full mx-1 md:mx-2" />
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-gray-500 font-mono">All Systems Normal</span>
            </div>
          </div>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="hover:text-gray-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
