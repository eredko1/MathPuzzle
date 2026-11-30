import { useMemo, useState } from 'react'
import { SubjectIcon } from './Brand'
import { Icon } from './Icons'
import { ModeSwitch, ProfileScreen } from './Quiz'
import { LESSONS } from './learn/lessons'
import Thinking from './Thinking'
import Personality from './Personality'
import { SUBJECT_INFO, type Subject } from './quiz'
import { loadAbout, saveAbout, loadLearn, loadProfile, loadQuiz, loadRemind, loadSrs, reminderIcs, saveProfile, saveRemind, srsDue, streakInfo, todayString, weekStrip, type Mode, type Profile, type Settings } from './storage'

/** "You": progress, rhythm and preferences in one calm place. */
export default function YouApp(props: { mode: Mode; onMode: (m: Mode) => void; onSettings: () => void; settings: Settings; onSettingsChange: (s: Settings) => void; onPractice: (s: Subject, topic?: string) => void }) {
  const [profile, setProfile] = useState<Profile>(loadProfile)
  const [editing, setEditing] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [personality, setPersonality] = useState(false)
  const progress = useMemo(loadQuiz, [])
  const learn = useMemo(loadLearn, [])
  const today = todayString()
  const { count: streak, forgiving } = streakInfo(progress, today)
  const [remind, setRemind] = useState(loadRemind)
  const [age, setAge] = useState(() => String(loadAbout().age ?? ''))
  const download = () => {
    const blob = new Blob([reminderIcs(remind, location.origin)], { type: 'text/calendar' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'daily-spark.ics'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  const week = weekStrip(progress, today)
  const topics = Object.entries(progress.topics).map(([k, v]) => ({ key: k, subject: k.split('|')[0] as Subject, topic: k.split('|')[1], seen: v.seen, strength: v.points / (3 * Math.max(1, v.seen)) }))
  const rated = topics.filter(t => t.seen >= 3).sort((a, b) => a.strength - b.strength)
  const weak = rated.slice(0, 3)
  const strong = rated.slice(-3).reverse().filter(t => t.strength >= 0.6)
  const seen = topics.reduce((n, t) => n + t.seen, 0)
  const pts = topics.reduce((n, t) => n + t.strength * 3 * t.seen, 0)
  const mastery = seen ? Math.round((100 * pts) / (3 * seen)) : 0
  const lessonsDone = LESSONS.filter(l => learn.done[l.id]).length
  const due = srsDue(loadSrs(), today).length

  if (personality) return <Personality onBack={() => setPersonality(false)} />
  if (thinking) return <Thinking onBack={() => setThinking(false)} onPractice={props.onPractice} />
  if (editing)
    return (
      <ProfileScreen
        profile={profile}
        onChange={p => {
          setProfile(p)
          saveProfile(p)
        }}
        onBack={() => setEditing(false)}
      />
    )

  return (
    <div className="page you">
      <header className="home-head">
        <h1>You</h1>
        <button className="icon-btn" onClick={props.onSettings} aria-label="Settings">
          <Icon name="settings" />
        </button>
      </header>

      <section className="you-streak">
        <div className="you-streak-top">
          <div>
            <div className="today-kicker">Current streak</div>
            <div className="you-big">
              <Icon name="flame" /> {streak} <small>{streak === 1 ? 'day' : 'days'}</small>
            </div>
          </div>
          {Math.max(progress.streak.best ?? 0, progress.streak.count, streak) > 0 && <div className="you-best">Best {Math.max(progress.streak.best ?? 0, progress.streak.count, streak)}</div>}
        </div>
        <div className="weekstrip">
          {week.map(d => (
            <span key={d.date} className={`wd ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}`}>
              <i />
              <small>{d.label}</small>
            </span>
          ))}
        </div>
        <p className="you-note">{forgiving ? 'You missed a day, and it was forgiven. Play today to keep going.' : streak > 0 ? 'A few questions a day is the whole trick. One missed day a week is forgiven.' : 'Start any day: one set begins a new streak.'}</p>
      </section>

      <section>
        <h2>Progress</h2>
        <div className="stat-grid">
          <div className="stat"><strong>{progress.answered}</strong><span>questions answered</span></div>
          <div className="stat"><strong>{seen >= 10 ? `${mastery}%` : <span className="stat-pending">—</span>}</strong><span>{seen >= 10 ? 'average mastery' : `mastery shows after 10 answers (${seen} so far)`}</span></div>
          <div className="stat"><strong>{lessonsDone}<small>/{LESSONS.length}</small></strong><span>lessons completed</span></div>
          <div className="stat"><strong>{due}</strong><span>due for review</span></div>
        </div>
      </section>

      {(weak.length > 0 || strong.length > 0) && (
        <section>
          <h2>Where you stand</h2>
          <ul className="topic-list">
            {strong.map(t => (
              <li key={t.key} style={{ ['--sc' as string]: SUBJECT_INFO[t.subject]?.color }}>
                <span className="subject-badge"><SubjectIcon subject={t.subject} /></span>
                <span className="recap-text"><strong>{t.topic}</strong><small>Strong · {Math.round(t.strength * 100)}%</small></span>
              </li>
            ))}
            {weak.filter(w => w.strength < 0.75).map(t => (
              <li key={t.key} className="weak" style={{ ['--sc' as string]: SUBJECT_INFO[t.subject]?.color }}>
                <span className="subject-badge"><SubjectIcon subject={t.subject} /></span>
                <span className="recap-text"><strong>{t.topic}</strong><small>Worth another look · {Math.round(t.strength * 100)}%</small></span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Make it yours</h2>
        <div className="settings-list">
          <button className="settings-row" onClick={() => setEditing(true)}>
            <span><strong>Daily mix</strong><small>{profile.subjects.length} subjects · {profile.size} a day{profile.minLevel === 2 ? ' · skips easy' : ''}</small></span>
            <Icon name="next" />
          </button>
          <button className="settings-row" onClick={() => setThinking(true)}>
            <span><strong>Thinking snapshot</strong><small>12 gentle puzzles, about 5 minutes. A profile of your thinking skills, with a tip for each</small></span>
            <Icon name="next" />
          </button>
          <button className="settings-row" onClick={() => setPersonality(true)}>
            <span><strong>Personality style quiz</strong><small>24 statements, about 4 minutes. A 16-type style result shown as spectrums</small></span>
            <Icon name="next" />
          </button>
          <div className="settings-row static">
            <span>
              <strong>Your age</strong>
              <small id="age-help">Optional. Saved only in this browser. It adds one sentence to the thinking result and a note on SAT estimates.</small>
              {age !== '' && (Number(age) < 5 || Number(age) > 110) && (age.length >= 2 || Number(age) === 0) && <small role="alert" style={{ color: 'var(--bad-text)' }}>Enter an age from 5 to 110 (not saved yet).</small>}
            </span>
            <input
              className="age-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={3}
              placeholder="—"
              value={age}
              aria-label="Your age"
              aria-describedby="age-help"
              aria-invalid={age !== '' && (Number(age) < 5 || Number(age) > 110)}
              onChange={e => {
                const v = e.target.value.replace(/\D/g, '').slice(0, 3)
                setAge(v)
                if (v === '') saveAbout({})
                else if (Number(v) >= 5 && Number(v) <= 110) saveAbout({ age: Number(v) })
              }}
              onBlur={() => {
                if (age === '') return
                const n = Math.min(110, Math.max(5, Number(age)))
                if (String(n) !== age) {
                  setAge(String(n))
                  saveAbout({ age: n })
                }
              }}
            />
          </div>
          <div className="settings-row static">
            <span><strong>Daily reminder</strong><small>A repeating calendar event on your phone or computer</small></span>
            <span className="remind">
              <input type="time" value={remind} aria-label="Reminder time" onChange={e => { setRemind(e.target.value); saveRemind(e.target.value) }} />
              <button className="btn soft" onClick={download}>Add</button>
            </span>
          </div>
          <div className="settings-row static">
            <span><strong>Appearance</strong><small>Follows your device by default</small></span>
            <span className="seg-control" role="radiogroup" aria-label="Appearance">
              {(['auto', 'light', 'dark'] as const).map(t => (
                <button key={t} role="radio" aria-checked={props.settings.theme === t} className={props.settings.theme === t ? 'on' : ''} onClick={() => props.onSettingsChange({ ...props.settings, theme: t })}>
                  {t === 'auto' ? 'Auto' : t === 'light' ? 'Light' : 'Dark'}
                </button>
              ))}
            </span>
          </div>
        </div>
      </section>

      <ModeSwitch mode={props.mode} onChange={props.onMode} />
    </div>
  )
}
