import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { STUDIO_INFO } from '../../data/studio'
import { useStudioClock } from '../../hooks/useStudioClock'
import type { NavItem } from '../../types/studio'

interface FooterProps {
  /** Override links while intermediate stages are still pending. */
  navItems?: NavItem[]
}

/**
 * Minimal architectural footer anchored by a monumental NEXORA wordmark.
 *
 * Includes working navigation, click-to-copy contact email with live
 * screen-reader feedback, live studio clock, social links, and a smooth
 * reduced-motion-safe "Back to top" button.
 */
export function Footer({ navItems = STUDIO_INFO.navItems }: FooterProps) {
  const [copied, setCopied] = useState(false)
  const studioTime = useStudioClock(STUDIO_INFO.timeZone)
  const prefersReduced = useReducedMotion()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: leave mailto link accessible without throwing
      setCopied(false)
    }
  }

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <footer
      id="contact-footer"
      aria-label="Site footer"
      className="relative overflow-x-clip border-t border-hairline bg-charcoal/55"
    >
      <div className="editorial-container pt-16 md:pt-20 pb-8 space-y-14 md:space-y-20">
        {/* Upper Utility Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Studio Summary */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span className="font-display text-lg font-semibold tracking-[-0.03em] text-ink-primary">
                {STUDIO_INFO.name}
              </span>
              <span className="type-meta text-ink-muted">{STUDIO_INFO.subline}</span>
            </div>

            <p className="text-sm leading-relaxed text-ink-secondary max-w-[40ch]">
              {STUDIO_INFO.tagline}
            </p>

            <p className="type-meta text-ink-muted">
              {STUDIO_INFO.cityLabel} <span className="text-border-strong">·</span>{' '}
              <span className="text-ink-secondary">{studioTime}</span>
            </p>
          </div>

          {/* Functional Navigation */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-3 space-y-4"
          >
            <h2 className="type-meta text-ink-muted">Index</h2>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="group inline-flex items-baseline gap-2.5 text-sm text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:text-ink-primary"
                  >
                    <span className="type-meta text-ink-muted group-hover:text-accent transition-colors">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Socials */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-3">
              <h2 className="type-meta text-ink-muted">Inquiries</h2>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink-primary break-all underline underline-offset-[6px] decoration-border-strong transition-colors duration-[200ms] ease-editorial hover:text-accent hover:decoration-accent"
                >
                  {STUDIO_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : `Copy ${STUDIO_INFO.email}`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[2px] border border-border-strong px-2.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? `${STUDIO_INFO.email} copied to clipboard.` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Social links">
                {STUDIO_INFO.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-meta inline-flex items-center gap-1 text-ink-muted transition-colors duration-[200ms] ease-editorial hover:text-ink-primary"
                    >
                      <span>{social.label.split(' ')[0]}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={handleScrollToTop}
                className="type-meta inline-flex items-center gap-1.5 text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:text-accent"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-hairline pt-6 md:pt-8 select-none"
        >
          <p className="font-display font-bold uppercase text-center leading-[0.8] tracking-[-0.055em] text-[var(--bg-wordmark)] transition-colors duration-[500ms] ease-editorial hover:text-[var(--bg-wordmark-hover)] text-[clamp(3.75rem,20.5vw,18.5rem)] whitespace-nowrap">
            {STUDIO_INFO.name}
            <span className="text-accent/70">.</span>
          </p>
        </div>

        {/* Final Baseline */}
        <div className="flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-meta text-ink-muted">
            © 2026 {STUDIO_INFO.name} Studio. Fictional concept showcase.
          </p>
          <p className="type-meta text-ink-muted">
            Crafted with restraint.
          </p>
        </div>
      </div>
    </footer>
  )
}
