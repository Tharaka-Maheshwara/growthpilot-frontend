import { useEffect, useRef } from 'react'

// Observe visible content, not the padding around a section. Split grids into
// individual items so stacked cards still enter separately on phones.
const revealTargets = [
  ':scope > .ticker',
  ':scope > section:not(#workflow) > .wrap > :not(.third, .planGrid, .split)',
  ':scope > section > .wrap > :is(.third, .planGrid, .split) > *',
  ':scope > #workflow li[data-stage]',
  ':scope > footer',
].join(', ')

export function useSectionReveal(page: string, businessIndex: number) {
  const root = useRef<HTMLDivElement>(null)

  // The planner is remounted when the selected business changes.
  useEffect(() => {
    const container = root.current
    if (!container || !('IntersectionObserver' in window)) return

    const targets = container.querySelectorAll<HTMLElement>(revealTargets)
    const inset = Math.min(56, Math.round(window.innerHeight * 0.07))
    const observer = new IntersectionObserver(
      (entries) => {
        const rowCounts = new Map<number, number>()
        for (const entry of entries) {
          const element = entry.target as HTMLElement
          const top = entry.boundingClientRect.top

          if (!entry.isIntersecting) continue
          observer.unobserve(element)
          element.dataset.reveal = 'shown'
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
              element.matches(':focus-within, :target, :target *')) continue

          const row = Math.round(top)
          const position = rowCounts.get(row) ?? 0
          rowCounts.set(row, position + 1)
          element.animate(
            [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }],
            {
              duration: 900,
              delay: Math.min(position, 4) * 65,
              easing: 'cubic-bezier(.22,.68,.28,1)',
              fill: 'backwards',
            },
          )
        }
      },
      { rootMargin: '0px 0px -' + inset + 'px 0px' },
    )

    // Read all positions before writing styles to avoid repeated layout work.
    const boundary = window.innerHeight - inset
    const initial = Array.from(targets, (element) => ({
      element,
      below: element.getBoundingClientRect().top >= boundary,
    }))
    for (const { element, below } of initial) {
      element.dataset.reveal ??= below ? 'pending' : 'shown'
      if (element.dataset.reveal === 'pending') observer.observe(element)
    }

    return () => observer.disconnect()
  }, [page, businessIndex])

  return root
}
