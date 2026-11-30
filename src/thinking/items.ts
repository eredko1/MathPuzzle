// Thinking-skills snapshot: 12 short puzzles (4 skills × 3, easy → harder). Everything is generated from a seed and
// carries its own `check()` so scripts/verify-thinking.ts can prove each item has exactly one right answer.
import { pick, randInt, rngFor, shuffle } from '../quiz/util'
import type { Rng } from '../quiz/types'

export type Domain = 'patterns' | 'logic' | 'verbal' | 'numbers' | 'spatial' | 'memory'
/** What to draw above the prompt. Matrix cells and choices use glyph specs like "c2f" (circle, 2, filled); polys are cell lists. */
export type Visual = { kind: 'matrix'; cells: (string | null)[] } | { kind: 'poly'; cells: [number, number][] } | { kind: 'memory'; show: string; secs: number }
export interface ThinkItem {
  domain: Domain
  prompt: string
  choices: string[]
  answer: number
  explain: string
  check: () => boolean
  visual?: Visual
  /** How to draw the answer choices (default: text). */
  choiceKind?: 'glyph' | 'poly'
}

export const DOMAINS: Domain[] = ['patterns', 'logic', 'verbal', 'numbers', 'spatial', 'memory']
export const QUICK_DOMAINS: Domain[] = ['patterns', 'logic', 'verbal', 'numbers']
export const DOMAIN_INFO: Record<Domain, { name: string; blurb: string; strong: string; tips: string[]; subject?: 'math' | 'cs' | 'english'; topic?: string }> = {
  patterns: {
    name: 'Patterns',
    blurb: 'Spotting the rule hiding in a sequence',
    strong: 'You found the rule in all three sequences.',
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
    strong: 'You reasoned correctly from what was given to what must follow, three times.',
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
    strong: 'You saw how the ideas relate in all three, which is the root of good analogies and writing.',
    subject: 'english',
    tips: [
      'Name the relationship in a short sentence first (“a seed becomes a tree”) before looking at the options.',
      'When picking an odd one out, find the property three of them share, then check the fourth lacks it.',
      'Reading widely and looking up one new word a day compounds faster than it feels.',
    ],
  },
  spatial: {
    name: 'Spatial',
    blurb: 'Rotating and completing shapes in your mind',
    strong: 'You got all three shape and pattern puzzles right.',
    subject: 'math',
    topic: 'Geometry',
    tips: [
      'For a matrix, check one feature at a time (shape, count, fill) across each row and down each column.',
      'To test a rotation, pick one distinctive corner or end of the shape and follow just that.',
      'Sketching and physically turning a piece of paper trains the same skill as doing it in your head.',
    ],
  },
  memory: {
    name: 'Memory',
    blurb: 'Holding and reworking information in mind',
    strong: 'You held the information in mind and reworked it correctly all three times.',
    tips: [
      'Chunk what you hear: say 5-8-2-9-4 as “58, 29, 4”, because groups are easier to hold than single items.',
      'Rehearse out loud or silently while the information is still showing, then rework it.',
      'Sleep and focus affect working memory a lot, so a tired result isn’t your ceiling.',
    ],
  },
  numbers: {
    name: 'Numbers',
    blurb: 'Quick quantitative reasoning',
    strong: 'You worked out all three quantity puzzles without a calculator.',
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
function distract(correct: number, cands: number[], fmt: (n: number) => string = String, ban: number[] = []): string[] {
  const seen = new Set<number>([correct, ...ban])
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
/** The next term if the shown terms were the start of a polynomial of degree <= n-1 (Newton differences): the classic "second defensible answer" (1,2,4,8,16 -> 31). */
function extrapolate(a: number[]): number {
  let last = a.slice(), sum = 0
  while (last.length) (sum += last[last.length - 1], (last = diffs(last)))
  return sum
}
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
  return assemble(rng, 'patterns', `What comes next?\n${seq.slice(0, 5).join(', ')}, ?`, String(ans), distract(ans, [2 * seq[4] - seq[3], ans + 1, ans - 1, ans + 2], String, [extrapolate(seq.slice(0, 5))]), `Each term is ${r} times the one before it, so the next is ${seq[4]} × ${r} = ${ans}.`, () => seq.slice(1).every((x, i) => x === seq[i] * r))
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
  const form = pick(rng, ['mp', 'mt', 'ac', 'da'] as const)
  const rule = `Assume this rule always holds: if ${s.p}, then ${s.q}.`
  const none = (x: string) => `Nothing certain follows about whether ${x}.`
  const ask = (obs: string) => `${rule}\nObservation: ${obs}.\nWhich conclusion is certain?`
  if (form === 'mp')
    return assemble(rng, 'logic', ask(s.p), cap(s.q) + '.', [cap(s.nq) + '.', cap(s.np) + '.', none(s.q)], `The rule says that whenever ${s.p}, ${s.q}. We are told ${s.p}, so ${s.q}.`, () => certain(p => p, (_p, q) => q) && !certain(p => p, (_p, q) => !q) && !certain(p => p, p => !p))
  if (form === 'mt')
    return assemble(rng, 'logic', ask(s.nq), cap(s.np) + '.', [cap(s.p) + '.', cap(s.q) + '.', none(s.p)], `Suppose ${s.p}. Then the rule would give ${s.q}, which contradicts what we observed. So ${s.np}.`, () => certain((_p, q) => !q, p => !p) && !certain((_p, q) => !q, p => p) && !certain((_p, q) => !q, (_p, q) => q))
  if (form === 'ac')
    return assemble(rng, 'logic', ask(s.q), none(s.p), [cap(s.p) + '.', cap(s.np) + '.', 'The rule must be wrong.'], `The rule says that whenever ${s.p}, ${s.q}. It does not say that this is the only way to get that result, so something else could have produced it.`, () => !certain((_p, q) => q, p => p) && !certain((_p, q) => q, p => !p))
  return assemble(rng, 'logic', ask(s.np), none(s.q), [cap(s.q) + '.', cap(s.nq) + '.', 'The rule must be wrong.'], `The rule only speaks about the case where ${s.p}. When that is not the case, ${s.q} might still happen for some other reason, or might not.`, () => !certain(p => !p, (_p, q) => q) && !certain(p => !p, (_p, q) => !q))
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
type VRow = [string, string, string[], string]
const ANALOGY_EASY: VRow[] = [
  ['Hot is to cold as tall is to…', 'short', ['wide', 'high', 'big'], 'Each pair are opposites.'],
  ['Pilot is to cockpit as surgeon is to…', 'operating room', ['scalpel', 'patient', 'stethoscope'], 'A pilot works in a cockpit; a surgeon works in an operating room (the place where the job happens).'],
  ['Chapter is to book as scene is to…', 'play', ['actor', 'stage', 'audience'], 'A chapter is a part of a book; a scene is a part of a play.'],
  ['Seed is to tree as egg is to…', 'bird', ['nest', 'shell', 'feather'], 'The first is what the second grows from.'],
  ['Whisper is to shout as stroll is to…', 'sprint', ['rest', 'walk', 'hike'], 'Each pair runs from gentle to intense versions of the same action.'],
  ['Sonnet is to poem as sedan is to…', 'car', ['engine', 'road', 'driver'], 'A sonnet is a kind of poem; a sedan is a kind of car.'],
  ['Puppy is to dog as kitten is to…', 'cat', ['mouse', 'tiger', 'leash'], 'The young of an animal and the adult it becomes.'],
  ['Knife is to cut as pen is to…', 'write', ['paper', 'ink', 'read'], 'A tool and the action it is used for.'],
  ['Ice is to water as water is to…', 'steam', ['soup', 'thirst', 'river'], 'Each melts or boils into the next state of matter.'],
  ['Doctor is to hospital as teacher is to…', 'school', ['student', 'chalk', 'lesson'], 'A professional and the place they work.'],
  ['Early is to late as before is to…', 'after', ['during', 'soon', 'never'], 'Each pair are opposites.'],
  ['Day is to night as summer is to…', 'winter', ['spring', 'heat', 'sun'], 'Each pair are opposites.'],
  ['Wheel is to car as wing is to…', 'airplane', ['feather', 'runway', 'pilot'], 'A part and the machine it belongs to.'],
  ['Shoe is to foot as glove is to…', 'hand', ['winter', 'wool', 'sleeve'], 'A piece of clothing and the body part it covers.'],
  ['Library is to books as museum is to…', 'artifacts', ['tickets', 'guards', 'curators'], 'A place and the collection it keeps.'],
  ['Fast is to slow as loud is to…', 'quiet', ['noisy', 'sound', 'music'], 'Each pair are opposites; “noisy” is a synonym for loud, not an opposite.'],
  ['Author is to novel as composer is to…', 'symphony', ['orchestra', 'conductor', 'audience'], 'A creator and the work they create.'],
  ['Thirsty is to drink as tired is to…', 'sleep', ['bed', 'yawn', 'night'], 'A need and the action that satisfies it.'],
  ['Tadpole is to frog as caterpillar is to…', 'butterfly', ['worm', 'leaf', 'spider'], 'A young form and the adult it turns into.'],
  ['Employer is to employee as teacher is to…', 'student', ['school', 'classroom', 'principal'], 'The person who directs and the person who is directed.'],
]
const ANALOGY_HARD: VRow[] = [
  ['Thermometer is to temperature as scale is to…', 'weight', ['height', 'distance', 'speed'], 'An instrument and the quantity it measures.'],
  ['Brake is to stop as accelerator is to…', 'speed up', ['steer', 'park', 'reverse'], 'A control and the action it causes.'],
  ['Spark is to fire as virus is to…', 'illness', ['medicine', 'laboratory', 'hospital'], 'A cause and its effect.'],
  ['Cartographer is to map as architect is to…', 'blueprint', ['concrete', 'tenant', 'hammer'], 'A professional and the plan they produce.'],
  ['Prism is to splitting light as lens is to…', 'focusing light', ['creating light', 'storing light', 'blocking light'], 'A device and what it does to light.'],
  ['Overture is to finale as prologue is to…', 'epilogue', ['orchestra', 'composer', 'rehearsal'], 'The opening and the matching closing of a performance or story.'],
  ['Axiom is to theorem as premise is to…', 'conclusion', ['fallacy', 'evidence', 'debate'], 'The starting point and what is derived from it.'],
  ['Odometer is to distance as stopwatch is to…', 'duration', ['speed', 'weight', 'battery'], 'An instrument and the quantity it measures.'],
  ['Sketch is to painting as draft is to…', 'final text', ['pencil', 'library', 'reader'], 'An early rough version and the finished work it leads to.'],
  ['Cacophony is to harmony as chaos is to…', 'order', ['storm', 'noise', 'crowd'], 'Each pair are opposites.'],
  ['Benevolent is to kind as malevolent is to…', 'cruel', ['generous', 'weak', 'clever'], 'Each pair are synonyms, one positive and one negative.'],
  ['Barometer is to air pressure as anemometer is to…', 'wind speed', ['rainfall', 'temperature', 'humidity'], 'An instrument and the quantity it measures.'],
  ['Telescope is to the very far as microscope is to…', 'the very small', ['the very bright', 'the very old', 'the very fast'], 'Each instrument brings what is out of normal sight into view.'],
  ['Chisel is to sculptor as scalpel is to…', 'surgeon', ['marble', 'hospital', 'bandage'], 'A tool and the professional who uses it.'],
  ['Pilot is to airplane as conductor is to…', 'orchestra', ['baton', 'concert', 'audience'], 'The person who directs and what they direct.'],
  ['Creditor is to debtor as landlord is to…', 'tenant', ['owner', 'mortgage', 'deposit'], 'One party is owed something by the other.'],
  ['Seed money is to startup as fuel is to…', 'engine', ['driver', 'road', 'garage'], 'What gets something running and the thing it runs.'],
  ['Firewall is to network as lock is to…', 'door', ['key', 'thief', 'alarm'], 'A protective barrier and the thing it guards the entrance of.'],
  ['Blueprint is to building as source code is to…', 'software', ['screen', 'keyboard', 'hardware'], 'The plan and the thing built from it.'],
  ['Dictionary is to words as atlas is to…', 'maps', ['travelers', 'countries', 'pages'], 'A reference book and the kind of thing it collects.'],
  ['Gram is to kilogram as millimeter is to…', 'meter', ['liter', 'second', 'centimeter'], 'Each pair differs by a factor of one thousand.'],
  ['Eulogy is to praise as satire is to…', 'mockery', ['mourning', 'history', 'flattery'], 'A form of writing and the attitude it expresses.'],
  ['Rehearsal is to performance as pilot study is to…', 'full study', ['funding', 'participant', 'journal'], 'A trial run and the real thing it prepares for.'],
  ['Compass is to direction as clock is to…', 'time', ['hand', 'dial', 'battery'], 'An instrument and what it tells you.'],
  ['Foreword is to book as overture is to…', 'opera', ['singer', 'theater', 'ticket'], 'An introduction and the larger work it opens.'],
]
const ODD_ONE: VRow[] = [
  ['Which does not belong?\nTriangle, square, pentagon, circle', 'Circle', ['Triangle', 'Square', 'Pentagon'], 'The other three have straight sides; a circle has none.'],
  ['Which does not belong?\nCopper, iron, diamond, tin', 'Diamond', ['Copper', 'Iron', 'Tin'], 'The other three are metals.'],
  ['Which does not belong?\nHorse, cow, shark, goat', 'Shark', ['Horse', 'Cow', 'Goat'], 'The other three are land mammals; a shark is a fish.'],
  ['Which does not belong?\nTuesday, March, Friday, Sunday', 'March', ['Tuesday', 'Friday', 'Sunday'], 'The other three are days of the week.'],
  ['Which does not belong?\nViolin, cello, flute, viola', 'Flute', ['Violin', 'Cello', 'Viola'], 'The other three are stringed instruments.'],
  ['Which does not belong?\nPhotosynthesis, respiration, fermentation, erosion', 'Erosion', ['Photosynthesis', 'Respiration', 'Fermentation'], 'The other three are processes in living things; erosion is geological.'],
  ['Which does not belong?\nIamb, trochee, dactyl, sonnet', 'Sonnet', ['Iamb', 'Trochee', 'Dactyl'], 'The other three are rhythmic patterns (feet); a sonnet is a poem form.'],
  ['Which does not belong?\nOak, maple, rose, pine', 'Rose', ['Oak', 'Maple', 'Pine'], 'The other three are trees; a rose is a shrub.'],
  ['Which does not belong?\nMercury, Venus, Moon, Mars', 'Moon', ['Mercury', 'Venus', 'Mars'], 'The other three are planets; the Moon is a moon.'],
  ['Which does not belong?\nNitrogen, oxygen, helium, granite', 'Granite', ['Nitrogen', 'Oxygen', 'Helium'], 'The other three are elements that are gases; granite is a rock.'],
  ['Which does not belong?\nKilometer, kilogram, mile, centimeter', 'Kilogram', ['Kilometer', 'Mile', 'Centimeter'], 'The other three measure length; a kilogram measures mass.'],
  ['Which does not belong?\nPython, Java, Linux, Rust', 'Linux', ['Python', 'Java', 'Rust'], 'The other three are programming languages; Linux is an operating system.'],
  ['Which does not belong?\nSalmon, trout, dolphin, tuna', 'Dolphin', ['Salmon', 'Trout', 'Tuna'], 'The other three are fish; a dolphin is a mammal.'],
  ['Which does not belong?\nCube, sphere, square, cone', 'Square', ['Cube', 'Sphere', 'Cone'], 'The other three are solid, three-dimensional shapes; a square is flat.'],
  ['Which does not belong?\nDollar, euro, yen, ounce', 'Ounce', ['Dollar', 'Euro', 'Yen'], 'The other three are currencies; an ounce is a unit of weight.'],
  ['Which does not belong?\nHammer, saw, screwdriver, nail', 'Nail', ['Hammer', 'Saw', 'Screwdriver'], 'The other three are tools; a nail is a fastener that tools act on.'],
  ['Which does not belong?\nLake, river, pond, desert', 'Desert', ['Lake', 'River', 'Pond'], 'The other three are bodies of water.'],
  ['Which does not belong?\nSodium, calcium, potassium, chlorine', 'Chlorine', ['Sodium', 'Calcium', 'Potassium'], 'The other three are metals; chlorine is a non-metal gas.'],
  ['Which does not belong?\nIsosceles, scalene, equilateral, parallelogram', 'Parallelogram', ['Isosceles', 'Scalene', 'Equilateral'], 'The other three are kinds of triangle.'],
  ['Which does not belong?\nVerb, noun, adjective, comma', 'Comma', ['Verb', 'Noun', 'Adjective'], 'The other three are parts of speech; a comma is punctuation.'],
  ['Which does not belong?\nMean, median, mode, variance', 'Variance', ['Mean', 'Median', 'Mode'], 'The other three describe the center of data; variance describes its spread.'],
  ['Which does not belong?\nResistor, capacitor, inductor, voltage', 'Voltage', ['Resistor', 'Capacitor', 'Inductor'], 'The other three are circuit components; voltage is a quantity.'],
  ['Which does not belong?\nRevenue, margin, cash flow, sprint', 'Sprint', ['Revenue', 'Margin', 'Cash flow'], 'The other three are financial measures; a sprint is a unit of agile work.'],
  ['Which does not belong?\n3, 5, 7, 9', '9', ['3', '5', '7'], 'The other three are prime numbers; 9 = 3 × 3.'],
  ['Which does not belong?\n16, 25, 36, 48', '48', ['16', '25', '36'], 'The other three are perfect squares (4², 5², 6²).'],
  ['Which does not belong?\nBeethoven, Mozart, Bach, Picasso', 'Picasso', ['Beethoven', 'Mozart', 'Bach'], 'The other three are composers; Picasso was a painter.'],
]
/** Exposed so the verify script can check every row, not only the ones a given seed happens to draw. */
export const VERBAL_BANK = { easy: ANALOGY_EASY, hard: ANALOGY_HARD, odd: ODD_ONE }
/** Correct answer should not stand out by length: within a factor of 2 of the average wrong option. */
export const lengthBalanced = ([, correct, wrong]: VRow) => {
  const avg = wrong.reduce((a, w) => a + w.length, 0) / wrong.length
  return correct.length / avg >= 0.5 && correct.length / avg <= 2
}
const verbal = (rng: Rng, row: VRow) => {
  const [prompt, correct, wrong, why] = row
  return assemble(rng, 'verbal', prompt, correct, wrong, why, () => !wrong.includes(correct) && new Set(wrong).size === 3 && lengthBalanced(row))
}

// ------------------------------------------------------------------ numbers
const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`
function numbersEasy(rng: Rng): ThinkItem {
  const kind = pick(rng, ['roundtrip', 'machines', 'discount'] as const)
  if (kind === 'roundtrip') {
    const p = pick(rng, [10, 20, 30, 50]), loss = (p * p) / 100
    const factor = ((10000 - p * p) / 10000).toString()
    return assemble(rng, 'numbers', `A price rises ${p}%, then falls ${p}%. Compared with the start, the final price is…`, `${loss}% lower`, ['The same as the start', `${p}% lower`, `${loss}% higher`], `Up ${p}% is × ${1 + p / 100}; down ${p}% is × ${1 - p / 100}. Together: × ${factor}, a little below the start. The fall applies to a larger number, so it takes off more than the rise added.`, () => Math.abs((1 + p / 100) * (1 - p / 100) - Number(factor)) < 1e-9)
  }
  if (kind === 'discount') {
    const p = pick(rng, [20, 25, 40]), orig = pick(rng, p === 25 ? [80, 160, 240] : p === 40 ? [50, 150, 250] : [50, 150, 250])
    const sale = (orig * (100 - p)) / 100
    const naive = Math.round(sale * (1 + p / 100))
    return assemble(rng, 'numbers', `After a ${p}% discount, a jacket costs ${sale} dollars. What did it cost before the discount?`, `${orig} dollars`, [`${naive} dollars`, `${sale + p} dollars`, `${orig + p} dollars`].filter(x => x !== `${orig} dollars`), `${sale} is ${100 - p}% of the original, so the original is ${sale} ÷ ${(100 - p) / 100} = ${orig}. (Adding ${p}% back onto ${sale} gives ${naive}, because the ${p}% was taken from the larger number.)`, () => (orig * (100 - p)) / 100 === sale && new Set([naive, sale + p, orig + p, orig]).size === 4)
  }
  const n = pick(rng, [5, 6, 8, 12]), m = pick(rng, [100, 50, 20, 30])
  const wrong = distract(n, [m, Math.round(m / n), 1], x => plural(x, 'minute'))
  return assemble(rng, 'numbers', `${n} machines make ${n} gadgets in ${n} minutes. How long would ${m} machines take to make ${m} gadgets?`, plural(n, 'minute'), wrong, `Each machine makes one gadget in ${n} minutes. Give every one of the ${m} machines its own gadget and they all finish together after ${n} minutes.`, () => m / (m / n) === n && !wrong.includes(plural(n, 'minute')))
}

function numbersMid(rng: Rng): ThinkItem {
  const n = pick(rng, [4, 5, 7]), a = randInt(rng, 10, 20), d = randInt(rng, 1, 3)
  const ans = a + (n + 1) * d
  return assemble(rng, 'numbers', `The average of ${n} numbers is ${a}. A new number is added and the average rises to ${a + d}. What is the new number?`, String(ans), distract(ans, [a + d, a + n * d, a + (n + 2) * d], String), `${n + 1} numbers averaging ${a + d} total ${(n + 1) * (a + d)}; the first ${n} total ${n * a}. The new number is the difference: ${(n + 1) * (a + d)} − ${n * a} = ${ans}.`, () => (n + 1) * (a + d) - n * a === ans)
}

const RATES: [number, number, number][] = [[6, 3, 2], [12, 4, 3], [15, 10, 6], [20, 5, 4], [30, 6, 5], [12, 6, 4]]
function numbersHard(rng: Rng): ThinkItem {
  const [a, b, h] = pick(rng, RATES)
  const wrong = distract(h, [(a + b) / 2, a + b, Math.min(a, b)], x => plural(x, 'hour'))
  return assemble(rng, 'numbers', `One pipe fills a tank in ${a} hours; another fills it in ${b} hours. Working together, how long do they take?`, plural(h, 'hour'), wrong, `Add rates, not times. Per hour they fill 1/${a} + 1/${b} of the tank = 1/${h}, so ${h} hours. (It must be quicker than the faster pipe alone.)`, () => Math.abs(1 / a + 1 / b - 1 / h) < 1e-9)
}

// ------------------------------------------------------------------ spatial
type Cell = { shape: number; count: number; fill: number } // shape 0-2, count 1-3, fill 0-1
const SHAPES = ['c', 's', 't']
const spec = (c: Cell) => `${SHAPES[c.shape]}${c.count}${c.fill ? 'o' : 'f'}`

/** Cheap alternative rules a solver might apply: third = |a-b|, a+b, a-b, b-a, a, b (mod the feature's range). */
const BINS: ((a: number, b: number, m: number) => number)[] = [
  (a, b) => Math.abs(a - b),
  (a, b, m) => (a + b) % m,
  (a, b, m) => (a + b + 1) % m, // sum of 1-based counts, wrapped back into 1..m
  (a, b, m) => (((a - b) % m) + m) % m,
  (a, b, m) => (((b - a) % m) + m) % m,
  a => a,
  (_a, b) => b,
]
type Rule = 'const' | 'row' | 'col' | 'latin'
/** Value of one feature at (r, c) under a rule, with `base` as the per-feature offset. */
const val = (rule: Rule, base: number, r: number, c: number, mod: number) => (rule === 'const' ? base : rule === 'row' ? base + r : rule === 'col' ? base + c : base + r + c) % mod

function matrixItem(rng: Rng, level: 1 | 2 | 3): ThinkItem {
  // keep drawing until every rule that fits the visible cells agrees on the missing one
  for (;;) {
    const it = matrixOnce(rng, level)
    if (it.check()) return it
  }
}
function matrixOnce(rng: Rng, level: 1 | 2 | 3): ThinkItem {
  // easy: one feature varies; medium: two; hard: all three
  const kinds: Rule[][] = [['row', 'col', 'latin'], ['row', 'col', 'latin']]
  const varying = shuffle(rng, [0, 1, 2]).slice(0, level)
  const rules: Rule[] = [0, 1, 2].map(f => (varying.includes(f) ? (level === 3 ? pick(rng, ['latin', 'row', 'col'] as Rule[]) : pick(rng, kinds[0])) : 'const'))
  if (level === 3 && !rules.includes('latin')) rules[varying[0]] = 'latin'
  const base = [randInt(rng, 0, 2), randInt(rng, 0, 2), randInt(rng, 0, 1)]
  const mods = [3, 3, 2]
  const cellAt = (r: number, c: number): Cell => ({
    shape: val(rules[0], base[0], r, c, 3),
    count: 1 + val(rules[1], base[1], r, c, 3),
    fill: val(rules[2], base[2], r, c, 2),
  })
  const grid = [0, 1, 2].flatMap(r => [0, 1, 2].map(c => cellAt(r, c)))
  const answer = grid[8]
  const cells: (string | null)[] = grid.map((c, i) => (i === 8 ? null : spec(c)))
  // distractors: each differs from the answer in one feature (the most tempting mistakes)
  const alt = (f: 'shape' | 'count' | 'fill', mod: number, off: number): Cell => ({ ...answer, [f]: f === 'count' ? 1 + ((answer.count - 1 + off) % mod) : (answer[f] + off) % mod })
  const wrong = [alt('shape', 3, 1), alt('count', 3, 1), alt('fill', 2, 1), alt('shape', 3, 2), alt('count', 3, 2)].map(spec).filter(x => x !== spec(answer))
  const explain = `Check one feature at a time. ${rules.map((r, f) => `${['Shape', 'Number of shapes', 'Fill'][f]}: ${r === 'const' ? 'stays the same everywhere' : r === 'row' ? 'changes from row to row' : r === 'col' ? 'changes from column to column' : f === 2 ? 'alternates like a checkerboard' : 'cycles so each value appears once in every row and column'}.`).join(' ')}`
  const item = assemble(rng, 'spatial', 'Which piece completes the pattern?', spec(answer), [...new Set(wrong)].slice(0, 3), explain, () => {
    // uniqueness proof: every simple rule that fits the 8 visible cells must give the same missing cell
    const vis = grid.slice(0, 8)
    const feats: ('shape' | 'count' | 'fill')[] = ['shape', 'count', 'fill']
    return feats.every((ft, f) => {
      const lo = ft === 'count' ? 1 : 0, m = mods[f]
      const z = (r: number, c: number) => grid[r * 3 + c][ft] - lo // zero-based value at a cell (the missing cell is never read)
      const got = new Set<number>()
      // positional rules: constant, by row, by column, or a latin square (with every offset)
      for (const rule of ['const', 'row', 'col', 'latin'] as Rule[])
        for (let b = 0; b < m; b++) {
          const v = (r: number, c: number) => val(rule, b, r, c, m)
          if (vis.every((_, i) => z(Math.floor(i / 3), i % 3) === v(Math.floor(i / 3), i % 3))) got.add(v(2, 2))
        }
      // arithmetic rules: third = f(first, second), read along rows or down columns
      // (tried on zero-based values and on the raw 1-3 counts, since |a-b| and a+b behave differently on each)
      for (const bin of BINS)
        for (const along of ['row', 'col'] as const)
          for (const off of lo ? [0, lo] : [0]) {
            const at = (line: number, k: number) => (along === 'row' ? z(line, k) : z(k, line)) + off
            if ([0, 1].every(line => bin(at(line, 0), at(line, 1), m) === at(line, 2))) got.add(bin(at(2, 0), at(2, 1), m) - off)
          }
      return got.size === 1 && got.has(answer[ft] - lo)
    })
  })
  return { ...item, visual: { kind: 'matrix', cells }, choiceKind: 'glyph' }
}

type P = [number, number]
const norm = (c: P[]): P[] => {
  const mr = Math.min(...c.map(x => x[0])), mc = Math.min(...c.map(x => x[1]))
  return c.map<P>(([r, k]) => [r - mr, k - mc]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
}
const key = (c: P[]) => norm(c).map(x => x.join(',')).join(' ')
const rot = (c: P[]): P[] => norm(c.map<P>(([r, k]) => [k, -r]))
const mirror = (c: P[]): P[] => norm(c.map<P>(([r, k]) => [r, -k]))
const rotations = (c: P[]) => [c, rot(c), rot(rot(c)), rot(rot(rot(c)))].map(key)
const connected = (c: P[]) => {
  const seen = new Set([key([c[0]])]), todo = [c[0]]
  const has = (r: number, k: number) => c.some(x => x[0] === r && x[1] === k)
  const mark = new Set<string>([c[0].join(',')])
  while (todo.length) {
    const [r, k] = todo.pop()!
    for (const [dr, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (has(r + dr, k + dk) && !mark.has(`${r + dr},${k + dk}`)) (mark.add(`${r + dr},${k + dk}`), todo.push([r + dr, k + dk]))
  }
  void seen
  return mark.size === c.length
}

function rotationItem(rng: Rng): ThinkItem {
  for (;;) {
    // grow a random 5-cell shape inside a 3×3 box
    let cells: P[] = [[randInt(rng, 0, 2), randInt(rng, 0, 2)]]
    while (cells.length < 5) {
      const [r, k] = pick(rng, cells), [dr, dk] = pick(rng, [[1, 0], [-1, 0], [0, 1], [0, -1]])
      const n: P = [r + dr, k + dk]
      if (n[0] < 0 || n[0] > 2 || n[1] < 0 || n[1] > 2 || cells.some(x => x[0] === n[0] && x[1] === n[1])) continue
      cells = [...cells, n]
    }
    const base = norm(cells)
    const mir = mirror(base)
    if (rotations(base).includes(key(mir))) continue // need a shape whose mirror image is genuinely different
    const turns = randInt(rng, 1, 3)
    let right = base
    for (let i = 0; i < turns; i++) right = rot(right)
    // altered shapes: move one cell, keep it connected, and make sure it is not a rotation or mirror of the original
    const forbidden = new Set([...rotations(base), ...rotations(mir)])
    const alters: P[][] = []
    for (let tries = 0; tries < 60 && alters.length < 2; tries++) {
      const i = randInt(rng, 0, 4), [dr, dk] = pick(rng, [[1, 0], [-1, 0], [0, 1], [0, -1]])
      const moved: P = [base[i][0] + dr, base[i][1] + dk]
      if (moved[0] < 0 || moved[0] > 2 || moved[1] < 0 || moved[1] > 2 || base.some(x => x[0] === moved[0] && x[1] === moved[1])) continue
      const cand = base.map((x, j) => (j === i ? moved : x))
      if (!connected(cand) || forbidden.has(key(cand)) || alters.some(a => rotations(a).includes(key(cand)))) continue
      alters.push(norm(cand))
    }
    if (alters.length < 2) continue
    const txt = (c: P[]) => key(c)
    const wrong = [mirror(rot(base)), alters[0], alters[1]].map(txt)
    const item = assemble(rng, 'spatial', 'Which choice is the shape on top turned (rotated), not flipped over?', txt(right), wrong, 'Pick one end of the shape and follow it as you turn. A flipped copy (a mirror image) can never be matched by turning alone, and the other options have a block in the wrong place.', () => rotations(base).includes(txt(right)) && ![...wrong].some(w => rotations(base).includes(w)))
    return { ...item, visual: { kind: 'poly', cells: base }, choiceKind: 'poly' }
  }
}

// ------------------------------------------------------------------ memory
const digits = (rng: Rng, n: number) => {
  const out: number[] = []
  while (out.length < n) {
    const d = randInt(rng, 1, 9)
    if (out[out.length - 1] !== d) out.push(d)
  }
  return out
}
function swapped(rng: Rng, a: number[], k = 1): number[] {
  const b = a.slice()
  for (let t = 0; t < k; t++) {
    const i = randInt(rng, 0, b.length - 2)
    ;[b[i], b[i + 1]] = [b[i + 1], b[i]]
  }
  return b
}
const memOptions = (rng: Rng, correct: number[], extra: number[][]) => {
  const seen = new Set([correct.join(' ')])
  const wrong: string[] = []
  const tryAdd = (w: number[]) => {
    const t = w.join(' ')
    if (wrong.length < 3 && !seen.has(t)) (seen.add(t), wrong.push(t))
  }
  extra.forEach(tryAdd)
  for (let i = 0; i < 80 && wrong.length < 3; i++) {
    const w = swapped(rng, correct, randInt(rng, 1, 2))
    if (i % 3 === 2) w[randInt(rng, 0, w.length - 1)] = randInt(rng, 1, 9)
    tryAdd(w)
  }
  return wrong
}

function memoryForward(rng: Rng): ThinkItem {
  const d = digits(rng, 5), t = d.join(' ')
  const item = assemble(rng, 'memory', 'Which sequence did you just see?', t, memOptions(rng, d, []), `You saw ${t}. Chunking helps: group the digits into twos and threes while they are on screen.`, () => d.length === 5)
  return { ...item, visual: { kind: 'memory', show: t, secs: 5 } }
}
function memoryBackward(rng: Rng): ThinkItem {
  const d = digits(rng, 5), rev = d.slice().reverse()
  const item = assemble(rng, 'memory', 'Which choice is the sequence you just saw, in reverse order (last digit first)?', rev.join(' '), memOptions(rng, rev, [d]), `You saw ${d.join(' ')}. Backwards that is ${rev.join(' ')}. Working memory means holding the digits and reworking them at once.`, () => rev.slice().reverse().join(' ') === d.join(' '))
  return { ...item, visual: { kind: 'memory', show: d.join(' '), secs: 6 } }
}
function memorySort(rng: Rng): ThinkItem {
  const letters = shuffle(rng, 'ABCDEFGHKLMNPRSTW'.split('')).slice(0, 3)
  const nums = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3)
  const mixed = shuffle(rng, [...letters, ...nums.map(String)])
  const nSorted = nums.slice().sort((a, b) => a - b).join(' '), lSorted = letters.slice().sort().join(' ')
  const correct = `${nSorted} ${lSorted}`
  const wrong = [`${lSorted} ${nSorted}`, `${nums.slice().sort((a, b) => b - a).join(' ')} ${lSorted}`, `${mixed.filter(x => /\d/.test(x)).join(' ')} ${letters.slice().sort().reverse().join(' ')}`, `${nSorted} ${mixed.filter(x => /\D/.test(x)).join(' ')}`].filter((w, i, a) => w !== correct && a.indexOf(w) === i)
  const item = assemble(rng, 'memory', 'Put the numbers in order from smallest to largest, then the letters in alphabetical order. Which choice is right?', correct, wrong.slice(0, 3), `From ${mixed.join(' ')}: numbers ascending are ${nSorted}; letters alphabetical are ${lSorted}.`, () => wrong.length >= 3 && correct.split(' ').length === 6)
  return { ...item, visual: { kind: 'memory', show: mixed.join(' '), secs: 7 } }
}

/** A fresh snapshot for the seed. Quick: 4 skills × 3 (12). Full: adds spatial and memory (18). Each skill runs easy → harder. */
export function buildSnapshot(seed: string, full = false): ThinkItem[] {
  const rng = rngFor(`think:${seed}`)
  const analogyHard = shuffle(rng, ANALOGY_HARD)
  const base = [
    patternEasy(rng), logicOrder(rng), verbal(rng, pick(rng, ANALOGY_EASY)), numbersEasy(rng),
    patternMid(rng), logicIf(rng), verbal(rng, pick(rng, ODD_ONE)), numbersMid(rng),
    patternHard(rng), logicSyllogism(rng), verbal(rng, analogyHard[0]), numbersHard(rng),
  ]
  if (!full) return base
  // spatial ramp: one varying feature, then two, then the pentomino rotation with mirror-image decoys
  const extra = [matrixItem(rng, 1), memoryForward(rng), matrixItem(rng, 2), memoryBackward(rng), rotationItem(rng), memorySort(rng)]
  return [...base.slice(0, 4), extra[0], extra[1], ...base.slice(4, 8), extra[2], extra[3], ...base.slice(8), extra[4], extra[5]]
}
