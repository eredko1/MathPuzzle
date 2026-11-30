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

let EPOCH = dayNumber('2026-01-01')
/** Each device starts its own fresh rotation on the day it first opens the app, so freshness never depends on the calendar. */
export function setEpoch(date: string) {
  EPOCH = dayNumber(date)
  history.clear()
}
const dateOf = (day: number) => new Date(day * 86400000).toISOString().slice(0, 10)

// How a day's question is shaped: mostly reasoning, with recall as the minority (when the subject has the content).
const KIND_WEIGHTS: [Kind, number][] = [['scenario', 0.47], ['group', 0.12], ['sequence', 0.05], ['recall', 0.36]]

// Pure look-ups (capital of X, symbol of Y, who proved Z) are the thinnest kind of question. They stay in the pool, but a draw of
// one is accepted only some of the time, so over a year they make up a few percent of the mix instead of a tenth.
const PURE_LOOKUP = new Set(['Capitals', 'Currencies', 'Languages', 'Regions', 'Greetings', 'Festivals', 'Periodic table', 'Mathematicians', 'Chemists', 'Physicists', 'Key formulas', 'Notation', 'Units', 'Rivers and cities', 'Landmarks', 'Geographic features', 'Food and cuisine', 'Legislatures', 'Cultural concepts'])
const ATTRIBUTION = new Set(['Great books', 'Famous lines', 'Music', 'Art', 'Key figures', 'Economists', 'Inventions and discoveries', 'Myth', 'Philosophy', 'Famous experiments'])
const LOOKUP_ACCEPT = 0.22
const ATTRIBUTION_ACCEPT = 0.6
function lookupOk(day: string, subject: Subject, attempt: number, q: Question): boolean {
  const p = PURE_LOOKUP.has(q.topic) ? LOOKUP_ACCEPT : ATTRIBUTION.has(q.topic) ? ATTRIBUTION_ACCEPT : 1
  return p >= 1 || attempt >= 60 || rngFor(`lk:${day}:${subject}:${attempt}`)() < p
}
// days before the same underlying idea may return: recall ideas stay away longest; scenario ideas have several phrasings
const CONCEPT_WINDOW: Record<Kind, number> = { recall: 60, scenario: 50, group: 45, sequence: 55 }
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
  /** question key → day index it was last shown */
  keys: Map<string, number>
  /** concept → day index it was last shown */
  concepts: Map<string, number>
  topics: { day: number; topic: string }[]
  picks: Map<number, Pick>
  next: number
}
const history = new Map<string, DayState>()

export interface MixContext {
  subjects: Subject[]
  size: number
  weights?: Partial<Record<Subject, number>>
}

/**
 * The day's pick for a subject. Walks forward from a fixed epoch, advancing only on the days the subject is really
 * in the player's mix, so pools last twice as long. Rules: a recall question never repeats; the same idea stays away
 * (60 days for recall ideas, less for scenarios that have several phrasings); no topic dominates a fortnight; the day's
 * shape follows a fixed scenario/group/sequence/recall mix. When a pool runs dry the least-recently-shown candidate wins,
 * never a random one. Deterministic: every device computes the same history for the same profile.
 */
export function dailyPick(date: string, subject: Subject, minLevel: Level = 1, mix?: MixContext): Pick {
  const d = dayNumber(date) - EPOCH
  if (d < 0 || d > 4000) return basePick(date, subject, 0, minLevel)
  const hk = `${subject}:${minLevel}:${mix ? mix.subjects.join(',') + ':' + mix.size + ':' + JSON.stringify(mix.weights ?? {}) : '*'}`
  let h = history.get(hk)
  if (!h) history.set(hk, (h = { keys: new Map(), concepts: new Map(), topics: [], picks: new Map(), next: 0 }))
  for (; h.next <= d; h.next++) {
    const di = h.next
    const day = dateOf(EPOCH + di)
    if (mix && !dailySubjects(day, mix.subjects, mix.size, mix.weights).includes(subject)) continue
    const want = targetKind(day, subject)
    let best: { pick: Pick; q: Question; score: number } | undefined
    let chosen: { pick: Pick; q: Question } | undefined
    for (let attempt = 0; attempt < 110 && !chosen; attempt++) {
      const pick = basePick(day, subject, attempt, minLevel)
      const q = makeQuestion(pick)
      const k = questionKey(q)
      const keyAge = h.keys.has(k) ? di - h.keys.get(k)! : Infinity
      const conceptAge = h.concepts.has(q.concept) ? di - h.concepts.get(q.concept)! : Infinity
      const keyOk = keyAge === Infinity || (q.kind !== 'recall' && keyAge >= REPEAT_AFTER)
      const topicOk = q.kind !== 'recall' || h.topics.filter(t => di - t.day <= TOPIC_WINDOW && t.topic === q.topic).length < TOPIC_CAP
      if (keyOk && conceptAge >= CONCEPT_WINDOW[q.kind] && topicOk && lookupOk(day, subject, attempt, q) && (q.kind === want || attempt >= 70)) chosen = { pick, q }
      else {
        // fallback ranking: wanted kind first, then the idea shown longest ago
        const score = (q.kind === want ? 1e6 : 0) + Math.min(keyAge === Infinity ? 1e5 : keyAge * (q.kind === 'recall' ? 0 : 1), conceptAge === Infinity ? 1e5 : conceptAge) - (keyOk ? 0 : 5e5)
        if (!best || score > best.score) best = { pick, q, score }
      }
    }
    const { pick, q } = chosen ?? best!
    h.keys.set(questionKey(q), di)
    h.concepts.set(q.concept, di)
    h.topics.push({ day: di, topic: q.topic })
    if (h.topics.length > 80) h.topics.shift()
    h.picks.set(di, pick)
  }
  return h.picks.get(d) ?? basePick(date, subject, 0, minLevel)
}

export function practicePick(subject: Subject, level: Level, topic?: string): Pick {
  const seed = `p:${Date.now()}:${Math.floor(Math.random() * 1e9)}`
  return { subject, level, seed, cursor: hashString(seed), topic }
}

/** Which subjects make up a day's set: a rotating, deterministic selection from the user's chosen interests. */
export function dailySubjects(date: string, chosen: Subject[], size: number, weights?: Partial<Record<Subject, number>>): Subject[] {
  const pool = chosen.length ? SUBJECTS.filter(s => chosen.includes(s)) : SUBJECTS
  const n = Math.max(1, Math.min(size, pool.length))
  if (!weights || !pool.some(s => (weights[s] ?? 1) !== 1)) return shuffle(rngFor(`mix:${date}`), pool).slice(0, n)
  // weighted draw without replacement (exponential race): a weight of 2 is twice as likely to be picked
  const rng = rngFor(`mixw:${date}`)
  return pool
    .map(s => ({ s, key: -Math.log(Math.max(1e-9, rng())) / (weights[s] ?? 1) }))
    .sort((a, b) => a.key - b.key)
    .slice(0, n)
    .map(x => x.s)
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
