const API_BASE = import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? 'http://localhost:8000'
    : 'https://gererate-fen-notation-from-chess.onrender.com')

export default API_BASE
