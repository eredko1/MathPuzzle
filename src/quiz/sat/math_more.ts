import type { Gen, Level } from '../types'
import { F, M, fTex, pick, randInt } from '../util'

const g = (level: Level, topic: string, make: Gen['make']): Gen => ({ level, topic, make })
const T = (x: number | string) => M(String(x))
const pi = (c: number) => (c === 1 ? '\\pi' : `${c}\\pi`)
const FR = (n: number, d = 1) => M(fTex(F(n, d)))
/** Fraction options, distinct by value, correct first. */
const fracs = (cands: [number, number][]) => {
  const seen = new Set<number>()
  return cands.filter(([n, d]) => (seen.has(n / d) ? false : (seen.add(n / d), true)))
}

/** More hard Geometry & Trigonometry and Problem-Solving & Data Analysis items (the thinnest SAT-math domains). */
export const geometryMore: Gen[] = [
  g(2, 'Angles', rng => {
    const a = randInt(rng, 30, 80), c = randInt(rng, 25, 70), ext = a + c
    return {
      topic: 'Angles',
      prompt: `In triangle ${M('ABC')}, ${M(`\\angle A = ${a}^\\circ`)}, and the exterior angle at ${M('B')} measures ${M(`${ext}^\\circ`)}. What is the measure of ${M('\\angle C')}?`,
      correct: T(`${c}^\\circ`),
      wrong: [180 - ext, ext + a, c + 10, c - 10, 180 - a].filter(x => x > 0 && x !== c).map(x => T(`${x}^\\circ`)),
      hint: 'An exterior angle equals the sum of the two remote interior angles.',
      explanation: `The exterior angle at B equals ∠A + ∠C, so ∠C = ${ext} − ${a} = ${c}°.`,
    }
  }),
  g(2, 'Composite area', rng => {
    const w = pick(rng, [4, 8, 12]), h = randInt(rng, 3, 9), k = (w * w) / 8
    return {
      topic: 'Composite area',
      prompt: `A rectangle ${w} units wide and ${h} units tall has a semicircle attached on top, using the ${w}-unit side as its diameter. What is the total area of the figure, in square units?`,
      correct: T(`${w * h} + ${pi(k)}`),
      wrong: [T(`${w * h} + ${pi(2 * k)}`), T(`${w * h} + ${pi(4 * k)}`), T(`${w * h} + ${pi(k / 2)}`), T(`${w * h + k}`)],
      hint: 'Semicircle area is half of πr², and r is half of the diameter.',
      explanation: `r = ${w / 2}, so the semicircle has area ½·π·${w / 2}² = ${k}π. Adding the rectangle (${w}·${h} = ${w * h}) gives ${w * h} + ${k}π.`,
    }
  }),
  g(3, 'Similar figures', rng => {
    const [p, q] = pick(rng, [[2, 3], [3, 5], [2, 5], [3, 4]] as const), t = randInt(rng, 2, 9)
    const A = p * p * t
    return {
      topic: 'Similar figures',
      prompt: `Two similar triangles have corresponding side lengths in the ratio ${p}:${q}. The smaller triangle has an area of ${A} square units. What is the area of the larger triangle, in square units?`,
      correct: T(q * q * t),
      wrong: [p * q * t, A + q * q - p * p, A * (q - p), q * t].filter(x => x !== q * q * t).map(T),
      hint: 'Areas of similar figures scale with the square of the side ratio.',
      explanation: `The area ratio is ${p}²:${q}² = ${p * p}:${q * q}. With ${p * p}t = ${A}, t = ${t}, so the larger area is ${q * q}·${t} = ${q * q * t}.`,
    }
  }),
  g(3, 'Trigonometric relationships', rng => {
    const [a, b, c] = pick(rng, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]] as const)
    if (rng() < 0.5) {
      const opts = fracs([[b, a], [a, b], [a, c], [b, c], [c, b]])
      return {
        topic: 'Trigonometric relationships',
        prompt: `In a right triangle, ${M('X')} is an acute angle and ${M(`\\sin X = ${fTex(F(a, c))}`)}. What is the value of ${M('\\tan(90^\\circ - X)')}?`,
        correct: FR(b, a),
        wrong: opts.slice(1).map(([n, d]) => FR(n, d)),
        hint: 'tan of the complement is the reciprocal of tan X: the opposite and adjacent sides swap. Find the third side first.',
        explanation: `With hypotenuse ${c} and opposite side ${a}, the adjacent side to X is ${b}. The complement’s opposite side is ${b} and its adjacent side is ${a}, so ${M(`\\tan(90^\\circ - X) = \\frac{${b}}{${a}}`)}.`,
      }
    }
    const x = pick(rng, [20, 25, 30, 35, 40, 55, 65])
    return {
      topic: 'Trigonometric relationships',
      prompt: `For an acute angle, ${M(`\\sin(${x}^\\circ) = \\cos(k^\\circ)`)}. What is the value of ${M('k')}?`,
      correct: T(90 - x),
      wrong: [T(x), T(180 - x), T(90 + x), T(x / 2)].filter(v => v !== T(90 - x)),
      hint: 'Sine and cosine of complementary angles are equal.',
      explanation: `${M('\\sin x = \\cos(90^\\circ - x)')}, so k = 90 − ${x} = ${90 - x}.`,
    }
  }),
  g(3, 'Scaling volume', rng => {
    const a = pick(rng, [2, 3, 4]), b = pick(rng, [2, 3])
    const opts = fracs([[a * a, b], [a, b], [a * a * b, 1], [a * b, 1], [a * a + b, 1], [a + b, 1]])
    return {
      topic: 'Scaling volume',
      prompt: `The radius of a cylinder is multiplied by ${a} and its height is divided by ${b}. By what factor is the volume multiplied?`,
      correct: FR(a * a, b),
      wrong: opts.slice(1).map(([n, d]) => FR(n, d)),
      hint: 'Volume is πr²h: the radius counts twice.',
      explanation: `V = πr²h, so the factor is ${a}² × (1/${b}) = ${FR(a * a, b)}.`,
    }
  }),
]

export const dataMore: Gen[] = [
  g(3, 'Weighted average', rng => {
    const [p, q] = pick(rng, [[1, 3], [2, 3], [1, 2], [3, 2], [1, 4], [3, 1]] as const), k = randInt(rng, 2, 5)
    const m2 = randInt(rng, 60, 88), t = randInt(rng, 1, 4), m1 = m2 + (p + q) * t
    const ans = m2 + p * t // (p·m1 + q·m2)/(p+q)
    return {
      topic: 'Weighted average',
      prompt: `Class A has ${p * k} students with a mean test score of ${m1}. Class B has ${q * k} students with a mean test score of ${m2}. What is the mean test score of all students in both classes combined?`,
      correct: T(ans),
      wrong: [T(m2 + (m1 - m2) / 2), T(m1), T(m2), T(ans + 1)].filter(x => x !== T(ans)),
      hint: 'Weight each class’s mean by how many students it has.',
      explanation: `The classes are in the ratio ${p}:${q}, so the combined mean is (${p}·${m1} + ${q}·${m2}) ÷ ${p + q} = ${ans}. A plain average of the two means would ignore the class sizes.`,
    }
  }),
  g(3, 'Average speed', rng => {
    const [a, b] = pick(rng, [[40, 60], [30, 60], [60, 90], [20, 30], [50, 75], [45, 90]] as const)
    const ans = (2 * a * b) / (a + b)
    return {
      topic: 'Average speed',
      prompt: `A car drives from town A to town B at ${a} miles per hour and returns along the same road at ${b} miles per hour. What is the car’s average speed for the whole round trip, in miles per hour?`,
      correct: T(ans),
      wrong: [(a + b) / 2, a, b, a + b].filter(x => x !== ans).map(T),
      hint: 'Average speed is total distance divided by total time, not the average of the speeds.',
      explanation: `For a one-way distance d, total time is d/${a} + d/${b}, and total distance is 2d, so the average speed is 2·${a}·${b} ÷ (${a} + ${b}) = ${ans} mph. The slower leg takes more time, so the result is below the simple average.`,
    }
  }),
  g(2, 'Conditional probability', rng => {
    const w1 = randInt(rng, 6, 30), d1 = randInt(rng, 6, 30), w2 = randInt(rng, 6, 30), d2 = randInt(rng, 6, 30)
    const tot = w1 + d1 + w2 + d2
    const opts = fracs([[w1, w1 + w2], [w1, tot], [w1, w1 + d1], [w1 + d1, tot], [w1, w2]])
    return {
      topic: 'Conditional probability',
      prompt: `Students were asked whether they walk to school. Among 12th graders, ${w1} walk and ${d1} do not. Among 9th graders, ${w2} walk and ${d2} do not. If one student is chosen at random from those who walk, what is the probability that the student is a 12th grader?`,
      correct: FR(w1, w1 + w2),
      wrong: opts.slice(1, 4).map(([n, d]) => FR(n, d)),
      hint: 'Only the students who walk count in the denominator.',
      explanation: `The group is the ${w1 + w2} students who walk; ${w1} of them are 12th graders, so the probability is ${FR(w1, w1 + w2)}.`,
    }
  }),
]
