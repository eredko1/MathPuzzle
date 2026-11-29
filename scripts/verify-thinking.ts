import { buildSnapshot, DOMAINS, QUICK_DOMAINS } from '../src/thinking/items'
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
console.log(bad ? `${bad} problems` : `All ${n} items passed their own proofs; ${prompts.size} distinct prompts over 400 snapshots`)
process.exit(bad ? 1 : 0)
