import { Link } from 'react-router-dom'

export default function NavBar({
  loggedIn,
  username,
  onHistoryClick,
  onLogout,
}) {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav px-4 md:px-8 flex items-center justify-between h-[90px]">
      <div className="flex items-center gap-3 z-20 md:absolute md:left-1/2 md:-translate-x-1/2">
        <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 leading-tight whitespace-nowrap">
          <i className="fa-solid fa-chess-knight mr-2" />
          SnapFen
        </h1>
      </div>
      <div className="flex items-center gap-2 md:gap-4 ml-auto z-20">
        <button
          onClick={onHistoryClick}
          className="flex items-center gap-2 text-gray-300 hover:text-white transition px-2 py-2 md:px-3 md:py-1.5 rounded-lg hover:bg-white/10"
        >
          <i className="fa-solid fa-clock-rotate-left text-xl md:text-lg" />
          <span className="hidden md:inline font-bold text-sm">History</span>
        </button>
        <div className="h-6 w-px bg-white/20 mx-1" />
        {loggedIn ? (
          <>
            <span className="text-xs md:text-sm text-gray-400 font-mono max-w-[80px] md:max-w-xs truncate">
              {username}
            </span>
            <button
              onClick={onLogout}
              className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 md:px-4 rounded-lg text-xs md:text-sm font-bold hover:bg-red-500/20 transition whitespace-nowrap"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-300 hover:text-white font-bold text-sm transition mr-2"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg shadow-blue-500/20 transition text-sm"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
