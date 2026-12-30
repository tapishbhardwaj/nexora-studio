import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { STUDIO_INFO } from '../../data/studio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useStudioClock } from '../../hooks/useStudioClock'
import type { NavItem } from '../../types/studio'
import { Button } from '../ui/Button'

interface NavbarProps {
  /** Override links while intermediate stages are still pending. */
  navItems?: NavItem[]
  /** Section element IDs observed for the active-section indicator. */
  observedSectionIds?: string[]
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
const DEFAULT_OBSERVED_IDS = STUDIO_INFO.navItems.map((item) => item.id)

/**
 * Sticky, scroll-aware editorial navigation bar.
 *
 * - Transparent over the top of the Hero; gains a frosted charcoal backdrop and
 *   hairline bottom rule once scrolled past 48px.
 * - Tracks the active section via `useActiveSection` and animates a shared orange
 *   indicator dot with Motion `layoutId`.
 * - Includes an accessible, focus-trapped full-screen mobile menu overlay with
 *   Escape dismissal, body scroll locking, and focus restoration.
 */
export function Navbar({
  navItems = STUDIO_INFO.navItems,
  observedSectionIds = DEFAULT_OBSERVED_IDS,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()

  const activeSection = useActiveSection(observedSectionIds)
  const studioTime = useStudioClock(STUDIO_INFO.timeZone)

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsMenuOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus()
      })
    }
  }, [])

  // Track scroll depth cleanly for transparent → frosted surface transition
  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 48)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  // Auto-close mobile overlay if viewport widens to desktop breakpoint
  useEffect(() => {
    const desktopMql = window.matchMedia('(min-width: 768px)')
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false)
      }
    }

    desktopMql.addEventListener('change', handleChange)
    return () => desktopMql.removeEventListener('change', handleChange)
  }, [])

  // Mobile menu scroll lock, initial focus, Escape handler, and Tab focus trap
  useEffect(() => {
    if (!isMenuOpen) return

    const prevOverflow = document.body.style.overflow
    const prevPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
        return
      }

      if (event.key !== 'Tab' || !overlayRef.current) return

      const focusables = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null)

      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPaddingRight
    }
  }, [closeMenu, isMenuOpen])

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 h-[var(--nav-height)]',
          'transition-[background-color,border-color,backdrop-filter] duration-[280ms] ease-editorial',
          isScrolled
            ? 'bg-[var(--bg-header-scrolled)] backdrop-blur-lg border-b border-hairline'
            : 'bg-transparent border-b border-transparent',
        ].join(' ')}
        style={{ zIndex: 'var(--z-header)' }}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#top"
            aria-label={`${STUDIO_INFO.name} ${STUDIO_INFO.subline} — Back to top`}
            className="inline-flex items-center gap-2.5 shrink-0 py-1 text-ink-primary hover:opacity-90 transition-opacity"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot shrink-0"
              aria-hidden="true"
            />
            <span className="font-display text-lg font-semibold tracking-[-0.03em]">
              {STUDIO_INFO.name}
            </span>
            <span className="type-meta text-ink-muted hidden sm:inline">
              {STUDIO_INFO.subline}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = activeSection === item.id

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={[
                        'relative inline-flex items-center gap-1.5 py-2',
                        'font-mono text-[0.75rem] uppercase tracking-[0.08em]',
                        'transition-colors duration-[200ms] ease-editorial',
                        isActive
                          ? 'text-ink-primary'
                          : 'text-ink-muted hover:text-ink-primary',
                      ].join(' ')}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="navbar-active-dot"
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 34 }
                          }
                        />
                      ) : null}
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <Button
              variant="outline"
              size="sm"
              href="#contact"
              aria-label="Start a project — go to contact section"
            >
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label="Open navigation menu"
            className="inline-flex md:hidden h-10 items-center gap-2 rounded-[2px] border border-border-strong px-3 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-primary transition-colors duration-[200ms] ease-editorial hover:border-accent hover:text-accent shrink-0"
          >
            <span>Menu</span>
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Accessible Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            id="mobile-nav-overlay"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 flex h-[100dvh] flex-col justify-between bg-void md:hidden"
            style={{ zIndex: 'var(--z-overlay)' }}
          >
            {/* Overlay Top Bar */}
            <div className="editorial-container flex h-[var(--nav-height)] shrink-0 items-center justify-between gap-4 border-b border-hairline">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-display text-lg font-semibold tracking-[-0.03em] text-ink-primary">
                  {STUDIO_INFO.name}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeMenu(true)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-border-strong px-3 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-primary transition-colors duration-[200ms] ease-editorial hover:border-accent hover:text-accent"
              >
                <span>Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Overlay Stacked Editorial Links */}
            <nav
              aria-label="Mobile primary navigation"
              className="editorial-container flex-1 flex flex-col justify-center py-8"
            >
              <ul className="divide-y divide-hairline border-y border-hairline">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id

                  return (
                    <motion.li
                      key={item.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReduced ? 0.1 : 0.36,
                        delay: prefersReduced ? 0 : 0.06 + idx * 0.055,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={() => closeMenu(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className="group flex items-baseline justify-between gap-4 py-5"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="type-meta text-accent">{item.index}</span>
                          <span
                            className={[
                              'font-display text-4xl font-medium tracking-[-0.03em] transition-transform duration-[260ms] ease-editorial group-hover:translate-x-1.5',
                              isActive ? 'text-accent' : 'text-ink-primary',
                            ].join(' ')}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 text-ink-muted shrink-0 transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-8">
                <Button
                  variant="primary"
                  href="#contact"
                  onClick={() => closeMenu(false)}
                  className="w-full justify-between"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </nav>

            {/* Overlay Footer Metadata */}
            <div className="editorial-container flex flex-wrap items-center justify-between gap-3 border-t border-hairline py-5">
              <p className="type-meta text-ink-muted">
                {STUDIO_INFO.cityLabel}
              </p>
              <p className="type-meta text-ink-secondary">{studioTime}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
