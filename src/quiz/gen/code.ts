import type { Gen } from '../types'
import { CODE_ITEMS, type CodeItem, type Lang } from '../code/items'

const LANG: Record<Lang, string> = { c: 'C', python: 'Python', js: 'JavaScript' }
const FENCE: Record<Lang, string> = { c: 'c', python: 'python', js: 'js' }
const tick = (s: string) => '`' + s + '`'
const block = (code: string) => '```\n' + code + '\n```'

function spec(it: CodeItem, n: number) {
  const topic = `${LANG[it.lang]}: ${it.kind === 'output' ? 'predict the output' : 'find the bug'}`
  const notes: Record<string, string> = {}
  for (const [k, v] of Object.entries(it.notes ?? {})) notes[tick(k)] = v
  const prompt =
    it.kind === 'output'
      ? `What does this ${LANG[it.lang]} program print?\n${block(it.code)}`
      : `This ${LANG[it.lang]} program should print ${tick(it.expect ?? '')}, but it doesn’t. Which replacement for ${tick(it.slot ?? '')} fixes it?\n${block(it.code)}`
  return {
    topic,
    prompt,
    correct: tick(it.correct),
    wrong: it.wrong.map(tick),
    hint: it.hint,
    explanation: it.why,
    concept: `code|${FENCE[it.lang]}|${it.idea ?? n}`,
    kind: 'scenario' as const,
    notes,
  }
}

/** One generator per verified program (scripts/verify-code.ts actually runs every one). */
export const codeGens: Gen[] = CODE_ITEMS.map((it, n) => ({ level: it.level, topic: spec(it, n).topic, kind: 'scenario', make: () => spec(it, n) }))
