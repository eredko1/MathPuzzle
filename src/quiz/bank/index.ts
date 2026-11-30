import type { BankItem, Subject } from '../types'
import { bioBank } from './bio'
import { englishBank } from './english'
import { moreBio, moreChem, moreCs, moreEnglish, moreMath, morePhysics } from './more'
import { chemBank, csBank, mathBank, physicsBank } from './stem'
import { conceptChem, conceptMath, conceptPhysics } from './concepts'
import { socialBanks } from './social'
import { worldBank } from './world'
import { depthBanks } from './depth'
import { decisionBanks } from './decisions'
import { lessonBank } from '../../learn/lessons'

/** Hand-written question banks per subject (correct answer first; the engine shuffles). */
const RAW: Record<Subject, BankItem[]> = {
  math: [...mathBank, ...moreMath, ...conceptMath, ...lessonBank('math')],
  english: [...englishBank, ...moreEnglish, ...lessonBank('english')],
  physics: [...physicsBank, ...morePhysics, ...conceptPhysics, ...depthBanks.physics, ...lessonBank('physics')],
  chem: [...chemBank, ...moreChem, ...conceptChem, ...depthBanks.chem, ...lessonBank('chem')],
  bio: [...bioBank, ...moreBio, ...lessonBank('bio')],
  cs: [...csBank, ...moreCs, ...lessonBank('cs')],
  materials: [...socialBanks.materials, ...depthBanks.materials, ...lessonBank('materials')],
  econ: [...socialBanks.econ, ...depthBanks.econ, ...lessonBank('econ')],
  gov: [...socialBanks.gov, ...depthBanks.gov, ...lessonBank('gov')],
  history: [...socialBanks.history, ...lessonBank('history')],
  humanities: [...socialBanks.humanities, ...depthBanks.humanities, ...lessonBank('humanities')],
  world: [...worldBank, ...lessonBank('world')],
  pm: [...decisionBanks.pm, ...lessonBank('pm')],
  org: [...decisionBanks.org, ...lessonBank('org')],
  arch: [...decisionBanks.arch, ...lessonBank('arch')],
  strategy: [...decisionBanks.strategy, ...lessonBank('strategy')],
}

// ---- near-duplicate pass ----
// Different files sometimes ask the same thing twice (two Central Limit Theorem rows, three Fundamental Theorem rows).
// Their prompts differ, so the engine's no-repeat windows cannot see them. Drop the later row of any pair in one subject whose
// question+answer word sets overlap by more than 60% (Jaccard), unless it is the last row of its topic and level.
const STOP = new Set('the a an of to and or in on for with that is are was were as by from at be it its their this which what when than one more most each into over not'.split(' '))
const toks = (b: BankItem) =>
  new Set(`${b.q} ${b.a}`.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w)))
const jaccard = (x: Set<string>, y: Set<string>) => {
  let inter = 0
  x.forEach(w => y.has(w) && inter++)
  return inter / (x.size + y.size - inter || 1)
}
export const DEDUPE_THRESHOLD = 0.6
export const DEDUPE_LOG = { dropped: 0, perSubject: {} as Record<string, number> }
function dedupe(subject: string, rows: BankItem[]): BankItem[] {
  const kept: { row: BankItem; t: Set<string> }[] = []
  const left = new Map<string, number>()
  rows.forEach(r => left.set(`${r.t}|${r.l}`, (left.get(`${r.t}|${r.l}`) ?? 0) + 1))
  for (const row of rows) {
    const t = toks(row)
    const k = `${row.t}|${row.l}`
    if (left.get(k)! > 1 && kept.some(x => jaccard(x.t, t) > DEDUPE_THRESHOLD)) {
      left.set(k, left.get(k)! - 1)
      DEDUPE_LOG.dropped++
      DEDUPE_LOG.perSubject[subject] = (DEDUPE_LOG.perSubject[subject] ?? 0) + 1
      continue
    }
    kept.push({ row, t })
  }
  return kept.map(x => x.row)
}

/** Hand-written question banks per subject (correct answer first; the engine shuffles), near-duplicates removed. */
export const BANKS: Record<Subject, BankItem[]> = Object.fromEntries(Object.entries(RAW).map(([s, rows]) => [s, dedupe(s, rows)])) as Record<Subject, BankItem[]>
