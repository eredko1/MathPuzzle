// Question *forms* that multiply variety without arithmetic:
//   scenarios  – a short situation with permuted details → "which concept is at work?"
//   groups     – "which of these belongs / does NOT belong to …?"
//   sequences  – "which step comes right after / before …?"
// Content is data (see the *_data files); the forms turn it into thousands of distinct prompts.
import type { Gen, Kind, Level, Rng, Spec } from '../types'
import { pick, shuffle } from '../util'
import { EXTRA_TEMPLATES } from './templates_more'

const g = (level: Level, topic: string, make: (rng: Rng) => Spec): Gen => ({ level, topic, make })
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

// ------------------------------------------------------------------ scenarios
export interface Concept {
  name: string
  level: Level
  /** Situations using {slot} placeholders; each is a complete sentence or two. */
  templates: string[]
  /** One-line nudge that does not name the concept. */
  hint: string
  /** Why this concept fits (shown as the explanation). */
  why: string
}
export interface ScenarioSet {
  topic: string
  /** The closing question, e.g. "Which concept best explains this?" */
  ask: string
  concepts: Concept[]
  slots: Record<string, string[]>
  /** Slot names whose values are index-aligned, so a product always comes with its own kind of buyer. */
  aligned?: string[]
}

function fill(rng: Rng, template: string, slots: Record<string, string[]>, aligned: string[] = []): string {
  const chosen: Record<string, string> = {}
  const idx = aligned.length ? Math.floor(rng() * (slots[aligned[0]]?.length ?? 1)) : 0
  return template.replace(/\{(\w+)\}/g, (_, k: string) => {
    if (!(k in chosen)) chosen[k] = aligned.includes(k) ? slots[k][idx % slots[k].length] : pick(rng, slots[k] ?? [k])
    return chosen[k]
  })
}

const tag = (gens: Gen[], kind: Kind): Gen[] => gens.map(x => ({ ...x, kind }))
export const scenarioGens = (set: ScenarioSet) => tag(scenarioGens0(set), 'scenario')
function scenarioGens0(set0: ScenarioSet): Gen[] {
  // merge in extra situations so one idea comes with several stories
  const set: ScenarioSet = { ...set0, concepts: set0.concepts.map(c => ({ ...c, templates: [...c.templates, ...(EXTRA_TEMPLATES[`${set0.topic}|${c.name}`] ?? [])] })) }
  return ([1, 2, 3] as Level[]).flatMap(level => {
    const here = set.concepts.filter(c => c.level === level)
    if (!here.length) return []
    return [
      // reverse: which of these situations is an example of the named concept?
      g(level, set.topic, rng => {
        const c = pick(rng, here)
        const others = shuffle(rng, set.concepts.filter(o => o.name !== c.name)).slice(0, 5)
        const say = (k: Concept) => {
          const t = fill(rng, pick(rng, k.templates), set.slots, set.aligned)
          return t[0].toUpperCase() + t.slice(1)
        }
        const shown = others.map(o => ({ o, text: say(o) }))
        const notes: Record<string, string> = {}
        shown.forEach(({ o, text }) => (notes[text] = `This one shows ${o.name.toLowerCase()}: ${o.why}`))
        return { topic: set.topic, prompt: `Which of these situations is an example of: ${c.name}?`, correct: say(c), wrong: shown.map(x => x.text), notes, hint: c.hint, explanation: `${cap(c.name)}: ${c.why}`, concept: `${set.topic}|${c.name}`, kind: 'scenario' }
      }),
      g(level, set.topic, rng => {
        const c = pick(rng, here)
        const raw = fill(rng, pick(rng, c.templates), set.slots, set.aligned)
        const situation = raw[0].toUpperCase() + raw.slice(1)
        const others = shuffle(rng, set.concepts.filter(o => o.name !== c.name)).map(o => o.name)
        const notes: Record<string, string> = {}
        set.concepts.forEach(o => (notes[o.name] = `${cap(o.name)} would mean ${o.why}`))
        return { topic: set.topic, prompt: `${situation}\n\n${set.ask}`, correct: c.name, wrong: others.slice(0, 5), notes, hint: c.hint, explanation: `${cap(c.name)}: ${c.why}`, concept: `${set.topic}|${c.name}`, kind: 'scenario' }
      }),
    ]
  })
}

// ------------------------------------------------------------------ groups
export interface Group {
  topic: string
  /** Phrase that completes "one of …", e.g. "Porter’s five forces". */
  label: string
  level: Level
  members: string[]
  /** Plausible things that are NOT members (needs at least 3). */
  decoys: string[]
  /** Optional teaching note shown after answering. */
  note?: string
}

export const groupGens = (groups: Group[]) => tag(groupGens0(groups), 'group')
function groupGens0(groups: Group[]): Gen[] {
  return groups.flatMap(gr => {
    const out: Gen[] = []
    const list = gr.members.join(', ')
    if (gr.decoys.length >= 3 && gr.members.length >= 1)
      out.push(
        g(gr.level, gr.topic, rng => {
          const m = pick(rng, gr.members)
          return { topic: gr.topic, prompt: `Which of these is one of ${gr.label}?`, correct: m, wrong: shuffle(rng, gr.decoys).slice(0, 4), notes: Object.fromEntries(gr.decoys.map(d => [d, `“${d}” is not one of ${gr.label}.`])), hint: 'Recall the full list, then spot the one that is on it.', explanation: `${cap(gr.label)}: ${list}.${gr.note ? ' ' + gr.note : ''}`, concept: `group|${gr.label}`, kind: 'group' }
        }),
      )
    if (gr.members.length >= 4 && gr.decoys.length >= 1)
      out.push(
        g(gr.level, gr.topic, rng => {
          const d = pick(rng, gr.decoys)
          return { topic: gr.topic, prompt: `Which of these is NOT one of ${gr.label}?`, correct: d, wrong: shuffle(rng, gr.members).slice(0, 4), notes: Object.fromEntries(gr.members.map(m => [m, `“${m}” is one of ${gr.label}.`])), hint: 'Three or four of these belong to the list; one is an outsider.', explanation: `${cap(gr.label)}: ${list}. “${d}” is not on that list.${gr.note ? ' ' + gr.note : ''}`, concept: `group|${gr.label}`, kind: 'group' }
        }),
      )
    return out
  })
}

// ------------------------------------------------------------------ sequences
export interface Sequence {
  topic: string
  /** e.g. "Tuckman’s stages of team development" */
  label: string
  level: Level
  items: string[]
  /** Extra plausible wrong answers so short lists still give four choices. */
  extra?: string[]
  note?: string
}

export const sequenceGens = (seqs: Sequence[]) => tag(sequenceGens0(seqs), 'sequence')
function sequenceGens0(seqs: Sequence[]): Gen[] {
  return seqs.flatMap(sq => {
    const n = sq.items.length
    const pool = (not: string[]) => [...sq.items.filter(x => !not.includes(x)), ...(sq.extra ?? [])]
    const out: Gen[] = []
    // after
    if (n >= 3 && pool([]).length >= 5)
      out.push(
        g(sq.level, sq.topic, rng => {
          const i = Math.floor(rng() * (n - 1))
          const a = sq.items[i], b = sq.items[i + 1]
          return { topic: sq.topic, prompt: `In ${sq.label}, which step comes right after “${a}”?`, correct: b, wrong: shuffle(rng, pool([a, b])).slice(0, 5), notes: Object.fromEntries(pool([a, b]).map(w => [w, sq.items.includes(w) ? `“${w}” is step ${sq.items.indexOf(w) + 1}, not the one right after “${a}”.` : `“${w}” is not a step in this sequence.`])), hint: `It is step ${i + 2} of ${n} in the sequence.`, explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}`, concept: `seq|${sq.label}`, kind: 'sequence' }
        }),
        g(sq.level, sq.topic, rng => {
          const i = 1 + Math.floor(rng() * (n - 1))
          const a = sq.items[i], b = sq.items[i - 1]
          return { topic: sq.topic, prompt: `In ${sq.label}, which step comes right before “${a}”?`, correct: b, wrong: shuffle(rng, pool([a, b])).slice(0, 5), notes: Object.fromEntries(pool([a, b]).map(w => [w, sq.items.includes(w) ? `“${w}” is step ${sq.items.indexOf(w) + 1}, not the one right before “${a}”.` : `“${w}” is not a step in this sequence.`])), hint: `It is step ${i} of ${n} in the sequence.`, explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}`, concept: `seq|${sq.label}`, kind: 'sequence' }
        }),
      )
    // first / last
    if (pool([]).length >= 5)
      out.push(
        g(sq.level, sq.topic, rng => {
          const first = rng() < 0.5
          const target = first ? sq.items[0] : sq.items[n - 1]
          return { topic: sq.topic, prompt: `In ${sq.label}, which step is ${first ? 'first' : 'last'}?`, correct: target, wrong: shuffle(rng, pool([target])).slice(0, 5), hint: first ? 'Where does it start?' : 'How does it end?', explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}`, concept: `seq|${sq.label}`, kind: 'sequence' }
        }),
      )
    return out
  })
}
