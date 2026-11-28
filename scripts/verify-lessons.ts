import katex from 'katex'
import { LESSONS } from '../src/learn/lessons'
import { rows } from '../src/quiz/bank/rows'

let bad = 0
const fail = (m: string) => { bad++; console.log('FAIL', m) }
const ids = new Set<string>()
for (const l of LESSONS) {
  if (ids.has(l.id)) fail(`duplicate id ${l.id}`)
  ids.add(l.id)
  const words = l.body.split(/\s+/).length
  if (words < 120 || words > 700) fail(`${l.id}: body ${words} words`)
  if (l.quiz.length < 3) fail(`${l.id}: only ${l.quiz.length} quiz rows`)
  // every math span must render without KaTeX errors
  for (const m of l.body.matchAll(/(?<!\\)\$\$?([^$]+?)(?<!\\)\$\$?/g)) {
    try { katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' }) } catch (e) { fail(`${l.id}: math "${m[1].slice(0, 40)}" ${(e as Error).message}`) }
  }
  if (!/\n! /.test('\n' + l.body)) fail(`${l.id}: no "!" takeaway`)
  for (const b of rows(l.quiz)) {
    const all = [b.a, ...b.w]
    if (new Set(all).size !== 4) fail(`${l.id}: choices not distinct: ${b.q}`)
    if (all.some(c => !c.trim())) fail(`${l.id}: empty choice`)
    if (/\b(NaN|undefined)\b/.test(b.q + b.e)) fail(`${l.id}: suspicious text`)
  }
}
const bySubject = new Map<string, number>()
LESSONS.forEach(l => bySubject.set(l.subject, (bySubject.get(l.subject) ?? 0) + 1))
console.log(`${LESSONS.length} lessons`, Object.fromEntries(bySubject))
console.log(bad ? `${bad} problems` : 'All lesson checks passed')
process.exit(bad ? 1 : 0)
