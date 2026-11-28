// Prints a run of consecutive daily sets so a human (or critic) can judge day-to-day freshness.
import { SUBJECTS, dailyPick, dailySubjects, makeQuestion } from '../src/quiz'
const days = Number(process.argv[2] ?? 7)
const size = Number(process.argv[3] ?? 6)
const start = process.argv[4] ?? '2026-12-01'
for (let d = 0; d < days; d++) {
  const date = new Date(Date.parse(start + 'T00:00:00Z') + d * 86400000).toISOString().slice(0, 10)
  console.log(`\n=== ${date}`)
  for (const s of dailySubjects(date, SUBJECTS, size)) {
    const q = makeQuestion(dailyPick(date, s))
    console.log(`  [${s} · ${q.topic} · L${q.level}] ${q.prompt.replace(/\n/g, ' ').slice(0, 170)}`)
  }
}
