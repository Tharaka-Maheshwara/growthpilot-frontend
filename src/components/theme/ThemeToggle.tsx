'use client'

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('growthpilot.theme', next)
    } catch {
      // The switch still works for this page when storage is blocked.
    }
  }

  return (
    <button className="themeToggle" type="button" onClick={toggleTheme}>
      <span className="moon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        </svg>
        <span>Switch to dark mode</span>
      </span>
      <span className="sun">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span>Switch to light mode</span>
      </span>
    </button>
  )
}
