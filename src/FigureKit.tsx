import type { ReactNode } from 'react'
import type { Diagram } from './learn/diagram_types'
import { geoFor } from './learn/geo'

const W = 320
const ACC = 'var(--sc, var(--accent))'
const MUTED = 'var(--muted)'

/** Split text into lines of at most n characters (words are kept whole). */
function wrap(s: string, n: number): string[] {
  const out: string[] = []
  let cur = ''
  for (const w of s.split(' ')) {
    if (cur && (cur + ' ' + w).length > n) (out.push(cur), (cur = w))
    else cur = cur ? cur + ' ' + w : w
  }
  if (cur) out.push(cur)
  return out
}
/** Smallest text size in viewBox units: figures are drawn 320 wide and shown about 300px wide on a phone, so this stays near 10.5px on screen. */
const MIN_FS = 11.2
function Txt(p: { x: number; y: number; s: string; n?: number; size?: number; anchor?: 'start' | 'middle' | 'end'; bold?: boolean; fill?: string; lh?: number; vmid?: boolean; italic?: boolean; halo?: boolean }) {
  const lines = wrap(p.s, p.n ?? 18)
  const size = Math.max(p.size ?? 12, MIN_FS), lh = p.lh ?? size + 3
  const y0 = p.vmid ? p.y - ((lines.length - 1) * lh) / 2 + size * 0.35 : p.y
  return (
    <text x={p.x} y={y0} textAnchor={p.anchor ?? 'middle'} fontSize={size} fontWeight={p.bold ? 700 : 400} fontStyle={p.italic ? 'italic' : undefined} fill={p.fill ?? 'currentColor'} stroke={p.halo ? 'var(--panel)' : 'none'} strokeWidth={p.halo ? 3 : undefined} strokeLinejoin="round" paintOrder={p.halo ? 'stroke' : undefined}>
      {lines.map((l, i) => <tspan key={i} x={p.x} dy={i ? lh : 0}>{l}</tspan>)}
    </text>
  )
}
const lines = (s: string, n: number) => wrap(s, n).length
const box = { fill: 'var(--panel)', stroke: ACC, strokeWidth: 2 }
const arrow = (x1: number, y1: number, x2: number, y2: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 6
  return (
    <g stroke={MUTED} fill={MUTED} strokeWidth={2} strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * 4} y2={y2 - Math.sin(a) * 4} />
      <polygon points={`${x2},${y2} ${x2 - h * Math.cos(a - 0.5)},${y2 - h * Math.sin(a - 0.5)} ${x2 - h * Math.cos(a + 0.5)},${y2 - h * Math.sin(a + 0.5)}`} stroke="none" />
    </g>
  )
}

function Flow({ d }: { d: Extract<Diagram, { t: 'flow' }> }) {
  const n = d.steps.length
  if (n <= 3 && !d.via) {
    const bw = (W - 28 - (n - 1) * 26) / n
    const cn = Math.floor(bw / 7.2)
    const bh = Math.max(...d.steps.map(s => lines(s, cn))) * 15 + 22
    return (
      <svg viewBox={`0 0 ${W} ${bh + 20}`} role="img" aria-label={d.caption}>
        {d.steps.map((s, i) => {
          const x = 14 + i * (bw + 26)
          return (
            <g key={i}>
              <rect x={x} y={10} width={bw} height={bh} rx={12} {...box} />
              <Txt x={x + bw / 2} y={10 + bh / 2} s={s} n={cn} size={12} vmid />
              {i < n - 1 && arrow(x + bw + 3, 10 + bh / 2, x + bw + 23, 10 + bh / 2)}
            </g>
          )
        })}
      </svg>
    )
  }
  let y = 8
  const els: ReactNode[] = []
  d.steps.forEach((s, i) => {
    const h = lines(s, 30) * 15 + 16
    els.push(
      <g key={i}>
        <rect x={50} y={y} width={220} height={h} rx={10} {...box} />
        <Txt x={160} y={y + h / 2} s={s} n={30} size={12} vmid />
      </g>,
    )
    y += h
    if (i < n - 1) {
      const vl = d.via?.[i] ? lines(d.via[i], 24) : 0, gap = Math.max(26, vl * 13 + 12)
      els.push(<g key={`a${i}`}>{arrow(160, y, 160, y + gap - 2)}{d.via?.[i] && <Txt x={172} y={y + gap / 2 - ((vl - 1) * 13) / 2 + 4} s={d.via[i]} anchor="start" size={11} fill={MUTED} n={24} lh={13} />}</g>)
      y += gap
    }
  })
  return <svg viewBox={`0 0 ${W} ${y + 8}`} role="img" aria-label={d.caption}>{els}</svg>
}

function Cycle({ d }: { d: Extract<Diagram, { t: 'cycle' }> }) {
  const n = d.steps.length, cx = W / 2, cy = 125, R = n <= 4 ? 78 : 86
  const pos = (i: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n
    return [cx + R * 1.12 * Math.cos(a), cy + R * Math.sin(a)] as const
  }
  return (
    <svg viewBox={`0 0 ${W} 250`} role="img" aria-label={d.caption}>
      <ellipse cx={cx} cy={cy} rx={R * 1.12} ry={R} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="3 5" opacity={0.7} />
      {d.steps.map((_, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / n
        const x = cx + R * 1.12 * Math.cos(a), y = cy + R * Math.sin(a)
        const tx = -R * 1.12 * Math.sin(a), ty = R * Math.cos(a), m = Math.hypot(tx, ty), ux = tx / m, uy = ty / m
        return <polygon key={i} points={`${x + ux * 7},${y + uy * 7} ${x - ux * 5 - uy * 5},${y - uy * 5 + ux * 5} ${x - ux * 5 + uy * 5},${y - uy * 5 - ux * 5}`} fill={MUTED} />
      })}
      {d.steps.map((s, i) => {
        const [x, y] = pos(i), cn = 15, h = lines(s, cn) * 14 + 14
        return (
          <g key={i}>
            <rect x={x - 54} y={y - h / 2} width={108} height={h} rx={12} {...box} />
            <Txt x={x} y={y} s={s} n={cn} size={11.5} vmid />
          </g>
        )
      })}
    </svg>
  )
}

function Quad({ d }: { d: Extract<Diagram, { t: 'quad' }> }) {
  const x0 = 46, y0 = 8, cw = 130, ch = 80
  const order = [[0, 0], [1, 0], [0, 1], [1, 1]]
  return (
    <svg viewBox={`0 0 ${W} 205`} role="img" aria-label={d.caption}>
      {d.cells.map((c, i) => {
        const [cx, cy] = order[i]
        return (
          <g key={i}>
            <rect x={x0 + cx * (cw + 4)} y={y0 + cy * (ch + 4)} width={cw} height={ch} rx={10} fill={i === 1 ? ACC : 'var(--panel)'} fillOpacity={i === 1 ? 0.2 : 1} stroke={ACC} strokeWidth={2} />
            <Txt x={x0 + cx * (cw + 4) + cw / 2} y={y0 + cy * (ch + 4) + ch / 2} s={c} n={19} size={12} vmid bold={i === 1} />
          </g>
        )
      })}
      <Txt x={x0} y={186} s={d.x[0]} anchor="start" size={11} fill={MUTED} n={24} />
      <Txt x={x0 + 2 * cw + 4} y={186} s={d.x[1]} anchor="end" size={11} fill={MUTED} n={24} />
      {[[d.y[1], y0 + ch / 2], [d.y[0], y0 + ch + 4 + ch / 2]].map(([t, cy]) => (
        <g key={t as string} transform={`rotate(-90 16 ${cy})`}><Txt x={16} y={cy as number} s={t as string} size={11} fill={MUTED} n={13} vmid lh={13} /></g>
      ))}
    </svg>
  )
}

function Layers({ d }: { d: Extract<Diagram, { t: 'layers' }> }) {
  const n = d.layers.length, h = 38
  return (
    <svg viewBox={`0 0 ${W} ${n * (h + 6) + 6}`} role="img" aria-label={d.caption}>
      {d.layers.map((l, i) => (
        <g key={i}>
          <rect x={30} y={6 + i * (h + 6)} width={260} height={h} rx={10} fill={ACC} fillOpacity={0.12 + (0.38 * (i + 1)) / n} stroke={ACC} strokeWidth={1.5} />
          <Txt x={160} y={6 + i * (h + 6) + h / 2} s={l} n={38} size={12} vmid bold />
        </g>
      ))}
    </svg>
  )
}

function Timeline({ d }: { d: Extract<Diagram, { t: 'timeline' }> }) {
  const n = d.events.length, x0 = 34, x1 = W - 34, ay = 104
  return (
    <svg viewBox={`0 0 ${W} 208`} role="img" aria-label={d.caption}>
      <line x1={14} y1={ay} x2={W - 14} y2={ay} stroke={MUTED} strokeWidth={3} strokeLinecap="round" />
      {d.events.map(([year, text], i) => {
        const x = n === 1 ? W / 2 : x0 + (i * (x1 - x0)) / (n - 1), up = i % 2 === 0
        const tx = Math.min(Math.max(x, 46), W - 46), nl = lines(text, 15)
        return (
          <g key={i}>
            <line x1={x} y1={ay} x2={x} y2={up ? ay - 20 : ay + 20} stroke={ACC} strokeWidth={2} />
            <circle cx={x} cy={ay} r={7} fill={ACC} />
            <Txt x={tx} y={up ? ay - 26 : ay + 36} s={year} size={13} bold n={14} />
            <Txt x={tx} y={up ? ay - 42 - (nl - 1) * 12.5 : ay + 52} s={text} size={10.5} n={15} fill={MUTED} lh={12.5} />
          </g>
        )
      })}
    </svg>
  )
}

function Compare({ d }: { d: Extract<Diagram, { t: 'compare' }> }) {
  const n = d.cols.length, gap = 8, cw = (W - 16 - (n - 1) * gap) / n, cn = Math.max(8, Math.floor(cw / 7.1))
  const heights = d.cols.map(c => lines(c.h, cn) * 15 + 12 + c.rows.reduce((a, r) => a + lines(r, cn) * 14 + 8, 0) + 6)
  const H = Math.max(...heights) + 10
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={d.caption}>
      {d.cols.map((c, i) => {
        const x = 8 + i * (cw + gap)
        const hh = lines(c.h, cn) * 15 + 12
        let y = 5 + hh + 8
        return (
          <g key={i}>
            <rect x={x} y={5} width={cw} height={H - 10} rx={12} fill="var(--panel)" stroke={ACC} strokeWidth={1.5} />
            <path d={`M${x} ${5 + hh} V17 a12 12 0 0 1 12 -12 H${x + cw - 12} a12 12 0 0 1 12 12 V${5 + hh} Z`} fill={ACC} fillOpacity={0.22} />
            <Txt x={x + cw / 2} y={5 + hh / 2} s={c.h} n={cn} size={12} bold vmid />
            {c.rows.map((r, j) => {
              const h = lines(r, cn) * 14 + 8, node = <Txt key={j} x={x + 8} y={y + 8} s={r} n={cn} size={11} anchor="start" lh={14} />
              y += h
              return node
            })}
          </g>
        )
      })}
    </svg>
  )
}

function Bars({ d }: { d: Extract<Diagram, { t: 'bars' }> }) {
  const max = Math.max(...d.items.map(i => i[1]), d.limit?.[0] ?? 0) * 1.08, bx = 112, bw = 170, rh = 30
  const fx = (v: number) => bx + (v / max) * bw
  return (
    <svg viewBox={`0 0 ${W} ${d.items.length * rh + 30}`} role="img" aria-label={d.caption}>
      {d.items.map(([l, v], i) => (
        <g key={i}>
          <Txt x={bx - 8} y={i * rh + 24} s={l} anchor="end" size={11.5} n={17} />
          <rect x={bx} y={i * rh + 10} width={Math.max(2, fx(v) - bx)} height={18} rx={4} fill={ACC} opacity={0.85} />
          {fx(v) - bx > 60 ? <Txt x={fx(v) - 6} y={i * rh + 24} s={`${v}${d.fmt ?? ''}`} anchor="end" size={11} fill="#fff" bold /> : <Txt x={fx(v) + 5} y={i * rh + 24} s={`${v}${d.fmt ?? ''}`} anchor="start" size={11} fill={MUTED} />}
        </g>
      ))}
      {d.limit && (
        <g>
          <line x1={fx(d.limit[0])} y1={4} x2={fx(d.limit[0])} y2={d.items.length * rh + 6} stroke="currentColor" strokeWidth={1.5} strokeDasharray="4 4" />
          <Txt x={fx(d.limit[0])} y={d.items.length * rh + 22} s={d.limit[1]} size={11} fill={MUTED} n={30} />
        </g>
      )}
    </svg>
  )
}

function CurveFig({ d }: { d: Extract<Diagram, { t: 'curve' }> }) {
  const x0 = 44, x1 = 302, y0 = d.marks?.length ? 40 : 20, y1 = 148, ym = d.ymax ?? 1
  const X = (x: number) => x0 + x * (x1 - x0), Y = (y: number) => y1 - Math.max(0, Math.min(1.02, y / ym)) * (y1 - y0)
  const colors = [ACC, 'currentColor', MUTED]
  // with several labelled curves, direct labels collide near the origin: use a legend row under the plot instead
  const legend = d.fns.filter(f => f.label).length >= 3
  const entries = d.fns.map((c, k) => ({ c, k })).filter(e => e.c.label)
  const lw = (t: string) => 24 + t.length * 6.6
  const total = entries.reduce((a, e) => a + lw(e.c.label!) + 14, -14)
  let lx = (W - total) / 2
  return (
    <svg viewBox={`0 0 ${W} ${legend ? 226 : 200}`} role="img" aria-label={d.caption}>
      <path d={`M${x0} ${y0 - 6} V${y1} H${x1 + 6}`} fill="none" stroke={MUTED} strokeWidth={2} strokeLinecap="round" />
      {d.marks?.map(([x, l], i) => (
        <g key={i}>
          <line x1={X(x)} y1={y0 - 4} x2={X(x)} y2={y1} stroke={MUTED} strokeDasharray="3 4" strokeWidth={1.3} />
          <Txt x={Math.min(Math.max(X(x), 38), W - 38)} y={y0 - 10 - (i % 2 ? 0 : 13)} s={l} size={10.5} n={26} fill={MUTED} />
        </g>
      ))}
      {d.fns.map((c, k) => {
        const pts = Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 80).toFixed(1)} ${Y(c.fn(i / 80)).toFixed(1)}`).join(' ')
        return (
          <g key={k}>
            <path d={pts} fill="none" stroke={colors[k % 3]} strokeWidth={3} strokeLinecap="round" strokeDasharray={c.dash ? '6 5' : undefined} />
            {c.label && !legend && <Txt x={X(c.at ?? 0.98)} y={Math.max(y0 + 8, Y(c.fn(c.at ?? 0.98)) - 7)} s={c.label} anchor="end" size={11} fill={colors[k % 3]} n={18} halo />}
          </g>
        )
      })}
      <Txt x={(x0 + x1) / 2} y={y1 + 16} s={d.xl} size={11} fill={MUTED} n={40} />
      <g transform={`rotate(-90 12 ${(y0 + y1) / 2})`}><Txt x={12} y={(y0 + y1) / 2 + 4} s={d.yl} size={11} fill={MUTED} n={28} /></g>
      {legend && entries.map(({ c, k }) => {
        const x = lx
        lx += lw(c.label!) + 14
        return (
          <g key={k}>
            <line x1={x} y1={208} x2={x + 18} y2={208} stroke={colors[k % 3]} strokeWidth={3} strokeLinecap="round" strokeDasharray={c.dash ? '5 4' : undefined} />
            <Txt x={x + 23} y={212} s={c.label!} anchor="start" size={11.5} n={30} />
          </g>
        )
      })}
    </svg>
  )
}

function Tree({ d }: { d: Extract<Diagram, { t: 'tree' }> }) {
  const n = d.kids.length, gap = 8, kw = (W - 16 - (n - 1) * gap) / n, cn = Math.max(8, Math.floor(kw / 7.4))
  const kh = Math.max(...d.kids.map(k => lines(k.h, cn) * 15 + 12 + (k.sub ?? []).reduce((a, s) => a + lines(s, cn) * 13 + 4, 0) + 6))
  const rootW = Math.min(240, 24 + d.root.length * 7)
  return (
    <svg viewBox={`0 0 ${W} ${kh + 96}`} role="img" aria-label={d.caption}>
      <rect x={W / 2 - rootW / 2} y={6} width={rootW} height={36} rx={12} fill={ACC} fillOpacity={0.22} stroke={ACC} strokeWidth={2} />
      <Txt x={W / 2} y={24} s={d.root} size={12.5} bold n={34} vmid />
      {d.kids.map((k, i) => {
        const x = 8 + i * (kw + gap), mid = x + kw / 2
        let y = 66 + lines(k.h, cn) * 15 + 12 + 4
        return (
          <g key={i}>
            <path d={`M${W / 2} 42 V54 H${mid} V66`} fill="none" stroke={MUTED} strokeWidth={2} />
            <rect x={x} y={66} width={kw} height={kh + 18} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={1.5} />
            <Txt x={mid} y={66 + (lines(k.h, cn) * 15 + 12) / 2} s={k.h} n={cn} size={12} bold vmid />
            {(k.sub ?? []).map((s, j) => {
              const node = <Txt key={j} x={x + 7} y={y + 8} s={s} n={cn} size={10.5} anchor="start" lh={13} fill={MUTED} />
              y += lines(s, cn) * 13 + 4
              return node
            })}
          </g>
        )
      })}
    </svg>
  )
}

function Venn({ d }: { d: Extract<Diagram, { t: 'venn' }> }) {
  const three = d.sets.length === 3, r = three ? 58 : 68
  const centers = three ? [[132, 78], [188, 78], [160, 124]] : [[128, 96], [192, 96]]
  const label = three ? [[106, 58], [214, 58], [160, 156]] : [[92, 96], [228, 96]]
  return (
    <svg viewBox={`0 0 ${W} ${three ? 190 : 195}`} role="img" aria-label={d.caption}>
      {centers.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={ACC} fillOpacity={0.16} stroke={ACC} strokeWidth={2} />)}
      {d.sets.map((s, i) => <Txt key={i} x={label[i][0]} y={label[i][1]} s={s} n={11} size={11.5} bold vmid />)}
      {d.center && <Txt x={160} y={three ? 94 : 96} s={d.center} n={9} size={11} vmid fill={ACC} bold />}
    </svg>
  )
}

function Funnel({ d }: { d: Extract<Diagram, { t: 'funnel' }> }) {
  const n = d.levels.length, h = 36, wmax = 290, wmin = 120
  const w = (i: number) => (d.pyramid ? wmin + ((wmax - wmin) * (i + 1)) / n : wmax - ((wmax - wmin) * i) / n)
  return (
    <svg viewBox={`0 0 ${W} ${n * (h + 4) + 8}`} role="img" aria-label={d.caption}>
      {d.levels.map((l, i) => (
        <g key={i}>
          <rect x={(W - w(i)) / 2} y={6 + i * (h + 4)} width={w(i)} height={h} rx={8} fill={ACC} fillOpacity={d.pyramid ? 0.12 + (0.4 * (i + 1)) / n : 0.5 - (0.36 * i) / n} stroke={ACC} strokeWidth={1.5} />
          <Txt x={W / 2} y={6 + i * (h + 4) + h / 2} s={l} n={Math.floor(w(i) / 6.4)} size={11.5} vmid bold />
        </g>
      ))}
    </svg>
  )
}

function Hub({ d }: { d: Extract<Diagram, { t: 'hub' }> }) {
  const n = d.spokes.length, cx = W / 2, cy = 105
  return (
    <svg viewBox={`0 0 ${W} 214`} role="img" aria-label={d.caption}>
      {d.spokes.map((s, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / n, x = cx + 104 * Math.cos(a), y = cy + 80 * Math.sin(a)
        const h = Math.max(38, lines(s, 16) * 14 + 12)
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={MUTED} strokeWidth={1.8} />
            <rect x={x - 51} y={y - h / 2} width={102} height={h} rx={12} {...box} />
            <Txt x={x} y={y} s={s} n={16} size={11.2} vmid lh={14} />
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r={40} fill={ACC} fillOpacity={0.25} stroke={ACC} strokeWidth={2} />
      <Txt x={cx} y={cy} s={d.center} n={10} size={11.5} bold vmid />
    </svg>
  )
}

function Scale({ d }: { d: Extract<Diagram, { t: 'scale' }> }) {
  const x0 = 24, x1 = W - 24, X = (v: number) => x0 + ((v - d.lo) / (d.hi - d.lo)) * (x1 - x0)
  return (
    <svg viewBox={`0 0 ${W} 205`} role="img" aria-label={d.caption}>
      <defs>
        <linearGradient id="scalegrad" x1="0" x2="1"><stop offset="0" stopColor={ACC} stopOpacity="0.12" /><stop offset="1" stopColor={ACC} stopOpacity="0.8" /></linearGradient>
      </defs>
      <rect x={x0} y={88} width={x1 - x0} height={14} rx={7} fill="url(#scalegrad)" stroke={ACC} />
      {d.marks.map(([v, l], i) => {
        const up = i % 2 === 0, x = X(v)
        return (
          <g key={i}>
            <line x1={x} y1={up ? 60 : 102} x2={x} y2={up ? 88 : 128} stroke="currentColor" strokeWidth={1.8} />
            <circle cx={x} cy={95} r={5} fill="currentColor" />
            <Txt x={Math.min(Math.max(x, 50), W - 50)} y={up ? 56 - (lines(l, 12) - 1) * 14 : 146} s={l} size={11.2} n={12} bold lh={14} />
          </g>
        )
      })}
      <Txt x={x0} y={198} s={d.left} anchor="start" size={11} fill={MUTED} n={24} />
      <Txt x={x1} y={198} s={d.right} anchor="end" size={11} fill={MUTED} n={24} />
    </svg>
  )
}

function Dots({ d }: { d: Extract<Diagram, { t: 'dots' }> }) {
  const [la0, la1, lo0, lo1] = d.box, mid = (la0 + la1) / 2, kx = Math.cos((mid * Math.PI) / 180)
  const fw = 296, fh = 186, s = Math.min(fw / ((lo1 - lo0) * kx), fh / (la1 - la0))
  const ox = (W - (lo1 - lo0) * kx * s) / 2, oy = 18 + (fh - (la1 - la0) * s) / 2
  const X = (lon: number) => ox + (lon - lo0) * kx * s, Y = (lat: number) => oy + (la1 - lat) * s
  const step = (la1 - la0) > 40 ? 10 : 5
  const grat: ReactNode[] = []
  for (let la = Math.ceil(la0 / step) * step; la <= la1; la += step) grat.push(<line key={`a${la}`} x1={ox} x2={ox + (lo1 - lo0) * kx * s} y1={Y(la)} y2={Y(la)} stroke={MUTED} strokeOpacity={0.3} strokeDasharray="2 5" />)
  for (let lo = Math.ceil(lo0 / step) * step; lo <= lo1; lo += step) grat.push(<line key={`o${lo}`} y1={oy} y2={oy + (la1 - la0) * s} x1={X(lo)} x2={X(lo)} stroke={MUTED} strokeOpacity={0.3} strokeDasharray="2 5" />)
  // place each label to the right, left, above or below its dot, taking the first spot that overlaps nothing placed so far
  type R = [number, number, number, number]
  const geo = geoFor(d.box)
  const placed: R[] = d.pts.map(([, la, lo]): R => [X(lo) - 6, Y(la) - 6, X(lo) + 6, Y(la) + 6])
  const hit = (a: R, b: R) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]
  const inFrame = (r: R) => r[0] >= ox - 2 && r[2] <= ox + (lo1 - lo0) * kx * s + 2 && r[1] >= oy - 2 && r[3] <= oy + (la1 - la0) * s + 2
  const labels = d.pts.map(([name, la, lo]) => {
    const x = X(lo), y = Y(la), w = name.length * 5.9 + 2
    const cands: { r: R; tx: number; ty: number; anchor: 'start' | 'end' | 'middle' }[] = [
      { r: [x + 7, y - 6, x + 7 + w, y + 6], tx: x + 7, ty: y + 4, anchor: 'start' },
      { r: [x - 7 - w, y - 6, x - 7, y + 6], tx: x - 7, ty: y + 4, anchor: 'end' },
      { r: [x - w / 2, y - 19, x + w / 2, y - 7], tx: x, ty: y - 9, anchor: 'middle' },
      { r: [x - w / 2, y + 7, x + w / 2, y + 19], tx: x, ty: y + 17, anchor: 'middle' },
      { r: [x + 5, y + 6, x + 5 + w, y + 18], tx: x + 5, ty: y + 16, anchor: 'start' },
      { r: [x - 5 - w, y + 6, x - 5, y + 18], tx: x - 5, ty: y + 16, anchor: 'end' },
      { r: [x + 5, y - 18, x + 5 + w, y - 6], tx: x + 5, ty: y - 8, anchor: 'start' },
      { r: [x - 5 - w, y - 18, x - 5, y - 6], tx: x - 5, ty: y - 8, anchor: 'end' },
    ]
    const pick = cands.find(c => inFrame(c.r) && !placed.some(p => hit(p, c.r))) ?? cands.find(c => !placed.some(p => hit(p, c.r))) ?? cands[0]
    placed.push(pick.r)
    return { name, pick, x, y }
  })
  // sea names go last and are nudged to free water; one that finds no clear spot is left out rather than drawn over a city
  const seaLabels = (geo?.seas ?? []).flatMap(([name, la, lo]) => {
    const w = name.length * 6.1 + 4
    const offs: [number, number][] = [[0, 0], [0, -14], [0, 14], [-24, 0], [24, 0], [-24, -14], [24, -14], [-24, 14], [24, 14], [0, -28], [0, 28], [-44, 0], [44, 0]]
    for (const [dx, dy] of offs) {
      const x = X(lo) + dx, y = Y(la) + dy
      const r: R = [x - w / 2, y - 9, x + w / 2, y + 5]
      if (inFrame(r) && !placed.some(p => hit(p, r))) {
        placed.push(r)
        return [{ name, x, y }]
      }
    }
    return []
  })
  return (
    <svg viewBox={`0 0 ${W} ${fh + 24}`} role="img" aria-label={d.caption}>
      <defs>
        <clipPath id={`dotsclip-${d.box.join('_')}`}><rect x={ox} y={oy} width={(lo1 - lo0) * kx * s} height={(la1 - la0) * s} rx={10} /></clipPath>
      </defs>
      <rect x={ox} y={oy} width={(lo1 - lo0) * kx * s} height={(la1 - la0) * s} rx={10} fill={ACC} fillOpacity={0.09} />
      {grat}
      {geo && (
        <g clipPath={`url(#dotsclip-${d.box.join('_')})`}>
          <path
            d={geo.land.map(r => r.reduce((a, v, i) => a + (i % 2 ? `${Y(v).toFixed(1)}` : `${i ? 'L' : 'M'}${X(v).toFixed(1)} `), '') + 'Z').join('')}
            fill="var(--panel)" fillRule="evenodd" stroke={MUTED} strokeOpacity={0.75} strokeWidth={1} strokeLinejoin="round"
          />
          <path
            d={geo.land.map(r => r.reduce((a, v, i) => a + (i % 2 ? `${Y(v).toFixed(1)}` : `${i ? 'L' : 'M'}${X(v).toFixed(1)} `), '') + 'Z').join('')}
            fill="currentColor" fillOpacity={0.07} fillRule="evenodd" stroke="none"
          />
        </g>
      )}
      <rect x={ox} y={oy} width={(lo1 - lo0) * kx * s} height={(la1 - la0) * s} rx={10} fill="none" stroke={MUTED} strokeOpacity={0.5} />
      {seaLabels.map(({ name, x, y }) => <Txt key={name} x={x} y={y + 3} s={name} n={30} size={11.2} italic fill={MUTED} halo />)}
      {labels.map(({ name, pick, x, y }) => (
        <g key={name}>
          <circle cx={x} cy={y} r={4.5} fill={ACC} />
          <Txt x={pick.tx} y={pick.ty} s={name} anchor={pick.anchor} size={10.5} n={20} />
        </g>
      ))}
    </svg>
  )
}

export function renderDiagram(d: Diagram): ReactNode {
  switch (d.t) {
    case 'flow': return <Flow d={d} />
    case 'cycle': return <Cycle d={d} />
    case 'quad': return <Quad d={d} />
    case 'layers': return <Layers d={d} />
    case 'timeline': return <Timeline d={d} />
    case 'compare': return <Compare d={d} />
    case 'bars': return <Bars d={d} />
    case 'curve': return <CurveFig d={d} />
    case 'tree': return <Tree d={d} />
    case 'venn': return <Venn d={d} />
    case 'funnel': return <Funnel d={d} />
    case 'hub': return <Hub d={d} />
    case 'scale': return <Scale d={d} />
    case 'dots': return <Dots d={d} />
  }
}
