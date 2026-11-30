import { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { AXES, MAX_SUM, P_ITEMS, SCALE, TYPES, scorePersonality, strengthWord, type PScore } from './personality/items'
import { loadPersonality, savePersonality, todayString, type PersonalityResult } from './storage'
import { hashString } from './quiz/util'

const PER_PAGE = 6
const longDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

/** An independent, original 16-type style quiz. Shows each preference as a spectrum, because most people sit nearer the middle than the four letters suggest. */
export default function Personality(props: { onBack: () => void }) {
  const [history, setHistory] = useState<PersonalityResult[]>(loadPersonality)
  const [stage, setStage] = useState<'intro' | 'run' | 'result'>('intro')
  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const order = useMemo(() => [...P_ITEMS].sort((a, b) => hashString(`p${history.length}:${a.id}`) - hashString(`p${history.length}:${b.id}`)), [history.length])
  const pages = Math.ceil(order.length / PER_PAGE)
  const mine = order.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
  const complete = mine.every(it => answers[it.id] !== undefined)
  const [score, setScore] = useState<PScore | null>(null)

  const finish = () => {
    const sc = scorePersonality(answers)
    if (!sc.allTied) {
      // a fully neutral result carries no information, so it is not stored as a "type"
      const nh = [...history, { date: todayString(), sums: sc.sums, type: sc.display }]
      setHistory(nh)
      savePersonality(nh)
    }
    setScore(sc)
    setStage('result')
  }

  const Head = ({ sub }: { sub: string }) => (
    <header className="topbar">
      <button className="icon-btn" onClick={props.onBack} aria-label="Back">
        <Icon name="back" />
      </button>
      <div className="title">
        <div className="title-main">Personality style</div>
        <div className="timer">{sub}</div>
      </div>
    </header>
  )

  if (stage === 'intro') {
    const last = history[history.length - 1]
    return (
      <div className="page think">
        <Head sub="24 statements · about 4 minutes" />
        <section className="card think-intro">
          <h2>How do you like to work and decide?</h2>
          <ul className="think-points">
            <li><strong>Answer how you usually are,</strong> not how you would like to be. There are no right answers and no good or bad types.</li>
            <li><strong>You get four spectrums, not four boxes.</strong> Most people sit nearer the middle on at least one, and we show you where.</li>
            <li><strong>Six statements per spectrum is a rough sketch,</strong> not a measurement. Retaking on another day can move a letter.</li>
            <li><strong>It is an independent quiz,</strong> not the official Myers-Briggs Type Indicator®, which is a trademarked, copyrighted instrument. It uses the familiar 16-code idea with our own questions.</li>
          </ul>
          <button className="btn primary big" onClick={() => { setAnswers({}); setPage(0); setStage('run') }}>{last ? 'Take it again' : 'Start'}</button>
          {last && <p className="think-fine">Last result: {last.type}, {longDate(last.date)}.</p>}
        </section>
        {history.length > 0 && (
          <section className="think-trend">
            <h3>Past results</h3>
            <div className="p-hist">{history.slice(-5).map(h => <span key={h.date + h.type + JSON.stringify(h.sums)}>{h.type} <small>{longDate(h.date)}</small></span>)}</div>
          </section>
        )}
      </div>
    )
  }

  if (stage === 'result' && score && score.allTied) {
    return (
      <div className="page think">
        <Head sub="Result" />
        <section className="card p-result">
          <div className="p-nick">No pattern to describe</div>
          <p>Your answers were neutral, or they balanced out across opposite statements (for example, agreeing with everything), so every spectrum landed exactly on the line. That is a result in itself, but there is no type to show.</p>
          <p>If you would like a result, retake it and go with your first instinct on each statement, even when it is only a slight lean.</p>
        </section>
        <button className="btn primary big" onClick={() => { setAnswers({}); setPage(0); setScore(null); setStage('run') }}>Retake</button>
        <button className="btn soft big" onClick={props.onBack}>Done</button>
      </div>
    )
  }

  if (stage === 'result' && score) {
    const info = TYPES[score.type]
    const prev = history[history.length - 2]
    return (
      <div className="page think">
        <Head sub={longDate(history[history.length - 1].date)} />
        <section className="card p-result">
          <div className="p-type" aria-label={score.onLine.length ? `${score.display}` : score.type}>{score.display}</div>
          <div className="p-nick">{info.nick}</div>
          <p className="think-fine">Four-letter types are a rough sketch. The categories are fuzzy, and many people get a different type when they retake.{score.onLine.length ? ` You landed exactly on the line for ${score.onLine.map(a => AXES.find(x => x.axis === a)!.firstName + ' / ' + AXES.find(x => x.axis === a)!.secondName).join(' and ')}, so the description below uses the second letter of each tied pair; read the other version too.` : ''}</p>
          <p>{info.about}</p>
          {prev && prev.type !== score.display && <p className="think-delta">Last time you got {prev.type}. Small shifts are normal: people near the middle of a spectrum often flip a letter when they retake a quiz like this.</p>}
        </section>
        <section className="p-axes" aria-label="Your four preferences">
          {AXES.map(a => {
            const sum = score.sums[a.axis]
            const pct = 50 + (sum / MAX_SUM) * 50 // 100 = all the way to the first letter
            const winner = sum > 0 ? a.first : a.second
            return (
              <div key={a.axis} className="p-axis">
                <div className="p-axis-top">
                  <span className={sum > 0 ? 'on' : ''}>{a.firstName}</span>
                  <span className={sum < 0 ? 'on' : ''}>{a.secondName}</span>
                </div>
                <div className="p-track" role="img" aria-label={sum === 0 ? `Right on the line between ${a.firstName} and ${a.secondName}` : `${strengthWord(sum)} toward ${sum > 0 ? a.firstName : a.secondName}`}>
                  <i className="p-mid" />
                  <b style={{ left: `${100 - pct}%` }} />
                </div>
                <p className="think-fine">{sum === 0 ? 'Right on the line: either description may fit you' : `${winner} · ${strengthWord(sum)}`}. {a.blurb}.</p>
              </div>
            )
          })}
        </section>
        <section className="think-row lvl2">
          <strong>Strengths people with this style often show</strong>
          <ul>{info.strengths.map(s => <li key={s}>{s}</li>)}</ul>
          <strong>Worth watching</strong>
          <ul>{info.watch.map(s => <li key={s}>{s}</li>)}</ul>
          <strong>At work</strong>
          <p>{info.work}</p>
        </section>
        <p className="think-fine">
          Treat this as a mirror to think with, not a label. Research on four-letter type systems finds that a good share of people get a different type when they retake, and that the types say little about how well you will do any job. The Big Five (openness, conscientiousness, extraversion, agreeableness, emotional stability) has much stronger evidence behind it.
        </p>
        <button className="btn primary big" onClick={props.onBack}>Done</button>
      </div>
    )
  }

  return (
    <div className="page think-run">
      <Head sub={`Page ${page + 1} of ${pages}`} />
      <div className="qprogress" role="img" aria-label={`Page ${page + 1} of ${pages}`}>
        {Array.from({ length: pages }, (_, k) => <span key={k} className={`seg ${k < page ? 'done' : ''} ${k === page ? 'current' : ''}`} style={{ ['--sc' as string]: 'var(--accent)' }} />)}
      </div>
      <div className="p-items">
        {mine.map(it => (
          <fieldset key={it.id} className="p-item">
            <legend>{it.text}</legend>
            <div className="p-scale" role="radiogroup" aria-label={it.text}>
              {SCALE.map((label, i) => {
                const cur = answers[it.id]
                const set = (v: number) => setAnswers(a => ({ ...a, [it.id]: v }))
                return (
                  <button
                    key={label}
                    role="radio"
                    aria-checked={cur === i + 1}
                    aria-label={label}
                    tabIndex={cur === i + 1 || (cur === undefined && i === 2) ? 0 : -1}
                    className={cur === i + 1 ? 'on' : ''}
                    onClick={() => set(i + 1)}
                    onKeyDown={e => {
                      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : e.key === 'Home' ? -9 : e.key === 'End' ? 9 : 0
                      if (!step || e.ctrlKey || e.metaKey || e.altKey) return
                      e.preventDefault()
                      const n = Math.min(5, Math.max(1, Math.abs(step) > 1 ? (step < 0 ? 1 : 5) : i + 1 + step))
                      set(n)
                      ;(e.currentTarget.parentElement?.children[n - 1] as HTMLElement | undefined)?.focus()
                    }}
                  >
                    <span />
                  </button>
                )
              })}
            </div>
            <div className="p-ends"><small>Disagree</small><small>Neutral</small><small>Agree</small></div>
          </fieldset>
        ))}
      </div>
      <button className="btn primary big" disabled={!complete} onClick={() => (page + 1 < pages ? (setPage(page + 1), window.scrollTo(0, 0)) : finish())}>
        {page + 1 < pages ? 'Next' : 'See my result'}
      </button>
      {page > 0 && (
        <button className="btn soft big" onClick={() => (setPage(page - 1), window.scrollTo(0, 0))}>
          Previous
        </button>
      )}
    </div>
  )
}
