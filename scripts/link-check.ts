// How often does a question connect to a lesson, and is the match sensible?
import { SUBJECTS, makeQuestion, practicePick } from '../src/quiz'
import { relatedLesson } from '../src/learn/lessons'
let hit = 0, total = 0
for (const s of SUBJECTS) {
  let h = 0, n = 0
  const examples: string[] = []
  for (let i = 0; i < 120; i++) {
    const q = makeQuestion({ ...practicePick(s, ((i % 3) + 1) as 1 | 2 | 3), seed: `l${i}`, cursor: i })
    const r = relatedLesson(q)
    n++
    if (r) { h++; if (examples.length < 3) examples.push(`${q.prompt.replace(/\n/g, ' ').slice(0, 70)} → ${r.lesson.title}${r.exact ? ' (exact)' : ''}`) }
  }
  hit += h; total += n
  console.log(`${s.padEnd(11)} ${String(Math.round((100 * h) / n)).padStart(3)}%  ${examples.join('  ||  ')}`)
}
console.log(`overall ${Math.round((100 * hit) / total)}%`)
