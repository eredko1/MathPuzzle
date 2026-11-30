import { useEffect, useMemo, useState } from 'react'
import { FIGURES } from './Figures'
import { Logo, SubjectIcon } from './Brand'
import { Icon } from './Icons'
import Rich from './Rich'
import { ModeSwitch } from './Quiz'
import { LESSONS } from './learn/lessons'
import { lessonForDay } from './rhythm'
import type { Lesson } from './learn/types'
import { LEVEL_NAMES, SUBJECTS, SUBJECT_INFO, type Subject } from './quiz'
import { shuffle, rngFor } from './quiz/util'
import { loadLearn, loadProfile, saveLearn, todayString, type LearnProgress, type Mode } from './storage'

const TRACKS: { name: string; blurb: string; subjects: Subject[] }[] = [
  { name: 'Engineering & science', blurb: 'The math, physics, chemistry, biology and materials behind it all', subjects: ['math', 'physics', 'chem', 'bio', 'materials'] },
  { name: 'Computing & systems', blurb: 'Code, algorithms, architecture, security and the edge', subjects: ['cs', 'arch'] },
  { name: 'Product, teams & strategy', blurb: 'Marketing, org behavior, finance and the economy', subjects: ['pm', 'org', 'strategy', 'econ'] },
  { name: 'Language & test prep', blurb: 'Grammar, vocabulary and reading: the SAT toolkit', subjects: ['english'] },
  { name: 'World, history & ideas', blurb: 'Government, history, classics and cultures', subjects: ['gov', 'history', 'humanities', 'world'] },
]

type Screen = { name: 'home' } | { name: 'lesson'; id: string } | { name: 'quiz'; id: string } | { name: 'done'; id: string; score: number; total: number }

// ------------------------------------------------------------ lesson body parser
type Block = { k: 'h' | 'p' | 'note' | 'math' | 'code' | 'example' | 'figure'; s: string } | { k: 'ul'; items: string[] }
export function parseBody(src: string): Block[] {
  const out: Block[] = []
  const lines = src.split('\n')
  let para: string[] = []
  let ul: string[] = []
  const flush = () => {
    if (para.length) out.push({ k: 'p', s: para.join(' ') })
    if (ul.length) out.push({ k: 'ul', items: ul })
    para = []
    ul = []
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.startsWith('```')) {
      flush()
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++])
      out.push({ k: 'code', s: code.join('\n') })
    } else if (line.startsWith('## ')) (flush(), out.push({ k: 'h', s: line.slice(3) }))
    else if (line.startsWith('@figure ')) (flush(), out.push({ k: 'figure', s: line.slice(8).trim() }))
    else if (line.startsWith('! ')) (flush(), out.push({ k: 'note', s: line.slice(2) }))
    else if (line.startsWith('> ')) {
      flush()
      const last = out[out.length - 1]
      if (last && last.k === 'example') last.s += '\n' + line.slice(2)
      else out.push({ k: 'example', s: line.slice(2) })
    }
    else if (line.startsWith('$$')) (flush(), out.push({ k: 'math', s: line.replace(/^\$\$|\$\$$/g, '').trim() }))
    else if (line.startsWith('- ')) {
      if (para.length) flush()
      ul.push(line.slice(2))
    } else if (!line.trim()) flush()
    else {
      if (ul.length) flush()
      para.push(line.trim())
    }
  }
  flush()
  return out
}

export default function LearnApp(props: { mode: Mode; onMode: (m: Mode) => void; onSettings: () => void; initialLesson?: string | null }) {
  const [screen, setScreen] = useState<Screen>(props.initialLesson && LESSONS.some(l => l.id === props.initialLesson) ? { name: 'lesson', id: props.initialLesson } : { name: 'home' })
  const [learn, setLearn] = useState<LearnProgress>(loadLearn)
  const [filter, setFilter] = useState<Subject | 'all'>('all')
  const [query, setQuery] = useState('')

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
  const byId = (id: string) => LESSONS.find(l => l.id === id)!

  const finish = (l: Lesson, score: number, total: number) => {
    const next: LearnProgress = { done: { ...learn.done } }
    const old = next.done[l.id]
    if (!old || score >= old.score) next.done[l.id] = { score, total, t: Date.now() }
    setLearn(next)
    saveLearn(next)
    setScreen({ name: 'done', id: l.id, score, total })
  }

  if (screen.name === 'lesson') {
    const l = byId(screen.id)
    return <LessonReader lesson={l} done={learn.done[l.id]} onBack={goHome} onQuiz={() => setScreen({ name: 'quiz', id: l.id })} />
  }
  if (screen.name === 'quiz') {
    const l = byId(screen.id)
    return <LessonQuiz key={l.id} lesson={l} onBack={() => setScreen({ name: 'lesson', id: l.id })} onFinish={(s, t) => finish(l, s, t)} />
  }
  if (screen.name === 'done') {
    const l = byId(screen.id)
    const next = LESSONS.find(x => x.subject === l.subject && x.level >= l.level && x.id !== l.id && !learn.done[x.id]) ?? LESSONS.find(x => !learn.done[x.id] && x.id !== l.id)
    return (
      <div className="page levels learnpage">
        <header className="topbar">
          <button className="icon-btn" onClick={goHome} aria-label="Back to lessons">
            <Icon name="back" />
          </button>
          <div className="title">
            <div className="title-main">Lesson complete</div>
          </div>
        </header>
        <div className="score-hero lesson-done">
          <div className="score-kicker">{l.title}</div>
          <div className="score-big">
            {screen.score}
            <span className="score-of"> / {screen.total}</span>
          </div>
          <div className="score-range">{screen.score === screen.total ? 'Perfect — that one’s locked in.' : screen.score >= screen.total / 2 ? 'Nicely done. Skim the lesson again to lock in the rest.' : 'Worth another read — then try the questions again.'}</div>
        </div>
        <div className="result-actions">
          {next && (
            <button className="btn primary big" onClick={() => setScreen({ name: 'lesson', id: next.id })}>
              Next: {next.title}
            </button>
          )}
          <button className="btn soft big" onClick={() => setScreen({ name: 'lesson', id: l.id })}>
            Review the lesson
          </button>
          <button className="btn soft big" onClick={goHome}>
            All lessons
          </button>
        </div>
      </div>
    )
  }

  // ---- home
  const profile = loadProfile()
  const today = todayString()
  const lessonOfDay = lessonForDay(today, profile.subjects, learn.done)
  const q = query.trim().toLowerCase()
  const list = LESSONS.filter(l => (filter === 'all' || l.subject === filter) && (!q || `${l.title} ${l.summary} ${SUBJECT_INFO[l.subject].name}`.toLowerCase().includes(q)))
  const completed = LESSONS.filter(l => learn.done[l.id]).length
  const subjectsWithLessons = SUBJECTS.filter(s => LESSONS.some(l => l.subject === s))
  const lastDone = Object.entries(learn.done).sort((a, b) => b[1].t - a[1].t)[0]
  const lastLesson = lastDone ? LESSONS.find(l => l.id === lastDone[0]) : undefined
  const upNext = lastLesson ? LESSONS.find(l => l.subject === lastLesson.subject && !learn.done[l.id] && l.level >= lastLesson.level) ?? LESSONS.find(l => l.subject === lastLesson.subject && !learn.done[l.id]) : undefined
  const firstOpen = Math.max(0, TRACKS.findIndex(t => t.subjects.some(s => profile.subjects.includes(s))))
  const myPath = LESSONS.filter(l => profile.subjects.includes(l.subject) && !learn.done[l.id]).sort((a, b) => a.level - b.level).slice(0, 4)
  const card = (l: Lesson) => {
    const info = SUBJECT_INFO[l.subject]
    const d = learn.done[l.id]
    return (
      <button key={l.id} className={`lesson-card ${d ? 'done' : ''}`} style={{ ['--sc' as string]: info.color }} onClick={() => go({ name: 'lesson', id: l.id })}>
        <span className="subject-badge"><SubjectIcon subject={l.subject} /></span>
        <span className="lesson-text">
          <span className="lesson-title">{l.title}</span>
          <span className="lesson-sub"><Rich text={l.summary} md /></span>
          <span className="lesson-meta">
            {info.short} · {l.minutes} min · {LEVEL_NAMES[l.level]}
          </span>
        </span>
        {d ? (
          <span className="lesson-score" aria-label={`Completed, ${d.score} of ${d.total}`}>
            <Icon name="check" /> {d.score}/{d.total}
          </span>
        ) : (
          <Icon name="next" />
        )}
      </button>
    )
  }

  return (
    <div className="page home quiz learnhome">
      <header className="home-head">
        <Logo size={40} />
        <h1>Daily Spark</h1>
        <button className="icon-btn" onClick={props.onSettings} aria-label="Settings">
          <Icon name="settings" />
        </button>
      </header>
      <ModeSwitch mode={props.mode} onChange={props.onMode} />

      {lessonOfDay && (
        <button className="card continue lesson-day" onClick={() => go({ name: 'lesson', id: lessonOfDay.id })}>
          <div>
            <div className="card-kicker">Lesson of the day · {SUBJECT_INFO[lessonOfDay.subject].short}</div>
            <div className="card-title">{lessonOfDay.title}</div>
            <div className="card-sub">{lessonOfDay.minutes} min · <Rich text={lessonOfDay.summary} md /></div>
          </div>
          <Icon name="next" />
        </button>
      )}

      {upNext && upNext.id !== lessonOfDay?.id && (
        <button className="card continue" onClick={() => go({ name: 'lesson', id: upNext.id })}>
          <div>
            <div className="card-kicker">Up next · {SUBJECT_INFO[upNext.subject].short}</div>
            <div className="card-title">{upNext.title}</div>
            <div className="card-sub">{upNext.minutes} min · picks up where you left off</div>
          </div>
          <Icon name="next" />
        </button>
      )}

      <section>
        <h2>
          Lessons
          <span className="best-pill">
            {completed ? `${completed} of ${LESSONS.length} done` : `${LESSONS.length} lessons`}
          </span>
        </h2>
        <label className="search">
          <Icon name="search" />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search lessons" aria-label="Search lessons" />
        </label>
        <div className="chip-scroll" role="group" aria-label="Filter by subject">
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} style={{ ['--sc' as string]: '#2f6fe4' }} onClick={() => setFilter('all')}>
            All
          </button>
          {subjectsWithLessons.map(s => (
            <button key={s} className={`chip ${filter === s ? 'active' : ''}`} style={{ ['--sc' as string]: SUBJECT_INFO[s].color }} onClick={() => setFilter(s)}>
              {SUBJECT_INFO[s].short}
            </button>
          ))}
        </div>
        {filter === 'all' && !q ? (
          <>
            {myPath.length > 0 && (
              <div className="mypath">
                <h3 className="track-head">My path<span className="track-count">based on your daily mix</span></h3>
                <div className="lesson-list">{myPath.map(card)}</div>
              </div>
            )}
            {TRACKS.map((t, ti) => {
              const ls = LESSONS.filter(l => t.subjects.includes(l.subject))
              const n = ls.filter(l => learn.done[l.id]).length
              return (
                <details key={t.name} className="track" open={ti === firstOpen}>
                  <summary className="track-head">
                    <span>
                      {t.name}
                      <small className="track-blurb">{t.blurb}</small>
                    </span>
                    <span className="track-count">{n} of {ls.length}</span>
                  </summary>
                  <div className="lesson-list">{ls.map(card)}</div>
                </details>
              )
            })}
          </>
        ) : (
          <div className="lesson-list">{list.length ? list.map(card) : <p className="empty">No lessons match “{query}”. Try a broader word.</p>}</div>
        )}
      </section>
      <p className="footnote">Lessons are short and self-contained. Each ends with a quick check, and those questions come back in your daily practice.</p>
    </div>
  )
}

function LessonReader(props: { lesson: Lesson; done?: { score: number; total: number }; onBack: () => void; onQuiz: () => void }) {
  const { lesson: l } = props
  const blocks = useMemo(() => parseBody(l.body), [l])
  const info = SUBJECT_INFO[l.subject]
  const [read, setRead] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.scrollingElement ?? document.documentElement
      const max = el.scrollHeight - el.clientHeight
      setRead(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 1)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [l])
  return (
    <div className="page levels learnpage lessonpage" style={{ ['--sc' as string]: info.color }}>
      <div className="read-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${read})` }} />
      </div>
      <header className="topbar">
        <button className="icon-btn" onClick={props.onBack} aria-label="Back to lessons">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">{info.name}</div>
          <div className="timer">
            {l.minutes} min read · {LEVEL_NAMES[l.level]}
          </div>
        </div>
      </header>
      <article className="lesson-body">
        <h1 className="lesson-h1">{l.title}</h1>
        {blocks.map((b, i) => {
          if (b.k === 'h') return <h3 key={i}>{b.s}</h3>
          if (b.k === 'p') return <p key={i}><Rich text={b.s} md /></p>
          if (b.k === 'ul') return <ul key={i}>{b.items.map((t, j) => <li key={j}><Rich text={t} md /></li>)}</ul>
          if (b.k === 'figure') {
            const f = FIGURES[b.s]
            return f ? <figure key={i} className="lesson-figure">{f.el}<figcaption>{f.caption}</figcaption></figure> : null
          }
          if (b.k === 'example') return <div key={i} className="lesson-example">{b.s.split('\n').map((t, j) => <p key={j}><Rich text={t} md /></p>)}</div>
          if (b.k === 'note') return <div key={i} className="lesson-note"><Icon name="bulb" /><Rich text={b.s} md /></div>
          if (b.k === 'math') return <div key={i} className="lesson-math"><Rich text={`$${b.s}$`} display /></div>
          return <pre key={i} className="codeblock"><code>{b.s}</code></pre>
        })}
      </article>
      <div className={`lesson-cta ${read >= 0.6 ? 'show' : ''}`}>
        <button className="btn primary big start-test" onClick={props.onQuiz}>
          Check yourself · {l.quiz.length} questions
        </button>
        {props.done && <p className="fineprint">Best so far: {props.done.score} of {props.done.total}</p>}
      </div>
    </div>
  )
}

function LessonQuiz(props: { lesson: Lesson; onBack: () => void; onFinish: (score: number, total: number) => void }) {
  const { lesson: l } = props
  const items = useMemo(
    () => l.quiz.map(([topic, , q, a, w, h, e], i) => ({ topic, q, a, h, e, choices: shuffle(rngFor(`lq:${l.id}:${i}:${Math.random()}`), [a, ...w]) })),
    [l],
  )
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const [score, setScore] = useState(0)
  const it = items[i]
  const answer = it.choices.indexOf(it.a)
  const choose = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    if (k === answer) setScore(s => s + 1)
  }
  const next = () => {
    if (i + 1 >= items.length) props.onFinish(score, items.length)
    else {
      setI(i + 1)
      setPicked(null)
      setHint(false)
    }
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const n = '1234'.indexOf(k) >= 0 && k.length === 1 ? Number(k) - 1 : 'abcd'.indexOf(k)
      if (k.length === 1 && n >= 0 && n < it.choices.length) choose(n)
      else if (e.key === 'Enter' && picked !== null) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const info = SUBJECT_INFO[l.subject]
  return (
    <div className="page qpage learnquiz" style={{ ['--sc' as string]: info.color }}>
      <header className="topbar">
        <button className="icon-btn" onClick={props.onBack} aria-label="Back to the lesson">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">{l.title}</div>
          <div className="timer">
            Question {i + 1} of {items.length}
          </div>
        </div>
      </header>
      <div className="qbody">
        <div className="qleft">
          <div className="qcard">
            <Rich text={it.q} className="qprompt" />
          </div>
        </div>
        <div className="qright">
          <div className="choices" role="group" aria-label="Answer choices">
            {it.choices.map((c, k) => (
              <button key={k} className={`choice ${picked !== null && k === answer ? 'right' : ''} ${picked === k && k !== answer ? 'wrong' : ''}`} disabled={picked !== null} onClick={() => choose(k)}>
                <span className="choice-key">{'ABCD'[k]}</span>
                <Rich text={c} className="choice-text" />
                {picked !== null && k === answer && <Icon name="check" className="choice-mark" />}
                {picked === k && k !== answer && <Icon name="close" className="choice-mark" />}
              </button>
            ))}
          </div>
          {picked === null ? (
            <div className="hint-area">
              {hint && (
                <div className="hint-box">
                  <Icon name="bulb" />
                  <Rich text={it.h} />
                </div>
              )}
              {!hint && (
                <button className="btn soft" onClick={() => setHint(true)}>
                  <Icon name="bulb" /> Hint
                </button>
              )}
            </div>
          ) : (
            <div className="reveal">
              <div className={`reveal-head ${picked === answer ? 'right' : 'gaveup'}`} role="status" aria-live="polite">
                {picked === answer ? 'Correct' : <><Icon name="check" /> The answer is {'ABCD'[answer]}</>}
              </div>
              <div className="explain">
                <div className="explain-label">Why</div>
                <Rich text={it.e} />
              </div>
              <button className="btn primary big" onClick={next}>
                {i + 1 >= items.length ? 'Finish' : 'Next'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
