// Runs every coding question for real: compiles/executes the program and checks the stated answer. For "fix" items it also
// proves that each wrong replacement does NOT produce the expected output.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { CODE_ITEMS, type Lang } from '../src/quiz/code/items'

const dir = mkdtempSync(path.join(tmpdir(), 'code-'))
const norm = (s: string) => s.replace(/\s+/g, ' ').trim()
function run(lang: Lang, code: string): string {
  try {
    if (lang === 'c') {
      const f = path.join(dir, 't.c')
      writeFileSync(f, code)
      execFileSync('gcc', ['-w', '-std=c11', '-o', path.join(dir, 't'), f], { stdio: 'pipe', timeout: 20000 })
      return norm(execFileSync(path.join(dir, 't'), { timeout: 5000 }).toString())
    }
    const f = path.join(dir, lang === 'python' ? 't.py' : 't.js')
    writeFileSync(f, code)
    return norm(execFileSync(lang === 'python' ? 'python3' : 'node', [f], { stdio: 'pipe', timeout: 10000 }).toString())
  } catch (e) {
    return `ERROR:${String((e as Error).message).slice(0, 40)}`
  }
}

let bad = 0
const fail = (m: string) => {
  bad++
  console.log('FAIL', m)
}
CODE_ITEMS.forEach((it, n) => {
  const tag = `#${n} ${it.lang} ${it.kind}`
  const opts = [it.correct, ...it.wrong]
  if (new Set(opts).size !== 4) fail(`${tag}: choices not distinct`)
  if (it.kind === 'output') {
    const got = run(it.lang, it.code)
    if (got !== norm(it.correct)) fail(`${tag}: program printed "${got}", item says "${it.correct}"`)
    it.wrong.forEach(w => norm(w) === got && fail(`${tag}: a wrong option equals the real output: ${w}`))
  } else {
    if (!it.slot || it.code.split(it.slot).length !== 2) return fail(`${tag}: slot must appear exactly once`)
    const expect = norm(it.expect ?? '')
    const good = run(it.lang, it.code.replace(it.slot, it.correct))
    if (good !== expect) fail(`${tag}: correct fix printed "${good}", expected "${expect}"`)
    it.wrong.forEach(w => {
      const out = run(it.lang, it.code.replace(it.slot!, w))
      if (out === expect) fail(`${tag}: wrong option also works: ${w}`)
    })
  }
})
console.log(bad ? `${bad} problems in ${CODE_ITEMS.length} code items` : `All ${CODE_ITEMS.length} code items verified by running them`)
process.exit(bad ? 1 : 0)
