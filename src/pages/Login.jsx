import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { isLoggedIn, saveAuth } from '../utils/auth'
import { usePasswordToggle } from '../hooks/usePasswordToggle'
import API_BASE from '../utils/config'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { inputType, iconClass, toggle } = usePasswordToggle()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const successMessage = location.state?.message

  useEffect(() => {
    if (isLoggedIn()) navigate('/', { replace: true })
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const email = e.target.email.value
    const password = e.target.password.value

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()

      if (res.ok) {
        saveAuth(data.token, data.username)
        navigate('/')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch {
      setError('Could not reach server. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-900 flex items-center justify-center min-h-screen text-gray-200 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl opacity-30 pointer-events-none" />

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
          <h2 className="text-xl font-bold text-white">Welcome Back</h2>
          <p className="text-xs text-gray-400 mt-1">Sign in to access your history.</p>
        </div>

        {successMessage && (
          <p className="text-emerald-400 text-xs text-center mb-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg py-2">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2.5 rounded-xl transition shadow-lg shadow-blue-500/20 text-sm mt-2"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-white/5 pt-4">
          <p className="text-xs text-gray-400">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-bold transition">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
