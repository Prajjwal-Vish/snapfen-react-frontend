import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isLoggedIn } from '../utils/auth'
import { usePasswordToggle } from '../hooks/usePasswordToggle'
import API_BASE from '../utils/config'

export default function Signup() {
  const navigate = useNavigate()
  const { inputType, iconClass, toggle } = usePasswordToggle()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isLoggedIn()) navigate('/', { replace: true })
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const username = e.target.username.value
    const email = e.target.email.value
    const password = e.target.password.value

    try {
      const res = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      })
      const data = await res.json()

      if (res.ok) {
        navigate('/login', { state: { message: 'Account created! Please log in.' } })
      } else {
        setError(data.error || 'Signup failed')
      }
    } catch {
      setError('Could not reach server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-900 flex items-center justify-center min-h-screen text-gray-200 relative overflow-hidden">
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <Link to="/" className="absolute top-6 left-6 flex items-center gap-3 text-gray-400 hover:text-white transition z-50 group">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 group-hover:-translate-x-1 transition-all duration-300">
          <i className="fa-solid fa-arrow-left text-sm" />
        </div>
        <span className="text-sm font-bold tracking-wide">Home</span>
      </Link>

      <div className="w-full max-w-sm bg-[#1a1c2c]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl relative z-10 animate-fade-in">
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-3 text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            <i className="fa-solid fa-chess-knight mr-2" />SnapFen
          </Link>
          <h2 className="text-xl font-bold text-white">Create Account</h2>
          <p className="text-xs text-gray-400 mt-1">Join to save your analysis history.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">Username</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500 text-sm">
                <i className="fa-solid fa-user" />
              </span>
              <input
                type="text"
                name="username"
                required
                placeholder="ChessMaster"
                className="w-full bg-black/30 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 transition placeholder-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">Email</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500 text-sm">
                <i className="fa-solid fa-envelope" />
              </span>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full bg-black/30 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 transition placeholder-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5 ml-1">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500 text-sm">
                <i className="fa-solid fa-lock" />
              </span>
              <input
                type={inputType}
                name="password"
                required
                placeholder="••••••••"
                className="w-full bg-black/30 border border-white/10 rounded-xl py-2.5 pl-10 pr-10 text-sm text-white focus:outline-none focus:border-blue-500 transition placeholder-gray-600"
              />
              <button
                type="button"
                onClick={toggle}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-white transition focus:outline-none"
              >
                <i className={`fa-solid ${iconClass} text-sm`} />
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-xs text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2.5 rounded-xl transition shadow-lg shadow-emerald-500/20 text-sm mt-2"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-white/5 pt-4">
          <p className="text-xs text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-bold transition">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
