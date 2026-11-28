// Question *forms* that multiply variety without arithmetic:
//   scenarios  – a short situation with permuted details → "which concept is at work?"
//   groups     – "which of these belongs / does NOT belong to …?"
//   sequences  – "which step comes right after / before …?"
// Content is data (see the *_data files); the forms turn it into thousands of distinct prompts.
import type { Gen, Level, Rng, Spec } from '../types'
import { pick, shuffle } from '../util'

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
}

function fill(rng: Rng, template: string, slots: Record<string, string[]>): string {
  const chosen: Record<string, string> = {}
  return template.replace(/\{(\w+)\}/g, (_, k: string) => {
    if (!(k in chosen)) chosen[k] = pick(rng, slots[k] ?? [k])
    return chosen[k]
  })
}

export function scenarioGens(set: ScenarioSet): Gen[] {
  return ([1, 2, 3] as Level[]).flatMap(level => {
    const here = set.concepts.filter(c => c.level === level)
    if (!here.length) return []
    return [
      // reverse: which of these situations is an example of the named concept?
      g(level, set.topic, rng => {
        const c = pick(rng, here)
        const others = shuffle(rng, set.concepts.filter(o => o.name !== c.name)).slice(0, 5)
        const say = (k: Concept) => {
          const t = fill(rng, pick(rng, k.templates), set.slots)
          return t[0].toUpperCase() + t.slice(1)
        }
        return { topic: set.topic, prompt: `Which of these situations is an example of: ${c.name}?`, correct: say(c), wrong: others.map(say), hint: c.hint, explanation: `${cap(c.name)}: ${c.why}` }
      }),
      g(level, set.topic, rng => {
        const c = pick(rng, here)
        const raw = fill(rng, pick(rng, c.templates), set.slots)
        const situation = raw[0].toUpperCase() + raw.slice(1)
        const others = shuffle(rng, set.concepts.filter(o => o.name !== c.name)).map(o => o.name)
        return { topic: set.topic, prompt: `${situation}\n\n${set.ask}`, correct: c.name, wrong: others.slice(0, 5), hint: c.hint, explanation: `${cap(c.name)}: ${c.why}` }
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

export function groupGens(groups: Group[]): Gen[] {
  return groups.flatMap(gr => {
    const out: Gen[] = []
    const list = gr.members.join(', ')
    if (gr.decoys.length >= 3 && gr.members.length >= 1)
      out.push(
        g(gr.level, gr.topic, rng => {
          const m = pick(rng, gr.members)
          return { topic: gr.topic, prompt: `Which of these is one of ${gr.label}?`, correct: m, wrong: shuffle(rng, gr.decoys).slice(0, 4), hint: 'Recall the full list, then spot the one that is on it.', explanation: `${cap(gr.label)}: ${list}.${gr.note ? ' ' + gr.note : ''}` }
        }),
      )
    if (gr.members.length >= 4 && gr.decoys.length >= 1)
      out.push(
        g(gr.level, gr.topic, rng => {
          const d = pick(rng, gr.decoys)
          return { topic: gr.topic, prompt: `Which of these is NOT one of ${gr.label}?`, correct: d, wrong: shuffle(rng, gr.members).slice(0, 4), hint: 'Three or four of these belong to the list; one is an outsider.', explanation: `${cap(gr.label)}: ${list}. “${d}” is not on that list.${gr.note ? ' ' + gr.note : ''}` }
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

export function sequenceGens(seqs: Sequence[]): Gen[] {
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
          return { topic: sq.topic, prompt: `In ${sq.label}, which step comes right after “${a}”?`, correct: b, wrong: shuffle(rng, pool([a, b])).slice(0, 5), hint: 'Picture the sequence from the start.', explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}` }
        }),
        g(sq.level, sq.topic, rng => {
          const i = 1 + Math.floor(rng() * (n - 1))
          const a = sq.items[i], b = sq.items[i - 1]
          return { topic: sq.topic, prompt: `In ${sq.label}, which step comes right before “${a}”?`, correct: b, wrong: shuffle(rng, pool([a, b])).slice(0, 5), hint: 'Walk the sequence backward.', explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}` }
        }),
      )
    // first / last
    if (pool([]).length >= 5)
      out.push(
        g(sq.level, sq.topic, rng => {
          const first = rng() < 0.5
          const target = first ? sq.items[0] : sq.items[n - 1]
          return { topic: sq.topic, prompt: `In ${sq.label}, which step is ${first ? 'first' : 'last'}?`, correct: target, wrong: shuffle(rng, pool([target])).slice(0, 5), hint: first ? 'Where does it start?' : 'How does it end?', explanation: `${cap(sq.label)}: ${sq.items.join(' → ')}.${sq.note ? ' ' + sq.note : ''}` }
        }),
      )
    return out
  })
}
