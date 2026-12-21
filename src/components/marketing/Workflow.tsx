import { useEffect, useState, type ReactNode } from 'react'
import { businesses } from '../../data/businesses'
import { photo } from './content'
import './workflow.css'

const schedule = [
  'Post',
  '',
  'Post',
  'Story',
  'Reel',
  '',
  'Post',
  '',
  'Post',
  'Reel',
  '',
  'Post',
  'Post',
  '',
  'Reel',
  'Post',
  '',
  'Story',
  'Post',
  '',
  'Reel',
  'Post',
  '',
  'Post',
  'Reel',
  '',
  'Post',
  '',
  'Post',
  '',
]
const formats = ['Post', 'Story', 'Reel']

function Stage({ role, title, children }: { role: string; title: string; children: ReactNode }) {
  return (
    <li data-stage="">
      <div className="flowCard">
        <small>{role}</small>
        <h3>{title}</h3>
        {children}
      </div>
    </li>
  )
}

function Calendar() {
  return (
    <div className="flowCalendar" aria-label="Sample 30-day calendar">
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
        <b key={index}>{day}</b>
      ))}
      {schedule.map((format, index) => (
        <span
          key={index}
          data-format={format}
          aria-label={'Day ' + (index + 1) + ' ' + (format || 'No post')}
          title={format || 'No post'}
        >
          {index + 1}
        </span>
      ))}
    </div>
  )
}

type WorkflowProps = { business: number; brief: string; caption: string; stale: boolean }

export function Workflow({ business, brief, caption, stale }: WorkflowProps) {
  const [approved, setApproved] = useState(false)
  const [frame, setFrame] = useState(-1)
  const playing = frame >= 0
  useEffect(() => {
    if (frame < 0) return
    const timer = setTimeout(() => setFrame(frame === 2 ? -1 : frame + 1), 4000)
    return () => clearTimeout(timer)
  }, [frame])
  const brand = businesses[business][1]
  const image = {
    backgroundImage: 'linear-gradient(transparent, #110814e6),url(' + photo(business) + ')',
  }
  return (
    <section id="workflow" className="tint" aria-labelledby="workflowTitle">
      <div className="wrap flowLayout">
        <div className="flowIntro">
          <small>Monthly workflow</small>
          <h2 id="workflowTitle">
            One prompt.
            <br />
            <span>Seven steps.</span>
            <br />A month of content.
          </h2>
          <p>
            Follow a sample campaign for <strong>{brand}</strong> from the first idea to the final
            calendar.
          </p>
          <a className="dark" href="#campaignMonth">
            View sample month ↓
          </a>
        </div>
        <ol className="flowPath">
          <Stage role="You" title="Start with your offer">
            <div className="flowBrief">
              <img src={photo(business)} alt="" loading="lazy" />
              <div>
                <b>{brand}</b>
                <br />
                {brief}
              </div>
            </div>
            <a href="#prompt">Edit brief ↗</a>
          </Stage>
          <Stage role="Strategist" title="Plan the content mix">
            <div className="flowMix">
              {formats.map((format) => (
                <div key={format} data-format={format}>
                  <b>{schedule.filter((item) => item === format).length}</b>
                  {format === 'Story' ? 'Stories' : format + 's'}
                </div>
              ))}
            </div>
          </Stage>
          <Stage role="You" title="Review the opening line">
            <p>
              “{brief} — {caption}”
            </p>
            <a href="#prompt">Revise the offer ↗</a>
          </Stage>
          <Stage role="Copywriter + designer" title="Adapt the design for each screen">
            <div className="flowDesigns">
              {['Feed · 1:1', 'Story · 9:16'].map((size) => (
                <div key={size} style={image}>
                  <span>{size}</span>
                  <strong>{brief}</strong>
                </div>
              ))}
            </div>
          </Stage>
          <Stage role="Video editor" title="Turn the offer into a Reel">
            <button
              className="flowVideo"
              style={image}
              data-playing={playing}
              onClick={() => setFrame(playing ? -1 : 0)}
              aria-label={playing ? 'Stop sample Reel' : 'Play sample Reel'}
            >
              <span>{playing ? '■ Stop' : '▶ Play'} · 0:12</span>
              <strong key={frame}>{playing ? [brand, brief, caption][frame] : brand}</strong>
            </button>
          </Stage>
          <Stage role="Quality check" title="Check the details">
            {['Offer and price', 'Spelling and language', 'Contact details'].map((item) => (
              <label key={item}>
                <input type="checkbox" />
                {item}
              </label>
            ))}
          </Stage>
          <Stage role="You" title="Review your month">
            <div id="campaignMonth">
              <b>30 days · {schedule.filter(Boolean).length} pieces</b>
              <Calendar />
              <div className="flowKey">
                {formats.map((format) => (
                  <span key={format}>
                    <i data-format={format} />
                    {format}
                  </span>
                ))}
              </div>
              {stale ? (
                <a href="#prompt">Generate the updated plan ↑</a>
              ) : (
                <button className="yellow" disabled={approved} onClick={() => setApproved(true)}>
                  {approved ? '✓ Draft approved' : 'Approve sample month →'}
                </button>
              )}
              <p role="status">
                {approved && !stale
                  ? 'Approved locally. Nothing was published.'
                  : 'Demo only. Nothing will be published.'}
              </p>
            </div>
          </Stage>
        </ol>
      </div>
    </section>
  )
}
