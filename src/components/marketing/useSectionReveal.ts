import { useEffect, useRef } from 'react'

export function useSectionReveal(page: string, businessIndex: number) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = root.current
    if (!container || !('IntersectionObserver' in window)) return

    const sections = container.querySelectorAll<HTMLElement>(
      ':scope > :is(.ticker, section, footer)',
    )
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-reveal', 'shown')
        observer.unobserve(entry.target)
      }
    })

    // Leave the initial viewport and restored scroll position visible immediately.
    for (const section of sections) {
      if (section.dataset.reveal === 'shown') continue
      if (section.getBoundingClientRect().top < window.innerHeight) {
        section.dataset.reveal = 'shown'
      } else {
        section.dataset.reveal = 'pending'
        observer.observe(section)
      }
    }

    return () => observer.disconnect()
    // Switching businesses remounts the keyed planner sections.
  }, [page, businessIndex])

  return root
}
