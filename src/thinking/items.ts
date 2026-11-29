// Thinking-skills snapshot: 12 short puzzles (4 skills × 3, easy → harder). Everything is generated from a seed and
// carries its own `check()` so scripts/verify-thinking.ts can prove each item has exactly one right answer.
import { pick, randInt, rngFor, shuffle } from '../quiz/util'
import type { Rng } from '../quiz/types'

export type Domain = 'patterns' | 'logic' | 'verbal' | 'numbers'
export interface ThinkItem {
  domain: Domain
  prompt: string
  choices: string[]
  answer: number
  explain: string
  check: () => boolean
}

export const DOMAINS: Domain[] = ['patterns', 'logic', 'verbal', 'numbers']
export const DOMAIN_INFO: Record<Domain, { name: string; blurb: string; strong: string; tips: string[]; subject: 'math' | 'cs' | 'english'; topic?: string }> = {
  patterns: {
    name: 'Patterns',
    blurb: 'Spotting the rule hiding in a sequence',
    strong: 'You find the rule behind a sequence quickly.',
    subject: 'math',
    tips: [
      'Write the gaps between terms, then the gaps between the gaps. Most sequences give way by the second layer.',
      'Test your rule on every step before trusting it. A rule that explains only some steps is a guess.',
      'If odd and even positions behave differently, split the sequence into two interleaved ones.',
    ],
  },
  logic: {
    name: 'Logic',
    blurb: 'Reasoning from statements to what must be true',
    strong: 'You reason carefully from what is given to what must follow.',
    subject: 'cs',
    topic: 'Boolean logic',
    tips: [
      'For “if P then Q”, only two moves are safe: P is true, so Q is true; or Q is false, so P is false. The other two are traps.',
      'Ask “could this be false while everything I was told is true?” If yes, it does not follow.',
      'Turn ordering puzzles into a vertical list and slot each clue in. Sketching beats holding it in your head.',
    ],
  },
  verbal: {
    name: 'Words',
    blurb: 'Seeing relationships between ideas',
    strong: 'You see how ideas relate, which is the root of good analogies and writing.',
    subject: 'english',
    tips: [
      'Name the relationship in a short sentence first (“a seed becomes a tree”) before looking at the options.',
      'When picking an odd one out, find the property three of them share, then check the fourth lacks it.',
      'Reading widely and looking up one new word a day compounds faster than it feels.',
    ],
  },
  numbers: {
    name: 'Numbers',
    blurb: 'Quick quantitative reasoning',
    strong: 'You reason about quantities fluently without reaching for a calculator.',
    subject: 'math',
    tips: [
      'Convert words to a tiny equation before you compute. “Rises by 20%” is × 1.2.',
      'Estimate first. If your exact answer disagrees with your rough one, find out why.',
      'For rates, think “per hour” and add rates, not times.',
    ],
  },
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Wrong options: distinct from the answer and each other; padded so there are always three. */
function distract(correct: number, cands: number[], fmt: (n: number) => string = String): string[] {
  const seen = new Set<number>([correct])
  const out: number[] = []
  for (const c of cands) if (Number.isFinite(c) && c >= 0 && !seen.has(c)) (seen.add(c), out.push(c))
  for (let k = 1; out.length < 3; k++) for (const c of [correct + k, correct - k]) if (out.length < 3 && c >= 0 && !seen.has(c)) (seen.add(c), out.push(c))
  return out.slice(0, 3).map(fmt)
}
function assemble(rng: Rng, domain: Domain, prompt: string, correct: string, wrong: string[], explain: string, check: () => boolean): ThinkItem {
  const choices = shuffle(rng, [correct, ...wrong])
  const ok = () => check() && new Set(choices).size === 4 && choices.length === 4 && choices.filter(c => c === correct).length === 1
  return { domain, prompt, choices, answer: choices.indexOf(correct), explain, check: ok }
}
const diffs = (a: number[]) => a.slice(1).map((x, i) => x - a[i])
const constant = (a: number[]) => a.every(x => x === a[0])

// ------------------------------------------------------------------ patterns
function patternEasy(rng: Rng): ThinkItem {
  if (rng() < 0.5) {
    const a = randInt(rng, 2, 20), d = randInt(rng, 3, 9)
    const seq = Array.from({ length: 6 }, (_, i) => a + i * d)
    const ans = seq[5]
    return assemble(rng, 'patterns', `What comes next?\n${seq.slice(0, 5).join(', ')}, ?`, String(ans), distract(ans, [ans + 1, ans - 1, ans + d], String), `Each step adds ${d}, so the next term is ${seq[4]} + ${d} = ${ans}.`, () => constant(diffs(seq)) && diffs(seq)[0] === d)
  }
  const a = randInt(rng, 1, 4), r = pick(rng, [2, 3])
  const seq = Array.from({ length: 6 }, (_, i) => a * r ** i)
  const ans = seq[5]
  return assemble(rng, 'patterns', `What comes next?\n${seq.slice(0, 5).join(', ')}, ?`, String(ans), distract(ans, [2 * seq[4] - seq[3], ans + 1, ans - 1], String), `Each term is ${r} times the one before it, so the next is ${seq[4]} × ${r} = ${ans}.`, () => seq.slice(1).every((x, i) => x === seq[i] * r))
}

function patternMid(rng: Rng): ThinkItem {
  if (rng() < 0.5) {
    const s = randInt(rng, 0, 5), g0 = randInt(rng, 1, 2)
    const idx = [s]
    for (let i = 0; i < 5; i++) idx.push(idx[i] + g0 + i)
    const L = (n: number) => String.fromCharCode(65 + n)
    const ans = idx[5]
    const wrongIdx = distract(ans, [ans - 1, ans + 1, ans - 2, ans + 2]).map(Number)
    return assemble(rng, 'patterns', `What letter comes next?\n${idx.slice(0, 5).map(L).join(', ')}, ?`, L(ans), wrongIdx.map(L), `The gaps between letters grow by one each time (${diffs(idx.slice(0, 5)).join(', ')}, then ${g0 + 4}), landing on ${L(ans)}.`, () => constant(diffs(diffs(idx))) && diffs(diffs(idx))[0] === 1 && ans < 26)
  }
  const s = randInt(rng, 1, 6), g0 = randInt(rng, 1, 3), inc = randInt(rng, 1, 2)
  const seq = [s]
  for (let i = 0; i < 6; i++) seq.push(seq[i] + g0 + i * inc)
  const ans = seq[6], lastGap = seq[5] - seq[4]
  return assemble(rng, 'patterns', `What comes next?\n${seq.slice(0, 6).join(', ')}, ?`, String(ans), distract(ans, [seq[5] + lastGap, ans + 1, ans - 1, ans + 2], String), `The gaps are ${diffs(seq.slice(0, 6)).join(', ')}: they grow by ${inc} each step. The next gap is ${ans - seq[5]}, so the answer is ${ans}.`, () => constant(diffs(diffs(seq))) && diffs(diffs(seq))[0] === inc)
}

function patternHard(rng: Rng): ThinkItem {
  if (rng() < 0.5) {
    const a = randInt(rng, 2, 9), d1 = randInt(rng, 2, 4), b = randInt(rng, 10, 30), d2 = randInt(rng, 5, 11)
    const A = [0, 1, 2, 3].map(i => a + i * d1), B = [0, 1, 2, 3].map(i => b + i * d2)
    const seq = [A[0], B[0], A[1], B[1], A[2], B[2], A[3], B[3]]
    const ans = B[3]
    return assemble(rng, 'patterns', `Two patterns are woven together. What comes next?\n${seq.slice(0, 7).join(', ')}, ?`, String(ans), distract(ans, [a + 4 * d1, ans + d2, ans - 1, ans + 1], String), `Take every other term. One thread is ${A.join(', ')} (adds ${d1}); the other is ${B.slice(0, 3).join(', ')}… (adds ${d2}). The next term belongs to the second thread: ${B[2]} + ${d2} = ${ans}.`, () => constant(diffs(A)) && constant(diffs(B)) && seq[7] === ans)
  }
  const m = pick(rng, [2, 3]), k = randInt(rng, 1, 5), t0 = randInt(rng, 1, 4)
  const t = [t0]
  for (let i = 0; i < 6; i++) t.push(i % 2 === 0 ? t[i] * m : t[i] + k)
  const ans = t[6]
  return assemble(rng, 'patterns', `The rule alternates between two steps. What comes next?\n${t.slice(0, 6).join(', ')}, ?`, String(ans), distract(ans, [t[5] * m, t[5] + (t[5] - t[4]), ans + 1, ans - 1], String), `The steps alternate: multiply by ${m}, add ${k}, multiply by ${m}, add ${k}… After ${t[5]} (reached by multiplying) comes “add ${k}”: ${t[5]} + ${k} = ${ans}.`, () => t.slice(1).every((x, i) => x === (i % 2 === 0 ? t[i] * m : t[i] + k)))
}

// ------------------------------------------------------------------ logic
const PEOPLE = ['Maya', 'Raj', 'Chen', 'Sofia', 'Omar', 'Ines', 'Tomas', 'Aiko']
const SCALES = [
  { more: 'older than', less: 'younger than', top: 'oldest' },
  { more: 'taller than', less: 'shorter than', top: 'tallest' },
  { more: 'faster than', less: 'slower than', top: 'fastest' },
] as const

function permutations<T>(a: T[]): T[][] {
  if (a.length <= 1) return [a]
  return a.flatMap((x, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]))
}

function logicOrder(rng: Rng): ThinkItem {
  const names = shuffle(rng, PEOPLE).slice(0, 4) // names[0] is the true top, names[3] the bottom
  const sc = pick(rng, SCALES)
  const rel: [string, string][] = [[names[0], names[1]], [names[1], names[2]], [names[2], names[3]]] // [higher, lower]
  const clues = shuffle(rng, rel).map(([hi, lo]) => (rng() < 0.5 ? `${hi} is ${sc.more} ${lo}.` : `${lo} is ${sc.less} ${hi}.`))
  const rank = pick(rng, [2, 3]) // second or third
  const ans = names[rank - 1]
  const word = rank === 2 ? `second-${sc.top}` : `third-${sc.top}`
  const wrong = names.filter(n => n !== ans)
  return assemble(rng, 'logic', `${clues.join(' ')}\nWho is the ${word}?`, ans, wrong, `Chain the clues into one line: ${names.join(' > ')} (${sc.top} first). The ${word} is ${ans}.`, () => {
    const ok = permutations(names).filter(p => rel.every(([hi, lo]) => p.indexOf(hi) < p.indexOf(lo)))
    return ok.length === 1 && ok[0][rank - 1] === ans
  })
}

const IFS = [
  { p: 'the server is overloaded', np: 'the server is not overloaded', q: 'the dashboard turns red', nq: 'the dashboard is not red' },
  { p: 'the build passes', np: 'the build does not pass', q: 'the release goes out', nq: 'the release does not go out' },
  { p: 'the sensor is faulty', np: 'the sensor is not faulty', q: 'the alarm sounds', nq: 'the alarm does not sound' },
  { p: 'the customer renews', np: 'the customer does not renew', q: 'the account stays active', nq: 'the account does not stay active' },
  { p: 'the bridge is overloaded', np: 'the bridge is not overloaded', q: 'the warning light comes on', nq: 'the warning light stays off' },
  { p: 'the experiment is contaminated', np: 'the experiment is not contaminated', q: 'the control group changes', nq: 'the control group does not change' },
  { p: 'the budget is approved', np: 'the budget is not approved', q: 'hiring begins', nq: 'hiring does not begin' },
  { p: 'the flight is delayed', np: 'the flight is not delayed', q: 'the gate agent makes an announcement', nq: 'the gate agent makes no announcement' },
]

/** Is `concl` true in every (p, q) world that satisfies the rule "if p then q" and the observation? */
const certain = (obs: (p: boolean, q: boolean) => boolean, concl: (p: boolean, q: boolean) => boolean) =>
  [false, true].every(p => [false, true].every(q => !(( !p || q) && obs(p, q)) || concl(p, q)))

function logicIf(rng: Rng): ThinkItem {
  const s = pick(rng, IFS)
  const form = pick(rng, ['mt', 'ac', 'da'] as const)
  const rule = `Assume this rule always holds: if ${s.p}, then ${s.q}.`
  if (form === 'mt')
    return assemble(rng, 'logic', `${rule}\nObservation: ${s.nq}.\nWhich conclusion is certain?`, cap(s.np) + '.', [cap(s.p) + '.', cap(s.q) + '.', 'Nothing certain follows.'], `If ${s.p} always led to ${s.q}, then seeing ${s.nq} rules out ${s.p}. (If the cause had happened, the effect would be there.)`, () => certain((_p, q) => !q, (p) => !p) && !certain((_p, q) => !q, p => p) && !certain((_p, q) => !q, (_p, q) => q))
  if (form === 'ac')
    return assemble(rng, 'logic', `${rule}\nObservation: ${s.q}.\nWhich conclusion is certain?`, 'Nothing certain follows about the cause.', [cap(s.p) + '.', cap(s.np) + '.', 'The rule must be wrong.'], `The rule says what ${s.p} leads to, not that it is the only way to get “${s.q}”. Something else could produce the same result.`, () => !certain((_p, q) => q, p => p) && !certain((_p, q) => q, p => !p))
  return assemble(rng, 'logic', `${rule}\nObservation: ${s.np}.\nWhich conclusion is certain?`, 'Nothing certain follows about the effect.', [cap(s.q) + '.', cap(s.nq) + '.', 'The rule must be wrong.'], `The rule only speaks about the case where ${s.p}. When it is not, the effect might still happen for another reason.`, () => !certain(p => !p, (_p, q) => q) && !certain(p => !p, (_p, q) => !q))
}

type Mood = 'all' | 'no' | 'some' | 'somenot'
const MOODS: Mood[] = ['all', 'no', 'some', 'somenot']
const inSet = (t: number, i: number) => (t >> i) & 1
const holds = (m: Mood, x: number, y: number, model: number[]) =>
  m === 'all' ? model.every(t => !inSet(t, x) || inSet(t, y)) : m === 'no' ? model.every(t => !(inSet(t, x) && inSet(t, y))) : m === 'some' ? model.some(t => inSet(t, x) && inSet(t, y)) : model.some(t => inSet(t, x) && !inSet(t, y))
/** Every way three groups could be populated: each of the 8 membership types is present or absent. */
const MODELS: number[][] = Array.from({ length: 256 }, (_, mask) => [0, 1, 2, 3, 4, 5, 6, 7].filter(t => (mask >> t) & 1))
const NONEMPTY = MODELS.filter(m => [0, 1, 2].every(i => m.some(t => inSet(t, i))))
const TERMS = ['engineers', 'planners', 'runners', 'writers', 'sailors', 'chefs', 'pilots', 'poets']
const sentence = (m: Mood, X: string, Y: string) => (m === 'all' ? `All ${X} are ${Y}.` : m === 'no' ? `No ${X} are ${Y}.` : m === 'some' ? `Some ${X} are ${Y}.` : `Some ${X} are not ${Y}.`)

function logicSyllogism(rng: Rng): ThinkItem {
  for (;;) {
    const [A, B, C] = shuffle(rng, TERMS).slice(0, 3)
    const m1 = pick(rng, MOODS), m2 = pick(rng, MOODS)
    const f1 = rng() < 0.5, f2 = rng() < 0.5
    const p1: [Mood, number, number] = f1 ? [m1, 0, 1] : [m1, 1, 0]
    const p2: [Mood, number, number] = f2 ? [m2, 1, 2] : [m2, 2, 1]
    const sat = MODELS.filter(md => holds(...p1, md) && holds(...p2, md))
    const satNonEmpty = NONEMPTY.filter(md => holds(...p1, md) && holds(...p2, md))
    const names = [A, B, C]
    const cands = ([[0, 2], [2, 0]] as const).flatMap(([x, y]) => MOODS.map(m => ({ m, x, y })))
    const valid = cands.filter(c => sat.every(md => holds(c.m, c.x, c.y, md)))
    // wrong options must fail even if every group is assumed non-empty, so no option rests on a technicality
    const bad = cands.filter(c => satNonEmpty.some(md => !holds(c.m, c.x, c.y, md)))
    if (!valid.length || bad.length < 3 || !satNonEmpty.length) continue
    const good = pick(rng, valid)
    const wrong = shuffle(rng, bad).slice(0, 3)
    const text = (c: { m: Mood; x: number; y: number }) => sentence(c.m, names[c.x], names[c.y])
    const s1 = sentence(p1[0], names[p1[1]], names[p1[2]]), s2 = sentence(p2[0], names[p2[1]], names[p2[2]])
    return assemble(rng, 'logic', `Assume both statements are true.\n1. ${s1}\n2. ${s2}\nWhich conclusion must also be true?`, text(good), wrong.map(text), `Picture every way the groups could overlap while both statements stay true. “${text(good).replace(/\.$/, '')}” holds in all of them; each other option can be false in at least one.`, () => sat.length > 0 && sat.every(md => holds(good.m, good.x, good.y, md)) && wrong.every(w => satNonEmpty.some(md => !holds(w.m, w.x, w.y, md))))
  }
}

// ------------------------------------------------------------------ words
const ANALOGY_EASY: [string, string, string[], string][] = [
  ['Hot is to cold as tall is to…', 'short', ['wide', 'high', 'big'], 'Each pair are opposites.'],
  ['Pilot is to cockpit as surgeon is to…', 'operating room', ['scalpel', 'patient', 'stethoscope'], 'A pilot works in a cockpit; a surgeon works in an operating room (the place where the job happens).'],
  ['Chapter is to book as scene is to…', 'play', ['actor', 'stage', 'audience'], 'A chapter is a part of a book; a scene is a part of a play.'],
  ['Seed is to tree as egg is to…', 'bird', ['nest', 'shell', 'feather'], 'The first is what the second grows from.'],
  ['Whisper is to shout as stroll is to…', 'sprint', ['rest', 'walk', 'hike'], 'Each pair runs from gentle to intense versions of the same action.'],
  ['Sonnet is to poem as sedan is to…', 'car', ['engine', 'road', 'driver'], 'A sonnet is a kind of poem; a sedan is a kind of car.'],
]
const ANALOGY_HARD: [string, string, string[], string][] = [
  ['Thermometer is to temperature as scale is to…', 'weight', ['height', 'distance', 'speed'], 'An instrument and the quantity it measures.'],
  ['Brake is to stop as accelerator is to…', 'speed up', ['steer', 'park', 'reverse'], 'A control and the action it causes.'],
  ['Spark is to fire as virus is to…', 'illness', ['medicine', 'laboratory', 'hospital'], 'A cause and its effect.'],
  ['Cartographer is to map as architect is to…', 'blueprint', ['concrete', 'tenant', 'hammer'], 'A professional and the plan they produce.'],
  ['Prism is to splitting light as lens is to…', 'focusing light', ['creating light', 'storing light', 'blocking light'], 'A device and what it does to light.'],
  ['Overture is to finale as prologue is to…', 'epilogue', ['orchestra', 'composer', 'rehearsal'], 'The opening and the matching closing of a performance or story.'],
  ['Axiom is to theorem as premise is to…', 'conclusion', ['fallacy', 'evidence', 'debate'], 'The starting point and what is derived from it.'],
]
const ODD_ONE: [string, string, string[], string][] = [
  ['Which does not belong?\nTriangle, square, circle, hexagon', 'Circle', ['Triangle', 'Square', 'Hexagon'], 'The other three have straight sides.'],
  ['Which does not belong?\nCopper, iron, diamond, tin', 'Diamond', ['Copper', 'Iron', 'Tin'], 'The other three are metals.'],
  ['Which does not belong?\nWhale, bat, dolphin, shark', 'Shark', ['Whale', 'Bat', 'Dolphin'], 'The other three are mammals; a shark is a fish.'],
  ['Which does not belong?\nTuesday, March, Friday, Sunday', 'March', ['Tuesday', 'Friday', 'Sunday'], 'The other three are days of the week.'],
  ['Which does not belong?\nViolin, cello, flute, viola', 'Flute', ['Violin', 'Cello', 'Viola'], 'The other three are stringed instruments.'],
  ['Which does not belong?\nPhotosynthesis, respiration, fermentation, erosion', 'Erosion', ['Photosynthesis', 'Respiration', 'Fermentation'], 'The other three are processes in living things; erosion is geological.'],
  ['Which does not belong?\nIambic, trochee, dactyl, sonnet', 'Sonnet', ['Iambic', 'Trochee', 'Dactyl'], 'The other three are rhythmic patterns (feet); a sonnet is a poem form.'],
]
const verbal = (rng: Rng, row: [string, string, string[], string]) => {
  const [prompt, correct, wrong, why] = row
  return assemble(rng, 'verbal', prompt, correct, wrong, why, () => !wrong.includes(correct) && new Set(wrong).size === 3)
}

// ------------------------------------------------------------------ numbers
function numbersEasy(rng: Rng): ThinkItem {
  if (rng() < 0.5) {
    const p = pick(rng, [10, 20, 30, 50]), loss = (p * p) / 100
    const factor = ((10000 - p * p) / 10000).toString()
    return assemble(rng, 'numbers', `A price rises ${p}%, then falls ${p}%. Compared with the start, the final price is…`, `${loss}% lower`, ['The same as the start', `${p}% lower`, `${loss}% higher`], `Up ${p}% is × ${1 + p / 100}; down ${p}% is × ${1 - p / 100}. Together: × ${factor}, a little below the start. The fall applies to a larger number, so it takes off more than the rise added.`, () => Math.abs((1 + p / 100) * (1 - p / 100) - Number(factor)) < 1e-9)
  }
  const n = pick(rng, [5, 6, 8, 12]), m = pick(rng, [100, 50, 20, 30])
  const wrong = distract(n, [m, Math.round(m / n), 1], x => `${x} minutes`)
  return assemble(rng, 'numbers', `${n} machines make ${n} gadgets in ${n} minutes. How long would ${m} machines take to make ${m} gadgets?`, `${n} minutes`, wrong, `Each machine makes one gadget in ${n} minutes. Give every one of the ${m} machines its own gadget and they all finish together after ${n} minutes.`, () => m / (m / n) === n && !wrong.includes(`${n} minutes`))
}

function numbersMid(rng: Rng): ThinkItem {
  const n = pick(rng, [4, 5, 7]), a = randInt(rng, 10, 20), d = randInt(rng, 1, 3)
  const ans = a + (n + 1) * d
  return assemble(rng, 'numbers', `The average of ${n} numbers is ${a}. A new number is added and the average rises to ${a + d}. What is the new number?`, String(ans), distract(ans, [a + d, a + n * d, a + (n + 2) * d], String), `${n + 1} numbers averaging ${a + d} total ${(n + 1) * (a + d)}; the first ${n} total ${n * a}. The new number is the difference: ${(n + 1) * (a + d)} − ${n * a} = ${ans}.`, () => (n + 1) * (a + d) - n * a === ans)
}

const RATES: [number, number, number][] = [[6, 3, 2], [12, 4, 3], [15, 10, 6], [20, 5, 4], [30, 6, 5], [12, 6, 4]]
function numbersHard(rng: Rng): ThinkItem {
  const [a, b, h] = pick(rng, RATES)
  const wrong = distract(h, [(a + b) / 2, a + b, Math.min(a, b)], x => `${x} hours`)
  return assemble(rng, 'numbers', `One pipe fills a tank in ${a} hours; another fills it in ${b} hours. Working together, how long do they take?`, `${h} hours`, wrong, `Add rates, not times. Per hour they fill 1/${a} + 1/${b} of the tank = 1/${h}, so ${h} hours. (It must be quicker than the faster pipe alone.)`, () => Math.abs(1 / a + 1 / b - 1 / h) < 1e-9)
}

/** A fresh 12-item snapshot for the seed: four skills, each easy → harder. */
export function buildSnapshot(seed: string): ThinkItem[] {
  const rng = rngFor(`think:${seed}`)
  const analogyHard = shuffle(rng, ANALOGY_HARD)
  return [
    patternEasy(rng), logicOrder(rng), verbal(rng, pick(rng, ANALOGY_EASY)), numbersEasy(rng),
    patternMid(rng), logicIf(rng), verbal(rng, pick(rng, ODD_ONE)), numbersMid(rng),
    patternHard(rng), logicSyllogism(rng), verbal(rng, analogyHard[0]), numbersHard(rng),
  ]
}
