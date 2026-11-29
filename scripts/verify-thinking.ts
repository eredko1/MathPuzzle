import { buildSnapshot, DOMAINS } from '../src/thinking/items'
let bad = 0, n = 0
const prompts = new Set<string>()
for (let i = 0; i < 400; i++) {
  const snap = buildSnapshot(`seed-${i}`)
  if (snap.length !== 12) { bad++; console.log('FAIL: not 12 items'); continue }
  snap.forEach((it, k) => {
    n++
    if (!it.check()) { bad++; console.log('FAIL', i, k, it.domain, it.prompt) }
    if (it.choices.length !== 4 || it.answer < 0 || it.answer > 3) { bad++; console.log('FAIL shape', it.prompt) }
    if (!it.explain || /NaN|undefined|\$/.test(it.prompt + it.explain + it.choices.join())) { bad++; console.log('FAIL text', it.prompt) }
    if (DOMAINS[k % 4] !== it.domain) { bad++; console.log('FAIL domain order', k) }
    prompts.add(it.prompt)
  })
}
console.log(bad ? `${bad} problems` : `All ${n} items passed their own proofs; ${prompts.size} distinct prompts over 400 snapshots`)
process.exit(bad ? 1 : 0)
