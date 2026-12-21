import { useState } from 'react'
import { ThemeToggle } from '../theme/ThemeToggle'

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'si', label: 'සිං', name: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்', name: 'தமிழ்' },
]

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
          <ThemeToggle />
          <div className="languageSwitch" role="group" aria-label="Language">
            {languages.map(({ code, label, name }, index) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={name}
                aria-pressed={lang === index}
                onClick={() => setLang(index)}
              >
                {label}
              </button>
            ))}
          </div>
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
