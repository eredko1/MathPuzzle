import { useCallback, useEffect, useMemo, useState } from 'react'
import { Logo, Ring, SubjectIcon } from './Brand'
import { Icon } from './Icons'
import Rich from './Rich'
import {
  LEVELS, LEVEL_NAMES, SUBJECTS, SUBJECT_INFO, dailyPick, dailySubjects, decodePick, encodePick, freshPractice, makeQuestion, questionKey, topicsFor, type MixContext,
  type Level, type Pick, type Question, type Subject,
} from './quiz'
import { LESSONS, relatedLesson } from './learn/lessons'
import { lessonForDay, sparkOf } from './rhythm'
import { dayLabel, eventFor, formatYear } from './history/events'
import { hasSeen, markSeen } from './quiz/seen'
import { hashString } from './quiz/util'
import { TestResult, TestRun, TestSetup } from './Test'
import { buildSatTest, scoreSat, type SatResult, type TestItem } from './quiz/test'
import {
  PRESETS, loadLearn, loadProfile, loadQuiz, loadSrs, loadTestCurrent, loadTests, saveProfile, saveQuiz, saveSrs, saveTestCurrent, saveTests, STREAK_MILESTONES, srsAfter, srsDue, streakAfter, streakInfo, todayString, weekStrip, weekTheme,
  type Mode, type Profile, type QuizProgress, type QuizResult, type TestInProgress, type TestRecord,
} from './storage'

type Screen =
  | { name: 'home' }
  | { name: 'stats' }
  | { name: 'play'; pick: Pick; daily: boolean; review?: boolean }
  | { name: 'profile' }
  | { name: 'complete' }
  | { name: 'testSetup' }
  | { name: 'test' }
  | { name: 'testResult'; items: TestItem[]; answers: (number | null)[]; result: SatResult; seconds: number; timed: boolean }

/** Internal topic labels read better without their suffixes. */
const cleanTopic = (t: string) => t.replace(/ (scenarios|concepts|lesson)$/i, '').replace(/^(Architecture & systems|Product & marketing|Team & leadership|Strategy & finance)$/i, m => m)

const LEVEL_CLASS: Record<Level, string> = { 1: 'easy', 2: 'medium', 3: 'hard' }

const TABS: { mode: Mode; label: string; icon: string }[] = [
  { mode: 'quiz', label: 'Today', icon: 'tab-today' },
  { mode: 'learn', label: 'Learn', icon: 'tab-learn' },
  { mode: 'puzzles', label: 'Play', icon: 'tab-play' },
  { mode: 'you', label: 'You', icon: 'tab-you' },
]

/** iOS-style bottom tab bar: four places, always one thumb away. */
export function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map(t => (
        <button key={t.mode} className={`tab ${mode === t.mode ? 'active' : ''}`} aria-current={mode === t.mode ? 'page' : undefined} onClick={() => onChange(t.mode)}>
          <Icon name={t.icon} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default function QuizApp(props: { mode: Mode; onMode: (m: Mode) => void; onSettings: () => void; onOpenLesson: (id: string) => void; initialPractice?: { subject: Subject; topic?: string } | null }) {
  const [progress, setProgress] = useState<QuizProgress>(loadQuiz)
  const [screen, setScreen] = useState<Screen>(() => (props.initialPractice ? { name: 'play', pick: freshPractice(props.initialPractice.subject, 2, props.initialPractice.topic, hasSeen), daily: false } : { name: 'home' }))
  const [tests, setTests] = useState<TestRecord[]>(loadTests)
  const [current, setCurrent] = useState<TestInProgress | null>(loadTestCurrent)
  const [profile, setProfile] = useState<Profile>(loadProfile)
  const [srs, setSrs] = useState(loadSrs)
  const today = todayString()
  const set = useMemo(() => dailySubjects(today, profile.subjects, profile.size, profile.weights), [today, profile])
  const mix = useMemo<MixContext>(() => ({ subjects: profile.subjects, size: profile.size, weights: profile.weights }), [profile.subjects, profile.size, profile.weights])

  const updateCurrent = useCallback((fn: (s: TestInProgress) => TestInProgress) => {
    setCurrent(prev => {
      if (!prev) return prev
      const next = fn(prev)
      saveTestCurrent(next)
      return next
    })
  }, [])
  const startTest = (n: number, timed: boolean) => {
    const items = buildSatTest(n, undefined, hasSeen)
    items.forEach(it => markSeen(questionKey(it.q)))
    const state: TestInProgress = { kind: 'sat', n, timed, items, answers: items.map(() => null), flagged: items.map(() => false), index: 0, elapsed: 0 }
    saveTestCurrent(state)
    setCurrent(state)
    setScreen({ name: 'test' })
  }
  const submitTest = () => {
    if (!current) return
    const result = scoreSat(current.items, current.answers)
    const rec: TestRecord = {
      t: Date.now(), kind: 'sat', n: current.n, total: result.total, rw: result.sections[0].score, math: result.sections[1].score,
      percentile: result.percentile, correct: result.correct, timed: current.timed, seconds: current.elapsed,
    }
    const all = [...tests, rec]
    setTests(all)
    saveTests(all)
    saveTestCurrent(null)
    setCurrent(null)
    setScreen({ name: 'testResult', items: current.items, answers: current.answers, result, seconds: current.elapsed, timed: current.timed })
  }

  const update = useCallback((fn: (p: QuizProgress) => void) => {
    setProgress(prev => {
      const next = structuredClone(prev)
      fn(next)
      saveQuiz(next)
      return next
    })
  }, [])

  // Android back / browser back returns to the quiz home instead of leaving the app.
  useEffect(() => {
    const onPop = () => setScreen({ name: 'home' })
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = (s: Screen) => {
    if (s.name !== 'home' && history.state?.screen !== 'inner') history.pushState({ screen: 'inner' }, '')
    setScreen(s)
  }
  const goHome = () => {
    if (history.state?.screen === 'inner') history.back()
    else setScreen({ name: 'home' })
  }

  const record = (pick: Pick, q: Question, r: QuizResult, daily: boolean) => {
    // misses come back tomorrow, then after 3, 7 and 21 days
    setSrs(prev => {
      const next = srsAfter(prev, q.id, r.solved && r.tries === 1 && r.hints === 0)
      saveSrs(next)
      return next
    })
    update(p => {
      p.answered += 1
      p.totalPoints += r.points
      const key = `${q.subject}|${q.topic}`
      const t = p.topics[key] ?? { seen: 0, points: 0 }
      t.seen += 1
      t.points += r.points
      p.topics[key] = t
      if (daily) {
        const date = pick.seed.split(':')[1]
        p.daily[date] = { ...p.daily[date], [q.subject]: r }
        const done = Object.keys(p.daily[date]).length
        if (done >= Math.min(3, set.length)) p.streak = streakAfter(p.streak, date)
      }
    })
  }

  if (screen.name === 'testSetup')
    return (
      <TestSetup
        history={tests}
        resume={current}
        onStart={startTest}
        onResume={() => setScreen({ name: 'test' })}
        onDiscard={() => {
          saveTestCurrent(null)
          setCurrent(null)
        }}
        onBack={goHome}
      />
    )
  if (screen.name === 'test' && current)
    return <TestRun key={current.items[0].q.id} state={current} setState={updateCurrent} onSubmit={submitTest} onExit={goHome} />
  if (screen.name === 'testResult')
    return (
      <TestResult
        items={screen.items}
        answers={screen.answers}
        result={screen.result}
        seconds={screen.seconds}
        timed={screen.timed}
        onAgain={() => setScreen({ name: 'testSetup' })}
        onHome={goHome}
      />
    )
  if (screen.name === 'play')
    return (
      <QuestionScreen
        key={screen.pick.seed + screen.pick.subject}
        pick={screen.pick}
        daily={screen.daily}
        review={screen.review}
        onOpenLesson={props.onOpenLesson}
        onSimilar={() => {
          const cur = makeQuestion(screen.pick)
          go({ name: 'play', pick: freshPractice(cur.subject, cur.level, cur.topic, hasSeen), daily: false })
        }}
        today={today}
        set={set}
        progress={progress}
        onDone={(q, r) => record(screen.pick, q, r, screen.daily)}
        onNext={() => {
          const cur = screen.pick
          if (screen.review) {
            const nxt = srsDue(srs, today).find(id => id !== encodePick(cur))
            if (nxt) setScreen({ name: 'play', pick: decodePick(nxt), daily: false, review: true })
            else goHome()
          } else if (screen.daily) {
            const left = set.find(s => !progress.daily[today]?.[s] && s !== cur.subject)
            if (left) setScreen({ name: 'play', pick: dailyPick(today, left, profile.minLevel, mix), daily: true })
            else go({ name: 'complete' })
          } else setScreen({ name: 'play', pick: freshPractice(cur.subject, cur.level, cur.topic, hasSeen), daily: false })
        }}
        onHome={goHome}
      />
    )
  if (screen.name === 'complete')
    return (
      <DayComplete
        progress={progress}
        today={today}
        set={set}
        tomorrow={(() => {
          const tm = todayString(new Date(Date.now() + 86400000))
          return dailySubjects(tm, profile.subjects, profile.size, profile.weights).map(sub => {
            const tq = makeQuestion(dailyPick(tm, sub, profile.minLevel, mix))
            return { subject: sub, topic: tq.topic, kind: tq.kind }
          })
        })()}
        tomorrowDate={todayString(new Date(Date.now() + 86400000))}
        tomorrowLesson={lessonForDay(todayString(new Date(Date.now() + 86400000)), profile.subjects, loadLearn().done).title}
        lessonTitle={lessonForDay(today, profile.subjects, loadLearn().done).title}
        onLesson={() => props.onOpenLesson(lessonForDay(today, profile.subjects, loadLearn().done).id)}
        onReminder={() => props.onMode('you')}
        onHome={goHome}
      />
    )
  if (screen.name === 'profile')
    return (
      <ProfileScreen
        profile={profile}
        onChange={p => {
          setProfile(p)
          saveProfile(p)
        }}
        onBack={goHome}
      />
    )
  if (screen.name === 'stats')
    return (
      <Stats
        progress={progress}
        onBack={goHome}
        onPractice={(subject, topic) => go({ name: 'play', pick: freshPractice(subject, 2, topic, hasSeen), daily: false })}
      />
    )
  return (
    <QuizHome
      progress={progress}
      today={today}
      set={set}
      onProfile={() => go({ name: 'profile' })}
      mode={props.mode}
      onMode={props.onMode}
      onSettings={props.onSettings}
      minLevel={profile.minLevel}
      mix={mix}
      onDaily={s => go({ name: 'play', pick: dailyPick(today, s, profile.minLevel, mix), daily: true })}
      dueCount={srsDue(srs, today).length}
      onReview={() => {
        const first = srsDue(srs, today)[0]
        if (first) go({ name: 'play', pick: decodePick(first), daily: false, review: true })
      }}
      lessonToday={lessonForDay(today, profile.subjects, loadLearn().done)}
      onOpenLesson={props.onOpenLesson}
      onPractice={(s, l) => go({ name: 'play', pick: freshPractice(s, l, undefined, hasSeen), daily: false })}
      onStats={() => go({ name: 'stats' })}
      onTest={() => go({ name: 'testSetup' })}
      testInProgress={current !== null}
      bestScore={tests.reduce((m, r) => Math.max(m, r.total), 0)}
    />
  )
}

// ---------- Home ----------

function QuizHome(props: {
  progress: QuizProgress
  today: string
  set: Subject[]
  onProfile: () => void
  mode: Mode
  onMode: (m: Mode) => void
  onSettings: () => void
  onDaily: (s: Subject) => void
  onPractice: (s: Subject, l: Level) => void
  onStats: () => void
  onTest: () => void
  minLevel: 1 | 2
  mix: MixContext
  dueCount: number
  onReview: () => void
  lessonToday: (typeof LESSONS)[number]
  onOpenLesson: (id: string) => void
  testInProgress: boolean
  bestScore: number
}) {
  const { progress, today } = props
  const [subject, setSubject] = useState<Subject>('math')
  const todays = progress.daily[today] ?? {}
  const done = props.set.filter(s => todays[s]).length
  const pts = props.set.reduce((n, s) => n + (todays[s]?.points ?? 0), 0)
  const { count: streak, lapsed, forgiving } = streakInfo(progress, today)
  const nextUp = props.set.find(s => !todays[s])
  const week = weekStrip(progress, today)
  const hist = useMemo(() => eventFor(today), [today])
  const preview = (s: Subject) => cleanTopic(makeQuestion(dailyPick(today, s, props.minLevel, props.mix)).topic)
  const theme = weekTheme(today)
  const firstDay = progress.answered === 0 && streak === 0
  const [sparkOpen, setSparkOpen] = useState(false)
  const spark = useMemo(() => sparkOf(props.lessonToday), [props.lessonToday])

  return (
    <div className="page home quiz">
      <header className="home-head">
        <Logo size={40} />
        <h1>Daily Spark</h1>
        <button className="icon-btn" onClick={props.onSettings} aria-label="Settings">
          <Icon name="settings" />
        </button>
      </header>
      <ModeSwitch mode={props.mode} onChange={props.onMode} />

      <section className="today-hero" aria-label="Today">
        <div className="today-top">
          <div className="today-copy">
            <div className="today-kicker">
              {new Date(today + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
              <span className="rhythm-tag" title={theme.blurb}>{theme.label} day</span>
            </div>
            <div className="today-title">{!nextUp ? 'All done for today' : done === 0 ? (lapsed ? 'Welcome back' : firstDay ? 'Your first set is ready' : 'Your set is ready') : 'Keep the momentum'}</div>
            <div className="today-sub">
              {!nextUp ? `${pts} points earned. See you tomorrow.` : forgiving ? 'Yesterday was forgiven. Play today to keep your streak.' : `${props.set.length - done} left · about ${Math.max(1, Math.round(((props.set.length - done) * 40) / 60))} min${firstDay ? '. One set starts your streak.' : ''}`}
            </div>
          </div>
          <Ring value={done} total={props.set.length} size={72} label={`${done} of ${props.set.length} questions done today`} />
        </div>
        <div className="weekstrip" role="img" aria-label={`Last seven days: ${week.filter(d => d.done).length} active`}>
          {week.map(d => (
            <span key={d.date} className={`wd ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}`}>
              <i />
              <small>{d.label}</small>
            </span>
          ))}
        </div>
        <div className="today-actions">
          {nextUp ? (
            <button className="btn primary big today-go" onClick={() => props.onDaily(nextUp)}>
              {done === 0 ? 'Start' : 'Continue'} · {SUBJECT_INFO[nextUp].short}
              <Icon name="next" />
            </button>
          ) : (
            <button className="btn soft big today-go" onClick={() => props.onOpenLesson(props.lessonToday.id)}>
              Read today’s lesson
              <Icon name="next" />
            </button>
          )}
          {streak > 0 && (
            <span className="streak-pill" title="Days in a row with at least a few questions">
              <Icon name="flame" /> {streak}-day streak
            </span>
          )}
        </div>
      </section>

      <section>
        <h2>
          Today’s set
          <button className="link-chip" onClick={props.onProfile}>
            Customize
          </button>
        </h2>
        <div className="subject-grid">
          {props.set.map(s => {
            const info = SUBJECT_INFO[s]
            const r = todays[s]
            const lvl = dailyPick(today, s, props.minLevel, props.mix).level
            return (
              <button key={s} className={`subject-card ${r ? 'done' : ''} ${s === nextUp ? 'next' : ''}`} style={{ ['--sc' as string]: info.color }} onClick={() => props.onDaily(s)}>
                <span className="subject-badge">
                  <SubjectIcon subject={s} />
                </span>
                <span className="subject-name">{info.short}</span>
                <span className={`lvl-pill ${LEVEL_CLASS[lvl]}`}>{LEVEL_NAMES[lvl]}</span>
                {r ? <Stars n={r.points} /> : <span className="subject-sub">{s === nextUp ? 'Up next' : preview(s)}</span>}
              </button>
            )
          })}
        </div>
        {done > 0 && done < props.set.length && <p className="set-summary">{pts} point{pts === 1 ? '' : 's'} so far today</p>}
      </section>

      {props.dueCount > 0 && (
        <button className="card review-card" onClick={props.onReview}>
          <div>
            <div className="card-kicker">Review</div>
            <div className="card-title">{props.dueCount} {props.dueCount === 1 ? 'question' : 'questions'} to revisit</div>
            <div className="card-sub">Ones you missed, resurfacing on a 1, 3, 7 and 21 day rhythm</div>
          </div>
          <Icon name="next" />
        </button>
      )}

      <section className="card learn-card spark-card" aria-label="Lesson of the day">
        <div className="spark-head">
          <div className="card-kicker">Lesson of the day · {SUBJECT_INFO[props.lessonToday.subject].short} · {props.lessonToday.minutes} min</div>
          <div className="card-title">{props.lessonToday.title}</div>
          {!sparkOpen && <div className="card-sub"><Rich text={props.lessonToday.summary} md /></div>}
        </div>
        {sparkOpen && (
          <div className="spark-body">
            <p className="spark-text"><Rich text={spark.text} md /></p>
            {spark.takeaway && (
              <div className="lesson-note spark-note">
                <Icon name="bulb" />
                <Rich text={spark.takeaway} md />
              </div>
            )}
          </div>
        )}
        <div className="spark-actions">
          <button className="btn soft" aria-expanded={sparkOpen} onClick={() => setSparkOpen(o => !o)}>
            <Icon name="bulb" /> {sparkOpen ? 'Hide the spark' : '60-second spark'}
          </button>
          <button className="btn primary" onClick={() => props.onOpenLesson(props.lessonToday.id)}>
            {sparkOpen ? 'Read the full lesson' : 'Full lesson'}
            <Icon name="next" />
          </button>
        </div>
      </section>

      <details className="card history-card">
        <summary>
          <div>
            <div className="card-kicker">{hist.exact ? 'On this day' : `Coming up · ${dayLabel(hist.event)}`} · {formatYear(hist.event.year)}</div>
            <div className="card-title">{hist.event.title}</div>
          </div>
        </summary>
        <p className="history-story">{hist.event.story}</p>
        <p className="history-echo">
          <strong>Why it still echoes.</strong> {hist.event.echo}
        </p>
      </details>

      <section>
        <h2>Practice</h2>
        <div className="chip-scroll" role="group" aria-label="Choose a subject to practice">
          {SUBJECTS.map(s => (
            <button key={s} className={`chip ${s === subject ? 'active' : ''}`} style={{ ['--sc' as string]: SUBJECT_INFO[s].color }} onClick={() => setSubject(s)}>
              {SUBJECT_INFO[s].short}
            </button>
          ))}
        </div>
        <p className="subject-blurb">{SUBJECT_INFO[subject].blurb}</p>
        <div className="level-row">
          {LEVELS.map(l => (
            <button key={l} className={`lvl-btn ${LEVEL_CLASS[l]}`} onClick={() => props.onPractice(subject, l)}>
              {LEVEL_NAMES[l]}
            </button>
          ))}
        </div>
        <button className="card sat-card" onClick={props.onTest}>
          <div>
            <div className="card-kicker">{props.testInProgress ? 'Unfinished: tap to resume' : props.bestScore ? `Best so far: ${props.bestScore}` : 'Full-length practice'}</div>
            <div className="card-title">SAT practice test</div>
            <div className="card-sub">5–20 questions · estimated score range</div>
          </div>
          <Icon name="next" />
        </button>
      </section>

      <button className="card stats-card" onClick={props.onStats}>
        <div>
          <div className="card-title">Progress &amp; weak spots</div>
          <div className="card-kicker">{progress.answered ? `${progress.answered} answered · ${progress.totalPoints} points` : 'Your first answers will show up here'}</div>
        </div>
        <Icon name="next" />
      </button>
      <p className="footnote">No ads. Works offline. Hints are free.</p>
    </div>
  )
}

function Stars({ n }: { n: number }) {
  return (
    <span className="mini-stars big" aria-label={`${n} of 3 points`}>
      {[1, 2, 3].map(i => (
        <Icon key={i} name="star" className={i <= n ? 'on' : 'off'} />
      ))}
    </span>
  )
}

// ---------- Question ----------

function QuestionScreen(props: {
  pick: Pick
  daily: boolean
  review?: boolean
  onOpenLesson: (id: string) => void
  onSimilar: () => void
  today: string
  set: Subject[]
  progress: QuizProgress
  onDone: (q: Question, r: QuizResult) => void
  onNext: () => void
  onHome: () => void
}) {
  const q = useMemo(() => makeQuestion(props.pick), [props.pick])
  const related = useMemo(() => relatedLesson(q), [q])
  const info = SUBJECT_INFO[q.subject]
  useEffect(() => markSeen(questionKey(q)), [q])
  const already = props.daily ? props.progress.daily[props.today]?.[q.subject] : undefined
  const [wrong, setWrong] = useState<number[]>([])
  const [hints, setHints] = useState(0)
  const [solved, setSolved] = useState<'right' | 'gaveup' | null>(already ? (already.solved ? 'right' : 'gaveup') : null)
  const eliminated = useMemo(() => {
    const others = q.choices.map((_, i) => i).filter(i => i !== q.answer)
    return others.sort((a, b) => hashString(q.id + a) - hashString(q.id + b)).slice(0, 2)
  }, [q])
  const tries = wrong.length + (solved === 'right' ? 1 : 0)
  const points = solved === 'right' ? Math.max(1, 3 - hints - wrong.length) : 0
  const shown = already ?? { points, tries, hints, solved: solved === 'right', topic: q.topic, level: q.level }

  const finish = (how: 'right' | 'gaveup', w: number) => {
    setSolved(how)
    const pts = how === 'right' ? Math.max(1, 3 - hints - w) : 0
    props.onDone(q, { points: pts, tries: w + (how === 'right' ? 1 : 0), hints, solved: how === 'right', topic: q.topic, level: q.level })
    if (navigator.vibrate && how === 'right') navigator.vibrate(12)
  }
  const choose = (i: number) => {
    if (solved || wrong.includes(i) || (hints >= 2 && eliminated.includes(i))) return
    if (i === q.answer) finish('right', wrong.length)
    else {
      setWrong(w => [...w, i])
      if (navigator.vibrate) navigator.vibrate([20, 30, 20])
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const i = '1234'.indexOf(e.key) >= 0 ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase())
      if (e.key.length === 1 && i >= 0 && i < 4) choose(i)
      if (e.key === 'Enter' && solved) props.onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const leftNext = props.daily ? props.set.find(s => !props.progress.daily[props.today]?.[s] && s !== q.subject) : true
  const nextLabel = !props.daily ? 'Next question' : leftNext ? `Next: ${SUBJECT_INFO[leftNext as Subject]?.short ?? ''}` : 'Done for today'

  return (
    <div className="page qpage" style={{ ['--sc' as string]: info.color }}>
      <header className="topbar">
        <button className="icon-btn" onClick={props.onHome} aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">
            {info.name}
          </div>
          <div className="timer">{props.review ? 'Review' : props.daily ? 'Daily' : 'Practice'} · {q.topic}</div>
        </div>
        <span className={`lvl-pill ${LEVEL_CLASS[q.level]}`}>{LEVEL_NAMES[q.level]}</span>
      </header>
      {props.daily && props.set.length > 1 && (
        <div className="qprogress" role="img" aria-label={`Question ${Math.max(1, props.set.indexOf(q.subject) + 1)} of ${props.set.length}`}>
          {props.set.map(sub => (
            <span key={sub} className={`seg ${props.progress.daily[props.today]?.[sub] ? 'done' : ''} ${sub === q.subject ? 'current' : ''}`} />
          ))}
        </div>
      )}

      <div className="qbody">
      <div className="qleft">
        <div className="qcard">
          <Rich text={q.prompt} className="qprompt" />
        </div>
      </div>

      <div className="qright">
      <div className="choices" role="group" aria-label="Answer choices">
        {q.choices.map((c, i) => {
          const isWrong = wrong.includes(i)
          const isElim = hints >= 2 && eliminated.includes(i) && !solved
          const isRight = solved && i === q.answer
          return (
            <div key={i} className="choice-wrap">
              <button
                className={`choice ${isWrong ? 'wrong' : ''} ${isElim ? 'elim' : ''} ${isRight ? 'right' : ''}`}
                disabled={Boolean(solved) || isWrong || isElim}
                onClick={() => choose(i)}
              >
                <span className="choice-key">{'ABCD'[i]}</span>
                <Rich text={c} className="choice-text" />
                {isRight && <Icon name="check" className="choice-mark" />}
                {isWrong && <Icon name="close" className="choice-mark" />}
              </button>
              {isWrong && q.notes?.[c] && (
                <div className="choice-note" role="note">
                  <Rich text={q.notes[c]} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p className="kbd-hint" aria-hidden="true">Keys: <kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> to answer · <kbd>Enter</kbd> for next</p>

      {!solved && (
        <div className="hint-area">
          {hints >= 1 && (
            <div className="hint-box">
              <Icon name="bulb" />
              <Rich text={q.hint} />
            </div>
          )}
          {hints >= 2 && <div className="hint-box subtle">Two wrong answers removed.</div>}
          <div className="qactions">
            {hints < 2 && (
              <button className="btn soft" onClick={() => setHints(h => h + 1)}>
                <Icon name="bulb" /> {hints === 0 ? 'Hint' : 'Narrow it down'}
              </button>
            )}
            {wrong.length >= 1 && (
              <button className="btn soft" onClick={() => finish('gaveup', wrong.length)}>
                Show answer
              </button>
            )}
          </div>
        </div>
      )}

      {solved && (
        <div className="reveal">
          <div className={`reveal-head ${solved}`} role="status" aria-live="polite">
            {solved === 'right' ? (
              <>
                <Stars n={already?.points ?? points} />
                <span>{shown.points === 3 ? 'Perfect!' : 'Correct'}</span>
              </>
            ) : (
              <>
                <Icon name="check" />
                <span>The answer is {'ABCD'[q.answer]}</span>
              </>
            )}
          </div>
          <div className="explain">
            <div className="explain-label">Why</div>
            <Rich text={q.explanation} />
          </div>
          <details className="teach" open={(solved === 'gaveup' || wrong.length > 0) && hints === 0}>
            <summary>
              <Icon name="bulb" /> Teach me
            </summary>
            <div className="teach-body">
              {hints === 0 && (
                <>
                  <h4>How to spot it</h4>
                  <p>
                    <Rich text={q.hint} />
                  </p>
                </>
              )}
              {q.notes && q.choices.some((c, i) => i !== q.answer && !wrong.includes(i) && q.notes?.[c]) && (
                <>
                  <h4>Why the others don’t fit</h4>
                  <ul>
                    {q.choices.filter((c, i) => i !== q.answer && !wrong.includes(i) && q.notes?.[c]).map(c => (
                      <li key={c}>
                        <strong>
                          <Rich text={c} />
                        </strong>
                        <Rich text={q.notes![c]} />
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <button className="btn soft" onClick={props.onSimilar}>
                Another one like this
              </button>
            </div>
          </details>
          {related && (
            <button className="btn soft lesson-link" onClick={() => props.onOpenLesson(related.lesson.id)}>
              <Icon name="bulb" /> {related.exact ? 'From the lesson' : solved === 'right' ? 'Go deeper' : 'Refresh the idea'}: {related.lesson.title}
            </button>
          )}
          <button className="btn primary big" onClick={props.onNext}>
            {nextLabel}
          </button>
        </div>
      )}
      </div>
      </div>
    </div>
  )
}

// ---------- Stats ----------

function Stats(props: { progress: QuizProgress; onBack: () => void; onPractice: (s: Subject, topic?: string) => void }) {
  const { progress } = props
  const rows = SUBJECTS.map(s => {
    const mine = Object.entries(progress.topics).filter(([k]) => k.startsWith(s + '|'))
    const seen = mine.reduce((n, [, t]) => n + t.seen, 0)
    const pts = mine.reduce((n, [, t]) => n + t.points, 0)
    return { s, seen, pct: seen ? pts / (seen * 3) : 0, topics: mine.map(([k, t]) => ({ topic: k.slice(s.length + 1), ...t })) }
  })
  const weak = rows
    .flatMap(r => r.topics.filter(t => t.seen >= 2).map(t => ({ ...t, subject: r.s, pct: t.points / (t.seen * 3) })))
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 8)
  const [open, setOpen] = useState<Subject | null>(null)
  return (
    <div className="page levels">
      <header className="topbar">
        <button className="icon-btn" onClick={props.onBack} aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">Progress</div>
        </div>
      </header>
      <section>
        <h2>By subject</h2>
        <div className="stat-list">
          {rows.map(r => (
            <button key={r.s} className="stat-row" style={{ ['--sc' as string]: SUBJECT_INFO[r.s].color }} onClick={() => setOpen(open === r.s ? null : r.s)}>
              <div className="stat-top">
                <span className="stat-name">{SUBJECT_INFO[r.s].name}</span>
                <span className="stat-num">{r.seen ? `${Math.round(r.pct * 100)}%` : '—'} · {r.seen} answered</span>
              </div>
              <div className="bar">
                <div style={{ width: `${Math.round(r.pct * 100)}%` }} />
              </div>
              {open === r.s && (
                <div className="topic-list" onClick={e => e.stopPropagation()}>
                  {topicsFor(r.s).map(t => {
                    const st = progress.topics[`${r.s}|${t}`]
                    return (
                      <button key={t} className="topic-chip" onClick={() => props.onPractice(r.s, t)}>
                        {t}
                        <small>{st ? `${Math.round((st.points / (st.seen * 3)) * 100)}%` : 'new'}</small>
                      </button>
                    )
                  })}
                </div>
              )}
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2>Weak spots</h2>
        {weak.length === 0 ? (
          <p className="subject-blurb">Answer a few questions in a topic and your weakest ones will show up here for focused practice.</p>
        ) : (
          <div className="topic-list">
            {weak.map(t => (
              <button key={t.subject + t.topic} className="topic-chip" onClick={() => props.onPractice(t.subject, t.topic)}>
                {t.topic}
                <small>{SUBJECT_INFO[t.subject].short} · {Math.round(t.pct * 100)}%</small>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export { decodePick }

// ---------- Profile ----------

const SIZES = [3, 6, 9, 12]

export function ProfileScreen(props: { profile: Profile; onChange: (p: Profile) => void; onBack: () => void }) {
  const { profile } = props
  const toggle = (s: Subject) => {
    const has = profile.subjects.includes(s)
    const next = has ? profile.subjects.filter(x => x !== s) : [...profile.subjects, s]
    if (next.length) props.onChange({ ...profile, subjects: next })
  }
  const cycle = (s: Subject) => {
    const cur = profile.weights?.[s] ?? 1
    const next = cur === 1 ? 2 : cur === 2 ? 0.5 : 1
    props.onChange({ ...profile, weights: { ...(profile.weights ?? {}), [s]: next } })
  }
  const size = Math.min(profile.size, profile.subjects.length)
  return (
    <div className="page levels profilepage">
      <header className="topbar">
        <button className="icon-btn" onClick={props.onBack} aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">Your daily mix</div>
        </div>
      </header>
      <section>
        <h2>Start from a preset</h2>
        <div className="preset-list">
          {PRESETS.map(pr => {
            const on = pr.minLevel === profile.minLevel && pr.subjects.length === profile.subjects.length && pr.subjects.every(x => profile.subjects.includes(x))
            return (
              <button key={pr.id} className={`preset ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => props.onChange({ ...profile, subjects: pr.subjects, minLevel: pr.minLevel, weights: pr.weights })}>
                <span className="preset-name">{pr.name}</span>
                <span className="preset-blurb">{pr.blurb}</span>
              </button>
            )
          })}
        </div>
        <label className="level-toggle">
          <input type="checkbox" checked={profile.minLevel === 2} onChange={e => props.onChange({ ...profile, minLevel: e.target.checked ? 2 : 1 })} />
          <span>Skip the easy tier in my daily set</span>
        </label>
      </section>
      <section>
        <h2>
          What do you want to keep sharp?
          <button className="link-chip" onClick={() => props.onChange({ ...profile, subjects: SUBJECTS })}>
            Select all
          </button>
        </h2>
        <p className="subject-blurb">Tap the ✓ on a chosen subject to see it More or Less often.</p>
        <div className="profile-grid">
          {SUBJECTS.map(s => {
            const info = SUBJECT_INFO[s]
            const on = profile.subjects.includes(s)
            const w = profile.weights?.[s] ?? 1
            return (
              <button key={s} className={`profile-chip ${on ? 'on' : ''}`} aria-pressed={on} style={{ ['--sc' as string]: info.color }} onClick={() => toggle(s)}>
                <span className="subject-badge">
                  <SubjectIcon subject={s} />
                </span>
                <span className="profile-name">{info.name}</span>
                {on && (
                  <span
                    role="button"
                    tabIndex={0}
                    className={`weight w${w === 2 ? 'more' : w === 0.5 ? 'less' : 'norm'}`}
                    aria-label={`${info.name} frequency: ${w === 2 ? 'more' : w === 0.5 ? 'less' : 'normal'}. Tap to change.`}
                    onClick={e => {
                      e.stopPropagation()
                      cycle(s)
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        e.stopPropagation()
                        cycle(s)
                      }
                    }}
                  >
                    {w === 2 ? 'More' : w === 0.5 ? 'Less' : '✓'}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </section>
      <section>
        <h2>How much each day?</h2>
        <div className="size-grid" role="radiogroup" aria-label="Questions per day">
          {SIZES.map(n => (
            <button key={n} role="radio" aria-checked={size === n} className={`size-btn ${size === n ? 'active' : ''}`} onClick={() => props.onChange({ ...profile, size: n })}>
              <span className="size-n">{n}</span>
              <span className="size-sub">≈ {Math.max(1, Math.round((n * 40) / 60))} min</span>
            </button>
          ))}
        </div>
        <p className="subject-blurb">Each day you get a fresh, rotating pick of {size} of your {profile.subjects.length} subjects, so everything comes around over time.</p>
      </section>
    </div>
  )
}

// ---------- the end-of-day moment ----------
function DayComplete(props: { progress: QuizProgress; today: string; set: Subject[]; tomorrow: { subject: Subject; topic: string; kind: string }[]; tomorrowDate: string; tomorrowLesson: string; lessonTitle: string; onLesson: () => void; onReminder: () => void; onHome: () => void }) {
  const { progress, today } = props
  const results = progress.daily[today] ?? {}
  const pts = props.set.reduce((n, s) => n + (results[s]?.points ?? 0), 0)
  const { count: streak } = streakInfo(progress, today)
  return (
    <div className="page complete">
      <div className="complete-hero">
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ ['--x' as string]: `${(i * 37) % 100}%`, ['--d' as string]: `${(i % 7) * 0.08}s`, ['--c' as string]: ['#f59e0b', '#2f6fe4', '#188038', '#e64980', '#7c3aed'][i % 5] }} />
          ))}
        </div>
        <Ring value={props.set.length} total={props.set.length} size={112} label="Day complete" center={<Icon name="check" className="big-check" />} />
        <h1>Day complete</h1>
        <p className="complete-sub">{pts} of {props.set.length * 3} points</p>
        {streak > 0 && (
          <div className={`milestone ${STREAK_MILESTONES.includes(streak) ? 'big' : ''}`}>
            <Icon name="flame" /> {streak}-day streak{STREAK_MILESTONES.includes(streak) ? ' · milestone!' : ''}
          </div>
        )}
      </div>
      <section aria-label="Today’s ideas">
        <h2>What you touched</h2>
        <ul className="recap">
          {props.set.map(s => {
            const info = SUBJECT_INFO[s]
            const r = results[s]
            return (
              <li key={s} style={{ ['--sc' as string]: info.color }}>
                <span className="subject-badge">
                  <SubjectIcon subject={s} />
                </span>
                <span className="recap-text">
                  <strong>{info.short}</strong>
                  <small>{r ? cleanTopic(r.topic) : ''}</small>
                </span>
                {r && <Stars n={r.points} />}
              </li>
            )
          })}
        </ul>
      </section>
      <section aria-label="Tomorrow">
        <h2>Tomorrow · {weekTheme(props.tomorrowDate).label} day</h2>
        <p className="complete-sub">Tomorrow starts with {props.tomorrow[0] ? `${SUBJECT_INFO[props.tomorrow[0].subject].short}: ${props.tomorrow[0].kind === 'scenario' ? 'a situation to read' : props.tomorrow[0].kind === 'group' ? 'a which-belongs puzzle' : props.tomorrow[0].kind === 'sequence' ? 'an order-of-steps puzzle' : 'a question'} on ${cleanTopic(props.tomorrow[0].topic).toLowerCase()}` : 'a fresh set'}.</p>
        <p className="complete-sub tomorrow-lesson">A lesson waiting: <strong>{props.tomorrowLesson}</strong></p>
        <div className="tomorrow">
          {props.tomorrow.map(t => (
            <span key={t.subject} className="tomorrow-chip" style={{ ['--sc' as string]: SUBJECT_INFO[t.subject].color }}>
              <SubjectIcon subject={t.subject} /> {SUBJECT_INFO[t.subject].short}
            </span>
          ))}
        </div>
      </section>
      <div className="complete-actions">
        <button className="btn primary big" onClick={props.onHome}>
          Done
        </button>
        <button className="btn soft big" onClick={props.onLesson}>
          Read: {props.lessonTitle}
        </button>
        <button className="link-btn" onClick={props.onReminder}>
          Keep the streak: set a daily reminder
        </button>
      </div>
    </div>
  )
}
