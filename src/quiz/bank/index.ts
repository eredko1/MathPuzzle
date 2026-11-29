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
export const BANKS: Record<Subject, BankItem[]> = {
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
