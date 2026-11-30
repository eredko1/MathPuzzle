import type { Visual } from './items'

/** One matrix piece: shape (c/s/t), count 1–3, fill (f = solid, o = outline), e.g. "t2f". */
export function Glyph({ spec, size = 56 }: { spec: string; size?: number }) {
  const shape = spec[0], n = Number(spec[1]), solid = spec[2] === 'f'
  const xs = n === 1 ? [30] : n === 2 ? [19, 41] : [12, 30, 48]
  const r = n === 1 ? 14 : n === 2 ? 9 : 6.5
  const props = { fill: solid ? 'var(--accent)' : 'none', stroke: 'var(--accent)', strokeWidth: 2.6, strokeLinejoin: 'round' as const }
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      {xs.map(x =>
        shape === 'c' ? <circle key={x} cx={x} cy={30} r={r} {...props} /> : shape === 's' ? <rect key={x} x={x - r} y={30 - r} width={2 * r} height={2 * r} rx={1.5} {...props} /> : <polygon key={x} points={`${x},${30 - r} ${x + r},${30 + r} ${x - r},${30 + r}`} {...props} />,
      )}
    </svg>
  )
}

export const glyphLabel = (spec: string) => `${['', 'one', 'two', 'three'][Number(spec[1])]} ${spec[2] === 'f' ? 'solid' : 'outlined'} ${({ c: 'circle', s: 'square', t: 'triangle' } as Record<string, string>)[spec[0]]}${Number(spec[1]) > 1 ? 's' : ''}`

export function MatrixFigure({ cells }: { cells: (string | null)[] }) {
  return (
    <div className="matrix" role="img" aria-label={`A three by three grid of shapes${cells.includes(null) ? ' with the bottom-right piece missing' : ''}. Reading across: ${cells.map(c => (c ? glyphLabel(c) : 'missing')).join('; ')}.`}>
      {cells.map((c, i) => (
        <div key={i} className={`matrix-cell ${c ? '' : 'missing'}`}>
          {c ? <Glyph spec={c} size={52} /> : <span>?</span>}
        </div>
      ))}
    </div>
  )
}

export const parsePoly = (s: string): [number, number][] => s.split(' ').map(p => p.split(',').map(Number) as [number, number])

/** Words for a shape: "Shape of 5 squares. Top row: left, middle. Middle row: left. ..." */
export function polyLabel(cells: [number, number][]) {
  const rows = ['Top', 'Middle', 'Bottom'], cols = ['left', 'middle', 'right']
  const parts = [0, 1, 2].map(r => ({ r, cs: cells.filter(c => c[0] === r).map(c => cols[c[1]]) })).filter(x => x.cs.length)
  return `Shape of ${cells.length} squares. ${parts.map(x => `${rows[x.r]} row: ${x.cs.join(', ')}.`).join(' ')}`
}

export function Poly({ cells, size = 64, decorative = false }: { cells: [number, number][]; size?: number; decorative?: boolean }) {
  const u = size / 3
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': polyLabel(cells) })}>
      <rect width={size} height={size} rx={6} fill="none" stroke="var(--panel-border)" />
      {cells.map(([r, c]) => (
        <rect key={`${r},${c}`} x={c * u + 1} y={r * u + 1} width={u - 2} height={u - 2} rx={3} fill="var(--accent)" />
      ))}
    </svg>
  )
}

/** The picture above a prompt (memory items are handled by the run screen). */
export function VisualBlock({ v }: { v: Visual | undefined }) {
  if (!v) return null
  if (v.kind === 'matrix') return <MatrixFigure cells={v.cells} />
  if (v.kind === 'poly') return <div className="poly-top"><Poly cells={v.cells} size={96} /></div>
  return null
}
