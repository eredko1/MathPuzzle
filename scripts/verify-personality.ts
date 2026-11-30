import { AXES, MAX_SUM, P_ITEMS, SCALE, TYPES, scorePersonality, strengthWord } from '../src/personality/items'
let bad = 0
const fail = (m: string) => { bad++; console.log('FAIL', m) }
for (const a of AXES) {
  const mine = P_ITEMS.filter(i => i.axis === a.axis)
  if (mine.length !== 6) fail(`${a.axis}: ${mine.length} items`)
  if (mine.filter(i => i.dir === 1).length !== 3) fail(`${a.axis}: not balanced 3 and 3 (agreeing-bias would skew the result)`)
}
if (P_ITEMS.length !== 24) fail('expected 24 items')
if (SCALE.length !== 5) fail('scale')
// extremes: agree with everything pointing to the first letters, then to the second letters
const agree = (pred: (d: 1 | -1) => boolean) => Object.fromEntries(P_ITEMS.map(i => [i.id, pred(i.dir) ? 5 : 1]))
const hi = scorePersonality(agree(d => d === 1)), lo = scorePersonality(agree(d => d === -1))
if (hi.type !== 'ESTJ' || lo.type !== 'INFP') fail(`extremes gave ${hi.type} / ${lo.type}`)
AXES.forEach(a => { if (hi.sums[a.axis] !== MAX_SUM || lo.sums[a.axis] !== -MAX_SUM) fail(`${a.axis} range`) })
// "agree with everything" must not push anyone to an extreme: acquiescence cancels out
const yes = scorePersonality(Object.fromEntries(P_ITEMS.map(i => [i.id, 5])))
if (yes.onLine.length !== 4) fail('agreeing with everything should land on the line for every axis')
if (scorePersonality({}).onLine.length !== 4 || !scorePersonality({}).allTied) fail('empty answers should be neutral and flagged allTied')
if (!yes.allTied) fail('agree-with-everything should be flagged allTied (no type to show)')
// partial tie: neutral everywhere except E/I, which leans E
const part = scorePersonality(Object.fromEntries(P_ITEMS.map(i => [i.id, i.axis === 'EI' ? (i.dir === 1 ? 5 : 3) : 3])))
if (part.allTied || part.onLine.length !== 3 || !part.display.startsWith('E ') || !part.display.includes('N/S'.replace('N/S', 'S/N'))) fail(`partial tie display: ${part.display}`)
if (hi.display !== 'ESTJ' || hi.allTied) fail('display of a clean result should be the plain code')
// social desirability: T and F statements should not read as virtue vs vice (reviewed by hand); here only guard against known loaded phrases
const loaded = /easily moved|rather be seen as fair|without worrying about the person|ahead of how people/i
if (P_ITEMS.some(i => loaded.test(i.text))) fail('a loaded T/F phrase is back')
// all 16 codes have complete descriptions
for (const e of ['E', 'I']) for (const s of ['S', 'N']) for (const t of ['T', 'F']) for (const j of ['J', 'P']) {
  const code = e + s + t + j, ti = TYPES[code]
  if (!ti) { fail(`missing ${code}`); continue }
  if (ti.about.length < 60 || ti.strengths.length !== 3 || ti.watch.length !== 2 || ti.work.length < 40) fail(`${code}: thin description`)
  if (ti.nick.startsWith('The ') === false) fail(`${code}: nickname`)
}
if (new Set(Object.values(TYPES).map(t => t.nick)).size !== 16) fail('nicknames not unique')
if (strengthWord(0) !== 'right on the line' || strengthWord(12) !== 'a clear preference') fail('strength words')
console.log(bad ? `${bad} problems` : 'Personality quiz checks passed: 24 balanced items, 16 complete types, scoring extremes and agree-with-everything neutral')
process.exit(bad ? 1 : 0)
