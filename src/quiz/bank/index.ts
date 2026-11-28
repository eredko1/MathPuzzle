import type { BankItem, Subject } from '../types'
import { bioBank } from './bio'
import { englishBank } from './english'
import { moreBio, moreChem, moreCs, moreEnglish, moreMath, morePhysics } from './more'
import { chemBank, csBank, mathBank, physicsBank } from './stem'
import { conceptChem, conceptMath, conceptPhysics } from './concepts'
import { socialBanks } from './social'
import { worldBank } from './world'
import { lessonBank } from '../../learn/lessons'

/** Hand-written question banks per subject (correct answer first; the engine shuffles). */
export const BANKS: Record<Subject, BankItem[]> = {
  math: [...mathBank, ...moreMath, ...conceptMath, ...lessonBank('math')],
  english: [...englishBank, ...moreEnglish, ...lessonBank('english')],
  physics: [...physicsBank, ...morePhysics, ...conceptPhysics, ...lessonBank('physics')],
  chem: [...chemBank, ...moreChem, ...conceptChem, ...lessonBank('chem')],
  bio: [...bioBank, ...moreBio, ...lessonBank('bio')],
  cs: [...csBank, ...moreCs, ...lessonBank('cs')],
  materials: [...socialBanks.materials, ...lessonBank('materials')],
  econ: [...socialBanks.econ, ...lessonBank('econ')],
  gov: [...socialBanks.gov, ...lessonBank('gov')],
  history: [...socialBanks.history, ...lessonBank('history')],
  humanities: [...socialBanks.humanities, ...lessonBank('humanities')],
  world: [...worldBank, ...lessonBank('world')],
}
