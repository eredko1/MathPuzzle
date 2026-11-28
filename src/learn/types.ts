import type { Row } from '../quiz/bank/rows'
import type { Level, Subject } from '../quiz/types'

/**
 * A short lesson plus a check-yourself quiz.
 *
 * `body` is a tiny markdown dialect, one construct per line:
 *   ## Heading          - bullet           ! callout ("remember this")
 *   $$ display math $$  ```code fence```   blank line = new paragraph
 * Inline `$math$` and `code` work anywhere.
 */
export interface Lesson {
  id: string
  subject: Subject
  title: string
  level: Level
  minutes: number
  summary: string
  body: string
  quiz: Row[]
}
export const lesson = (l: Lesson): Lesson => l
