const plans = [
  ['Starter', 'Free', '3 posts', '1 motion Reel'],
  ['Solo', 'Rs. 1,990', '10 posts', '2 motion Reels'],
  ['Growth', 'Rs. 4,990', '20 posts & stories', '5 motion Reels'],
  ['Pro', 'Rs. 9,990', '40 posts & stories', '12 motion Reels'],
  ['Agency', 'Rs. 24,990', '5 workspaces', '40 motion Reels'],
]
function PricingCards() {
  return (
    <div className="planGrid">
      {plans.map(([name, price, firstBenefit, secondBenefit], index) => (
        <article key={name} className="planCard" data-featured={name === 'Growth'}>
          <div className="planTop">
            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
              {Array.from({ length: plans.length }, (_, bar) => (
                <rect
                  key={bar}
                  x={1 + bar * 5.5}
                  y={20 - bar * 4}
                  width="4"
                  height={6 + bar * 4}
                  rx="1.5"
                  fill="currentColor"
                  opacity={bar <= index ? 1 : 0.16}
                />
              ))}
            </svg>
            {name === 'Growth' && <span>Recommended</span>}
          </div>
          <h3>{name}</h3>
          <div className="planAmount">
            {price}
            {price !== 'Free' && <small> / month</small>}
          </div>
          <ul>
            <li>{firstBenefit}</li>
            <li>{secondBenefit}</li>
          </ul>
          <a href="#prompt" aria-label={'Try the sample planner from ' + name}>
            Try the demo <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  )
}
export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="planHeading">
          <span>Proposed pricing · LKR</span>
          <h2 id="pricing-title">Compare monthly plans</h2>
          <p>Prices are in Sri Lankan rupees. These plans are a preview. No payment is required.</p>
        </div>
        <PricingCards />
      </div>
    </section>
  )
}
