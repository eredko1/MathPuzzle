# Roadmap: a daily ritual for lifelong learning

## The idea (from the owner)
Open the app every morning for 1–5 minutes and feel a little sharper: remember something learned
decades ago (10th grade, an engineering degree), keep skills current, or learn something new.
Breadth *and* depth, with the feel of being back in school. It should work on any device.

## What exists today (merged, live at math-quiz-neon.vercel.app)
- **Crosswords** tab (the original game), **Daily Quiz** tab and **Learn** tab.
- **Daily Quiz**: a personal daily mix of 3/6/9/12 questions drawn from the subjects you choose (profile screen with presets, `mc.profile`)
  across **16 subjects** (the 12 below plus Product & Marketing, Organizations & Teams, Systems & Architecture, Strategy & Finance): Math (to Calc 3/4, linear algebra, DEs), English, Physics & Engineering, Chemistry, Biology,
  Computer Science, Materials Science, Economics, Government & Politics, History, Classics & Humanities, World Cultures &
  Geography. Practice by subject/level/topic, two-step hints, explanations, streaks, weak-spot tracking, seen-tracking so
  practice never repeats a question.
- **House rule: concept-only.** A question must be answerable by recognising an idea, not by pen, paper or calculator.
  `src/quiz/gen/index.ts` keeps a whitelist (`KEEP`) of generators that pass that test; computational generators are retired
  from the daily/practice pools. (The SAT test has its own deliberately computational pools.) `scripts/scan-calc.ts` is the
  heuristic check (currently ~3% flagged, all mental-math sized).
- **Learn mode**: over 110 short lessons (2–5 min, each with a diagram) with math, code, callouts and a 4-question "check yourself" quiz; lesson of the
  day; progress saved (`mc.learn`). Lesson quizzes also feed the practice pools (`lessonBank` in `src/learn/lessons.ts`).
  Content lives in `src/learn/content/*.ts`; `scripts/verify-lessons.ts` validates it.
- **SAT Practice Test**: 5/10/15/20 questions, optional timing, estimated 400–1600 score with range, section scores and
  percentile, review, save/resume. Generic engine in `src/quiz/test.ts` and `src/Test.tsx` (reusable for an IQ-style test).
- Responsive from 280px to 2560px, light/dark, large text, keyboard, reduced motion.
- Pool depth (distinct daily questions over 730 days): math 713, english 730, bio 730, cs 730, history 730, world ~510,
  chem ~490, physics ~440, humanities ~330, gov ~210, econ ~200, materials ~190. **The last six are the thin ones**: add more
  rows to `src/quiz/gen/tables*.ts` and `src/quiz/bank/*` (and lessons) first.

## Requested next (in the owner's words, roughly in order)
1. **More depth and freshness**: ongoing. Lessons are now over 110 and every one has a diagram; materials, economics, government, humanities, physics and chemistry
   pools are still the thinnest. Industrial-technology lessons (OT/IT, PLC/SCADA, functional safety, FMEA, digital twins, systems engineering) are the main gap.
2. ~~**Teaching mode**~~ done: "Teach me" on every question, plus per-choice notes on wrong answers.
3. ~~**Coding mode**~~ done: C, Python and JavaScript questions verified by running them (`scripts/verify-code.ts`).
4. ~~**Daily ritual**~~ done: one Today set, review of misses on a 1, 3, 7, 21 day rhythm, a 60-second spark of the lesson of the day, a weekday theme, a done screen with tomorrow's lesson.
5. **Personal profile**: partly done (subject mix, More/Less weights, optional age, presets). Per-subject level and goals are not built.
6. ~~**IQ-style test**~~ replaced by the Thinking snapshot (12 or 18 puzzles, strengths and a tip per skill, no IQ number) and a separate personality style quiz.
7. **Next ideas**: a "decision journal" with a later "what actually happened", a cross-subject recap on Sundays, a larger On this day set (250+ events), a mastery view of what changed since last month.

## Design notes for whoever builds this
- Subjects live in `src/quiz/types.ts` (`Subject`, `SUBJECT_INFO`); content in `src/quiz/gen/*` (generators:
  random numbers, answer computed by code) and `src/quiz/bank/*` (hand-written rows via `rows()`).
  Adding a subject = a new id there + a generator/bank file + registering it in `gen/index.ts`, `bank/index.ts`.
  The daily set is currently "one question per subject", which will not scale to many subjects. Plan a
  user-chosen **daily mix** and a **session length** (1 / 3 / 5 minutes) instead.
- **Lessons**: proposed shape `{ id, subject, title, level, sections: [{ kind: 'text'|'example'|'code'|'math'|'diagram', body }], quiz }`
  in `src/learn/`. `Rich` already renders `$math$`, `` `code` `` and fenced code blocks. Lattices and similar topics want
  small inline SVG diagrams.
- **Teaching mode**: add an optional `steps: string[]` (or `walkthrough`) to `Question`; generators already have the
  intermediate values, so they can emit steps cheaply. Bank rows can gain an optional worked-solution field.
- **Coding mode**: generated programs can have answers computed by running equivalent JS (as `gen/cs.ts` does);
  hand-written **C** snippets should be verified by compiling/running them in `scripts/verify-*.ts` (gcc) so
  "predict the output" answers are guaranteed correct. "Fix the bug" = choose the corrected line/diff.
- **Retention**: spaced repetition of missed questions is the natural fit for "remember what I learned long ago".
  `QuizProgress.topics` already tracks per-topic accuracy.
- Verification scripts: `npm run verify:quiz`, `npm run verify:test` (add one per new feature; keep the
  "KaTeX renders / 4 distinct choices / deterministic" checks).

## Hosting (decided)
- **One link: the `math-quiz` Vercel project** (https://math-quiz-neon.vercel.app). It is connected to GitHub and
  auto-deploys the default branch (`claude/kind-newton-jlgkey`) on every merge.
- The old `math-crosswords` project now serves only a redirect (`redirect/`) to the new link. It carries saved
  progress across in the URL fragment (`src/migrate.ts` imports it once, never overwriting) and unregisters the old
  service worker. It is not connected to GitHub; leave it as a redirect (or delete it once the old link is no longer needed).
- Vercel login protection is on for both projects (team default); turn it off if the app should open without signing in.

## Open questions for the owner
1. Coding mode languages: C only, or also Python / Java / JavaScript / C++?
2. Lesson style: ~2-minute reads, or deeper? Are small diagrams (lattices, circuits, sorting steps) wanted?
3. Daily flow: one "Today" session of 1/3/5 minutes mixing a quick review, a new question and a mini-lesson?
4. Spaced repetition: resurface what you missed (and old topics) automatically?
5. Which subjects first: Materials Science, Political Science, History (US / world / European?), economics,
   geography, literature, more physics/engineering? Target level: 10th grade, college, or a mix?
6. Which should come first: Learn mode, Teaching mode, or Coding mode?

## Critic loop (owner-persona reviews)
Two rounds of an owner-persona critic (see `/tmp` reports, summarized here): round 1 averaged ~5.6, round 2 ~6.9. Biggest remaining gaps:
concept depth in the older subjects (scenario/why questions, 25+ concepts each), the 60-concept pools in the new tracks (target 280 per subject
for two years of a 6-of-16 daily mix), lesson quizzes written as 1 recall / 2 apply / 1 why, diagrams in lessons, a true "Today" flow
(2 review, 3 new, 1 micro-lesson), and cross-cultural "you are in Seoul" scenarios. The selection engine now keys on concept (60 days),
topic share (3 per fortnight) and question kind (scenario 42% / group 10% / sequence 4% / recall 44%): `src/quiz/index.ts`.

## Critic round 5 (live build; 12 metrics)
Average of the original ten: 7.8 (R3 7.3). New metrics: VISUAL_DESIGN 8.3, HABIT_LOOP 6.6. Top gaps: freshness depends on the calendar
(the walk starts at 2026-01-01; a mid-2027 year has ~24% exact repeats), most scenario concepts have a single template, no reminders /
first-run / celebration / forgiven day, lessons have no figures, and several accuracy residues ("a aluminum", the AARRR order,
"IPO last" in venture funding). The simulate.ts gate (35%) is deliberately loose today; tighten it as content grows.

## Round 6: critic proposals implemented
Per-device rotation start (freshness no longer depends on the calendar; simulate.ts checks three start dates, gate 30%); extra situations for 74
scenario concepts; rename to Whetstone (since renamed Daily Spark), one logo across tabs, SAT card (now a single entry under Practice on Today); habit layer (forgiven day, celebration,
milestones, tomorrow teaser, calendar reminder, first-run); decision-style questions and Zebra-style device scenarios; regional and global
scenarios; accuracy fixes; lesson figures (10) and 15 more worked examples; two new lessons (experiments, game theory); collapsible Learn tracks,
"My path", split bundle; More/Less weights. Not done yet: lesson quizzes as 1 recall / 2 apply / 1 why, history and humanities lessons rewritten as
cause, consequence and echo, and a much larger scenario pool (still ~100 concepts per subject per year).
