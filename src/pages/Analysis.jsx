import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import './Analysis.css'

const BOARD_THEMES = {
  classic:  { name: 'Classic',  light: '#f0d9b5', dark: '#b58863' },
  ocean:    { name: 'Ocean',    light: '#dee3e6', dark: '#8ca2ad' },
  forest:   { name: 'Forest',   light: '#ffffdd', dark: '#86a666' },
  midnight: { name: 'Midnight', light: '#3d3d3d', dark: '#1a1a1a' },
  purple:   { name: 'Purple',   light: '#e8d5f5', dark: '#7b4fa6' },
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return }
    const s = document.createElement('script')
    s.src = src; s.onload = resolve; s.onerror = reject
    document.head.appendChild(s)
  })
}

export default function Analysis() {
  const [searchParams] = useSearchParams()

  // UI state (drives re-renders)
  const [engineStatus, setEngineStatus] = useState('loading')
  const [evalInfo, setEvalInfo] = useState({ score: 0, type: 'cp', depth: 0, barHeight: 50, label: '0.0' })
  const [bestMove, setBestMove] = useState({ san: '—', line: 'Waiting for engine…' })
  const [moveHistory, setMoveHistory] = useState([])
  const [currentMoveIndex, setCurrentMoveIndex] = useState(-1)
  const [depth, setDepth] = useState(18)
  const [threads, setThreads] = useState(1)
  const [autoAnalyze, setAutoAnalyze] = useState(true)
  const [showArrow, setShowArrow] = useState(true)
  const [fenInput, setFenInput] = useState('')
  const [currentTheme, setCurrentTheme] = useState('classic')
  const [orientation, setOrientation] = useState('white')
  const [ready, setReady] = useState(false)

  // Imperative refs (no re-render)
  const stRef = useRef({
    chess: null, board: null, worker: null,
    engineReady: false, bestMoveUci: null,
    moveHistory: [], currentMoveIndex: -1,
    orientation: 'white', autoAnalyze: true, showArrow: true,
    depth: 18,
  })
  const canvasRef = useRef(null)
  const goToMoveRef = useRef(null)

  // ── Helpers ──────────────────────────────────────────────────────────────────

  function applyTheme(key) {
    const theme = BOARD_THEMES[key]
    if (!theme) return
    let styleEl = document.getElementById('board-theme-override')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = 'board-theme-override'
      document.head.appendChild(styleEl)
    }
    styleEl.textContent = `
      .white-1e1d7 { background-color: ${theme.light} !important; }
      .black-3c85d { background-color: ${theme.dark}  !important; }
    `
    setCurrentTheme(key)
  }

  function drawArrow(uciMove, orient) {
    if (!uciMove || uciMove.length < 4) return
    const canvas = canvasRef.current
    const boardEl = document.getElementById('board')
    if (!canvas || !boardEl) return
    const ctx = canvas.getContext('2d')
    canvas.width  = boardEl.offsetWidth
    canvas.height = boardEl.offsetHeight
    const sqSize = canvas.width / 8
    const files = 'abcdefgh'

    function sqXY(sq) {
      const col = files.indexOf(sq[0])
      const row = 8 - parseInt(sq[1])
      const c = orient === 'white' ? col : 7 - col
      const r = orient === 'white' ? row : 7 - row
      return { x: c * sqSize + sqSize / 2, y: r * sqSize + sqSize / 2 }
    }

    const from = sqXY(uciMove.slice(0, 2))
    const to   = sqXY(uciMove.slice(2, 4))
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y)
    ctx.strokeStyle = 'rgba(50,180,100,0.85)'; ctx.lineWidth = sqSize * 0.16; ctx.lineCap = 'round'; ctx.stroke()

    const angle = Math.atan2(to.y - from.y, to.x - from.x)
    const aSize = sqSize * 0.32
    ctx.beginPath(); ctx.moveTo(to.x, to.y)
    ctx.lineTo(to.x - aSize * Math.cos(angle - Math.PI / 6), to.y - aSize * Math.sin(angle - Math.PI / 6))
    ctx.lineTo(to.x - aSize * Math.cos(angle + Math.PI / 6), to.y - aSize * Math.sin(angle + Math.PI / 6))
    ctx.closePath(); ctx.fillStyle = 'rgba(50,180,100,0.95)'; ctx.fill()
  }

  function clearArrow() {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
  }

  function resizeCanvas() {
    const boardEl = document.getElementById('board')
    const canvas = canvasRef.current
    if (!boardEl || !canvas) return
    canvas.width = boardEl.offsetWidth; canvas.height = boardEl.offsetHeight
  }

  function removeHighlights(type) {
    const sel = type === 'lastmove' ? '.highlight-lastmove' : '.highlight-selected, .highlight-legal'
    document.querySelectorAll(sel).forEach(el => {
      el.className = el.className.replace(/highlight-(selected|legal|lastmove)/g, '').trim()
    })
  }

  function highlightLastMove(from, to) {
    removeHighlights('lastmove')
    document.querySelector(`.square-${from}`)?.classList.add('highlight-lastmove')
    document.querySelector(`.square-${to}`)?.classList.add('highlight-lastmove')
  }

  // ── Scripts + boot ────────────────────────────────────────────────────────────

  useEffect(() => {
    const CDN = [
      'https://code.jquery.com/jquery-3.7.1.min.js',
      'https://unpkg.com/@chrisoakman/chessboardjs@1.0.0/dist/chessboard-1.0.0.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js',
    ]
    Promise.all(CDN.map(loadScript)).then(() => setReady(true))
    return () => {
      stRef.current.worker?.terminate()
      document.getElementById('board-theme-override')?.remove()
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const st = stRef.current
    const urlFen = searchParams.get('fen')

    // ── Chess instance ──
    st.chess = new window.Chess()
    if (urlFen) { st.chess.load(urlFen); setFenInput(urlFen) }

    // ── Board ──
    st.board = window.Chessboard('board', {
      position:    urlFen || 'start',
      draggable:   true,
      pieceTheme:  'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png',
      orientation: st.orientation,
      onDragStart,
      onDrop,
      onSnapEnd,
      onMouseoverSquare,
      onMouseoutSquare,
    })
    applyTheme('classic')
    resizeCanvas()

    // ── Engine ──
    initEngine()

    // ── Keyboard ──
    function onKey(e) {
      if (e.target.tagName === 'INPUT') return
      if (e.key === 'ArrowLeft')  goToMoveRef.current?.(st.currentMoveIndex - 1)
      if (e.key === 'ArrowRight') goToMoveRef.current?.(st.currentMoveIndex + 1)
      if (e.key === 'ArrowUp')    goToMoveRef.current?.(-1)
      if (e.key === 'ArrowDown')  goToMoveRef.current?.(st.moveHistory.length - 1)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', handleResize)
    }
  }, [ready])

  // ── Sync goToMove ref after each render so it captures fresh state setters ──
  // (state setters are stable so this is just for closure correctness)
  useEffect(() => {
    goToMoveRef.current = goToMove
  })

  function handleResize() {
    resizeCanvas()
    const st = stRef.current
    if (st.bestMoveUci && st.showArrow) drawArrow(st.bestMoveUci, st.orientation)
  }

  // ── Engine ────────────────────────────────────────────────────────────────────

  function initEngine() {
    const workerCode = `
      importScripts("https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish-nnue-16.js");
      let engine = null;
      function initSF() {
        engine = Stockfish();
        engine.addMessageListener(line => {
          if (line === "readyok") { self.postMessage({type:"ready"}); return; }
          if (line.startsWith("info") && line.includes("score")) {
            const p = parseInfo(line); if (p) self.postMessage({type:"info",...p}); return;
          }
          if (line.startsWith("bestmove")) {
            const m = line.split(" ")[1];
            if (m && m !== "(none)") self.postMessage({type:"bestmove",move:m}); return;
          }
        });
        engine.postMessage("uci");
        engine.postMessage("setoption name Hash value 32");
        engine.postMessage("isready");
      }
      function parseInfo(line) {
        const p = line.split(" "); let depth=0,score=0,scoreType="cp",pv=[],i=0;
        while(i<p.length){
          if(p[i]==="depth") depth=parseInt(p[++i])||0;
          else if(p[i]==="score"){scoreType=p[++i];score=parseInt(p[++i])||0;}
          else if(p[i]==="pv"){pv=p.slice(i+1);i=p.length;}
          i++;
        }
        return depth ? {depth,score,scoreType,pv} : null;
      }
      self.onmessage = e => {
        const m = e.data;
        if(m.type==="analyze"){ engine.postMessage("stop"); engine.postMessage("ucinewgame"); engine.postMessage("position fen "+m.fen); engine.postMessage("go depth "+(m.depth||18)); }
        else if(m.type==="stop") engine.postMessage("stop");
        else if(m.type==="setoption") engine.postMessage("setoption name "+m.name+" value "+m.value);
      };
      initSF();
    `
    const blob = new Blob([workerCode], { type: 'application/javascript' })
    const st = stRef.current
    st.worker = new Worker(URL.createObjectURL(blob))
    st.worker.onmessage = handleWorkerMsg
    st.worker.onerror = () => setEngineStatus('error')
  }

  function handleWorkerMsg(e) {
    const st = stRef.current
    const msg = e.data
    if (msg.type === 'ready') {
      st.engineReady = true
      setEngineStatus('ready')
      triggerAnalysis()
      return
    }
    if (msg.type === 'info') {
      const { score, scoreType: type, depth, pv } = msg
      const pawns = (score / 100).toFixed(1)
      const sign  = score > 0 ? '+' : ''
      let label, cls, barH
      if (type === 'mate') {
        label = `M${score > 0 ? '+' : ''}${score}`; cls = 'mate'; barH = score > 0 ? 95 : 5
      } else {
        label = `${sign}${pawns}`; cls = score >= 0 ? 'positive' : 'negative'
        barH = 50 + (Math.max(-600, Math.min(600, score)) / 600) * 45
      }
      setEvalInfo({ score, type, depth, barHeight: barH, label, cls })
      if (pv?.length > 0) {
        st.bestMoveUci = pv[0]
        const chess2 = new window.Chess(st.chess.fen())
        const from = pv[0].slice(0, 2), to = pv[0].slice(2, 4), promo = pv[0][4]
        const mv = chess2.move({ from, to, promotion: promo || undefined })
        let line = ''
        for (let i = 1; i < Math.min(pv.length, 5); i++) {
          const m = chess2.move({ from: pv[i].slice(0,2), to: pv[i].slice(2,4), promotion: pv[i][4] || undefined })
          if (m) line += m.san + ' '
        }
        setBestMove({ san: mv?.san || '—', line: line.trim() || '…' })
      }
      return
    }
    if (msg.type === 'bestmove') {
      st.bestMoveUci = msg.move
      if (st.showArrow) drawArrow(msg.move, st.orientation)
      setEngineStatus('ready')
    }
  }

  function triggerAnalysis() {
    const st = stRef.current
    if (!st.engineReady || !st.autoAnalyze) return
    setEngineStatus('thinking')
    clearArrow()
    st.worker.postMessage({ type: 'analyze', fen: st.chess.fen(), depth: st.depth })
  }

  // ── Board callbacks ───────────────────────────────────────────────────────────

  function onDragStart(source, piece) {
    const st = stRef.current
    if (st.chess.game_over()) return false
    if (st.currentMoveIndex < st.moveHistory.length - 1) return false
    if (piece.startsWith('b') && st.chess.turn() === 'w') return false
    if (piece.startsWith('w') && st.chess.turn() === 'b') return false
    removeHighlights()
    document.querySelector(`.square-${source}`)?.classList.add('highlight-selected')
    st.chess.moves({ square: source, verbose: true }).forEach(m =>
      document.querySelector(`.square-${m.to}`)?.classList.add('highlight-legal')
    )
    return true
  }

  function onDrop(source, target) {
    const st = stRef.current
    removeHighlights()
    const move = st.chess.move({ from: source, to: target, promotion: 'q' })
    if (move === null) return 'snapback'
    st.moveHistory = st.moveHistory.slice(0, st.currentMoveIndex + 1)
    st.moveHistory.push({ san: move.san, fen: st.chess.fen(), from: source, to: target })
    st.currentMoveIndex = st.moveHistory.length - 1
    highlightLastMove(source, target)
    setMoveHistory([...st.moveHistory])
    setCurrentMoveIndex(st.currentMoveIndex)
    if (st.autoAnalyze) setTimeout(triggerAnalysis, 100)
  }

  function onSnapEnd() { stRef.current.board.position(stRef.current.chess.fen()) }

  function onMouseoverSquare(square) {
    const moves = stRef.current.chess.moves({ square, verbose: true })
    moves.forEach(m => document.querySelector(`.square-${m.to}`)?.classList.add('highlight-legal'))
  }
  function onMouseoutSquare() {
    document.querySelectorAll('.highlight-legal').forEach(el => el.classList.remove('highlight-legal'))
  }

  // ── Navigation ────────────────────────────────────────────────────────────────

  function goToMove(index) {
    const st = stRef.current
    if (index < -1 || index >= st.moveHistory.length) return
    st.currentMoveIndex = index
    if (index === -1) { st.chess.reset() } else { st.chess.load(st.moveHistory[index].fen) }
    st.board.position(st.chess.fen(), false)
    removeHighlights('lastmove')
    if (index >= 0) { const mv = st.moveHistory[index]; highlightLastMove(mv.from, mv.to) }
    setCurrentMoveIndex(index)
    clearArrow()
    if (st.autoAnalyze) setTimeout(triggerAnalysis, 150)
  }

  function loadFen(fen) {
    fen = fen.trim()
    if (!fen) return
    const st = stRef.current
    if (!st.chess.load(fen)) { alert('Invalid FEN string.'); return }
    st.moveHistory = []; st.currentMoveIndex = -1
    st.board.position(fen, false)
    removeHighlights('lastmove')
    setMoveHistory([]); setCurrentMoveIndex(-1)
    clearArrow()
    if (st.autoAnalyze) triggerAnalysis()
  }

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div className="analysis-page">

      {/* NAV */}
      <nav className="analysis-nav">
        <Link to="/" className="nav-logo"><i className="fa-solid fa-chess-knight mr-1" />SnapFen</Link>
        <div className="nav-divider" />
        <span className="nav-title">Analysis Board</span>
        <div style={{ flex: 1 }} />
        <button onClick={() => window.history.back()} className="nav-back-btn">
          <i className="fa-solid fa-arrow-left mr-1" />Back
        </button>
      </nav>

      {/* LAYOUT */}
      <div className="analysis-layout">

        {/* Eval bar */}
        <div className="eval-column">
          <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="eval-bar-wrapper">
              <div className="eval-bar-white" style={{ height: `${evalInfo.barHeight}%` }} />
            </div>
            <div className="eval-score">{evalInfo.label}</div>
          </div>
        </div>

        {/* Board column */}
        <div className="board-column">
          <div className="player-strip">
            <div className="player-avatar black">B</div>
            <span className="player-name">Black</span>
            <span className="player-clock">—</span>
          </div>

          <div id="board-container">
            <div id="board" />
            <canvas ref={canvasRef} id="arrow-canvas" />
          </div>

          <div className="player-strip">
            <div className="player-avatar white">W</div>
            <span className="player-name">White</span>
            <span className="player-clock">—</span>
          </div>

          <div className="board-controls">
            <button className="ctrl-btn" title="Start" onClick={() => goToMove(-1)}><i className="fa-solid fa-backward-step" /></button>
            <button className="ctrl-btn" title="Previous" onClick={() => goToMove(stRef.current.currentMoveIndex - 1)}><i className="fa-solid fa-chevron-left" /></button>
            <button className="ctrl-btn" title="Next" onClick={() => goToMove(stRef.current.currentMoveIndex + 1)}><i className="fa-solid fa-chevron-right" /></button>
            <button className="ctrl-btn" title="End" onClick={() => goToMove(stRef.current.moveHistory.length - 1)}><i className="fa-solid fa-forward-step" /></button>
            <div className="ctrl-spacer" />
            <button className="flip-btn" onClick={() => {
              const st = stRef.current
              st.orientation = st.orientation === 'white' ? 'black' : 'white'
              st.board.flip(); clearArrow()
              setOrientation(st.orientation)
              if (st.bestMoveUci && st.showArrow) drawArrow(st.bestMoveUci, st.orientation)
            }}>
              <i className="fa-solid fa-rotate" /> Flip
            </button>
          </div>
        </div>

        {/* Right panel */}
        <div className="right-panel">
          <div className="panel-header">Engine Analysis</div>
          <div className="engine-section">
            <div className="engine-status">
              <div className={`engine-dot ${engineStatus === 'ready' ? 'ready' : engineStatus === 'thinking' ? 'thinking' : ''}`} />
              <span className="engine-label">
                {engineStatus === 'ready' ? 'Stockfish 16 · ready'
                  : engineStatus === 'thinking' ? 'Stockfish 16 · thinking…'
                  : engineStatus === 'error' ? 'Engine unavailable'
                  : 'Loading engine…'}
              </span>
            </div>
            <div className="eval-display">
              <div className={`eval-number ${evalInfo.cls || 'positive'}`}>{evalInfo.label}</div>
              <div className="eval-depth">depth {evalInfo.depth || '—'}</div>
            </div>
            <div className="best-move-display">
              <div className="best-move-label">Best move</div>
              <div className="best-move-value">{bestMove.san}</div>
              <div className="best-move-line">{bestMove.line}</div>
            </div>
          </div>

          {/* Config */}
          <div className="config-section">
            <div className="config-row">
              <span className="config-label">Depth</span>
              <input type="range" className="config-slider" min="5" max="30" value={depth}
                onChange={e => {
                  const v = parseInt(e.target.value); setDepth(v)
                  stRef.current.depth = v
                  if (stRef.current.engineReady && stRef.current.autoAnalyze) triggerAnalysis()
                }} />
              <span className="config-value">{depth}</span>
            </div>
            <div className="config-row">
              <span className="config-label">Threads</span>
              <input type="range" className="config-slider" min="1" max="4" value={threads}
                onChange={e => {
                  const v = parseInt(e.target.value); setThreads(v)
                  stRef.current.worker?.postMessage({ type: 'setoption', name: 'Threads', value: v })
                }} />
              <span className="config-value">{threads}</span>
            </div>
            <div className="engine-toggle">
              <span className="toggle-label">Auto-analyze on move</span>
              <label className="toggle-switch">
                <input type="checkbox" checked={autoAnalyze} onChange={e => {
                  setAutoAnalyze(e.target.checked); stRef.current.autoAnalyze = e.target.checked
                  if (e.target.checked) triggerAnalysis()
                }} />
                <span className="toggle-track" />
              </label>
            </div>
            <div className="engine-toggle">
              <span className="toggle-label">Show best move arrow</span>
              <label className="toggle-switch">
                <input type="checkbox" checked={showArrow} onChange={e => {
                  setShowArrow(e.target.checked); stRef.current.showArrow = e.target.checked
                  if (!e.target.checked) clearArrow()
                  else if (stRef.current.bestMoveUci) drawArrow(stRef.current.bestMoveUci, stRef.current.orientation)
                }} />
                <span className="toggle-track" />
              </label>
            </div>
          </div>

          {/* Move list */}
          <div className="panel-header" style={{ borderTop: '1px solid var(--border)' }}>Move List</div>
          <div className="movelist-section">
            {moveHistory.length === 0
              ? <p style={{ fontSize: 12, color: 'var(--text-muted)', padding: 8 }}>No moves yet. Make a move or load a FEN.</p>
              : Array.from({ length: Math.ceil(moveHistory.length / 2) }, (_, i) => {
                  const w = moveHistory[i * 2], b = moveHistory[i * 2 + 1]
                  return (
                    <div key={i} className="move-pair">
                      <span className="move-number">{i + 1}.</span>
                      <button className={`move-btn ${currentMoveIndex === i * 2 ? 'active' : ''}`} onClick={() => goToMove(i * 2)}>{w.san}</button>
                      {b
                        ? <button className={`move-btn ${currentMoveIndex === i * 2 + 1 ? 'active' : ''}`} onClick={() => goToMove(i * 2 + 1)}>{b.san}</button>
                        : <button className="move-btn empty">—</button>
                      }
                    </div>
                  )
                })
            }
          </div>

          {/* FEN input */}
          <div className="fen-section">
            <div className="fen-label">Load position (FEN)</div>
            <div className="fen-input-row">
              <input type="text" className="fen-input" placeholder="Paste FEN string here…"
                value={fenInput} onChange={e => setFenInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') loadFen(fenInput) }} />
              <button className="fen-load-btn" onClick={() => loadFen(fenInput)}>Load</button>
            </div>
          </div>

          {/* Theme picker */}
          <div className="theme-section">
            <div className="fen-label" style={{ marginBottom: 8 }}>Board theme</div>
            <div className="theme-swatches">
              {Object.entries(BOARD_THEMES).map(([key, theme]) => (
                <div key={key} className={`theme-swatch ${currentTheme === key ? 'active' : ''}`}
                  title={theme.name} onClick={() => applyTheme(key)}>
                  <span className="swatch-half" style={{ background: theme.light }} />
                  <span className="swatch-half" style={{ background: theme.dark }} />
                  <span className="swatch-half" style={{ background: theme.dark }} />
                  <span className="swatch-half" style={{ background: theme.light }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
