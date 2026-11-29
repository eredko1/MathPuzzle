import type { ReactNode } from 'react'
import type { Subject } from './quiz'

/** The app mark: a rising line ending in a spark, on a deep blue-to-green tile. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d4ed8" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="12" fill="url(#logo-g)" />
      <path d="M11 33l8-9 6 5 11-14" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="37" cy="13" r="4" fill="#fcd34d" />
    </svg>
  )
}

// One consistent stroke-icon family for every subject (24×24, currentColor).
const SUBJECT_PATHS: Record<Subject, ReactNode> = {
  math: <path d="M18 5H7l6 7-6 7h11" />,
  english: (
    <>
      <path d="M4 19L9 5l5 14M6 14h6" />
      <path d="M16 11c1-1.3 4.2-1.5 4.2 1.2V19M20.2 16.2c-3.2-.4-4.7.7-4.7 1.9 0 2.4 4.7 1.6 4.7-1.9z" />
    </>
  ),
  physics: (
    <>
      <circle cx="12" cy="12" r="1.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </>
  ),
  chem: (
    <>
      <path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.8-2.5L14 9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  bio: (
    <>
      <path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6" />
      <path d="M8.5 7h7M8.5 17h7M10 12h4" />
    </>
  ),
  cs: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  materials: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </>
  ),
  econ: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V9M16 16v-7M7 8l4-3 3 2 5-4" />
    </>
  ),
  gov: (
    <>
      <path d="M3 9l9-5 9 5M5 9v1h14V9M6 12v6M10 12v6M14 12v6M18 12v6M4 20h16" />
    </>
  ),
  history: <path d="M6 3h12M6 21h12M7 3c0 5 3 6 5 9-2 3-5 4-5 9M17 3c0 5-3 6-5 9 2 3 5 4 5 9" />,
  humanities: (
    <>
      <path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M5 17a3 3 0 0 1 3-3h10M9 8h5M9 11h4" />
    </>
  ),
  world: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  pm: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.3" />
    </>
  ),
  org: (
    <>
      <circle cx="12" cy="6" r="2.6" />
      <circle cx="5.5" cy="17" r="2.6" />
      <circle cx="18.5" cy="17" r="2.6" />
      <path d="M12 8.6v3.4M12 12l-5 3M12 12l5 3" />
    </>
  ),
  arch: (
    <>
      <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
      <path d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" />
    </>
  ),
  strategy: (
    <>
      <path d="M5 21V4M5 4h13l-3 4.5 3 4.5H5" />
    </>
  ),
}

export function SubjectIcon({ subject, className }: { subject: Subject; className?: string }) {
  return (
    <svg className={`sicon ${className ?? ''}`} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SUBJECT_PATHS[subject]}
    </svg>
  )
}

/** Circular progress (e.g. 3 of 6 questions today). */
export function Ring({ value, total, size = 64, label, center }: { value: number; total: number; size?: number; label?: string; center?: ReactNode }) {
  const r = (size - 8) / 2
  const c = 2 * Math.PI * r
  const frac = total ? Math.min(1, value / total) : 0
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={label ?? `${value} of ${total}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" fill="none" strokeWidth="6" />
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-bar" fill="none" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      {center ? (
        <span className="ring-center">{center}</span>
      ) : (
        <span className="ring-num">
          {value}
          <small>/{total}</small>
        </span>
      )}
    </div>
  )
}
