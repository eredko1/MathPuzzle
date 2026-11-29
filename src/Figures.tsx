import type { ReactNode } from 'react'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const A = { fill: 'none', stroke: 'var(--sc, var(--accent))', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const T = (x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'middle', size = 13) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill="currentColor" stroke="none">
    {t}
  </text>
)
const bar = (x: number, h: number, fill = 'var(--sc, var(--accent))') => <rect x={x} y={90 - h} width="26" height={h} rx="4" fill={fill} opacity="0.85" />

export const FIGURES: Record<string, { caption: string; el: ReactNode }> = {
  derivative: {
    caption: 'A secant through two nearby points settles into the tangent: its slope is the derivative.',
    el: (() => {
      const y = (x: number) => 140 - 0.00439 * (x - 30) * (300 - x)
      const pts = Array.from({ length: 28 }, (_, i) => 30 + i * 10)
      const x0 = 110, x1 = 200
      const slopeT = -0.00439 * (330 - 2 * x0)
      const slopeS = (y(x1) - y(x0)) / (x1 - x0)
      const line = (m: number, xa: number, xb: number) => `M${xa} ${y(x0) + m * (xa - x0)} L${xb} ${y(x0) + m * (xb - x0)}`
      return (
        <svg viewBox="0 0 320 170" role="img" aria-label="Curve with a secant and tangent line">
          <path d={pts.map((x, i) => `${i ? 'L' : 'M'}${x} ${y(x)}`).join(' ')} {...A} />
          <path d={line(slopeS, 60, 250)} {...S} strokeDasharray="5 5" opacity="0.8" />
          <path d={line(slopeT, 50, 190)} {...S} />
          <circle cx={x0} cy={y(x0)} r="5" fill="currentColor" />
          <circle cx={x1} cy={y(x1)} r="5" fill="currentColor" opacity="0.5" />
          {T(52, 128, 'tangent', 'start', 12)}
          {T(252, 66, 'secant', 'start', 12)}
        </svg>
      )
    })(),
  },
  bubble: {
    caption: 'One pass of bubble sort: neighbors swap until the largest value reaches the end.',
    el: (
      <svg viewBox="0 0 320 210" role="img" aria-label="Bars before and after one bubble-sort pass">
        {[50, 15, 40, 25, 35].map((h, i) => <g key={i}>{bar(40 + i * 48, h)}{T(53 + i * 48, 106, String([5, 1, 4, 2, 3][i]), 'middle', 12)}</g>)}
        {T(160, 124, 'before', 'middle', 12)}
        <path d="M160 130 v16 M154 140 l6 8 6-8" {...S} />
        <g transform="translate(0,102)">
          {[15, 25, 35, 40, 50].map((h, i) => <g key={i}>{bar(40 + i * 48, h)}{T(53 + i * 48, 106, String([1, 2, 3, 4, 5][i]), 'middle', 12)}</g>)}
        </g>
        {T(160, 224, 'sorted', 'middle', 12)}
      </svg>
    ),
  },
  lattices: {
    caption: 'Where the atoms sit in simple cubic, body-centered and face-centered unit cells.',
    el: (
      <svg viewBox="0 0 330 140" role="img" aria-label="Three unit cells">
        {[0, 1, 2].map(i => {
          const x = 15 + i * 110
          const corners: [number, number][] = [[0, 0], [80, 0], [0, 80], [80, 80]]
          return (
            <g key={i} transform={`translate(${x},20)`}>
              <rect width="80" height="80" rx="3" {...S} />
              {corners.map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r="7" fill="var(--sc, var(--accent))" />)}
              {i === 1 && <circle cx="40" cy="40" r="8" fill="#f59e0b" />}
              {i === 2 && [[40, 0], [0, 40], [80, 40], [40, 80], [40, 40]].map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r="6" fill="#f59e0b" />)}
              {T(40, 105, ['simple cubic · 1', 'BCC · 2', 'FCC · 4'][i], 'middle', 12)}
            </g>
          )
        })}
      </svg>
    ),
  },
  supplydemand: {
    caption: 'A frost shifts supply left: the market moves up along demand to a higher price and a smaller quantity.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="Supply and demand curves with a supply shift">
        <path d="M40 15 V160 H300" {...S} />
        <path d="M60 30 L270 140" {...S} />
        <path d="M60 140 L270 30" {...A} />
        <path d="M90 150 L290 45" {...A} strokeDasharray="6 5" opacity="0.6" />
        <circle cx="165" cy="85" r="5" fill="currentColor" />
        <circle cx="210" cy="72" r="5" fill="currentColor" opacity="0.5" />
        {T(278, 150, 'demand', 'end', 12)}{T(272, 24, 'supply', 'end', 12)}{T(300, 178, 'quantity', 'end', 12)}{T(34, 14, 'price', 'end', 12)}
      </svg>
    ),
  },
  fiveforces: {
    caption: 'Five pressures that decide how much of an industry’s profit stays with firms.',
    el: (
      <svg viewBox="0 0 320 210" role="img" aria-label="Porter's five forces">
        {[[110, 8, 'New entrants'], [110, 152, 'Substitutes'], [8, 80, 'Suppliers'], [212, 80, 'Buyers']].map(([x, y, t], i) => (
          <g key={i}><rect x={x as number} y={y as number} width="100" height="48" rx="10" {...S} />{T((x as number) + 50, (y as number) + 29, t as string, 'middle', 13)}</g>
        ))}
        <rect x="104" y="76" width="112" height="56" rx="12" fill="var(--sc, var(--accent))" opacity="0.15" stroke="var(--sc, var(--accent))" strokeWidth="2" />
        {T(160, 108, 'Rivalry', 'middle', 14)}
        <path d="M160 58 v16M160 134 v16M110 104 h-4M214 104 h-4" {...S} />
        <path d="M108 104 h-12M224 104 h-12" {...S} />
      </svg>
    ),
  },
  tuckman: {
    caption: 'Teams usually pass through these stages; new members or goals can send them back to storming.',
    el: (
      <svg viewBox="0 0 330 120" role="img" aria-label="Forming, storming, norming, performing, adjourning">
        <path d="M20 90 C70 90 80 30 120 40 S175 90 210 60 S270 15 305 20" {...A} />
        {['Forming', 'Storming', 'Norming', 'Performing', 'Adjourning'].map((t, i) => (
          <g key={t}><circle cx={30 + i * 67} cy={[90, 38, 70, 20, 28][i]} r="5" fill="currentColor" />{T(30 + i * 67, 110, t, 'middle', 11)}</g>
        ))}
      </svg>
    ),
  },
  lifecycle: {
    caption: 'Sales over a product’s life: introduction, growth, maturity, decline.',
    el: (
      <svg viewBox="0 0 320 170" role="img" aria-label="Product life cycle curve">
        <path d="M30 15 V140 H300" {...S} />
        <path d="M35 135 C80 133 100 120 130 80 S190 30 220 35 S270 90 295 125" {...A} />
        {[[60, 'Introduction'], [125, 'Growth'], [200, 'Maturity'], [268, 'Decline']].map(([x, t]) => T(x as number, 158, t as string, 'middle', 11))}
        {T(300, 152, 'time', 'end', 11)}{T(26, 12, 'sales', 'end', 11)}
      </svg>
    ),
  },
  divider: {
    caption: 'Two resistors in series share the same current; the voltage splits in proportion to resistance.',
    el: (
      <svg viewBox="0 0 320 170" role="img" aria-label="Voltage divider">
        <path d="M60 40 H122 M198 40 H260 V68 M260 122 V150 H60 V82 M60 40 V68" {...S} />
        <path d="M44 68 H76 M52 82 H68" {...S} />
        {T(36, 80, '9 V', 'end', 12)}
        <rect x="122" y="24" width="76" height="32" rx="5" {...S} />
        {T(160, 45, '1 kΩ', 'middle', 12)}
        <rect x="244" y="68" width="32" height="54" rx="5" {...S} />
        {T(288, 100, '2 kΩ', 'start', 12)}
        {T(160, 166, 'same current through both', 'middle', 11)}
      </svg>
    ),
  },
  vectorfield: {
    caption: 'Left: arrows spreading from a source (divergence). Right: arrows circling a point (curl).',
    el: (
      <svg viewBox="0 0 330 150" role="img" aria-label="A diverging field and a rotating field">
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--sc, var(--accent))" />
          </marker>
        </defs>
        {[-1, 0, 1].flatMap(i => [-1, 0, 1].map(j => ({ i, j }))).filter(p => p.i || p.j).map(({ i, j }, k) => (
          <path key={k} d={`M${75 + i * 24} ${75 + j * 24} l${i * 16} ${j * 16}`} {...A} strokeWidth="2.5" markerEnd="url(#ah)" />
        ))}
        <circle cx="75" cy="75" r="4" fill="currentColor" />
        {[-1, 0, 1].flatMap(i => [-1, 0, 1].map(j => ({ i, j }))).filter(p => p.i || p.j).map(({ i, j }, k) => (
          <path key={k} d={`M${255 + i * 24} ${75 + j * 24} l${-j * 18} ${i * 18}`} {...A} strokeWidth="2.5" markerEnd="url(#ah)" />
        ))}
        <circle cx="255" cy="75" r="4" fill="currentColor" />
        {T(75, 142, 'divergence', 'middle', 12)}{T(255, 142, 'curl', 'middle', 12)}
      </svg>
    ),
  },
  handshake: {
    caption: 'The TCP three-way handshake opens a reliable connection.',
    el: (
      <svg viewBox="0 0 320 170" role="img" aria-label="Client and server exchange SYN, SYN-ACK, ACK">
        <path d="M60 20 V160 M260 20 V160" {...S} />
        {T(60, 14, 'client', 'middle', 12)}{T(260, 14, 'server', 'middle', 12)}
        <path d="M60 45 L255 70 M250 65 l6 5 -7 3" {...A} />{T(160, 52, 'SYN', 'middle', 12)}
        <path d="M260 90 L65 115 M70 110 l-6 5 7 3" {...A} />{T(160, 98, 'SYN-ACK', 'middle', 12)}
        <path d="M60 135 L255 155 M250 150 l6 5 -7 3" {...A} />{T(160, 140, 'ACK', 'middle', 12)}
      </svg>
    ),
  },
}
