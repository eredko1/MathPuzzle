// Heuristic scan for questions that need pen, paper or a calculator (the "not the vibe" rule).
import { SUBJECTS, makeQuestion, practicePick } from '../src/quiz'
import type { Level } from '../src/quiz/types'

const N = Number(process.argv[2] ?? 150)
const byTopic = new Map<string, { n: number; flagged: number; example: string }>()
for (const subject of SUBJECTS) {
  for (const level of [1, 2, 3] as Level[]) {
    for (let i = 0; i < N; i++) {
      const q = makeQuestion({ ...practicePick(subject, level), seed: `c${i}`, cursor: i })
      const text = q.prompt.replace(/`[^`]*`/g, '').replace(/```[\s\S]*?```/g, '')
      const numbers = (text.match(/\d+(\.\d+)?/g) ?? []).filter(n => !/^(19|20)\d\d$/.test(n)).length
      const numericChoices = q.choices.filter(c => /^[-−]?\d/.test(c.replace(/[$\\{}]/g, ''))).length === 4
      const verbs = /\b(calculate|compute|evaluate|simplify|how many (grams|moles|joules|meters))\b/i.test(text)
      const flagged = verbs || (numbers >= 3 && numericChoices) || (numbers >= 4 && ['physics', 'chem'].includes(subject))
      const key = `${subject}/${q.topic}`
      const e = byTopic.get(key) ?? { n: 0, flagged: 0, example: '' }
      e.n++
      if (flagged) { e.flagged++; e.example ||= q.prompt.replace(/\n/g, ' ').slice(0, 110) }
      byTopic.set(key, e)
    }
  }
}
let total = 0, bad = 0
for (const [k, e] of [...byTopic].sort()) {
  total += e.n; bad += e.flagged
  if (e.flagged / e.n > 0.2) console.log(`${k.padEnd(42)} ${e.flagged}/${e.n}  e.g. ${e.example}`)
}
console.log(`flagged ${bad}/${total} (${((100 * bad) / total).toFixed(1)}%)`)
