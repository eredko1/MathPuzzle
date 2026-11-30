# Daily Spark

A daily dose of knowledge that keeps your mind sharp: quizzes, short lessons and number crosswords. (Formerly “Math Quiz”.)

Highlights: four tabs (Today, Learn, Play, You); a first-run that picks your daily mix; a streak that forgives one missed day a week; a day-complete recap with tomorrow's topics and lesson; a calendar reminder; More/Less weights per subject; over 110 lessons with figures and worked examples; a 60-second spark of the lesson of the day on Today; a light weekly rhythm (Think, Build, Code, Decide, Story, Explore, Reflect) that steers the lesson of the day; each device starts its own fresh question rotation on the day it is first opened.


An ad-free puzzle and daily-learning app. It's an installable PWA that works offline.

- **Crosswords**: Crossmath-style math puzzles (easy / medium / hard, levels + daily).
- **SAT Practice Test** (inside Daily Quiz): pick 5, 10, 15 or 20 questions (optionally timed at the real SAT pace) from a Reading & Writing + Math mix. Results show an estimated 400–1600 score with a likely range, section scores, a percentile and a full answer review. Scoring uses a simple item-response model (question difficulty + a guessing floor) mapped to the SAT scale; it is a practice estimate, not an official score. The test engine (`src/quiz/test.ts`, `src/Test.tsx`) is generic so other test kinds can reuse it.
- **Daily Quiz**: a personal daily mix (3, 6, 9 or 12 questions) from the subjects you choose (or a preset such as “Product & engineering leader”): Math, English,
  Physics & Engineering, Chemistry, Biology, Computer Science, Materials Science, Economics, Government & Politics,
  History, Classics & Humanities, World Cultures & Geography, Product & Marketing, Organizations & Teams,
  Systems & Architecture and Strategy & Finance (16 in all). Days follow a fixed mix of scenario, group, sequence and recall
  questions. Recall questions never repeat; scenario-style ones, a smaller authored pool, can return after a few months, and the same idea stays away for 24 to 60 days when the pool allows (`npx tsx scripts/simulate.ts` measures it; roughly one question in five is a repeat over a year today). Missed questions come back after 1, 3, 7 and 21 days. Plus free practice by subject, level and topic. Every
  question has a two-step hint (a nudge, then a 50/50 eliminator) and an explanation. Questions are about recognising
  ideas, not grinding arithmetic (no pen, paper or calculator). Progress and weak topics stay on-device, and practice
  never repeats a question you've already seen.
- **Learn**: over 110 short lessons (2 to 5 minutes, grouped into five tracks, each with a diagram and some with worked examples) from multivariable integration and electromagnetism to crystal lattices, C
  strings, the US Constitution, Homer and cross-cultural skills, each with a check-yourself quiz and a lesson of the day.

## Commands

- `npm run dev`: local dev server
- `npm run build`: production build into `dist/`
- `npm run verify`: stress-tests the crossword generator
- `npx tsx scripts/pool-size.ts [N]`: estimates how many distinct questions each subject can produce and checks 5 years of daily play for repeats
- `npm run verify:test [N]`: validates the SAT pools, test construction and scoring calibration
- `npx tsx scripts/verify-lessons.ts`: checks every lesson (math renders, distinct choices, unique ids)
- `npx tsx scripts/scan-calc.ts [N]`: heuristic scan for questions that would need a calculator or pen and paper
- `npm run verify:quiz [N]`: validates the quiz engine (structure, LaTeX renders, numeric cross-checks, determinism, 2-year coverage)
- `npx tsx scripts/print.ts medium some-key`: print a generated crossword as text

## How content works

Crosswords and quiz questions are generated deterministically from a key, so everyone sees the same daily set on every device.

- `src/quiz/gen/*`: parameterised generators (random numbers, answers computed by code, optional independent numeric
  cross-check). Math, physics, chemistry, biology and CS lean on these, so they run effectively forever.
- `src/quiz/gen/tables*.ts`, `concept_tables.ts`: fact tables turned into forward and reverse recognition questions (capitals,
  landmarks, art, experiments, alloys, ...). Adding a row adds questions in both directions.
- `src/learn/content/*`: lessons (tiny markdown + a quiz each); their quizzes also feed the practice pools.
- `src/quiz/bank/*`: hand-written question banks (`[topic, level, question, correct, [3 wrong], hint, explanation]`).
  English and conceptual questions live here. Add rows freely; the engine shuffles the choices.
- `src/quiz/index.ts`: picks the day's question per subject and difficulty (`dailyPick`) and builds practice questions.
- Text supports `$math$` (KaTeX), `` `code` `` and fenced code blocks.

## Added in the latest round
- **Learn:** a diagram for every lesson (`src/learn/diagrams.ts`, `src/Figures.tsx`, `src/FigureKit.tsx`); `scripts/figure-gallery.tsx` renders them all for review. Region maps draw coarse coastlines simplified from Natural Earth 1:50m (public domain; `src/learn/geo.ts`) behind the city dots, with hand-placed sea names.
- **Today:** one SAT entry (under Practice), a 60-second spark on the lesson card (the lesson's own takeaway and opening sentences, derived from the lesson text in `src/rhythm.ts`), and a weekday theme label. The default "Product & engineering leader" preset now includes chemistry, biology, English and the humanities at half weight; saved profiles are never rewritten.
- **SAT practice:** tests follow the published section blueprint; percentiles are interpolated from rounded anchor points (approximate); `scripts/verify-sat-coverage.ts` checks the domain mix.
- **Thinking snapshot (You tab):** quick (12) or full (18, adds spatial and working memory); `scripts/verify-thinking.ts` checks that each puzzle has exactly one intended answer; it does not prove the puzzles measure anything. A screener, not an IQ test.
- **Personality style quiz (You tab):** independent 24-statement quiz in the 16-code tradition, shown as four spectrums. Not the official MBTI®.
- **Coding questions** (C, Python, JavaScript) verified by running them (`scripts/verify-code.ts`), a **On this day** history card, and an optional **age** setting that only changes how results are worded.

