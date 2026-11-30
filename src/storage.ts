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
  streak: { count: number; lastDate: string; best?: number; freezeUsed?: string }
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
  /** Optional per-subject frequency: 0.5 = less, 2 = more. */
  weights?: Partial<Record<Subject, number>>
}
export interface Preset {
  id: string
  name: string
  blurb: string
  subjects: Subject[]
  minLevel: 1 | 2
  /** Optional per-subject frequency applied with the preset (0.5 = less often). */
  weights?: Partial<Record<Subject, number>>
}
export const PRESETS: Preset[] = [
  {
    id: 'leader', name: 'Product & engineering leader', blurb: 'Engineering depth plus product, teams, strategy and the wider world, with a light dose of school-days chemistry, biology, literature and the humanities', minLevel: 2,
    subjects: ['math', 'physics', 'materials', 'cs', 'arch', 'pm', 'org', 'strategy', 'econ', 'gov', 'history', 'world', 'chem', 'bio', 'english', 'humanities'],
    weights: { chem: 0.5, bio: 0.5, english: 0.5, humanities: 0.5 },
  },
  { id: 'engineer', name: 'Engineering refresher', blurb: 'Math, physics, chemistry, materials, computing and systems', minLevel: 2, subjects: ['math', 'physics', 'chem', 'materials', 'cs', 'arch', 'bio'] },
  { id: 'business', name: 'Business & strategy', blurb: 'Product, teams, strategy, economics, systems and global affairs', minLevel: 2, subjects: ['pm', 'org', 'strategy', 'econ', 'arch', 'gov', 'world'] },
  { id: 'ideas', name: 'World & ideas', blurb: 'History, classics, government, cultures and the economy', minLevel: 1, subjects: ['history', 'humanities', 'gov', 'world', 'econ', 'org'] },
  { id: 'all', name: 'Everything', blurb: 'All 16 subjects, every level', minLevel: 1, subjects: SUBJECTS },
]
export const DEFAULT_PROFILE: Profile = { subjects: PRESETS[0].subjects, size: 6, minLevel: 2 }
/** First-run profile: the leader preset including its gentle weights. Saved profiles are never rewritten. */
const hasSavedProfile = () => {
  try {
    return localStorage.getItem('mc.profile') !== null
  } catch {
    return false
  }
}
export const loadProfile = (): Profile => {
  const p = read<Profile>('mc.profile', DEFAULT_PROFILE)
  const subjects = (Array.isArray(p.subjects) ? p.subjects : SUBJECTS).filter(s => SUBJECTS.includes(s))
  const weights = p.weights && typeof p.weights === 'object' ? p.weights : hasSavedProfile() ? undefined : PRESETS[0].weights
  return { subjects: subjects.length ? subjects : SUBJECTS, size: Math.min(12, Math.max(1, Number(p.size) || 6)), minLevel: p.minLevel === 2 ? 2 : p.minLevel === 1 ? 1 : DEFAULT_PROFILE.minLevel, weights }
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

// ---------- streaks with one forgiven day a week
const dayDiff = (a: string, b: string) => Math.round((new Date(b + 'T12:00').getTime() - new Date(a + 'T12:00').getTime()) / 86400000)
const freezeFree = (st: QuizProgress['streak'], date: string) => !st.freezeUsed || dayDiff(st.freezeUsed, date) >= 7

/** Current streak, counting a single missed day as forgiven (once every seven days). */
export function streakInfo(progress: QuizProgress, today: string): { count: number; forgiving: boolean; lapsed: boolean } {
  const st = progress.streak
  if (!st.lastDate || st.count === 0) return { count: 0, forgiving: false, lapsed: false }
  const gap = dayDiff(st.lastDate, today)
  if (gap <= 1) return { count: st.count, forgiving: false, lapsed: false }
  if (gap === 2 && freezeFree(st, today)) return { count: st.count, forgiving: true, lapsed: false }
  return { count: 0, forgiving: false, lapsed: true }
}
/** Apply a finished day to the streak (call once per day when the daily threshold is met). */
export function streakAfter(st: QuizProgress['streak'], date: string): QuizProgress['streak'] {
  if (st.lastDate === date) return st
  const gap = st.lastDate ? dayDiff(st.lastDate, date) : 99
  let count = 1
  let freezeUsed = st.freezeUsed
  if (gap === 1) count = st.count + 1
  else if (gap === 2 && st.count > 0 && freezeFree(st, date)) {
    count = st.count + 1
    freezeUsed = date
  }
  return { count, lastDate: date, best: Math.max(st.best ?? 0, count), freezeUsed }
}
export const STREAK_MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365]

// ---------- daily reminder (a calendar event is the only reminder a web app can promise)
export const loadRemind = () => {
  try {
    return localStorage.getItem('mc.remind') || '08:00'
  } catch {
    return '08:00'
  }
}
export const saveRemind = (t: string) => write('mc.remind', t)
export function reminderIcs(time: string, origin: string): string {
  const [h, m] = time.split(':')
  const d = new Date()
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Daily Spark//Daily//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:whetstone-daily@${origin.replace(/^https?:\/\//, '')}`, `DTSTAMP:${stamp}T000000Z`, `DTSTART:${stamp}T${h}${m}00`, `DTEND:${stamp}T${h}${String((Number(m) + 10) % 60).padStart(2, '0')}00`,
    'RRULE:FREQ=DAILY', 'SUMMARY:Daily Spark: today’s set', `DESCRIPTION:A few minutes to keep your mind sharp. ${origin}`, `URL:${origin}`,
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Daily Spark', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
}
export const loadOnboarded = (): boolean => {
  try {
    if (localStorage.getItem('mc.onboarded')) return true
    if (localStorage.getItem('mc.quiz') || localStorage.getItem('mc.progress')) {
      localStorage.setItem('mc.onboarded', '1')
      return true
    }
  } catch {
    return true
  }
  return false
}
export const saveOnboarded = () => write('mc.onboarded', '1')

// ---------------------------------------------------------------- thinking-skills snapshot
export interface ThinkingResult {
  date: string
  /** Correct answers (0–3) per skill. */
  scores: Record<string, number>
}
export function loadThinking(): ThinkingResult[] {
  try {
    const v = JSON.parse(localStorage.getItem('mc.thinking') ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
export const saveThinking = (r: ThinkingResult[]) => write('mc.thinking', r.slice(-20))

// ---------------------------------------------------------------- about you (optional, stays on this device)
export interface About {
  age?: number
}
export const loadAbout = (): About => {
  try {
    const v = JSON.parse(localStorage.getItem('mc.about') ?? '{}')
    const age = Number(v?.age)
    return Number.isFinite(age) && age >= 5 && age <= 110 ? { age: Math.round(age) } : {}
  } catch {
    return {}
  }
}
export const saveAbout = (a: About) => write('mc.about', a)

// ---------------------------------------------------------------- personality style quiz
export interface PersonalityResult {
  date: string
  sums: Record<string, number>
  type: string
}
export function loadPersonality(): PersonalityResult[] {
  try {
    const v = JSON.parse(localStorage.getItem('mc.personality') ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
export const savePersonality = (r: PersonalityResult[]) => write('mc.personality', r.slice(-20))

// ---------------------------------------------------------------- weekly rhythm (a gentle theme per weekday)
export interface WeekTheme {
  label: string
  /** What the day leans toward; the lesson of the day prefers these subjects. */
  blurb: string
  subjects: Subject[]
}
const WEEK_THEMES: WeekTheme[] = [
  { label: 'Reflect', blurb: 'Reflect day: people, systems and the long view', subjects: ['org', 'humanities', 'history', 'bio', 'econ'] },
  { label: 'Think', blurb: 'Think day: math and physics reasoning', subjects: ['math', 'physics', 'humanities'] },
  { label: 'Build', blurb: 'Build day: systems, materials and product craft', subjects: ['arch', 'materials', 'pm', 'physics'] },
  { label: 'Code', blurb: 'Code day: computing, algorithms and architecture', subjects: ['cs', 'arch', 'math'] },
  { label: 'Decide', blurb: 'Decide day: strategy, money and teams', subjects: ['strategy', 'org', 'econ', 'pm'] },
  { label: 'Story', blurb: 'Story day: history, ideas and language', subjects: ['history', 'humanities', 'english', 'world'] },
  { label: 'Explore', blurb: 'Explore day: the world, nature and science', subjects: ['world', 'bio', 'chem', 'gov', 'physics'] },
]
/** The theme for a YYYY-MM-DD date (index 0 = Sunday, like Date.getDay). */
export const weekTheme = (date: string): WeekTheme => WEEK_THEMES[new Date(date + 'T12:00').getDay()]
