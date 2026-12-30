import { useEffect, useState } from 'react'

/**
 * Deterministically tracks which section occupies the active reading zone.
 * Handles very tall sections (e.g., Selected Work) and very short bottom
 * sections (e.g., Footer) reliably without IntersectionObserver ratio gaps.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (sectionIds.length === 0) return

    let rafId = 0

    const computeActive = () => {
      rafId = 0

      // When scrolled near the very bottom of the document, activate the final section
      const doc = document.documentElement
      const nearBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 48
      if (nearBottom) {
        const lastExisting = [...sectionIds]
          .reverse()
          .find((id) => document.getElementById(id) !== null)
        setActiveId(lastExisting ?? '')
        return
      }

      const anchorY = window.innerHeight * 0.35
      let current = ''

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue

        const top = el.getBoundingClientRect().top
        if (top <= anchorY) {
          current = id
        }
      }

      setActiveId(current)
    }

    const scheduleCompute = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeActive)
      }
    }

    computeActive()
    window.addEventListener('scroll', scheduleCompute, { passive: true })
    window.addEventListener('resize', scheduleCompute, { passive: true })

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', scheduleCompute)
      window.removeEventListener('resize', scheduleCompute)
    }
  }, [sectionIds])

  return activeId
}
