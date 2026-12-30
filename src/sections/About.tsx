import { CountUp } from '../components/reactbits/CountUp'
import { Reveal } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { STUDIO_INFO } from '../data/studio'

interface AboutProps {
  /** Optional custom dark editorial studio plate image. */
  studioImageSrc?: string
}

/**
 * Stage 5 — Editorial Studio Manifesto, Process Sequence & Illustrative Proof Strip.
 *
 * Explicitly frames NEXORA Studio as a fictional concept agency: zero invented
 * real-world clients, testimonials, or unverified commercial achievements.
 */
export function About({ studioImageSrc }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-void scroll-mt-[var(--nav-height)]"
    >
      <div className="editorial-container section-padding space-y-16 md:space-y-24">
        {/* Upper Asymmetric Manifesto */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3 space-y-3 lg:pt-2">
            <SectionLabel index="03" label="ABOUT NEXORA" />
            <p className="type-meta text-ink-muted">
              Fictional Concept Studio
            </p>
          </div>

          <Reveal className="lg:col-span-9 space-y-6">
            <h2 id="about-heading" className="type-statement text-ink-primary max-w-[27ch]">
              NEXORA is an independent digital creative studio concept built on
              restraint, architectural hierarchy,{' '}
              <span className="text-ink-muted">
                and interfaces engineered to outlast visual trends.
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Middle Visual Plate + Philosophy & Process */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <figure className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-elevated">
                {studioImageSrc ? (
                  <img
                    src={studioImageSrc}
                    alt="Quiet minimalist concrete and blackened-steel studio corner with dark slate drafting table and subtle electric orange accent marker"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center contrast-[1.03] brightness-[0.95]"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Conceptual architectural workspace study in charcoal tones"
                    className="flex h-full w-full flex-col justify-between p-6"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 72% 35%, rgba(255,85,0,0.12), transparent 44%), linear-gradient(155deg, #181816 0%, #0A0A0A 78%)',
                    }}
                  >
                    <span className="type-meta text-ink-muted">STUDIO PLATE</span>
                    <span className="font-display text-2xl tracking-[-0.02em] text-ink-secondary">
                      {STUDIO_INFO.name}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04]"
                />
              </div>

              <figcaption className="type-meta flex flex-wrap items-center justify-between gap-2 text-ink-muted">
                <span>FIG. 02 — Studio Atmosphere Concept</span>
                <span>{STUDIO_INFO.established}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 space-y-12">
            <Reveal className="space-y-5">
              <p className="text-[1rem] leading-[1.7] text-ink-secondary max-w-[58ch]">
                Conceived as a fictional Copenhagen practice uniting brand strategy,
                editorial web design, motion direction, and frontend engineering,
                NEXORA treats every screen like a printed monograph — measured
                whitespace, honest grids, and zero decorative noise.
              </p>
              <p className="text-[0.95rem] leading-[1.7] text-ink-muted max-w-[58ch]">
                No real client engagements, testimonials, or commercial awards are
                claimed here. All case studies, studio details, and metrics exist
                strictly to demonstrate a cohesive design system and production
                architecture.
              </p>
            </Reveal>

            {/* 4-Stage Process Index */}
            <Reveal delay={0.08} className="space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <h3 className="type-meta text-ink-muted">How We Work</h3>
                <span className="type-meta text-accent">01 — 04</span>
              </div>

              <ol className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                {STUDIO_INFO.process.map((step) => (
                  <li
                    key={step.index}
                    className="space-y-2 py-5 sm:border-b sm:border-hairline"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="type-meta text-accent">{step.index}</span>
                      <span className="font-display text-lg font-medium tracking-[-0.015em] text-ink-primary">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-secondary max-w-[34ch]">
                      {step.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        {/* Lower Hairline Illustrative Studio Proof Strip */}
        <Reveal>
          <div className="space-y-5 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
              <h3 className="type-meta text-ink-muted">
                Illustrative Studio Profile
              </h3>
              <span className="type-meta text-accent">
                Fictional Concept Figures — Not Real Claims
              </span>
            </div>

            <dl className="grid grid-cols-2 divide-y divide-hairline border-b border-hairline md:grid-cols-4 md:divide-x md:divide-y-0">
              {STUDIO_INFO.metrics.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={[
                    'py-7 md:py-9 space-y-2',
                    idx % 2 === 1 ? 'pl-6 border-l border-hairline md:border-l-0' : 'pr-6',
                    idx > 0 ? 'md:px-8' : 'md:pr-8',
                  ].join(' ')}
                >
                  <dt className="type-meta text-ink-secondary">{metric.label}</dt>
                  <dd className="space-y-1.5">
                    <p className="type-display text-ink-primary">
                      <CountUp to={metric.value} suffix={metric.suffix} />
                    </p>
                    <p className="type-meta text-ink-muted">{metric.caption}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
