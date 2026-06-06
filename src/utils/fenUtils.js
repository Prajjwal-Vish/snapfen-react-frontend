export function flipFenBoard(fen) {
  const parts = fen.split(' ')
  const flipped = parts[0].split('/').reverse().map(r => r.split('').reverse().join(''))
  parts[0] = flipped.join('/')
  return parts.join(' ')
}

export function computeFen(rawFenBase, povChecked, turnChecked) {
  if (!rawFenBase) return ''
  let fen = rawFenBase
  if (povChecked) fen = flipFenBoard(fen)
  const parts = fen.split(' ')
  if (parts.length >= 2) parts[1] = turnChecked ? 'b' : 'w'
  return parts.join(' ')
}
