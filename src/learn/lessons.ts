import { rows } from '../quiz/bank/rows'
import type { BankItem, Subject } from '../quiz/types'
import { SUBJECTS } from '../quiz/types'
import type { Lesson } from './types'
import { hashString } from '../quiz/util'
import { mathLessons } from './content/math'
import { scienceLessons } from './content/science'
import { csLessons } from './content/cs'
import { worldLessons } from './content/world'
import { moreStemLessons } from './content/more_stem'
import { moreWorldLessons } from './content/more_world'
import { pmLessons, orgLessons } from './content/pro_pm_org'
import { archLessons, strategyLessons } from './content/pro_arch_strategy'
import { engGlobalLessons } from './content/eng_global'

const ORDER = (s: Subject) => SUBJECTS.indexOf(s)
export const LESSONS: Lesson[] = [...mathLessons, ...scienceLessons, ...csLessons, ...worldLessons, ...moreStemLessons, ...moreWorldLessons, ...pmLessons, ...orgLessons, ...archLessons, ...strategyLessons, ...engGlobalLessons].sort((a, b) => ORDER(a.subject) - ORDER(b.subject) || a.level - b.level)

/** Lesson quizzes also feed the practice pools, so lessons keep coming back as questions. */
export function lessonBank(subject: Subject): BankItem[] {
  return LESSONS.filter(l => l.subject === subject).flatMap(l => rows(l.quiz))
}

// ------------------------------------------------------------ connecting quizzes and lessons
const STOP = new Set('which these their there about would could where what when that this with from have been into than then them they your does most some such also each other because between through'.split(' '))
const tokens = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 4 && !STOP.has(w)))
let index: { lesson: Lesson; tok: Set<string> }[] | null = null

/** The lesson that best teaches the idea behind a question (exact when it came from that lesson's own quiz). */
export function relatedLesson(q: { subject: Subject; topic: string; prompt: string; explanation: string }): { lesson: Lesson; exact: boolean } | undefined {
  const exact = LESSONS.find(l => l.subject === q.subject && l.quiz.some(r => r[0] === q.topic))
  if (exact) return { lesson: exact, exact: true }
  index ??= LESSONS.map(l => ({ lesson: l, tok: tokens(`${l.title} ${l.summary} ${l.body}`) }))
  const qt = tokens(`${q.topic} ${q.prompt} ${q.explanation}`)
  let best: { lesson: Lesson; n: number } | undefined
  for (const e of index) {
    if (e.lesson.subject !== q.subject) continue
    let n = 0
    qt.forEach(w => e.tok.has(w) && n++)
    if (!best || n > best.n) best = { lesson: e.lesson, n }
  }
  return best && best.n >= 4 ? { lesson: best.lesson, exact: false } : undefined
}

/** A deterministic daily lesson from the learner’s chosen subjects, preferring ones not yet completed. */
export function lessonOfTheDay(date: string, subjects: Subject[], done: Record<string, unknown>): Lesson {
  const mine = LESSONS.filter(l => subjects.includes(l.subject))
  const fresh = mine.filter(l => !done[l.id])
  const pool = fresh.length ? fresh : mine.length ? mine : LESSONS
  return pool[hashString(date) % pool.length]
}
