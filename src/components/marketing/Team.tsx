import { useEffect, useState } from 'react'
import { agents } from '../../data/businesses'
export function Team() {
  const [agent, select] = useState(0),
    [play, start] = useState(false)
  useEffect(() => {
    if (!play) return
    const id = setTimeout(() => {
      if (agent === 5) start(false)
      else select(agent + 1)
    }, 1400)
    return () => clearTimeout(id)
  }, [agent, play])
  return (
    <section id="team">
      <div className="wrap">
        <label>6 specialists, one brief</label>
        <h2>Meet your AI team</h2>
        <p>Choose a specialist to see their part in your campaign, or play the full walkthrough.</p>
        <div className="third">
          {agents.map(([name, info], n) => (
            <button
              key={name}
              className="box role"
              aria-pressed={n === agent}
              onClick={() => {
                select(n)
                start(false)
              }}
            >
              <mark>0{n + 1}</mark>
              <h3>{name}</h3>
              <p>{info}</p>
            </button>
          ))}
        </div>
        <div className="flex box summary" aria-live="polite">
          <div key={agent} className="reveal">
            <label>{agents[agent][0]} delivers</label>
            <h3>{agents[agent][2]}</h3>
          </div>
          <button
            className="yellow"
            onClick={() => {
              if (!play) select(0)
              start(!play)
            }}
          >
            {play ? 'Pause' : 'Play walkthrough →'}
          </button>
        </div>
      </div>
    </section>
  )
}
