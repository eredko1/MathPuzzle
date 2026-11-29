export type Subject = 'math' | 'english' | 'physics' | 'chem' | 'bio' | 'cs' | 'econ' | 'gov' | 'history' | 'humanities' | 'materials' | 'world' | 'pm' | 'org' | 'arch' | 'strategy'
export type Level = 1 | 2 | 3
/** Shape of a question: plain recall, a situation to interpret, group membership, or ordering. */
export type Kind = 'recall' | 'scenario' | 'group' | 'sequence'

export const SUBJECTS: Subject[] = ['math', 'english', 'physics', 'chem', 'bio', 'cs', 'materials', 'econ', 'gov', 'history', 'humanities', 'world', 'pm', 'org', 'arch', 'strategy']
export const LEVELS: Level[] = [1, 2, 3]

export const SUBJECT_INFO: Record<Subject, { name: string; short: string; emoji: string; color: string; blurb: string }> = {
  math: { name: 'Math', short: 'Math', emoji: '∑', color: '#2f6fe4', blurb: 'SAT to Calc 4, linear algebra, DEs' },
  english: { name: 'English', short: 'English', emoji: 'Aa', color: '#a855f7', blurb: 'SAT reading, writing, vocab' },
  physics: { name: 'Physics & Engineering', short: 'Physics', emoji: '⚛', color: '#e8590c', blurb: 'Mechanics to statics, circuits, modern' },
  chem: { name: 'Chemistry', short: 'Chem', emoji: '⚗', color: '#0ca678', blurb: 'Gen chem to physical & organic' },
  bio: { name: 'Biology', short: 'Bio', emoji: '🧬', color: '#37b24d', blurb: 'AP bio to genetics & physiology' },
  cs: { name: 'Computer Science', short: 'CS', emoji: '</>', color: '#0b7285', blurb: 'AP CS A, CS Principles, algorithms' },
  materials: { name: 'Materials Science', short: 'Materials', emoji: '⬡', color: '#5c7cfa', blurb: 'Lattices, defects, properties, phase diagrams' },
  econ: { name: 'Economics', short: 'Econ', emoji: '$', color: '#f59f00', blurb: 'Microeconomics, macroeconomics, trade' },
  gov: { name: 'Government & Politics', short: 'Gov', emoji: '⚖', color: '#c92a2a', blurb: 'US government and systems around the world' },
  history: { name: 'History', short: 'History', emoji: '⌛', color: '#8c6d46', blurb: 'US and world history, ancient to modern' },
  humanities: { name: 'Classics & Humanities', short: 'Classics', emoji: 'Ω', color: '#e64980', blurb: 'Great books, philosophy, religion, art' },
  pm: { name: 'Product & Marketing', short: 'Product', emoji: '◎', color: '#d9480f', blurb: 'Discovery, positioning, pricing, metrics, go-to-market' },
  org: { name: 'Organizations & Teams', short: 'Teams', emoji: '⚇', color: '#7048e8', blurb: 'Team dynamics, leadership, decisions, negotiation' },
  arch: { name: 'Systems & Architecture', short: 'Systems', emoji: '⌘', color: '#1c7ed6', blurb: 'Enterprise architecture, APIs, data, security, IoT and edge' },
  strategy: { name: 'Strategy & Finance', short: 'Strategy', emoji: '♞', color: '#2b8a3e', blurb: 'Competitive strategy, business models, accounting and valuation ideas' },
  world: { name: 'World Cultures & Geography', short: 'World', emoji: '🌍', color: '#15aabf', blurb: 'Places, peoples, languages, how cultures differ' },
}

export const LEVEL_NAMES: Record<Level, string> = { 1: 'Easy', 2: 'Medium', 3: 'Hard' }

export interface Question {
  /** Stable id: regenerate the exact question from it. */
  id: string
  subject: Subject
  topic: string
  level: Level
  /** Text with $inline math$, `code`, and ```fenced``` blocks. */
  prompt: string
  choices: string[]
  answer: number
  /** Hint 1: a nudge. (Hint 2 is a 50/50 eliminator computed by the UI.) */
  hint: string
  explanation: string
  /** The underlying idea, shared by every phrasing of it (used to keep days fresh). */
  concept: string
  kind: Kind
  /** Why each wrong option fails, keyed by the option text (drives the “Teach me” panel). */
  notes?: Record<string, string>
  /** Dev-only cross-check: [closed form, independent numeric estimate]. */
  check?: [number, number]
}

/** Hand-written bank entry. First choice `a` is correct; the UI shuffles. */
export interface BankItem {
  t: string
  l: Level
  q: string
  a: string
  w: [string, string, string]
  h: string
  e: string
}

export type Rng = () => number

export interface Spec {
  topic: string
  prompt: string
  correct: string
  /** Candidate wrong answers (any number); the first 3 distinct ones are used. */
  wrong: string[]
  hint: string
  explanation: string
  check?: [number, number]
  concept?: string
  kind?: Kind
  notes?: Record<string, string>
}

/** A parameterised question template: produces a fresh Spec from random numbers. */
export interface Gen {
  level: Level
  kind?: Kind
  topic: string
  make: (rng: Rng) => Spec
}
