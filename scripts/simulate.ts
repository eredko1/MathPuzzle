// A year of the DEFAULT profile: how fresh does it really feel? Fails if repeats get out of hand.
import { dailyPick, dailySubjects, makeQuestion, questionKey, setEpoch } from '../src/quiz'
import { DEFAULT_PROFILE } from '../src/storage'

const starts = (process.argv[2] ?? '2026-12-01,2027-06-15,2028-02-01').split(',')
const days = Number(process.argv[3] ?? 365)
const { subjects, size, minLevel } = DEFAULT_PROFILE
const mix = { subjects, size }
let worst = 0
for (const start of starts) {
setEpoch(start)
const seenKey = new Map<string, number>()
const seenConcept = new Map<string, number[]>()
const kinds: Record<string, number> = {}
const perSubject: Record<string, Set<string>> = {}
let total = 0, exact = 0, c14 = 0, c60 = 0, zeroScenario = 0
for (let d = 0; d < days; d++) {
  const date = new Date(Date.parse(start + 'T00:00:00Z') + d * 86400000).toISOString().slice(0, 10)
  let scenarios = 0
  for (const s of dailySubjects(date, subjects, size)) {
    const q = makeQuestion(dailyPick(date, s, minLevel, mix))
    total++
    kinds[q.kind] = (kinds[q.kind] ?? 0) + 1
    if (q.kind === 'scenario') scenarios++
    const k = questionKey(q)
    if (seenKey.has(k)) exact++
    seenKey.set(k, d)
    const hist = seenConcept.get(q.concept) ?? []
    if (hist.length) {
      const age = d - hist[hist.length - 1]
      if (age <= 14) c14++
      if (age <= 60) c60++
    }
    hist.push(d)
    seenConcept.set(q.concept, hist)
    ;(perSubject[s] ??= new Set()).add(q.concept)
  }
  if (!scenarios) zeroScenario++
}
const pct = (n: number, of = total) => `${Math.round((1000 * n) / of) / 10}%`
console.log(`${days} days, ${total} questions (default profile, ${subjects.length} subjects, ${size}/day)`)
console.log(`exact repeats ${exact} (${pct(exact)}), concept repeats within 14d ${c14} (${pct(c14)}), within 60d ${c60} (${pct(c60)})`)
console.log(`kind mix: ${Object.entries(kinds).map(([k, n]) => `${k} ${pct(n)}`).join(', ')}; days with no scenario item: ${zeroScenario}`)
console.log('distinct concepts per subject:', Object.entries(perSubject).map(([s, v]) => `${s} ${v.size}`).join(', '))
worst = Math.max(worst, c60 / total)
console.log('')
}
const limit = Number(process.env.MAX_CONCEPT_REPEAT_60 ?? 0.3)
if (worst > limit) {
  console.log(`FAIL: concept repeats within 60 days reached ${Math.round(worst * 100)}% (limit ${limit * 100}%)`)
  process.exit(1)
}
console.log('simulation within limits (worst ' + Math.round(worst * 100) + '%)')
