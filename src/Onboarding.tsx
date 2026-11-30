import { useState } from 'react'
import { Logo, SubjectIcon } from './Brand'
import { Icon } from './Icons'
import { PRESETS, saveOnboarded, saveProfile, DEFAULT_PROFILE } from './storage'

/** A twenty-second first run: promise, personalize, how it works. */
export default function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [preset, setPreset] = useState(PRESETS[0].id)
  const finish = () => {
    const p = PRESETS.find(x => x.id === preset) ?? PRESETS[0]
    saveProfile({ ...DEFAULT_PROFILE, subjects: p.subjects, minLevel: p.minLevel, weights: p.weights })
    saveOnboarded()
    onDone()
  }
  return (
    <div className="onboard" role="dialog" aria-modal="true" aria-label="Welcome to Daily Spark">
      <div className="onboard-card">
        <div className="onboard-dots" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <span key={i} className={i === step ? 'on' : ''} />
          ))}
        </div>
        {step === 0 && (
          <div className="onboard-step">
            <Logo size={72} />
            <h1>Daily Spark</h1>
            <p className="onboard-lede">A few minutes a day to keep your mind sharp. Questions that make you think, lessons that remind you why.</p>
          </div>
        )}
        {step === 1 && (
          <div className="onboard-step">
            <h1>What do you want to keep sharp?</h1>
            <div className="preset-list">
              {PRESETS.map(p => (
                <button key={p.id} className={`preset ${preset === p.id ? 'on' : ''}`} aria-pressed={preset === p.id} onClick={() => setPreset(p.id)}>
                  <span className="preset-name">{p.name}</span>
                  <span className="preset-blurb">{p.blurb}</span>
                </button>
              ))}
            </div>
            <p className="onboard-fine">You can fine-tune subjects any time in You.</p>
          </div>
        )}
        {step === 2 && (
          <div className="onboard-step">
            <h1>How it works</h1>
            <ul className="onboard-list">
              <li><span className="subject-badge"><Icon name="tab-today" /></span><span><strong>Today</strong> A fresh set of about six questions, each with a hint if you need one.</span></li>
              <li><span className="subject-badge"><Icon name="tab-learn" /></span><span><strong>Learn</strong> Short lessons for when you are curious. Missed a question? One tap takes you to the idea.</span></li>
              <li><span className="subject-badge"><SubjectIcon subject="pm" /></span><span><strong>Your streak</strong> Play most days. Miss one a week and it is forgiven; set a reminder in You.</span></li>
            </ul>
          </div>
        )}
        <div className="onboard-actions">
          {step < 2 ? (
            <button className="btn primary big" onClick={() => setStep(step + 1)}>Continue</button>
          ) : (
            <button className="btn primary big" onClick={finish}>Start today’s set</button>
          )}
          {step === 0 && (
            <button className="link-chip" onClick={finish}>Skip</button>
          )}
        </div>
      </div>
    </div>
  )
}
