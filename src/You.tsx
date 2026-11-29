import { useMemo, useState } from 'react'
import { SubjectIcon } from './Brand'
import { Icon } from './Icons'
import { ModeSwitch, ProfileScreen } from './Quiz'
import { LESSONS } from './learn/lessons'
import { SUBJECT_INFO, type Subject } from './quiz'
import { loadLearn, loadProfile, loadQuiz, loadSrs, saveProfile, srsDue, todayString, weekStrip, type Mode, type Profile, type Settings } from './storage'

/** "You": progress, rhythm and preferences in one calm place. */
export default function YouApp(props: { mode: Mode; onMode: (m: Mode) => void; onSettings: () => void; settings: Settings; onSettingsChange: (s: Settings) => void }) {
  const [profile, setProfile] = useState<Profile>(loadProfile)
  const [editing, setEditing] = useState(false)
  const progress = useMemo(loadQuiz, [])
  const learn = useMemo(loadLearn, [])
  const today = todayString()
  const yesterday = todayString(new Date(Date.now() - 86400000))
  const streak = progress.streak.lastDate === today || progress.streak.lastDate === yesterday ? progress.streak.count : 0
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
          <div className="you-best">Best {Math.max(progress.streak.count, streak)}</div>
        </div>
        <div className="weekstrip">
          {week.map(d => (
            <span key={d.date} className={`wd ${d.done ? 'done' : ''} ${d.today ? 'today' : ''}`}>
              <i />
              <small>{d.label}</small>
            </span>
          ))}
        </div>
        <p className="you-note">{streak > 0 ? 'A few questions a day is the whole trick.' : 'Start any day: one set begins a new streak.'}</p>
      </section>

      <section>
        <h2>Progress</h2>
        <div className="stat-grid">
          <div className="stat"><strong>{progress.answered}</strong><span>questions answered</span></div>
          <div className="stat"><strong>{mastery}%</strong><span>average mastery</span></div>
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
