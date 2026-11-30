import { buildSnapshot, DOMAINS, lengthBalanced, QUICK_DOMAINS, VERBAL_BANK } from '../src/thinking/items'
let bad = 0, n = 0
const prompts = new Set<string>()
for (let i = 0; i < 400; i++) {
  const full = i % 2 === 1
  const snap = buildSnapshot(`seed-${i}`, full)
  const order = full ? DOMAINS : QUICK_DOMAINS
  if (snap.length !== (full ? 18 : 12)) { bad++; console.log('FAIL: wrong item count'); continue }
  snap.forEach((it, k) => {
    n++
    if (!it.check()) { bad++; console.log('FAIL', i, k, it.domain, it.prompt) }
    if (it.choices.length !== 4 || it.answer < 0 || it.answer > 3) { bad++; console.log('FAIL shape', it.prompt) }
    if (!it.explain || /NaN|undefined|\$/.test(it.prompt + it.explain + it.choices.join())) { bad++; console.log('FAIL text', it.prompt) }
    if (order[k % order.length] !== it.domain) { bad++; console.log('FAIL domain order', k) }
    prompts.add(it.prompt)
  })
}
// every verbal row (not just the drawn ones): 3 distinct wrong options, answer not among them, option lengths balanced
const allRows = [...VERBAL_BANK.easy, ...VERBAL_BANK.hard, ...VERBAL_BANK.odd]
allRows.forEach(r => {
  if (new Set(r[2]).size !== 3 || r[2].includes(r[1])) { bad++; console.log('FAIL verbal row', r[0]) }
  if (!lengthBalanced(r)) { bad++; console.log('FAIL verbal option lengths', r[0], '->', r[1]) }
})
if (allRows.length < 45) { bad++; console.log('FAIL verbal bank has', allRows.length, 'items, want 45+') }
if (new Set(allRows.map(r => r[0])).size !== allRows.length) { bad++; console.log('FAIL duplicate verbal prompt') }
// grammar/plural guards seen in review
const texts = new Set<string>()
for (let i = 0; i < 400; i++) buildSnapshot(`seed-${i}`, true).forEach(it => texts.add(it.prompt + '|' + it.choices.join('|') + '|' + it.explain))
for (const t of texts) if (/\b1 (minutes|hours)\b|is contaminated leads|Whale, bat, dolphin/.test(t)) { bad++; console.log('FAIL text', t.slice(0, 80)) }
console.log(`verbal bank: ${allRows.length} items`)
console.log(bad ? `${bad} problems` : `All ${n} items passed their own proofs; ${prompts.size} distinct prompts over 400 snapshots`)
process.exit(bad ? 1 : 0)
