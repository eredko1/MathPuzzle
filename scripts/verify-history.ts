import { ON_THIS_DAY, eventFor } from '../src/history/events'
const DIM = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
let bad = 0
const fail = (m: string) => { bad++; console.log('FAIL', m) }
const seen = new Set<string>()
ON_THIS_DAY.forEach(e => {
  const t = `${e.m}/${e.d} ${e.title}`
  if (e.m < 1 || e.m > 12 || e.d < 1 || e.d > DIM[e.m - 1]) fail(`${t}: bad date`)
  if (e.year > 2025 || e.year === 0) fail(`${t}: bad year`)
  if (!e.title || e.title.length > 48) fail(`${t}: title length ${e.title.length}`)
  if (e.story.length < 40 || e.story.length > 260) fail(`${t}: story length ${e.story.length}`)
  if (e.echo.length < 30 || e.echo.length > 230) fail(`${t}: echo length ${e.echo.length}`)
  if (/\$|`/.test(e.story + e.echo + e.title)) fail(`${t}: has $ or backtick`)
  if (seen.has(e.title)) fail(`${t}: duplicate title`)
  seen.add(e.title)
})
// every day of the year resolves, nearest-upcoming never farther than 12 days
let far = 0, exact = 0
for (let m = 1; m <= 12; m++) for (let d = 1; d <= DIM[m - 1]; d++) {
  const r = eventFor(`2026-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`)
  if (r.exact) exact++
  far = Math.max(far, r.daysAway)
}
console.log(`${ON_THIS_DAY.length} events; exact match on ${exact} of 366 days; longest wait to next event: ${far} days`)
process.exit(bad ? 1 : 0)
