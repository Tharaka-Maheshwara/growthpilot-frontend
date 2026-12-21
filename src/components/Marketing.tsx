'use client'
import { useEffect, useState } from 'react'
import { businesses as list, agents } from '../data/businesses'
import { Header } from './marketing/Header'
import { Artwork } from './marketing/Artwork'
import { HeroBackdrop } from './marketing/HeroBackdrop'
import { Planner } from './marketing/Planner'
import { Team } from './marketing/Team'
import { Gallery } from './marketing/Gallery'
import { Pricing } from './marketing/Pricing'
import { Reel } from './marketing/Reel'
import { VideoStudio, CampaignChecklist, LanguageSamples, Faq } from './marketing/HomeSections'
import { intro, desc } from './marketing/content'
import { useSectionReveal } from './marketing/useSectionReveal'
import './marketing.css'
import './marketing/navigation.css'

export default function Marketing({ page = 'home' }: { page?: 'home' | 'prompt' | 'team' }) {
  const [i, change] = useState(0)
  const [auto, rotate] = useState(true)
  const [lang, setLang] = useState(0)
  const [media, show] = useState(-1)
  const [color, paint] = useState('#ffda15')
  const [tag, edit] = useState('')
  const home = page === 'home'
  const marketingRoot = useSectionReveal(page, i)
  function pick(n: number) {
    change(n)
    rotate(false)
    edit('')
  }
  useEffect(() => {
    if (!home || !auto || media >= 0 || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const id = setInterval(() => {
      if (scrollY < 180 && !document.hidden) change((x) => (x + 1) % list.length)
    }, 6200)
    return () => clearInterval(id)
  }, [home, auto, media])
  const [category, brand] = list[i]
  const choices = (
    <select aria-label="Business category" value={i} onChange={(e) => pick(+e.target.value)}>
      {list.map(([name], n) => (
        <option key={name} value={n}>
          {name}
        </option>
      ))}
    </select>
  )
  return (
    <div className="gp" ref={marketingRoot}>
      <a className="skipContent" href={page === 'team' ? '#team' : '#prompt'}>Skip to main content</a>
      <Header lang={lang} setLang={setLang} />
      <div className="hero">
        {home && <HeroBackdrop paused={!auto || media >= 0} />}
        <div className="wrap">
          <div className="split">
            <div>
              <span className="badge">✦ &nbsp; Built for Sri Lankan businesses</span>
              <h1>
                {home
                  ? intro[lang]
                  : page === 'team'
                    ? 'Meet your 6-person AI marketing team'
                    : 'Plan a month of posts.'}
                <br />
                <em key={i}>
                  {home
                    ? category.toLowerCase() + '.'
                    : page === 'team'
                      ? 'Built for Sri Lanka'
                      : 'Try it below'}
                </em>
              </h1>
              <p>{desc[lang]}</p>
              <div className="buttons">
                <a
                  className="yellow"
                  href={page === 'team' ? '#team' : '#prompt'}
                >
                  {home
                    ? 'Try a sample plan ↓'
                    : page === 'team'
                      ? 'Explore specialists ↓'
                      : 'Create a sample ↓'}
                </a>
                <button className="dark" onClick={() => show(i)}>
                  ▶ &nbsp; Watch a sample
                </button>
              </div>
              <small>
                ✓ &nbsp; LKR pricing &nbsp; &nbsp; ◷ &nbsp; Monthly planning &nbsp; &nbsp; ✓ &nbsp;
                You approve
              </small>
            </div>
            {home ? (
              <div
                className="stage reveal"
                key={i}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty(
                    '--shift',
                    ((e.clientX - r.left) / r.width - 0.5) * 15 + 'px',
                  )
                }}
              >
                <Artwork i={i} />
                <button className="phone" aria-label="Play sample reel" onClick={() => show(i)}>
                  <Artwork i={i} reel />
                </button>
                <aside>
                  <mark>✦</mark>
                  <div>
                    Copywriter AI<small>Sinhala & Tamil hooks</small>
                  </div>
                </aside>
                <aside>
                  <mark>▦</mark>
                  <div>
                    Strategist AI<small>19 pieces planned</small>
                  </div>
                </aside>
              </div>
            ) : (
              <div className="panel">
                <label>Sample campaign · {brand}</label>
                {agents.slice(0, 4).map(([a, , b]) => (
                  <p key={a}>
                    {a} &nbsp; → &nbsp; {b}
                  </p>
                ))}
                {choices}
              </div>
            )}
          </div>
          {home && (
            <div className="categories">
              <div className="flex">
                <b>Choose your business type</b>
                <button onClick={() => rotate(!auto)}>
                  {i + 1} / {list.length} &nbsp; {auto ? 'Ⅱ Pause' : '▶ Rotate'}
                </button>
              </div>
              <div className="categoryPicker">{choices}</div>
              <div className="chips">
                {list.map(([name], n) => (
                  <button key={name} aria-pressed={n === i} onClick={() => pick(n)}>
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {home && (
        <div className="ticker">
          <div>
            {[1, 2].map((n) => (
              <span key={n}>
                ✦　 Instagram Reels & Stories　 ·　 Beat-synced TikTok ads　 ·　 WhatsApp Status
                promos　 ·　 සිංහල · தமிழ் · English　 ·　 LKR pricing　　{' '}
              </span>
            ))}
          </div>
        </div>
      )}
      {page !== 'team' && <Planner key={i} i={i} lang={lang} />}
      {page !== 'prompt' && <Team />}
      {!home && (
        <section className="tint">
          <div className="wrap">
            <label>Campaign showcase · {brand}</label>
            <h2>From brief to approval.</h2>
            <div className="third">
              <Artwork i={i} />
              <button onClick={() => show(i)}>
                <Artwork i={i} reel />
              </button>
              <article className="box">
                <h3>Review before posting</h3>
                <p>{list[i][2]}</p>
                <p>{list[i][3]}</p>
                <a className="dark" href="/#gallery">
                  Explore the gallery →
                </a>
              </article>
            </div>
          </div>
        </section>
      )}
      {home && (
        <>
          <section className="tint">
            <div className="wrap split">
              <div>
                <label>Post designer · Preview</label>
                <h2>Customize a sample post</h2>
                <p>Choose a business, edit the offer and pick a colour. The preview updates as you type.</p>
                {choices}
                <label htmlFor="offer-text">Offer text (up to 36 characters)</label>
                <input id="offer-text"
                  placeholder={list[i][2]}
                  aria-label="Offer badge"
                  value={tag}
                  maxLength={36}
                  onFocus={() => rotate(false)}
                  onChange={(e) => edit(e.target.value)}
                />
                <div className="buttons">
                  {['#ffda15', '#ff97bc', '#79edce'].map((c) => (
                    <button
                      aria-pressed={color === c} aria-label={c === '#ffda15' ? 'Yellow' : c === '#ff97bc' ? 'Pink' : 'Mint'}
                      style={{ background: c }}
                      className="swatch"
                      key={c}
                      onClick={() => paint(c)}
                    >
                      {color === c ? '✓' : ''}
                    </button>
                  ))}
                </div>
              </div>
              <Artwork i={i} color={color} offer={tag} />
            </div>
          </section>
          <VideoStudio show={show} />
          <CampaignChecklist i={i} />
          <Gallery i={i} choices={choices} show={show} />
          <LanguageSamples />
          <Pricing />
          <Faq />
        </>
      )}
      <footer>
        <div className="wrap flex">
          <b>GrowthPilot AI</b>
          <a href="/">Home</a>
          <a href="/#faq">Help</a>
          <a href="/social">Social accounts</a>
          <a href="/prompt-studio">Plan content</a>
          <a href="/ai-team">AI Team</a>
          <button onClick={() => window.scrollTo(0, 0)}>Back to top ↑</button>
        </div>
      </footer>
      {media >= 0 && <Reel i={media} close={() => show(-1)} />}
    </div>
  )
}
