import { LESSONS, lessonOfTheDay } from './learn/lessons'
import type { Lesson } from './learn/types'
import type { Subject } from './quiz'
import { hashString } from './quiz/util'
import { weekTheme } from './storage'

/**
 * Lesson of the day with a light weekly rhythm: among the lessons you have not finished, prefer
 * ones whose subject fits the weekday's theme (Think, Build, Code, Decide, Story, Explore, Reflect).
 * Still a pure function of the date, subjects and progress, so it is stable all day.
 */
export function lessonForDay(date: string, subjects: Subject[], done: Record<string, unknown>): Lesson {
  const theme = weekTheme(date).subjects
  const mine = LESSONS.filter(l => subjects.includes(l.subject) && !done[l.id])
  const themed = mine.filter(l => theme.includes(l.subject))
  if (themed.length) return themed[hashString(date) % themed.length]
  return lessonOfTheDay(date, subjects, done)
}

/** A 60-second version of a lesson, derived from its own text: the "!" takeaway plus the opening sentences. */
export interface Spark {
  takeaway?: string
  text: string
}
const SPECIAL = /^(## |@figure |! |> |\$\$|```|- )/
export function sparkOf(l: Lesson): Spark {
  const lines = l.body.split('\n')
  const paras: string[] = []
  let cur: string[] = []
  let fenced = false
  const flush = () => {
    if (cur.length) paras.push(cur.join(' '))
    cur = []
  }
  for (const line of lines) {
    if (line.startsWith('```')) {
      fenced = !fenced
      flush()
    } else if (fenced) continue
    else if (line.startsWith('## ') && paras.length) break
    else if (!line.trim() || SPECIAL.test(line)) flush()
    else cur.push(line.trim())
    if (paras.length >= 2) break
  }
  flush()
  const takeaway = lines.find(x => x.startsWith('! '))?.slice(2)
  const sentences = paras.flatMap(p => p.split(/(?<=[.!?])\s+(?=[A-Z“"(\\$])/))
  let text = ''
  let n = 0
  for (const s of sentences) {
    if (n >= 3 || (n >= 2 && text.length + s.length > 360)) break
    text += (text ? ' ' : '') + s
    n++
  }
  return { takeaway, text: text || l.summary }
}
