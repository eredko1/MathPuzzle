import { useEffect, useMemo, useState } from 'react'
import { Icon } from './Icons'
import Rich from './Rich'
import { buildSnapshot, DOMAINS, DOMAIN_INFO, type Domain, type ThinkItem } from './thinking/items'
import { Glyph, glyphLabel, MatrixFigure, parsePoly, Poly, polyLabel, VisualBlock } from './thinking/Visuals'
import { loadAbout, loadThinking, saveThinking, todayString, type ThinkingResult } from './storage'
import type { Subject } from './quiz'

type Stage = 'intro' | 'run' | 'result'
const LABEL = (n: number) => (n >= 3 ? 'Strong' : n === 2 ? 'Solid' : 'Room to grow')
const RANK = (n: number) => (n >= 3 ? 2 : n === 2 ? 1 : 0)
const longDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

/** A quick, gentle check of four thinking skills: strengths first, no IQ number, no comparison with other people. */
export default function Thinking(props: { onBack: () => void; onPractice: (s: Subject, topic?: string) => void }) {
  const [history, setHistory] = useState<ThinkingResult[]>(loadThinking)
  const [stage, setStage] = useState<Stage>('intro')
  const [seed, setSeed] = useState('')
  const [full, setFull] = useState(false)
  const [memLeft, setMemLeft] = useState<Record<number, number>>({}) // seconds left per memory item; unset means not started
  const [leaving, setLeaving] = useState(false)
  const [index, setIndex] = useState(0)
  const [picks, setPicks] = useState<(number | null)[]>([])
  const items = useMemo(() => (seed ? buildSnapshot(seed, full) : []), [seed, full])
  const tested = useMemo(() => DOMAINS.filter(d => items.some(it => it.domain === d)), [items])
  const item: ThinkItem | undefined = items[index]
  const picked = picks[index]
  const revealed = picked !== undefined
  const memSecs = item?.visual?.kind === 'memory' ? item.visual.secs : 0
  const left = memLeft[index] ?? memSecs
  const memoryShowing = item?.visual?.kind === 'memory' && !revealed && left > 0

  const start = (f: boolean) => {
    setFull(f)
    setSeed(`${todayString()}#${history.length}#${Date.now()}`) // fresh puzzles each start, so quitting and restarting does not replay answers already seen
    setMemLeft({})
    setLeaving(false)
    setIndex(0)
    setPicks([])
    setStage('run')
  }
  const answer = (i: number) => revealed || setPicks(p => [...p.slice(0, index), i])
  const next = () => {
    if (index + 1 < items.length) return setIndex(index + 1)
    const scores: Record<string, number> = {}
    tested.forEach(d => (scores[d] = items.filter((it, k) => it.domain === d && picks[k] === it.answer).length))
    const nh = [...history, { date: todayString(), scores }]
    setHistory(nh)
    saveThinking(nh)
    setStage('result')
  }

  // memory items show their sequence briefly, then hide it; "show again" restarts the countdown
  useEffect(() => {
    if (stage !== 'run' || !memoryShowing) return
    const t = setInterval(() => setMemLeft(m => ({ ...m, [index]: Math.max(0, (m[index] ?? memSecs) - 1) })), 1000)
    return () => clearInterval(t)
  }, [stage, index, seed, memoryShowing, memSecs])

  useEffect(() => {
    if (stage !== 'run') return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || leaving) return
      const i = '1234'.indexOf(e.key) >= 0 ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase())
      if (e.key.length === 1 && i >= 0 && i < 4 && !memoryShowing) answer(i)
      if (e.key === 'Enter' && revealed) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (stage === 'intro') {
    const last = history[history.length - 1]
    return (
      <div className="page think">
        <header className="topbar">
          <button className="icon-btn" onClick={props.onBack} aria-label="Back">
            <Icon name="back" />
          </button>
          <div className="title">
            <div className="title-main">Thinking snapshot</div>
            <div className="timer">5 minutes quick · 8 minutes full</div>
          </div>
        </header>
        <section className="card think-intro">
          <h2>A quick, friendly check</h2>
          <ul className="think-points">
            <li><strong>Three puzzles per skill.</strong> Quick covers patterns, logic, words and numbers; Full adds spatial reasoning and working memory, two more of the skills that IQ-style batteries sample (not a complete list, and not an IQ test). We skip processing speed because it needs a stopwatch.</li>
            <li><strong>No clock on your answers and no calculator.</strong> Take your time. Memory puzzles show their digits for a few seconds, and you can show them again. Every puzzle ends with a short explanation.</li>
            <li><strong>Strengths come first.</strong> You get a profile and one practical tip per skill, not an IQ number, and no comparison with anyone else.</li>
          </ul>
          <button className="btn primary big" onClick={() => start(false)}>
            {last ? 'Start a quick snapshot' : 'Start the quick snapshot'} <small>12 puzzles · 5 min</small>
          </button>
          <button className="btn soft big" onClick={() => start(true)}>
            Full snapshot <small>18 puzzles · 8 min · adds spatial and memory</small>
          </button>
          {last && <p className="think-fine">Last snapshot: {longDate(last.date)}. A few weeks apart works best.</p>}
        </section>
        {history.length > 0 && <Trend history={history} />}
      </div>
    )
  }

  if (stage === 'result') {
    const cur = history[history.length - 1]
    const prev = history[history.length - 2]
    const ordered = DOMAINS.filter(d => cur.scores[d] !== undefined).sort((a, b) => cur.scores[b] - cur.scores[a] || DOMAINS.indexOf(a) - DOMAINS.indexOf(b))
    const best = ordered[0]
    const tipIx = history.length
    return (
      <div className="page think">
        <header className="topbar">
          <button className="icon-btn" onClick={props.onBack} aria-label="Done">
            <Icon name="back" />
          </button>
          <div className="title">
            <div className="title-main">Your thinking profile</div>
            <div className="timer">{longDate(cur.date)}</div>
          </div>
        </header>
        <p className="think-lead">
          {cur.scores[best] >= 2 && cur.scores[best] > cur.scores[ordered[1]] ? `Strongest today: ${DOMAIN_INFO[best].name}. ` : ''}A snapshot of one sitting, best used to choose what to practice.
        </p>
        <div className="think-list">
          {ordered.map(d => {
            const n = cur.scores[d]
            const info = DOMAIN_INFO[d]
            const was = prev ? prev.scores[d] : undefined
            return (
              <section key={d} className={`think-row lvl${RANK(n)}`}>
                <div className="think-row-top">
                  <strong>{info.name}</strong>
                  <span className="think-pips" role="img" aria-label={`${n} of 3`}>
                    {[0, 1, 2].map(i => <i key={i} className={i < n ? 'on' : ''} />)}
                  </span>
                  <span className="think-label">{LABEL(n)}</span>
                </div>
                <p>{n >= 3 ? info.strong : n === 2 ? `Two of three went your way on ${info.blurb.charAt(0).toLowerCase()}${info.blurb.slice(1)}.` : `${info.blurb}: strategies for this are very learnable.`}</p>
                {n < 3 && <p className="think-tip"><strong>Try this:</strong> {info.tips[(tipIx + DOMAINS.indexOf(d)) % info.tips.length]}</p>}
                {was !== undefined && (
                  <p className="think-delta">
                    {n > was ? `Up from ${LABEL(was)} last time.` : n === was ? 'Same as last time.' : 'A little lower than last time. With three puzzles, small swings are normal.'}
                  </p>
                )}
                {info.subject && (
                  <button className="btn soft" onClick={() => props.onPractice(info.subject!, info.topic)}>
                    Practice {info.name.toLowerCase()}
                  </button>
                )}
              </section>
            )
          })}
        </div>
        <details className="teach think-review">
          <summary>See all {items.length} explained</summary>
          <div className="teach-body">
            {items.map((it, k) => (
              <div key={k} className="think-q">
                <h4>{k + 1}. {DOMAIN_INFO[it.domain].name} · {picks[k] === it.answer ? 'you got it' : 'worth a look'}</h4>
                <p><Rich text={it.prompt} /></p>
                {it.visual?.kind === 'memory' && <p><strong>You saw:</strong> {it.visual.show}</p>}
                {it.visual?.kind === 'matrix' ? <MatrixFigure cells={it.visual.cells.map((c, i) => (i === 8 ? it.choices[it.answer] : c))} /> : <VisualBlock v={it.visual?.kind === 'memory' ? undefined : it.visual} />}
                <div className="think-review-ans"><strong>Answer:</strong> <Choice item={it} i={it.answer} size={40} /></div>
                {picks[k] !== undefined && picks[k] !== -1 && picks[k] !== it.answer && <div className="think-review-ans"><strong>You chose:</strong> <Choice item={it} i={picks[k] as number} size={40} /></div>}
                <p><Rich text={it.explain} /></p>
              </div>
            ))}
          </div>
        </details>
        {history.length > 1 && <Trend history={history} />}
        <p className="think-fine">
          {loadAbout().age !== undefined ? 'Real IQ tests compare you with people of your own age. This snapshot compares you with no one. ' : ''}
          This is a quick screener of a few thinking skills, not an IQ test. Three puzzles per skill is too few to measure anything precisely, and sleep, stress and distraction all move the result. Use it to pick what to practice.
        </p>
        <button className="btn primary big" onClick={props.onBack}>Done</button>
      </div>
    )
  }

  if (!item) return null
  return (
    <div className="page qpage think-run" style={{ ['--sc' as string]: 'var(--accent)' }}>
      <header className="topbar">
        <button className="icon-btn" onClick={() => (index > 0 || picked !== undefined ? setLeaving(true) : props.onBack())} aria-label="Leave snapshot">
          <Icon name="back" />
        </button>
        <div className="title">
          <div className="title-main">{DOMAIN_INFO[item.domain].name}</div>
          <div className="timer">Puzzle {index + 1} of {items.length}</div>
        </div>
      </header>
      <div className="qprogress" role="img" aria-label={`Puzzle ${index + 1} of ${items.length}`}>
        {items.map((_, k) => <span key={k} className={`seg ${k < index ? 'done' : ''} ${k === index ? 'current' : ''}`} />)}
      </div>
      {leaving ? (
        <section className="card think-intro" role="alertdialog" aria-label="Leave this snapshot?">
          <h2>Leave this snapshot?</h2>
          <p>Your answers so far will not be saved. If you start again you will get a fresh set of puzzles.</p>
          <button className="btn primary big" onClick={() => setLeaving(false)}>Keep going</button>
          <button className="btn soft big" onClick={props.onBack}>Leave</button>
        </section>
      ) : (
      <div className="qbody">
        <div className="qleft">
          {memoryShowing && item.visual?.kind === 'memory' ? (
            <div className="qcard memory-card">
              <div className="memory-label">Remember this, it will disappear</div>
              <div className="memory-digits" aria-live="off">{item.visual.show}</div>
              <div className="memory-bar" aria-hidden="true"><i style={{ width: `${(left / item.visual.secs) * 100}%` }} /></div>
              <button className="btn soft" onClick={() => setMemLeft(m => ({ ...m, [index]: 0 }))}>I’ve got it</button>
            </div>
          ) : (
            <div className="qcard">
              {item.visual?.kind !== 'memory' && <VisualBlock v={item.visual} />}
              <Rich text={item.prompt} className="qprompt" />
            </div>
          )}
        </div>
        <div className="qright">
          <div className={`choices ${item.choiceKind ? 'visual-choices' : ''}`} role="group" aria-label="Answer choices" hidden={memoryShowing}>
            {item.choices.map((c, i) => {
              const right = revealed && i === item.answer
              const wrong = revealed && picked === i && i !== item.answer
              return (
                <div key={i} className="choice-wrap">
                  <button className={`choice ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}`} disabled={revealed} onClick={() => answer(i)} aria-label={item.choiceKind ? `${'ABCD'[i]}: ${choiceName(item, i)}` : undefined}>
                    <span className="choice-key">{'ABCD'[i]}</span>
                    {item.choiceKind === 'glyph' ? <Glyph spec={c} size={44} /> : item.choiceKind === 'poly' ? <Poly cells={parsePoly(c)} size={52} decorative /> : <Rich text={c} className="choice-text" />}
                    {right && <Icon name="check" className="choice-mark" />}
                    {wrong && <Icon name="close" className="choice-mark" />}
                  </button>
                </div>
              )
            })}
          </div>
          {!revealed && !memoryShowing && (
            <div className="hint-area">
              {item.visual?.kind === 'memory' && <button className="btn soft" onClick={() => setMemLeft(m => ({ ...m, [index]: memSecs }))}>Show it again</button>}
              <button className="btn soft" onClick={() => answer(-1)}>Not sure: show me</button>
            </div>
          )}
          {revealed && (
            <div className="reveal">
              <div className="explain think-explain">
                <Icon name="bulb" />
                <div><strong>{picked === item.answer ? 'Nice.' : 'Here’s the thinking.'}</strong> <Rich text={item.explain} /></div>
              </div>
              <button className="btn primary big" onClick={next}>{index + 1 < items.length ? 'Next' : 'See my profile'}</button>
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  )
}

/** Plain-words name of a visual answer choice (for screen readers and the review list). */
function choiceName(item: ThinkItem, i: number) {
  const c = item.choices[i]
  const t = item.choiceKind === 'glyph' ? glyphLabel(c) : item.choiceKind === 'poly' ? polyLabel(parsePoly(c)) : c
  return t.charAt(0).toUpperCase() + t.slice(1)
}
/** An answer choice drawn the way the puzzle drew it: a shape, a glyph, or text. */
function Choice({ item, i, size }: { item: ThinkItem; i: number; size: number }) {
  const c = item.choices[i]
  if (item.choiceKind === 'glyph') return <span style={{ display: "inline-flex", verticalAlign: "middle" }} role="img" aria-label={choiceName(item, i)}><Glyph spec={c} size={size} /></span>
  if (item.choiceKind === 'poly') return <span style={{ display: "inline-flex", verticalAlign: "middle" }}><Poly cells={parsePoly(c)} size={size} /></span>
  return <Rich text={c} />
}

function Trend({ history }: { history: ThinkingResult[] }) {
  const rows = history.slice(-5)
  const cols = DOMAINS.filter(d => rows.some(r => r.scores[d] !== undefined))
  return (
    <section className="think-trend">
      <h3>Over time</h3>
      <div className="think-trend-grid" role="table" aria-label="Past snapshots" style={{ ['--cols' as string]: cols.length }}>
        <div className="think-trend-row think-trend-head" role="row">
          <span role="columnheader" />
          {cols.map(d => <span key={d} role="columnheader">{DOMAIN_INFO[d].name}</span>)}
        </div>
        {rows.map(r => (
          <div key={r.date + JSON.stringify(r.scores)} className="think-trend-row" role="row">
            <span role="cell">{longDate(r.date)}</span>
            {cols.map((d: Domain) => (
              <span key={d} role="cell" className="think-pips" title={r.scores[d] === undefined ? 'Not tested' : `${DOMAIN_INFO[d].name}: ${r.scores[d]} of 3`}>
                {r.scores[d] === undefined ? '–' : [0, 1, 2].map(i => <i key={i} className={i < r.scores[d] ? 'on' : ''} />)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
