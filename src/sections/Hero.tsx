import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { STUDIO_INFO } from '../data/studio'
import { Magnet } from '../components/reactbits/Magnet'
import { SplitText } from '../components/reactbits/SplitText'
import { Button } from '../components/ui/Button'

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Stage 3 — Responsive full-viewport editorial Hero section.
 *
 * Establishes NEXORA Studio's Architectural Monograph voice above the fold:
 * subtle top metadata rail, oversized Space Grotesk `<h1>` with a single
 * electric-orange period accent, quiet drafting-grid background rules,
 * clear primary/secondary CTAs, and a restrained scroll cue leading into #work.
 */
export function Hero() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-void pt-[var(--nav-height)]"
    >
      {/* Subtle architectural drafting hairlines (purely decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-container"
      >
        <div className="h-full w-full border-x border-hairline/40">
          <div className="hidden lg:grid h-full grid-cols-12">
            <div className="col-span-4 border-r border-hairline/25" />
            <div className="col-span-4 border-r border-hairline/25" />
          </div>
        </div>
      </div>

      {/* Top Metadata Rail */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.1 : 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
        className="relative z-10 editorial-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5 md:pt-7"
      >
        <p className="type-meta text-ink-muted">
          DIGITAL CREATIVE AGENCY <span className="text-border-strong">—</span>{' '}
          {STUDIO_INFO.established}
        </p>

        <p className="type-meta inline-flex items-center gap-2 text-ink-secondary">
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot shrink-0"
            aria-hidden="true"
          />
          <span>{STUDIO_INFO.availabilityLabel}</span>
        </p>
      </motion.div>

      {/* Centerpiece Editorial Headline */}
      <div className="relative z-10 editorial-container py-6 md:py-8">
        <h1
          id="hero-heading"
          aria-label="We craft digital identities that endure."
          className="type-hero max-w-[12ch] text-ink-primary"
          style={{ fontSize: 'clamp(2.85rem, min(9.8vw, 13.2svh), 8.25rem)' }}
        >
          <span aria-hidden="true" className="block">
            <SplitText
              text="We craft digital"
              trigger="mount"
              delay={0.05}
              stagger={0.055}
              duration={0.76}
            />
          </span>
          <span aria-hidden="true" className="block">
            <SplitText
              text="identities that"
              trigger="mount"
              delay={0.18}
              stagger={0.055}
              duration={0.76}
            />
          </span>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
          >
            {prefersReduced ? (
              <span>
                endure<span className="text-accent">.</span>
              </span>
            ) : (
              <motion.span
                className="inline-block"
                initial={{ y: '108%', opacity: 0.001 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.34, ease: EDITORIAL_EASE }}
              >
                endure<span className="text-accent">.</span>
              </motion.span>
            )}
          </span>
        </h1>
      </div>

      {/* Bottom Statement, CTAs & Scroll Cue */}
      <div className="relative z-10 editorial-container pb-6 md:pb-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.1 : 0.72, delay: 0.38, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-5 space-y-2.5">
            <p className="type-lead text-ink-secondary max-w-[44ch]">
              {STUDIO_INFO.tagline}
            </p>
            <p className="type-meta text-ink-muted">
              Concept Agency Showcase <span className="text-border-strong">·</span>{' '}
              Illustrative Works
            </p>
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center md:justify-end gap-4 sm:gap-5">
            <Magnet strength={0.2}>
              <Button variant="primary" href="#work">
                View Selected Work
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Magnet>

            <Button variant="ghost" href="#contact">
              Start a conversation
            </Button>
          </div>
        </motion.div>

        {/* Restrained Scroll Anchor */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <a
            href="#work"
            className="group type-meta inline-flex items-center gap-2 text-ink-muted hover:text-accent transition-colors"
          >
            <motion.span
              aria-hidden="true"
              animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
              transition={{
                duration: 2.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5 text-accent" />
            </motion.span>
            <span>Scroll to selected work</span>
          </a>

          <p className="type-meta text-ink-muted hidden sm:block">
            {STUDIO_INFO.cityLabel}
          </p>
        </div>
      </div>
    </section>
  )
}
