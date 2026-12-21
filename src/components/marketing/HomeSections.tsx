import { businesses as list } from '../../data/businesses'
import { Artwork } from './Artwork'
import { copy } from './content'
export function VideoStudio({ show }: { show: (index: number) => void }) {
  return (
    <section id="studio">
      <div className="wrap">
        <label>Video production studio · Motion previews</label>
        <h2>Reels, TikToks & WhatsApp Status.</h2>
        <div className="third">
          {[4, 0, 6].map((n) => (
            <button key={n} onClick={() => show(n)}>
              <Artwork i={n} reel />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
export function CampaignChecklist({ i }: { i: number }) {
  const brand = list[i][1]
  return (
    <section>
      <div className="wrap split">
        <div>
          <label>Marketing autopilot · Demo checklist</label>
          <h2>Ready for this month?</h2>
          {['Choose your offer', 'Prepare WhatsApp quick replies', 'Review your campaign'].map(
            (x) => (
              <p key={x}>
                <input type="checkbox" /> {x}
              </p>
            ),
          )}
        </div>
        <article className="box">
          <label>Check your business details</label>
          <h3>{brand}</h3>
          <p>Offer · {list[i][2]}</p>
          <p>Details · {list[i][3]}</p>
          <a className="dark" href="/prompt-studio">
            Try a sample plan ↗
          </a>
        </article>
      </div>
    </section>
  )
}
export function LanguageSamples() {
  return (
    <section>
      <div className="wrap">
        <label>Trilingual copy</label>
        <h2>English, සිංහල and தமிழ்.</h2>
        <div className="third">
          {copy.map((x, n) => (
            <article className="box" key={x}>
              <label>{['English', 'සිංහල', 'தமிழ்'][n]}</label>
              <h3>{x}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <label>FAQ</label>
        <h2>Questions from business owners</h2>
        {[
          [
            'Which languages can I preview?',
            'Switch the hero introduction and sample calls to action between English, Sinhala and Tamil.',
          ],
          [
            'Will anything be published?',
            'No. All campaigns and approvals in this demo stay in your browser.',
          ],
          ['Can I buy a plan?', 'These are preview prices. Checkout is not enabled.'],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
