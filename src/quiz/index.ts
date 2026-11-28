import { BANKS } from './bank'
import { GENS } from './gen'
import { SUBJECTS, type Kind, type Level, type Question, type Subject } from './types'
import { build, hashString, pick, rngFor, shuffle } from './util'

export * from './types'

/** Days since 1970-01-01 for a YYYY-MM-DD string (timezone-free). */
export function dayNumber(date: string): number {
  const [y, m, d] = date.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000)
}

/** Which difficulty a subject gets on a given day (stable for everybody). */
export function dailyLevel(date: string, subject: Subject): Level {
  const x = rngFor(`dlevel:${date}:${subject}`)()
  return x < 0.34 ? 1 : x < 0.76 ? 2 : 3
}

export interface Pick {
  subject: Subject
  level: Level
  /** Any string; the same seed always yields the same question. */
  seed: string
  /** Position in the (shuffled) hand-written bank so consecutive days never repeat. */
  cursor: number
  /** Optional topic filter, for weak-spot practice. */
  topic?: string
}

export const encodePick = (p: Pick) => [p.subject, p.level, p.cursor, p.topic ?? '', p.seed].join('|')
export function decodePick(id: string): Pick {
  const [subject, level, cursor, topic, ...seed] = id.split('|')
  return { subject: subject as Subject, level: Number(level) as Level, cursor: Number(cursor), topic: topic || undefined, seed: seed.join('|') }
}

function pool(subject: Subject, level: Level, topic?: string) {
  const gens = GENS[subject].filter(g => g.level === level && (!topic || g.topic === topic))
  const bank = BANKS[subject].filter(b => b.l === level && (!topic || b.t === topic))
  return { gens, bank }
}

/** Build the question for a pick. Deterministic. Falls back to nearby levels if a pool is empty. */
/** Identity of a question for no-repeat tracking: the stem plus the correct answer (so one stem with new content differs). */
export const questionKey = (q: Question) => `${q.prompt}‖${q.choices[q.answer]}`

export function makeQuestion(p: Pick): Question {
  let { gens, bank } = pool(p.subject, p.level, p.topic)
  let level = p.level
  for (const alt of [2, 1, 3, 2] as Level[]) {
    if (gens.length || bank.length) break
    level = alt
    ;({ gens, bank } = pool(p.subject, alt, p.topic))
  }
  if (!gens.length && !bank.length) ({ gens, bank } = pool(p.subject, p.level))
  const rng = rngFor(`q:${p.seed}:${p.subject}:${p.level}`)
  const useBank = bank.length > 0 && (gens.length === 0 || rng() < bankShare(bank.length, gens.length))
  let q: Question
  if (useBank) {
    const order = shuffle(rngFor(`bank:${p.subject}:${level}:${p.topic ?? ''}`), bank)
    const b = order[((p.cursor % order.length) + order.length) % order.length]
    const choices = shuffle(rng, [b.a, ...b.w])
    q = { id: '', subject: p.subject, topic: b.t, level, prompt: b.q, choices, answer: choices.indexOf(b.a), hint: b.h, explanation: b.e, concept: `bank|${b.t}|${b.q}`, kind: 'recall' }
  } else {
    const gen = pick(rng, gens)
    q = build(rng, p.subject, level, gen.make(rng))
  }
  q.id = encodePick(p)
  q.level = p.level
  return q
}

/** Fewer generator templates → lean on the hand-written bank, and vice versa. */
function bankShare(bank: number, gens: number) {
  return Math.min(0.75, Math.max(0.25, bank / (bank + gens * 40)))
}

function basePick(date: string, subject: Subject, attempt: number, minLevel: Level = 1): Pick {
  return {
    subject,
    level: Math.max(dailyLevel(date, subject), minLevel) as Level,
    seed: `daily:${date}:${subject}${attempt ? ':' + attempt : ''}`,
    cursor: dayNumber(date) + attempt * 7919,
  }
}

const EPOCH = dayNumber('2026-01-01')
const dateOf = (day: number) => new Date(day * 86400000).toISOString().slice(0, 10)

// How a day's question is shaped: mostly reasoning, with recall as the minority (when the subject has the content).
const KIND_WEIGHTS: [Kind, number][] = [['scenario', 0.42], ['group', 0.1], ['sequence', 0.04], ['recall', 0.44]]
// days before the same underlying idea may return: recall ideas stay away longest; scenario ideas have several phrasings
const CONCEPT_WINDOW: Record<Kind, number> = { recall: 60, scenario: 24, group: 30, sequence: 45 }
const REPEAT_AFTER = 150 // days before a scenario-style question may recur once its pool is exhausted
const TOPIC_WINDOW = 14
const TOPIC_CAP = 3 // times one topic may appear within TOPIC_WINDOW days

function targetKind(date: string, subject: Subject): Kind {
  const have = new Set(GENS[subject].map(g => g.kind ?? 'recall'))
  const x = rngFor(`dkind:${date}:${subject}`)()
  let acc = 0
  for (const [k, w] of KIND_WEIGHTS) {
    acc += w
    if (x < acc) return have.has(k) ? k : 'recall'
  }
  return 'recall'
}

interface DayState {
  keys: Map<string, number>
  concepts: string[]
  topics: string[]
  picks: Pick[]
}
const history = new Map<string, DayState>()

/**
 * The day's pick for a subject. Walks forward from a fixed epoch so that no question repeats, the same idea
 * (even phrased differently) stays away for 60 days, no topic dominates a fortnight, and the day’s shape
 * (scenario / group / sequence / recall) follows a fixed mix. Deterministic: every device computes the same history.
 */
export function dailyPick(date: string, subject: Subject, minLevel: Level = 1): Pick {
  const d = dayNumber(date) - EPOCH
  if (d < 0 || d > 4000) return basePick(date, subject, 0, minLevel)
  const hk = `${subject}:${minLevel}`
  let h = history.get(hk)
  if (!h) history.set(hk, (h = { keys: new Map(), concepts: [], topics: [], picks: [] }))
  while (h.picks.length <= d) {
    const day = dateOf(EPOCH + h.picks.length)
    const want = targetKind(day, subject)
    let pick = basePick(day, subject, 0, minLevel)
    let q = makeQuestion(pick)
    let fallback: { pick: Pick; q: Question } | undefined
    for (let attempt = 0; attempt < 90; attempt++) {
      pick = basePick(day, subject, attempt, minLevel)
      q = makeQuestion(pick)
      // recall questions never repeat; scenario-style ones (a smaller authored pool) may return after ~5 months
      const last = h.keys.get(questionKey(q))
      if (last !== undefined && (q.kind === 'recall' || h.picks.length - last < REPEAT_AFTER)) continue
      const fresh = !h.concepts.slice(-CONCEPT_WINDOW[q.kind]).includes(q.concept)
      const topicOk = q.kind !== 'recall' || h.topics.slice(-TOPIC_WINDOW).filter(t => t === q.topic).length < TOPIC_CAP
      if (fresh && topicOk && (q.kind === want || attempt >= 45)) break
      if (!fallback && fresh) fallback = { pick, q }
      if (attempt === 89 && fallback) ({ pick, q } = fallback)
    }
    h.keys.set(questionKey(q), h.picks.length)
    h.concepts.push(q.concept)
    h.topics.push(q.topic)
    h.picks.push(pick)
  }
  return h.picks[d]
}

export function practicePick(subject: Subject, level: Level, topic?: string): Pick {
  const seed = `p:${Date.now()}:${Math.floor(Math.random() * 1e9)}`
  return { subject, level, seed, cursor: hashString(seed), topic }
}

/** Which subjects make up a day's set: a rotating, deterministic selection from the user's chosen interests. */
export function dailySubjects(date: string, chosen: Subject[], size: number): Subject[] {
  const pool = chosen.length ? SUBJECTS.filter(s => chosen.includes(s)) : SUBJECTS
  return shuffle(rngFor(`mix:${date}`), pool).slice(0, Math.max(1, Math.min(size, pool.length)))
}

/** A practice pick whose question this device hasn't seen yet (falls back to any once a pool is exhausted). */
export function freshPractice(subject: Subject, level: Level, topic: string | undefined, isSeen: (prompt: string) => boolean): Pick {
  let pick = practicePick(subject, level, topic)
  for (let i = 0; i < 40; i++) {
    if (!isSeen(questionKey(makeQuestion(pick)))) return pick
    pick = practicePick(subject, level, topic)
  }
  return pick
}

/** All topics for a subject, for the weak-spot view. */
export function topicsFor(subject: Subject): string[] {
  const s = new Set<string>()
  GENS[subject].forEach(g => s.add(g.topic))
  BANKS[subject].forEach(b => s.add(b.t))
  return [...s].sort()
}

export { SUBJECTS }
