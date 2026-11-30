import type { Gen, Subject } from '../types'
import { math1, math2a } from './math1'
import { physics } from './physics'
import { chem } from './chem'
import { english } from './english'
import { english2 } from './english2'
import { bio } from './bio'
import { cs } from './cs'
import { codeGens } from './code'
import { english3 } from './english3'
import { factGens } from './facts'
import { tableGens } from './tables'
import { conceptGens } from './concept_tables'
import { moreTableGens } from './tables_more'
import { coreForms } from './forms_core'
import { moreForms } from './forms_more'
import { oldForms } from './forms_old'
import { globalForms } from './forms_global'
import { newForms } from './forms_new'
import { proMoreGens } from './pro_more'
import { pmGens } from './pro_pm'
import { orgGens } from './pro_org'
import { archGens } from './pro_arch'
import { strategyGens } from './pro_strategy'
import { calc1 } from './math2'
import { upper } from './math3'

/** Parameterised generators per subject. Subjects with none are served from hand-written banks only. */
/**
 * House rule: a question should be answerable by recognising a concept, not by pen, paper or a calculator.
 * These are the generators that pass that test; everything computational was retired from the daily and
 * practice pools. (The SAT test mode has its own, deliberately computational, pools.)
 */
const KEEP: Partial<Record<Subject, string[]>> = {
  // second pass (after the owner-critic review): algebra drills, plug-and-chug and arithmetic tracing are out
  math: ['Derivative rules', 'Unit circle', 'Trigonometry', 'Parabolas', 'Circles', 'Critical points (2 variables)', 'Change of variables', 'Laplace transforms', 'Second-order ODEs', 'Series convergence', 'Radius of convergence', 'Rank & nullity', 'Rational functions', 'Transformations'],
  physics: ['Rolling motion', 'Controls: second-order systems', 'Units'],
  chem: ['Periodic table'],
  bio: ['Monohybrid crosses', 'DNA base pairing', 'Dihybrid crosses', 'Genetic code', 'Human body'],
}
const RETIRE_CS = ['Binary & number systems', 'Bits & data', 'Binary search', 'Bitwise operations', 'Shortest paths', 'Dynamic programming', 'Hashing & collisions', 'Loop tracing', 'Integer division & modulo', 'Operator precedence', 'Array tracing', 'Nested loops', 'Sorting passes', 'Graph traversal', 'Recurrences']
const concept = (subject: Subject, list: Gen[]) => {
  if (subject === 'cs') return list.filter(g => !RETIRE_CS.includes(g.topic))
  const keep = KEEP[subject]
  return keep ? list.filter(g => keep.includes(g.topic)) : list
}

const ALL: Record<Subject, Gen[]> = {
  math: [...math1, ...math2a, ...calc1, ...upper],
  // the big combinatorial grammar generators also serve the hard tier, where English has the smallest pool
  english: [...english, ...english2, ...english3, ...english3.filter(g => g.topic === 'Subject–verb agreement' || g.topic === 'Verb tense').map(g => ({ ...g, level: 3 as const }))],
  physics: [...physics, ...factGens.physics],
  chem: [...chem, ...factGens.chem],
  bio: [...bio, ...factGens.bio],
  cs: [...cs, ...codeGens, ...factGens.cs],
  materials: [...tableGens.materials, ...moreTableGens.materials],
  econ: [...tableGens.econ, ...moreTableGens.econ],
  gov: [...tableGens.gov, ...moreTableGens.gov],
  history: [...tableGens.history, ...moreTableGens.history],
  humanities: [...tableGens.humanities, ...moreTableGens.humanities],
  world: [...tableGens.world, ...moreTableGens.world],
  pm: [...pmGens, ...proMoreGens.pm],
  org: [...orgGens, ...proMoreGens.org],
  arch: [...archGens, ...proMoreGens.arch],
  strategy: [...strategyGens, ...proMoreGens.strategy],
}

const EXTRA: Partial<Record<Subject, Gen[]>> = {
  math: conceptGens.math,
  physics: [...conceptGens.physics, ...moreTableGens.physics],
  chem: [...conceptGens.chem, ...moreTableGens.chem],
}
export const GENS: Record<Subject, Gen[]> = Object.fromEntries((Object.keys(ALL) as Subject[]).map(s => [s, [...concept(s, ALL[s]), ...(EXTRA[s] ?? []), ...(coreForms[s] ?? []), ...(moreForms[s] ?? []), ...(oldForms[s] ?? []), ...(globalForms[s] ?? []), ...(newForms[s] ?? [])]])) as Record<Subject, Gen[]>
