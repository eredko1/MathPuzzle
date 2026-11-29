import { rows } from '../quiz/bank/rows'
import type { BankItem, Subject } from '../quiz/types'
import { SUBJECTS } from '../quiz/types'
import type { Lesson } from './types'
import { hashString } from '../quiz/util'
import { EXAMPLES } from './examples'
import { mathLessons } from './content/math'
import { scienceLessons } from './content/science'
import { csLessons } from './content/cs'
import { worldLessons } from './content/world'
import { moreStemLessons } from './content/more_stem'
import { moreWorldLessons } from './content/more_world'
import { pmLessons, orgLessons } from './content/pro_pm_org'
import { archLessons, strategyLessons } from './content/pro_arch_strategy'
import { engGlobalLessons } from './content/eng_global'
import { moreProLessons } from './content/more_pro'
import { moreDepthLessons } from './content/more_depth'

const ORDER = (s: Subject) => SUBJECTS.indexOf(s)
import { DIAGRAMS } from './diagrams'
import { CUSTOM_FIGURES } from './figure_ids'
const FIGURE_FOR: Record<string, string> = { 'math-derivative': 'derivative', 'cs-bubble-sort': 'bubble', 'mat-lattices': 'lattices', 'econ-supply-demand': 'supplydemand', 'strat-five-forces': 'fiveforces', 'org-teams': 'tuckman', 'pm-adoption': 'lifecycle', 'phys-circuits': 'divider', 'math-vector-fields': 'vectorfield', 'cs-internet': 'handshake' }
const withExamples = (l: Lesson): Lesson => {
  let body = l.body
  const fig = FIGURE_FOR[l.id] ?? (l.id in DIAGRAMS || CUSTOM_FIGURES.includes(l.id) ? l.id : undefined)
  if (fig) {
    const i = body.indexOf('\n\n')
    body = i > 0 ? `${body.slice(0, i)}\n\n@figure ${fig}${body.slice(i)}` : `${body}\n\n@figure ${fig}`
  }
  if (EXAMPLES[l.id]) body = `${body}\n\n## Worked example\n${EXAMPLES[l.id].map(x => '> ' + x).join('\n')}`
  return body === l.body ? l : { ...l, body }
}
export const LESSONS: Lesson[] = [...mathLessons, ...scienceLessons, ...csLessons, ...worldLessons, ...moreStemLessons, ...moreWorldLessons, ...pmLessons, ...orgLessons, ...archLessons, ...strategyLessons, ...engGlobalLessons, ...moreProLessons, ...moreDepthLessons].map(withExamples).sort((a, b) => ORDER(a.subject) - ORDER(b.subject) || a.level - b.level)

/** Lesson quizzes also feed the practice pools, so lessons keep coming back as questions. */
export function lessonBank(subject: Subject): BankItem[] {
  return LESSONS.filter(l => l.subject === subject).flatMap(l => rows(l.quiz))
}

// ------------------------------------------------------------ connecting quizzes and lessons
const STOP = new Set('which these their there about would could where what when that this with from have been into than then them they your does most some such also each other because between through'.split(' '))
const tokens = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 4 && !STOP.has(w)))
/** Pure fact lookups (capitals, languages, greetings...) shouldn't point at a lesson that merely shares some words. */
const NO_LINK = /^(Capitals|Currencies|Languages|Regions|Greetings|Festivals|Food and cuisine|Landmarks|Geographic features|Rivers and cities|Cultural concepts|Periodic table|Timelines|Key figures)$/
let index: { lesson: Lesson; tok: Set<string> }[] | null = null
let idf: Map<string, number> | null = null

/** The lesson that best teaches the idea behind a question (exact when it came from that lesson's own quiz). */
export function relatedLesson(q: { subject: Subject; topic: string; prompt: string; explanation: string }): { lesson: Lesson; exact: boolean } | undefined {
  if (NO_LINK.test(q.topic)) return undefined
  const exact = LESSONS.find(l => l.subject === q.subject && l.quiz.some(r => r[0] === q.topic))
  if (exact) return { lesson: exact, exact: true }
  if (!index) {
    index = LESSONS.map(l => ({ lesson: l, tok: tokens(`${l.title} ${l.summary} ${l.body}`) }))
    const df = new Map<string, number>()
    index.forEach(e => e.tok.forEach(w => df.set(w, (df.get(w) ?? 0) + 1)))
    idf = new Map([...df].map(([w, n]) => [w, Math.log(index!.length / n)]))
  }
  // rare shared words count for much more than common ones; the explanation names the idea, so it is weighted in
  const qt = tokens(`${q.topic} ${q.prompt} ${q.explanation} ${q.explanation}`)
  let best: { lesson: Lesson; score: number; n: number } | undefined
  for (const e of index) {
    if (e.lesson.subject !== q.subject) continue
    let score = 0
    let n = 0
    qt.forEach(w => {
      if (e.tok.has(w)) {
        score += idf!.get(w) ?? 0
        n++
      }
    })
    if (!best || score > best.score) best = { lesson: e.lesson, score, n }
  }
  return best && best.n >= 3 && best.score >= 7 ? { lesson: best.lesson, exact: false } : undefined
}

/** A deterministic daily lesson from the learner’s chosen subjects, preferring ones not yet completed. */
export function lessonOfTheDay(date: string, subjects: Subject[], done: Record<string, unknown>): Lesson {
  const mine = LESSONS.filter(l => subjects.includes(l.subject))
  const fresh = mine.filter(l => !done[l.id])
  const pool = fresh.length ? fresh : mine.length ? mine : LESSONS
  return pool[hashString(date) % pool.length]
}
