import { useRef, useState } from 'react'
import { ThemeToggle } from '../theme/ThemeToggle'

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'si', label: 'සිං', name: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்', name: 'தமிழ்' },
]

export function Header({ lang, setLang }: { lang: number; setLang: (language: number) => void }) {
  const trigger = useRef<HTMLButtonElement>(null)
  const [menu, toggle] = useState(false)
  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && menu) {
        toggle(false)
        trigger.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) toggle(false)
    }}>
      <div className="wrap flex">
        <a className="logo" href="/">
          <mark>↗</mark> GrowthPilot AI
        </a>
        <button ref={trigger} className="menu" aria-expanded={menu} aria-controls="site-menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => toggle(!menu)}>
          {menu ? '✕' : '☰'}
        </button>
        <nav id="site-menu" aria-label="Main navigation" className={menu ? 'open' : ''} onClick={() => toggle(false)}>
          <a href="/prompt-studio">Plan content</a>
          <a href="/ai-team">AI Team</a>
          <a href="/#studio">Videos</a>
          <a href="/#gallery">Examples</a>
          <a href="/#pricing">Pricing</a>
          <a href="/social">Social accounts</a>
          <a href="/#faq">Help</a>
        </nav>
        <div className="languages">
          <ThemeToggle />
          <div className="languageSwitch" role="group" aria-label="Sample language" title="Change the language of introductions and sample text">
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
          Sign in →
        </a>

      </div>
    </header>
  )
}
