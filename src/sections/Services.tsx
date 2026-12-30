import { Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { type KeyboardEvent, useRef, useState } from 'react'
import { SplitText } from '../components/reactbits/SplitText'
import { Reveal } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { SERVICES } from '../data/services'

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Stage 5 — Interactive Architectural Services Accordion.
 *
 * Uses a single-expansion pattern (one open panel at a time, clicking an open
 * item collapses it) so vertical pacing stays calm and scannable.
 * Supports full keyboard interaction including Enter/Space toggling and
 * ArrowUp / ArrowDown / Home / End focus traversal across headers.
 */
export function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0]?.id ?? null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const prefersReduced = useReducedMotion()

  const activeIndex = SERVICES.findIndex((service) => service.id === expandedId)
  const activeService = activeIndex >= 0 ? SERVICES[activeIndex] : null

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  const handleTriggerKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = SERVICES.length
    let targetIndex: number | null = null

    if (event.key === 'ArrowDown') {
      targetIndex = (index + 1) % count
    } else if (event.key === 'ArrowUp') {
      targetIndex = (index - 1 + count) % count
    } else if (event.key === 'Home') {
      targetIndex = 0
    } else if (event.key === 'End') {
      targetIndex = count - 1
    }

    if (targetIndex !== null) {
      event.preventDefault()
      triggerRefs.current[targetIndex]?.focus()
    }
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-charcoal border-y border-hairline scroll-mt-[var(--nav-height)]"
    >
      <div className="editorial-container section-padding">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Editorial Framing Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-[calc(var(--nav-height)+2.5rem)] lg:self-start space-y-6">
            <SectionLabel index="02" label="SERVICES & CAPABILITIES" />

            <h2 id="services-heading" className="type-display">
              <SplitText text="Capabilities." trigger="inView" />
            </h2>

            <p className="text-[0.95rem] leading-[1.65] text-ink-secondary max-w-[36ch]">
              Four core disciplines integrated under one roof — pairing editorial
              art direction with accessible, production-grade frontend craft.
            </p>

            <div className="border-t border-hairline pt-5 space-y-1.5">
              <p className="type-meta text-ink-muted">
                Active Discipline{' '}
                <span className="text-border-strong">/</span>{' '}
                <span className="text-accent">
                  {activeService
                    ? `${activeService.index} OF ${String(SERVICES.length).padStart(2, '0')}`
                    : 'NONE OPEN'}
                </span>
              </p>
              <p className="type-meta text-ink-secondary">
                {activeService
                  ? `${activeService.shortTag} · TYPICAL ${activeService.timeline}`
                  : 'Select any discipline to inspect deliverables'}
              </p>
            </div>
          </div>

          {/* Interactive Architectural Accordion */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="divide-y divide-hairline border-y border-hairline">
                {SERVICES.map((service, index) => {
                  const isOpen = expandedId === service.id
                  const triggerId = `service-trigger-${service.id}`
                  const panelId = `service-panel-${service.id}`

                  return (
                    <div key={service.id} className="group">
                      <h3>
                        <button
                          ref={(node) => {
                            triggerRefs.current[index] = node
                          }}
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggle(service.id)}
                          onKeyDown={(event) => handleTriggerKeyDown(event, index)}
                          className={[
                            'flex w-[calc(100%+1rem)] -mx-2 px-2 items-center justify-between gap-4 py-7 md:py-8 text-left rounded-[2px]',
                            'transition-colors duration-[220ms] ease-editorial',
                            'focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px]',
                          ].join(' ')}
                        >
                          <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                            <span
                              className={[
                                'type-meta shrink-0 transition-colors duration-[220ms] ease-editorial',
                                isOpen
                                  ? 'text-accent'
                                  : 'text-ink-muted group-hover:text-accent',
                              ].join(' ')}
                            >
                              {service.index}
                            </span>

                            <div className="min-w-0 space-y-1">
                              <span
                                className={[
                                  'block font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.12] tracking-[-0.025em]',
                                  'transition-transform duration-[320ms] ease-editorial group-hover:translate-x-1.5',
                                  isOpen ? 'text-ink-primary' : 'text-ink-primary/90 group-hover:text-ink-primary',
                                ].join(' ')}
                              >
                                {service.title}
                              </span>
                              <span className="type-meta text-ink-muted block sm:hidden">
                                {service.shortTag} · {service.timeline}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-6 shrink-0">
                            <span className="type-meta text-ink-muted hidden sm:inline">
                              {service.timeline}
                            </span>

                            <span
                              aria-hidden="true"
                              className={[
                                'inline-flex h-9 w-9 items-center justify-center border rounded-[2px]',
                                'transition-[border-color,color,transform] duration-[280ms] ease-editorial',
                                isOpen
                                  ? 'border-accent text-accent rotate-45'
                                  : 'border-hairline text-ink-secondary group-hover:border-accent group-hover:text-accent',
                              ].join(' ')}
                            >
                              <Plus className="h-4 w-4" />
                            </span>
                          </div>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            key={panelId}
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            initial={
                              prefersReduced
                                ? { opacity: 1, height: 'auto' }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={
                              prefersReduced
                                ? { opacity: 0, height: 'auto' }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{
                              duration: prefersReduced ? 0.1 : 0.4,
                              ease: EDITORIAL_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pb-8 md:pb-10 pl-0 sm:pl-[3.1rem] space-y-6">
                              <p className="text-[0.98rem] leading-[1.68] text-ink-secondary max-w-[58ch]">
                                {service.description}
                              </p>

                              <div className="space-y-3">
                                <p className="type-meta text-ink-muted">Key Deliverables</p>
                                <ul
                                  className="flex flex-wrap gap-2"
                                  aria-label={`${service.title} deliverables`}
                                >
                                  {service.deliverables.map((item) => (
                                    <li
                                      key={item}
                                      className="type-meta border border-border-strong bg-elevated px-3 py-1.5 text-ink-primary"
                                    >
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="flex flex-col gap-2 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-ink-muted max-w-[46ch]">
                                  {service.focusNote}
                                </p>
                                <a
                                  href="#contact"
                                  className="type-meta shrink-0 text-accent underline underline-offset-[5px] decoration-accent/50 hover:decoration-accent transition-colors"
                                >
                                  Inquire about {service.shortTag.toLowerCase()}
                                </a>
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
