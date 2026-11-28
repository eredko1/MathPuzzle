import { makeQuestion, practicePick } from '../src/quiz'
const subs = process.argv[2].split(',')
const n = Number(process.argv[3] ?? 12)
for (const s of subs) {
  console.log('=====', s)
  for (let i = 0; i < n; i++) {
    const lvl = ((i % 3) + 1) as 1 | 2 | 3
    const q = makeQuestion({ ...practicePick(s as any, lvl), seed: `r${i}x`, cursor: 1000 + i })
    console.log(`[L${lvl} ${q.topic}] ${q.prompt.replace(/\n/g, ' ')}\n   ✔ ${q.choices[q.answer]}   | ${q.choices.filter((_, j) => j !== q.answer).join(' | ')}`)
  }
}
