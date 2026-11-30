import type { ReactNode } from 'react'
import { DIAGRAMS } from './learn/diagrams'
import { renderDiagram } from './FigureKit'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const NS = { stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const NA = { stroke: 'var(--sc, var(--accent))', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const A = { fill: 'none', stroke: 'var(--sc, var(--accent))', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
/** Text label; sizes below 11.2 are raised so figures stay readable when scaled down on a phone. `halo` paints a panel-coloured outline so the label stays clear of fills and lines. */
const T = (x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'middle', size = 13, halo = false) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={Math.max(size, 11.2)} fill="currentColor" stroke={halo ? 'var(--panel)' : 'none'} strokeWidth={halo ? 3 : undefined} strokeLinejoin="round" paintOrder={halo ? 'stroke' : undefined}>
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
        {[[60, 'Introduction'], [125, 'Growth'], [200, 'Maturity'], [268, 'Decline']].map(([x, t]) => <g key={t as string}>{T(x as number, 158, t as string, 'middle', 11)}</g>)}
        {T(26, 12, 'sales', 'end', 11)}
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
  'phys-statics': {
    caption: 'Statics: a beam in equilibrium. The upward reactions at the supports must balance the downward load (forces sum to zero), and their turning effects about any point must cancel too (moments sum to zero).',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="A beam resting on two supports carrying a load in the middle, with upward reaction forces">
        <rect x="40" y="86" width="240" height="14" rx="3" fill="var(--sc, var(--accent))" fillOpacity="0.3" {...NS} />
        <polygon points="60,100 46,126 74,126" fill="var(--panel)" {...NS} /><polygon points="260,100 246,126 274,126" fill="var(--panel)" {...NS} />
        <path d="M160 30 V82" {...NA} /><path d="M160 82 l-5 -9 m5 9 l5 -9" {...NA} />
        <path d="M60 170 V132" {...NS} /><path d="M60 132 l-5 9 m5 -9 l5 9" {...NS} />
        <path d="M260 170 V132" {...NS} /><path d="M260 132 l-5 9 m5 -9 l5 9" {...NS} />
        {T(172, 44, 'load W', 'start', 12)}{T(72, 160, 'reaction R₁', 'start', 11)}{T(248, 160, 'reaction R₂', 'end', 11)}
        {T(160, 184, 'R₁ + R₂ = W; moments about any point sum to 0', 'middle', 11)}
      </svg>
    ),
  },
  'math-vectors': {
    caption: 'Two vectors from the same origin. The dot product measures how much they point the same way: |a||b|cos θ, the length of b’s shadow along a times |a|.',
    el: (
      <svg viewBox="0 0 320 180" role="img" aria-label="Vectors a and b with the angle between them and the projection of b onto a">
        <path d="M50 150 L200 110" {...A} />
        <path d="M50 150 L120 50" {...S} />
        <path d="M120 50 L140.3 125.9" {...S} strokeDasharray="4 4" opacity="0.7" />
        <path d="M200 110 l-10 -1 m10 1 l-7 7" {...A} />
        <path d="M120 50 l-2 10 m2 -10 l8 7" {...S} />
        <path d="M82 141 A34 34 0 0 1 80 129" {...S} strokeWidth={1.6} />
        {T(210, 106, 'a', 'start', 14)}{T(112, 46, 'b', 'end', 14)}{T(92, 133, 'θ', 'start', 13)}
        {T(150, 150, 'shadow of b on a', 'start', 11)}
        {T(160, 172, 'a · b = |a||b|cos θ', 'middle', 12)}
      </svg>
    ),
  },
  'math-eigen': {
    caption: 'A matrix turns the unit circle into an ellipse. Its eigenvectors are the two directions that are only stretched, never turned; the eigenvalues say by how much.',
    el: (() => {
      // axis tips with open arrowheads, one pair per eigen-direction
      const tip = (px: number, py: number, ux: number, uy: number) => `M${px - 10 * ux - 5 * uy} ${py - 10 * uy + 5 * ux} L${px} ${py} L${px - 10 * ux + 5 * uy} ${py - 10 * uy - 5 * ux}`
      const ua = [0.882, -0.47], ub = [0.378, -0.926]
      const A1 = [250, 47], A2 = [70, 143], B1 = [183, 37], B2 = [137, 153]
      return (
        <svg viewBox="0 0 320 196" role="img" aria-label="A circle stretched into an ellipse along two eigenvector directions">
          <circle cx="160" cy="95" r="36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
          <ellipse cx="160" cy="95" rx="96" ry="34" transform="rotate(-28 160 95)" fill="var(--sc, var(--accent))" fillOpacity="0.16" {...NA} />
          <path d={`M${A2[0]} ${A2[1]} L${A1[0]} ${A1[1]}`} {...S} strokeWidth={1.6} />
          <path d={`M${B2[0]} ${B2[1]} L${B1[0]} ${B1[1]}`} {...S} strokeWidth={1.6} />
          <path d={`${tip(A1[0], A1[1], ua[0], ua[1])} ${tip(A2[0], A2[1], -ua[0], -ua[1])} ${tip(B1[0], B1[1], ub[0], ub[1])} ${tip(B2[0], B2[1], -ub[0], -ub[1])}`} {...S} strokeWidth={1.6} />
          {T(252, 30, 'big stretch', 'start', 11.5, true)}{T(252, 44, '(large λ)', 'start', 11.5, true)}
          {T(148, 176, 'small stretch', 'start', 11.5, true)}{T(148, 190, '(small λ)', 'start', 11.5, true)}
          <path d="M72 58 L132 70" {...S} strokeWidth={1.2} opacity="0.7" />{T(12, 52, 'unit circle', 'start', 11.5)}
          <path d="M268 112 L226 100" {...S} strokeWidth={1.2} opacity="0.7" />{T(270, 122, 'ellipse', 'start', 11.5)}
        </svg>
      )
    })(),
  },
  'phys-mechanics': {
    caption: 'A free-body diagram of a block on a slope: weight pulls straight down, the surface pushes back at right angles (normal force), and friction opposes sliding along the slope.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="Block on an incline with weight, normal force and friction arrows">
        <polygon points="30,170 290,170 290,66" fill="var(--sc, var(--accent))" fillOpacity="0.14" {...NS} />
        <g transform="rotate(-21.8 168 110)"><rect x="148" y="84" width="40" height="26" rx="3" fill="var(--panel)" {...NS} /></g>
        <path d="M163 96 V156" {...A} /><path d="M163 156 l-5 -9 m5 9 l5 -9" {...A} />
        <path d="M163 96 L146 52" {...A} /><path d="M146 52 l1 10 m-1 -10 l-8 6" {...A} />
        <path d="M163 96 L200 80" {...A} /><path d="M200 80 l-10 0 m10 0 l-6 8" {...A} />
        <path d="M68 170 A38 38 0 0 0 65.3 156" {...S} strokeWidth={1.6} />
        {T(172, 154, 'weight mg', 'start', 11.5, true)}{T(138, 48, 'normal N', 'end', 11.5, true)}{T(204, 78, 'friction', 'start', 11.5, true)}
        {T(74, 163, 'θ', 'start', 14)}
      </svg>
    ),
  },
  'phys-waves': {
    caption: 'Anatomy of a wave: amplitude is the height of a crest above the middle, wavelength is the distance between crests, and speed = frequency × wavelength.',
    el: (() => {
      const pts = Array.from({ length: 57 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 5} ${100 - 42 * Math.cos((2 * Math.PI * (20 + i * 5 - 60)) / 120)}`).join(' ')
      return (
        <svg viewBox="0 0 320 190" role="img" aria-label="A sine wave with amplitude and wavelength marked">
          <path d="M14 100 H306" {...S} strokeWidth={1.4} strokeDasharray="3 5" opacity="0.6" />
          <path d={pts} {...A} />
          <path d="M60 100 V58" {...S} strokeWidth={1.8} /><path d="M60 58 l-4 7 m4 -7 l4 7 M60 100 l-4 -7 m4 7 l4 -7" {...S} strokeWidth={1.8} />
          <path d="M60 26 H180" {...S} strokeWidth={1.8} /><path d="M60 26 l7 -4 m-7 4 l7 4 M180 26 l-7 -4 m7 4 l-7 4" {...S} strokeWidth={1.8} />
          {T(68, 48, 'amplitude', 'start', 11)}{T(120, 16, 'wavelength λ', 'middle', 12)}
          {T(160, 176, 'speed = frequency × wavelength', 'middle', 12)}
        </svg>
      )
    })(),
  },
  'phys-thermo': {
    caption: 'A heat engine takes heat from a hot reservoir, turns part of it into work, and must dump the rest into a cold reservoir. That waste is why no engine is 100% efficient.',
    el: (
      <svg viewBox="0 0 320 200" role="img" aria-label="Heat flows from a hot reservoir through an engine, producing work and waste heat to a cold reservoir">
        <rect x="80" y="8" width="160" height="34" rx="10" fill="var(--sc, var(--accent))" fillOpacity="0.28" {...NS} />
        <rect x="80" y="158" width="160" height="34" rx="10" fill="currentColor" fillOpacity="0.1" {...NS} />
        <circle cx="160" cy="100" r="30" fill="var(--panel)" {...NS} />
        <path d="M160 42 V68" {...A} /><path d="M160 68 l-5 -8 m5 8 l5 -8" {...A} />
        <path d="M160 130 V156" {...S} /><path d="M160 156 l-5 -8 m5 8 l5 -8" {...S} />
        <path d="M190 100 H262" {...A} /><path d="M262 100 l-8 -5 m8 5 l-8 5" {...A} />
        {T(160, 30, 'Hot reservoir (T hot)', 'middle', 12)}{T(160, 180, 'Cold reservoir (T cold)', 'middle', 12)}
        {T(160, 104, 'Engine', 'middle', 12)}{T(170, 60, 'heat in', 'start', 11)}{T(170, 148, 'waste heat', 'start', 11)}{T(226, 90, 'work', 'middle', 12)}
      </svg>
    ),
  },
  'phys-fluids-heat': {
    caption: 'Bernoulli: where a pipe narrows the fluid speeds up and its pressure drops. The same flow squeezes through the narrow part, so it must move faster.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="A pipe that narrows in the middle, with longer arrows in the narrow section">
        <path d="M20 54 H100 L140 80 H180 L220 54 H300 M300 146 H220 L180 120 H140 L100 146 H20" fill="none" {...NA} />
        <g {...S} strokeWidth={2}>
          <path d="M34 100 H78" /><path d="M78 100 l-6 -4 m6 4 l-6 4" />
          <path d="M126 100 H196" /><path d="M196 100 l-7 -4 m7 4 l-7 4" />
          <path d="M242 100 H286" /><path d="M286 100 l-6 -4 m6 4 l-6 4" />
        </g>
        {T(60, 38, 'slow, higher pressure', 'middle', 11)}{T(160, 164, 'fast, lower pressure', 'middle', 11)}{T(262, 38, 'slow again', 'middle', 11)}
      </svg>
    ),
  },
  'phys-quantum': {
    caption: 'Atoms have only certain allowed energy levels. An electron dropping from one level to a lower one releases exactly the difference as a single photon: that is why each element has its own spectral fingerprint.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="Energy levels of hydrogen with photons emitted as electrons drop between levels">
        {[[150, 'n = 1'], [60, 'n = 2'], [43, 'n = 3, 4, …'], [37, '']].map(([y, l]) => (
          <g key={String(y)}><path d={`M90 ${y} H230`} {...S} />{l ? T(84, (y as number) + 4, l as string, 'end', 11) : null}</g>
        ))}
        <path d="M120 60 V148" {...A} /><path d="M120 148 l-5 -8 m5 8 l5 -8" {...A} />
        <path d="M190 43 V58" {...S} /><path d="M190 58 l-4 -6 m4 6 l4 -6" {...S} />
        {T(126, 112, 'ultraviolet photon', 'start', 11)}{T(196, 29, 'visible red photon', 'start', 11)}
        {T(18, 100, 'energy ↑', 'start', 11)}{T(160, 180, 'E = hf for each photon', 'middle', 12)}
      </svg>
    ),
  },
  'chem-atoms': {
    caption: 'The periodic table is organized by electron configuration: s-block, d-block and p-block columns, with metals on the left and noble gases at the far right. Atoms get smaller across a period and larger down a group.',
    el: (() => {
      const cells: ReactNode[] = []
      const cw = 14, ch = 14, x0 = 24, y0 = 18
      for (let r = 0; r < 7; r++)
        for (let c = 0; c < 18; c++) {
          let kind = ''
          if (r === 0) kind = c === 0 ? 's' : c === 17 ? 'p' : ''
          else if (r === 1 || r === 2) kind = c < 2 ? 's' : c >= 12 ? 'p' : ''
          else kind = c < 2 ? 's' : c < 12 ? 'd' : 'p'
          if (!kind) continue
          cells.push(<rect key={`${r}-${c}`} x={x0 + c * (cw + 1)} y={y0 + r * (ch + 1)} width={cw} height={ch} rx={2.5} fill="var(--sc, var(--accent))" fillOpacity={kind === 's' ? 0.65 : kind === 'd' ? 0.35 : 0.15} stroke={c === 17 ? 'currentColor' : 'none'} strokeWidth={1.2} />)
        }
      return (
        <svg viewBox="0 0 320 175" role="img" aria-label="Schematic periodic table with s, d and p blocks">
          {cells}
          {T(160, 12, 'groups 1 → 18', 'middle', 10)}
          {T(x0 + 14, 138, 's-block', 'middle', 10.5)}{T(x0 + 118, 138, 'd-block', 'middle', 10.5)}{T(x0 + 226, 138, 'p-block', 'middle', 10.5)}
          {T(24, 156, 'atoms get smaller across a row →', 'start', 11)}{T(24, 170, 'and larger down a column', 'start', 11)}
        </svg>
      )
    })(),
  },
  'bio-genetics': {
    caption: 'A Punnett square for two heterozygous parents (Aa × Aa): each parent passes one allele, giving a 3 : 1 ratio of dominant to recessive appearance.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="Punnett square of Aa crossed with Aa">
        {[[0, 0, 'AA'], [1, 0, 'Aa'], [0, 1, 'Aa'], [1, 1, 'aa']].map(([c, r, l]) => (
          <g key={`${c}${r}`}>
            <rect x={110 + (c as number) * 62} y={46 + (r as number) * 56} width={58} height={52} rx={8} fill="var(--sc, var(--accent))" fillOpacity={l === 'aa' ? 0.12 : 0.3} {...NS} />
            {T(139 + (c as number) * 62, 78 + (r as number) * 56, l as string, 'middle', 17)}
          </g>
        ))}
        {T(139, 38, 'A', 'middle', 15)}{T(201, 38, 'a', 'middle', 15)}{T(96, 78, 'A', 'end', 15)}{T(96, 134, 'a', 'end', 15)}
        {T(160, 16, 'Parent 1 (Aa) →', 'middle', 11)}{T(18, 22, 'Parent 2 (Aa) ↓', 'start', 11)}
        {T(160, 178, '3 show the dominant trait : 1 shows the recessive', 'middle', 11)}
      </svg>
    ),
  },
  'cs-c-strings': {
    caption: 'A C string is a char array ending in a hidden zero byte. strlen counts the characters before it; sizeof counts the whole array, terminator included.',
    el: (
      <svg viewBox="0 0 320 170" role="img" aria-label="The array h e l l o followed by a null terminator">
        {['h', 'e', 'l', 'l', 'o', '\\0'].map((ch, i) => (
          <g key={i}>
            <rect x={30 + i * 43} y={60} width={41} height={44} rx={7} fill="var(--sc, var(--accent))" fillOpacity={i === 5 ? 0.38 : 0.12} {...NS} />
            {T(50.5 + i * 43, 88, ch, 'middle', 17)}{T(50.5 + i * 43, 120, String(i), 'middle', 11)}
          </g>
        ))}
        <path d="M32 50 V44 H243 V50" {...S} strokeWidth={1.6} />{T(137, 36, 'strlen = 5', 'middle', 12)}
        <path d="M32 132 V138 H286 V132" {...S} strokeWidth={1.6} />{T(159, 156, 'sizeof = 6', 'middle', 12)}
      </svg>
    ),
  },
  'cs-pointers': {
    caption: 'A pointer is a variable whose value is another variable’s address. Dereferencing (*p) follows the arrow to the value stored there.',
    el: (
      <svg viewBox="0 0 320 170" role="img" aria-label="Pointer p holds the address of integer x, which holds 42">
        <rect x="190" y="50" width="100" height="56" rx="10" fill="var(--sc, var(--accent))" fillOpacity="0.16" {...NS} />
        {T(240, 74, 'int x', 'middle', 12)}{T(240, 96, '42', 'middle', 18)}{T(240, 44, 'address 0x1000', 'middle', 10.5)}
        <rect x="30" y="50" width="100" height="56" rx="10" fill="var(--panel)" {...NS} />
        {T(80, 74, 'int *p', 'middle', 12)}{T(80, 96, '0x1000', 'middle', 15)}{T(80, 44, 'address 0x1008', 'middle', 10.5)}
        <path d="M132 78 H186" {...A} /><path d="M186 78 l-8 -5 m8 5 l-8 5" {...A} />
        {T(160, 140, '*p means “the value at that address” = 42', 'middle', 12)}{T(160, 158, '&x means “the address of x” = 0x1000', 'middle', 12)}
      </svg>
    ),
  },
  'mat-defects': {
    caption: 'Real crystals are never perfect: atoms go missing (vacancy), squeeze in between sites (interstitial) or are swapped for a different element (substitutional). Dislocations and grain boundaries are the larger-scale versions.',
    el: (() => {
      const dots: ReactNode[] = []
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 9; c++) {
          const x = 50 + c * 27, y = 30 + r * 27
          if (r === 1 && c === 2) { dots.push(<circle key="v" cx={x} cy={y} r={9} fill="none" stroke="currentColor" strokeDasharray="3 3" />); continue }
          if (r === 3 && c === 6) { dots.push(<circle key="s" cx={x} cy={y} r={7} fill="currentColor" opacity={0.85} />); continue }
          dots.push(<circle key={`${r}${c}`} cx={x} cy={y} r={9} fill="var(--sc, var(--accent))" fillOpacity={0.55} />)
        }
      return (
        <svg viewBox="0 0 320 190" role="img" aria-label="A grid of atoms with a vacancy, an interstitial atom and a substitutional atom">
          {dots}
          <circle cx={150} cy={57} r={4.5} fill="currentColor" />
          {T(24, 168, 'dashed: vacancy', 'start', 11.2)}{T(24, 184, 'small dot: interstitial', 'start', 11.2)}{T(176, 168, 'dark: substitutional', 'start', 11.2)}
        </svg>
      )
    })(),
  },
  'mat-semiconductors': {
    caption: 'Band gaps explain conductors, semiconductors and insulators. Electrons conduct only if they can reach the empty conduction band, which takes no energy in a metal, a little in silicon and a lot in an insulator.',
    el: (
      <svg viewBox="0 0 320 190" role="img" aria-label="Band diagrams for a metal, a semiconductor and an insulator">
        {[{ x: 20, name: 'Metal', c: [40, 84], v: [66, 110], gap: '' }, { x: 118, name: 'Semiconductor', c: [24, 54], v: [84, 114], gap: 'small gap' }, { x: 216, name: 'Insulator', c: [12, 42], v: [112, 142], gap: 'large gap' }].map(b => (
          <g key={b.name}>
            <rect x={b.x} y={b.c[0]} width={84} height={b.c[1] - b.c[0]} rx={5} fill="var(--sc, var(--accent))" fillOpacity={0.12} {...NS} strokeWidth={1.6} />
            <rect x={b.x} y={b.v[0]} width={84} height={b.v[1] - b.v[0]} rx={5} fill="var(--sc, var(--accent))" fillOpacity={0.5} {...NS} strokeWidth={1.6} />
            {b.gap && T(b.x + 42, (b.c[1] + b.v[0]) / 2 + 4, b.gap, 'middle', 10.5)}
            {T(b.x + 42, 168, b.name, 'middle', 12)}
          </g>
        ))}
        {T(62, 28, 'conduction', 'middle', 11.2)}{T(62, 142, 'valence', 'middle', 11.2)}
        {T(160, 186, 'conduction needs the upper band', 'middle', 11.2)}
      </svg>
    ),
  },
}

// Template diagrams (src/learn/diagrams.ts) join the registry under their lesson ids.
for (const [id, d] of Object.entries(DIAGRAMS)) FIGURES[id] = { caption: d.caption, el: renderDiagram(d) }
