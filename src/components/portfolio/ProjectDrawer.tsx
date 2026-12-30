import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { Project } from '../../types/studio'
import { ProjectMedia } from './ProjectMedia'

interface ProjectDrawerProps {
  project: Project | null
  totalCount: number
  currentPosition: number
  onClose: () => void
  onNavigate: (direction: 'prev' | 'next') => void
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Keyboard-accessible Case Study monograph drawer.
 * - Slides smoothly from the right on desktop; full-height sheet on mobile.
 * - Traps Tab / Shift+Tab focus while open.
 * - Closes on Escape or scrim click.
 * - Locks background body scroll while preserving scrollbar gutter width.
 * - Exposes Previous / Next navigation across the active project list.
 */
export function ProjectDrawer({
  project,
  totalCount,
  currentPosition,
  onClose,
  onNavigate,
}: ProjectDrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  const isOpen = project !== null

  // Scroll drawer content back to top when switching projects inside the drawer
  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [project])

  // Manage body scroll lock, initial focus, Escape dismissal, and Tab focus trap
  useEffect(() => {
    if (!isOpen) return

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
        onClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 flex justify-end"
          style={{ zIndex: 'var(--z-drawer)' }}
        >
          {/* Backdrop scrim */}
          <motion.div
            key="drawer-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[var(--bg-scrim)] backdrop-blur-[4px]"
          />

          {/* Slide-over monograph dialog */}
          <motion.div
            key="drawer-panel"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
            aria-describedby="case-study-drawer-summary"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.44, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-[100dvh] w-full max-w-[46rem] flex-col bg-charcoal border-l border-hairline shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="flex h-[var(--nav-height)] shrink-0 items-center justify-between gap-4 border-b border-hairline bg-charcoal/95 px-5 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <p className="type-meta text-ink-muted truncate">
                  CONCEPT STUDY <span className="text-border-strong">/</span>{' '}
                  <span className="text-ink-primary">
                    {String(currentPosition + 1).padStart(2, '0')} OF{' '}
                    {String(totalCount).padStart(2, '0')}
                  </span>
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-border-strong px-3 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-primary transition-colors duration-[200ms] ease-editorial hover:border-accent hover:text-accent shrink-0"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Monograph Content */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-8 sm:px-8 sm:py-10 space-y-10"
            >
              {/* Title & concept transparency header */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="type-meta text-accent">{project.index}</span>
                  <span aria-hidden="true" className="text-border-strong">/</span>
                  <span className="type-meta text-ink-secondary">
                    {project.disciplines.join(' · ')}
                  </span>
                  <span className="type-meta border border-accent/40 bg-accent-soft px-2 py-0.5 text-ink-primary">
                    Fictional Concept
                  </span>
                </div>

                <h2
                  id="case-study-drawer-title"
                  className="type-display text-ink-primary"
                >
                  {project.title}
                </h2>

                <p
                  id="case-study-drawer-summary"
                  className="type-lead text-ink-secondary max-w-[56ch]"
                >
                  {project.summary}
                </p>
              </div>

              {/* Metadata Specification Strip */}
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-hairline py-6 sm:grid-cols-4">
                <div className="space-y-1">
                  <dt className="type-meta text-ink-muted">Client</dt>
                  <dd className="text-sm text-ink-primary">{project.client}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-meta text-ink-muted">Year / City</dt>
                  <dd className="text-sm text-ink-primary">
                    {project.year} · {project.location}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-meta text-ink-muted">Role</dt>
                  <dd className="text-sm text-ink-primary">{project.role}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="type-meta text-ink-muted">Timeline</dt>
                  <dd className="text-sm text-ink-primary">{project.timeline}</dd>
                </div>
              </dl>

              {/* Visual Asset Plate */}
              <figure className="space-y-3">
                <ProjectMedia
                  visual={project.visual}
                  title={project.title}
                  aspectClassName="aspect-[16/10]"
                  interactive={false}
                  loading="eager"
                />
                {project.galleryCaptions[0] ? (
                  <figcaption className="type-meta flex flex-wrap items-center justify-between gap-2 text-ink-muted">
                    <span>FIG. 01 — {project.galleryCaptions[0]}</span>
                    {project.galleryCaptions[1] ? (
                      <span className="hidden sm:inline">
                        {project.galleryCaptions[1]}
                      </span>
                    ) : null}
                  </figcaption>
                ) : null}
              </figure>

              {/* Brief & Creative Approach */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <section className="space-y-2.5">
                  <h3 className="type-meta text-accent">The Brief</h3>
                  <p className="text-[0.95rem] leading-[1.65] text-ink-secondary">
                    {project.brief}
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h3 className="type-meta text-accent">Approach</h3>
                  <p className="text-[0.95rem] leading-[1.65] text-ink-secondary">
                    {project.approach}
                  </p>
                </section>
              </div>

              {/* Services / Deliverables */}
              <section className="space-y-4 border-t border-hairline pt-7">
                <h3 className="type-meta text-ink-muted">Services &amp; Deliverables</h3>
                <ul className="flex flex-wrap gap-2" aria-label="Project deliverables">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="type-meta border border-border-strong bg-elevated px-3 py-1.5 text-ink-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Illustrative Metrics */}
              <section className="space-y-4 border-t border-hairline pt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-meta text-ink-muted">
                    Illustrative Project Benchmarks
                  </h3>
                  <span className="type-meta text-accent">Sample Only — Not Real Results</span>
                </div>

                <div className="grid grid-cols-1 divide-y divide-hairline border border-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="bg-void/60 p-5 space-y-1.5">
                      <p className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink-primary tabular-nums">
                        {metric.value}
                      </p>
                      <p className="type-meta text-ink-secondary">{metric.label}</p>
                      {metric.note ? (
                        <p className="type-meta text-ink-muted">{metric.note}</p>
                      ) : null}
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-ink-muted">
                  {project.outcomeNote}
                </p>
              </section>
            </div>

            {/* Footer Next / Previous Case Study Bar */}
            {totalCount > 1 ? (
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-hairline bg-void/90 px-5 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="type-meta text-ink-muted hidden sm:inline">
                  Use Esc to close
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:text-accent"
                >
                  <span>Next study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
