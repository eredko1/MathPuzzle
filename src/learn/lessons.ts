import { rows } from '../quiz/bank/rows'
import type { BankItem, Subject } from '../quiz/types'
import { SUBJECTS } from '../quiz/types'
import type { Lesson } from './types'
import { mathLessons } from './content/math'
import { scienceLessons } from './content/science'
import { csLessons } from './content/cs'
import { worldLessons } from './content/world'
import { moreStemLessons } from './content/more_stem'
import { moreWorldLessons } from './content/more_world'

const ORDER = (s: Subject) => SUBJECTS.indexOf(s)
export const LESSONS: Lesson[] = [...mathLessons, ...scienceLessons, ...csLessons, ...worldLessons, ...moreStemLessons, ...moreWorldLessons].sort((a, b) => ORDER(a.subject) - ORDER(b.subject) || a.level - b.level)

/** Lesson quizzes also feed the practice pools, so lessons keep coming back as questions. */
export function lessonBank(subject: Subject): BankItem[] {
  return LESSONS.filter(l => l.subject === subject).flatMap(l => rows(l.quiz))
}
