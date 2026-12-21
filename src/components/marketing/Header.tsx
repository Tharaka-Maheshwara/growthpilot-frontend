import { useState } from 'react'
export function Header({ lang, setLang }: { lang: number; setLang: (language: number) => void }) {
  const [menu, toggle] = useState(false)
  return (
    <header>
      <div className="wrap flex">
        <a className="logo" href="/">
          <mark>↗</mark> GrowthPilot AI
        </a>
        <nav className={menu ? 'open' : ''} onClick={() => toggle(false)}>
          <a href="/prompt-studio">Workflow</a>
          <a href="/ai-team">AI Team</a>
          <a href="/#studio">Video Studio</a>
          <a href="/#gallery">Gallery</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <div className="languages">
          {['EN', 'සිං', 'தமிழ்'].map((l, n) => (
            <button key={l} aria-pressed={n === lang} onClick={() => setLang(n)}>
              {l}
            </button>
          ))}
        </div>
        <a className="yellow" href="/login">
          Start free ↗
        </a>
        <button className="menu" aria-label="Menu" onClick={() => toggle(!menu)}>
          ☰
        </button>
      </div>
    </header>
  )
}
