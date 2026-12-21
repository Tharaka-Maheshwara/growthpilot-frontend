import { useState } from 'react'
import { businesses as list } from '../../data/businesses'
import { copy } from './content'
import { Workflow } from './Workflow'

export function Planner({ i, lang }: { i: number; lang: number }) {
  const [brief, setBrief] = useState(list[i][2] + ' · ' + list[i][3])
  const [business, setBusiness] = useState(i)
  const [campaign, setCampaign] = useState({ business, brief })
  const done = campaign.brief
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
                setCampaign({ business, brief: brief.trim() })
                document.getElementById('workflow')?.scrollIntoView()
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
                  setBrief(e.target.value)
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
                    setBusiness(n)
                    setBrief(list[n][2] + ' · ' + list[n][3])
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
      <Workflow
        key={campaign.business + ':' + done}
        business={campaign.business}
        brief={done}
        caption={copy[lang]}
        stale={business !== campaign.business || brief.trim() !== done}
      />
    </>
  )
}
