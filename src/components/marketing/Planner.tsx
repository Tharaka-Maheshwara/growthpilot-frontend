import { useEffect, useState } from 'react'
import { businesses as list } from '../../data/businesses'
import { copy } from './content'
const steps = [
  'Give one clear instruction',
  'Plan the month',
  'Review your plan',
  'Design posts and stories',
  'Cut the Reels',
  'Check the details',
  'Review your calendar',
]
export function Planner({ i, lang }: { i: number; lang: number }) {
  const [brief, set] = useState(list[i][2] + ' · ' + list[i][3])
  const [done, run] = useState(brief),
    [stage, step] = useState(0),
    [ok, approve] = useState(false)
  const messages = [
    done,
    '12 posts, 5 Reels and 2 stories. Feature your offer on Fridays and weekends.',
    'Confirm the offer before preparing artwork.',
    'Use the approved headline on a feed post and a vertical story.',
    'Open with the offer, show the product, then invite customers to message you.',
    'Check the amount, availability and contact details before publishing.',
    ok
      ? 'Draft approved locally. No posts have been sent.'
      : 'Review the dates and approve your sample plan.',
  ]
  return (
    <>
      <section id="prompt">
        <div className="wrap">
          <label>Interactive AI prompt · sample</label>
          <h2>
            Tell GrowthPilot once.
            <br />
            Plan your entire month.
          </h2>
          <form
            className="panel"
            onSubmit={(e) => {
              e.preventDefault()
              if (brief.trim()) {
                run(brief.trim())
                approve(false)
                step(1)
              }
            }}
          >
            <div className="flex">
              <input
                aria-label="Campaign offer"
                required
                maxLength={150}
                value={brief}
                onChange={(e) => {
                  set(e.target.value)
                  approve(false)
                }}
              />
              <button className="yellow">Generate plan →</button>
            </div>
            <div className="chips">
              {[0, 2, 4, 19].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    set(list[n][2] + ' · ' + list[n][3])
                    approve(false)
                  }}
                >
                  {list[n][0]}
                </button>
              ))}
            </div>
            <div key={done} className="third reveal" aria-live="polite">
              {[
                ['01 / Strategy', '19 pieces built around ' + done],
                ['02 / Opening line', done + ' — ' + copy[lang]],
                ['03 / Review', 'Confirm the price and availability with the owner.'],
              ].map(([t, v]) => (
                <div key={t}>
                  <b>{t}</b>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          </form>
        </div>
      </section>
      <section id="workflow" className="tint">
        <div className="wrap">
          <label>Monthly workflow</label>
          <h2>
            7 steps from one prompt to
            <br />a full month on your calendar.
          </h2>
          <div className="split">
            <div>
              {steps.map((s, n) => (
                <button className="step" key={s} aria-pressed={stage === n} onClick={() => step(n)}>
                  <b>{n + 1}</b>
                  {s}
                </button>
              ))}
            </div>
            <article className="box">
              <mark>Step {stage + 1} of 7</mark>
              <div key={stage} className="reveal">
                <h3>{steps[stage]}</h3>
                <p>{messages[stage]}</p>
              </div>
              <b>Sample month · 19 pieces</b>
              <div className="days">
                {Array.from({ length: 30 }, (_, n) => (
                  <span
                    key={n}
                    className={
                      n % 6 === 4
                        ? 'pink'
                        : n % 6 === 2 || n % 6 === 0 || n === 29
                          ? ''
                          : n < 29
                            ? 'gold'
                            : ''
                    }
                  >
                    {n + 1}
                  </span>
                ))}
              </div>
              <small>Yellow · Posts & stories &nbsp; Pink · Reels</small>
              <p>{done}</p>
              <button
                className="dark"
                disabled={brief.trim() !== done || ok}
                onClick={() => approve(true)}
              >
                {brief.trim() !== done
                  ? 'Generate the updated plan'
                  : ok
                    ? '✓ Draft approved'
                    : 'Approve sample month →'}
              </button>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
