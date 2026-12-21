import Script from 'next/script'
import { ThemeToggle } from '../components/theme/ThemeToggle'
import './style.css'
import '../components/theme/theme.css'

export const metadata = { title: 'GrowthPilot AI | Marketing Studio' }

// Apply the saved preference before React hydrates the page.
const initializeTheme = `
  (() => {
    const root = document.documentElement
    const system = matchMedia('(prefers-color-scheme: dark)')
    function applyTheme() {
      let saved
      try { saved = localStorage.getItem('growthpilot.theme') } catch {}
      root.dataset.theme = saved === 'light' || saved === 'dark'
        ? saved : system.matches ? 'dark' : 'light'
    }
    applyTheme()
    system.addEventListener('change', applyTheme)
    window.addEventListener('storage', applyTheme)
  })()
`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="growthpilot-theme" strategy="beforeInteractive">
          {initializeTheme}
        </Script>
        <main>
          <div className="accountBar">
            <a href="/">↖ GrowthPilot</a>
            <ThemeToggle />
          </div>
          {children}
        </main>
      </body>
    </html>
  )
}
