import type { Difficulty, Puzzle } from './engine/puzzle'
import { SUBJECTS, type Level, type Subject } from './quiz/types'
import type { TestItem } from './quiz/test'

// localStorage can be unavailable (private mode, blocked storage) — never let that break the game.
function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

export interface Settings {
  showTimer: boolean
  showMistakes: boolean
  theme: 'auto' | 'light' | 'dark'
  largeNumbers: boolean
  vibrate: boolean
}
const DEFAULT_SETTINGS: Settings = { showTimer: true, showMistakes: true, theme: 'auto', largeNumbers: false, vibrate: true }
export const loadSettings = () => read('mc.settings', DEFAULT_SETTINGS)
/** The day this device first opened the app: the start of its question rotation. */
export function loadStart(): string {
  try {
    const s = localStorage.getItem('mc.start')
    if (s && /^\d{4}-\d{2}-\d{2}$/.test(s)) return s
    const t = todayString()
    localStorage.setItem('mc.start', t)
    return t
  } catch {
    return todayString()
  }
}
export const saveSettings = (s: Settings) => write('mc.settings', s)

export interface Result {
  stars: number
  bestMs: number
}
export interface Progress {
  /** Next unplayed level per difficulty (1-based). */
  next: Record<Difficulty, number>
  levels: Record<string, Result>
  daily: Record<string, Result>
  streak: { count: number; lastDate: string }
  /** Difficulty of the last level opened, for the Continue button. */
  lastDiff?: Difficulty
}
const DEFAULT_PROGRESS: Progress = {
  next: { easy: 1, medium: 1, hard: 1 },
  levels: {},
  daily: {},
  streak: { count: 0, lastDate: '' },
}
export const loadProgress = () => read('mc.progress', DEFAULT_PROGRESS)
export const saveProgress = (p: Progress) => write('mc.progress', p)

export interface SavedGame {
  puzzle: Puzzle
  label: string
  /** Per slot (same order as puzzle.slots): tile id placed there, or null. */
  placed: (number | null)[]
  bankOrder: number[]
  hints: number
  elapsedMs: number
  updated: number
}

// In-progress games, keyed by puzzle key, so switching between a level and the
// daily puzzle never loses work. Only the most recent few are kept.
export function loadGames(): Record<string, SavedGame> {
  return read<Record<string, SavedGame>>('mc.games', {})
}
export function saveGameFor(key: string, g: SavedGame | null) {
  const games = loadGames()
  if (g) games[key] = g
  else delete games[key]
  const keep = Object.entries(games)
    .sort((a, b) => b[1].updated - a[1].updated)
    .slice(0, 8)
  write('mc.games', Object.fromEntries(keep))
}
export function latestGame(isSolved: (key: string) => boolean): [string, SavedGame] | null {
  const entries = Object.entries(loadGames())
    .filter(([key]) => !isSolved(key))
    .sort((a, b) => b[1].updated - a[1].updated)
  return entries[0] ?? null
}

export function todayString(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function formatTime(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

// ---------- Quiz ----------

export interface QuizResult {
  /** 0–3 points: 3 = first try, no hints. */
  points: number
  tries: number
  hints: number
  solved: boolean
  topic: string
  level: Level
}
export interface TopicStat {
  seen: number
  points: number
}
export interface QuizProgress {
  /** date → subject → result for the daily set. */
  daily: Record<string, Partial<Record<Subject, QuizResult>>>
  streak: { count: number; lastDate: string }
  /** "subject|topic" → running totals, drives weak-spot practice. */
  topics: Record<string, TopicStat>
  answered: number
  totalPoints: number
}
const DEFAULT_QUIZ: QuizProgress = { daily: {}, streak: { count: 0, lastDate: '' }, topics: {}, answered: 0, totalPoints: 0 }
export const loadQuiz = () => read('mc.quiz', DEFAULT_QUIZ)
export const saveQuiz = (q: QuizProgress) => write('mc.quiz', q)

export type Mode = 'puzzles' | 'quiz' | 'learn' | 'you'
export const loadMode = (): Mode => {
  try {
    const m = localStorage.getItem('mc.mode')
    return m === 'quiz' || m === 'learn' || m === 'puzzles' ? m : 'quiz'
  } catch {
    return 'puzzles'
  }
}
export const saveMode = (m: Mode) => {
  try {
    localStorage.setItem('mc.mode', m)
  } catch {
    /* ignore */
  }
}

// ---------- Test mode (SAT practice) ----------

export interface TestRecord {
  t: number
  kind: 'sat'
  n: number
  total: number
  rw: number
  math: number
  percentile: number
  correct: number
  timed: boolean
  seconds: number
}
export const loadTests = (): TestRecord[] => {
  try {
    const v = JSON.parse(localStorage.getItem('mc.tests') ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
export const saveTests = (r: TestRecord[]) => write('mc.tests', r.slice(-40))

/** An unfinished test, so closing the app doesn't lose it. */
export interface TestInProgress {
  kind: 'sat'
  n: number
  timed: boolean
  items: TestItem[]
  answers: (number | null)[]
  flagged: boolean[]
  index: number
  elapsed: number
}
export const loadTestCurrent = (): TestInProgress | null => {
  try {
    const v = JSON.parse(localStorage.getItem('mc.test.current') ?? 'null')
    return v && Array.isArray(v.items) && v.items.length ? v : null
  } catch {
    return null
  }
}
export const saveTestCurrent = (t: TestInProgress | null) => {
  try {
    if (t) localStorage.setItem('mc.test.current', JSON.stringify(t))
    else localStorage.removeItem('mc.test.current')
  } catch {
    /* ignore */
  }
}

// ---------- Profile (what the daily set is made of) ----------

export interface Profile {
  /** Subjects you want in your daily mix. */
  subjects: Subject[]
  /** How many subjects per day (≈ 40 seconds each). */
  size: number
  /** Skip the Easy tier in the daily set (smart-adult mode). */
  minLevel: 1 | 2
}
export interface Preset {
  id: string
  name: string
  blurb: string
  subjects: Subject[]
  minLevel: 1 | 2
}
export const PRESETS: Preset[] = [
  { id: 'leader', name: 'Product & engineering leader', blurb: 'Engineering depth plus product, teams, strategy and the wider world', minLevel: 2, subjects: ['math', 'physics', 'materials', 'cs', 'arch', 'pm', 'org', 'strategy', 'econ', 'gov', 'history', 'world'] },
  { id: 'engineer', name: 'Engineering refresher', blurb: 'Math, physics, chemistry, materials, computing and systems', minLevel: 2, subjects: ['math', 'physics', 'chem', 'materials', 'cs', 'arch', 'bio'] },
  { id: 'business', name: 'Business & strategy', blurb: 'Product, teams, strategy, economics, systems and global affairs', minLevel: 2, subjects: ['pm', 'org', 'strategy', 'econ', 'arch', 'gov', 'world'] },
  { id: 'ideas', name: 'World & ideas', blurb: 'History, classics, government, cultures and the economy', minLevel: 1, subjects: ['history', 'humanities', 'gov', 'world', 'econ', 'org'] },
  { id: 'all', name: 'Everything', blurb: 'All 16 subjects, every level', minLevel: 1, subjects: SUBJECTS },
]
export const DEFAULT_PROFILE: Profile = { subjects: PRESETS[0].subjects, size: 6, minLevel: 2 }
export const loadProfile = (): Profile => {
  const p = read<Profile>('mc.profile', DEFAULT_PROFILE)
  const subjects = (Array.isArray(p.subjects) ? p.subjects : SUBJECTS).filter(s => SUBJECTS.includes(s))
  return { subjects: subjects.length ? subjects : SUBJECTS, size: Math.min(12, Math.max(1, Number(p.size) || 6)), minLevel: p.minLevel === 2 ? 2 : p.minLevel === 1 ? 1 : DEFAULT_PROFILE.minLevel }
}
export const saveProfile = (p: Profile) => write('mc.profile', p)

// ---------- Learn mode ----------

export interface LearnProgress {
  /** lesson id → best quiz result */
  done: Record<string, { score: number; total: number; t: number }>
}
export const loadLearn = () => read<LearnProgress>('mc.learn', { done: {} })
export const saveLearn = (l: LearnProgress) => write('mc.learn', l)

// ---------- spaced repetition of missed questions
export interface SrsItem {
  due: string
  step: number
}
export type Srs = Record<string, SrsItem>
export const SRS_STEPS = [1, 3, 7, 21]
export const loadSrs = () => read<Srs>('mc.srs', {})
export const saveSrs = (s: Srs) => write('mc.srs', s)
const inDays = (n: number) => todayString(new Date(Date.now() + n * 86400000))
/** Update the schedule after an answer: misses return tomorrow; passes climb 1 → 3 → 7 → 21 days, then retire. */
export function srsAfter(srs: Srs, id: string, passed: boolean): Srs {
  const next = { ...srs }
  const cur = next[id]
  if (!passed) next[id] = { due: inDays(SRS_STEPS[0]), step: 0 }
  else if (cur) {
    if (cur.step + 1 >= SRS_STEPS.length) delete next[id]
    else next[id] = { due: inDays(SRS_STEPS[cur.step + 1]), step: cur.step + 1 }
  }
  return next
}
export const srsDue = (srs: Srs, today: string) =>
  Object.entries(srs)
    .filter(([, v]) => v.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : 1))
    .slice(0, 12)
    .map(([id]) => id)

// ---------- week strip (a gentle view of the last seven days)
export interface WeekDay {
  date: string
  label: string
  done: boolean
  today: boolean
}
export function weekStrip(progress: QuizProgress, today: string): WeekDay[] {
  const out: WeekDay[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(new Date(today + 'T12:00').getTime() - i * 86400000)
    const date = todayString(d)
    out.push({ date, label: d.toLocaleDateString(undefined, { weekday: 'narrow' }), done: Object.keys(progress.daily[date] ?? {}).length > 0, today: i === 0 })
  }
  return out
}
