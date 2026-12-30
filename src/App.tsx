import { ArrowUpRight, Plus } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import aboutStudioImg from './assets/about/about-studio.jpg'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { CountUp } from './components/reactbits/CountUp'
import { Magnet } from './components/reactbits/Magnet'
import { Noise } from './components/reactbits/Noise'
import { SplitText } from './components/reactbits/SplitText'
import { Button } from './components/ui/Button'
import { Reveal } from './components/ui/Reveal'
import { SectionLabel } from './components/ui/SectionLabel'
import { PROJECTS } from './data/projects'
import { SERVICES } from './data/services'
import { STUDIO_INFO } from './data/studio'
import { useStudioClock } from './hooks/useStudioClock'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { SelectedWork } from './sections/SelectedWork'
import { Services } from './sections/Services'

const COLOR_SWATCHES = [
  { name: 'Void Canvas', token: '--bg-void', hex: '#0A0A0A', ratio: 'Ground' },
  { name: 'Charcoal Band', token: '--bg-charcoal', hex: '#111110', ratio: 'Surface' },
  { name: 'Elevated Surface', token: '--bg-elevated', hex: '#181816', ratio: 'Hover / Fill' },
  { name: 'Bone White', token: '--text-primary', hex: '#F5F4F0', ratio: '17.99 : 1' },
  { name: 'Stone Grey', token: '--text-secondary', hex: '#C9C7C0', ratio: '11.70 : 1' },
  { name: 'Warm Ash', token: '--text-muted', hex: '#96948D', ratio: '6.52 : 1' },
  { name: 'Electric Orange', token: '--accent', hex: '#FF5500', ratio: '6.18 : 1' },
  { name: 'Hairline Rule', token: '--border-hairline', hex: '#242422', ratio: '1px Divider' },
] as const

/**
 * NEXORA Studio — Integrated Stages 1, 3, 4 & 5:
 * - Stage 3: Sticky Navbar (defaults to STUDIO_INFO.navItems), Hero (<h1>), Footer
 * - Stage 4: SelectedWork (<h2>) & keyboard-accessible Case Study Drawer (untouched)
 * - Stage 5: Services accordion (<h2>), About manifesto (<h2>), Contact form (<h2>)
 * - Stage 1: Preserved Design System Specimen tucked in a collapsible reference band
 */
export function App() {
  const studioTime = useStudioClock(STUDIO_INFO.timeZone)

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Noise tileSize={180} patternAlpha={16} opacity={0.32} />

      <div className="relative min-h-svh bg-void text-ink-primary">
        {/* Stage 3 — Sticky Navbar pointing to #work, #services, #about, #contact */}
        <Navbar />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* Stage 3 — Full-Viewport Editorial Hero (<h1>) */}
          <Hero />

          {/* Stage 4 — Selected Work & Case Study Drawer (<h2>) */}
          <div className="hairline-t">
            <SelectedWork headingAs="h2" />
          </div>

          {/* Stage 5 — Interactive Architectural Services Accordion (<h2>) */}
          <Services />

          {/* Stage 5 — Studio Manifesto, Process & Illustrative Proof Strip (<h2>) */}
          <About studioImageSrc={aboutStudioImg} />

          {/* Stage 5 — Contact Section & Transparent Mailto Inquiry Flow (<h2>) */}
          <Contact />

          {/* Preserved Stage 1 — Collapsible Design System Specimen */}
          <section
            id="system"
            aria-label="Design system reference"
            className="bg-void border-t border-hairline"
          >
            <div className="editorial-container py-6">
              <details className="group">
                <summary className="flex list-none cursor-pointer items-center justify-between gap-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="type-meta text-accent">SPECIMEN</span>
                    <span aria-hidden="true" className="text-border-strong">/</span>
                    <span className="type-meta text-ink-muted">
                      Stage 01 — Design System Tokens &amp; Typography Reference
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-hairline text-ink-secondary transition-[border-color,color,transform] duration-[240ms] ease-editorial group-hover:border-accent group-hover:text-accent group-open:rotate-45 group-open:border-accent group-open:text-accent"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>

                <div className="space-y-20 border-t border-hairline py-12 md:py-16">
                  <div className="space-y-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <SectionLabel index="00" label="STAGE 01 — FOUNDATION SPECIMEN" />
                      <p className="type-meta text-ink-muted">
                        {STUDIO_INFO.cityLabel} · {studioTime}
                      </p>
                    </div>

                    <h2 className="type-display max-w-[16ch]">
                      <SplitText text="Design system ready for craft." trigger="inView" />
                    </h2>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-end hairline-t pt-8">
                      <p className="type-lead text-ink-secondary md:col-span-6 max-w-[54ch]">
                        Core tokens, Tailwind CSS v4 theme bindings, fluid Space Grotesk /
                        Inter / JetBrains Mono typography, React Bits utilities, Motion
                        config, and typed sample data remain preserved here for reference.
                      </p>

                      <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-4">
                        <Magnet strength={0.2}>
                          <Button variant="primary" href="#tokens">
                            Inspect Tokens
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </Magnet>
                        <Button variant="outline" href="#type-scale">
                          Type Scale
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div id="tokens" className="hairline-t pt-12 space-y-8 scroll-mt-[var(--nav-height)]">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-3">
                        <SectionLabel index="01" label="COLOR SYSTEM & CONTRAST" />
                        <h3 className="type-display">Obsidian, bone &amp; signal orange.</h3>
                      </div>
                      <p className="type-meta text-ink-muted">
                        90 / 7 / 3 VISUAL BALANCE · WCAG AA VERIFIED
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-px bg-hairline border border-hairline sm:grid-cols-4">
                      {COLOR_SWATCHES.map((swatch) => (
                        <div key={swatch.token} className="bg-void p-5 space-y-4">
                          <div
                            className="h-16 w-full border border-hairline"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <div className="space-y-1">
                            <p className="font-display text-base font-medium text-ink-primary">
                              {swatch.name}
                            </p>
                            <p className="type-meta text-ink-muted">{swatch.hex}</p>
                            <p className="type-meta text-ink-secondary">{swatch.ratio}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div id="type-scale" className="hairline-t pt-12 space-y-8 scroll-mt-[var(--nav-height)]">
                    <SectionLabel index="02" label="TYPOGRAPHY SPECIMEN" />
                    <div className="divide-y divide-hairline border-y border-hairline">
                      <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline">
                        <span className="type-meta text-ink-muted md:col-span-3">
                          Space Grotesk · Display
                        </span>
                        <p className="type-display md:col-span-9">
                          We craft digital identities that endure.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline">
                        <span className="type-meta text-ink-muted md:col-span-3">
                          Space Grotesk · Statement
                        </span>
                        <p className="type-statement text-ink-primary md:col-span-9">
                          Clarity over decoration.{' '}
                          <span className="text-ink-muted">
                            Quiet confidence across every screen.
                          </span>
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline">
                        <span className="type-meta text-ink-muted md:col-span-3">
                          Inter · Body
                        </span>
                        <p className="text-ink-secondary max-w-[62ch] md:col-span-9">
                          Inter delivers neutral optical balance for long-form case study
                          narratives, service descriptions, and accessible form interactions
                          on dark obsidian surfaces.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline">
                        <span className="type-meta text-ink-muted md:col-span-3">
                          JetBrains Mono · Meta
                        </span>
                        <p className="type-meta text-ink-primary md:col-span-9">
                          01 / KRONOS ACOUSTICS · BRAND · WEB · MOTION · 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  <Reveal>
                    <div className="hairline-t pt-12 space-y-8">
                      <SectionLabel index="03" label="TYPED DATA & MOTION CHECK" />
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                        <div className="md:col-span-5 space-y-3">
                          <h3 className="type-title">Design system intact across stages.</h3>
                          <p className="text-sm text-ink-muted max-w-[44ch]">
                            {STUDIO_INFO.conceptDisclaimer}
                          </p>
                        </div>

                        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 border-t border-hairline md:border-t-0 md:border-l">
                          <div className="p-6 hairline-b sm:border-b-0 sm:border-r border-hairline">
                            <p className="type-display text-ink-primary">
                              <CountUp to={PROJECTS.length} />
                            </p>
                            <p className="type-meta text-ink-muted mt-2">Sample Projects</p>
                          </div>
                          <div className="p-6 hairline-b sm:border-b-0 sm:border-r border-hairline">
                            <p className="type-display text-ink-primary">
                              <CountUp to={SERVICES.length} />
                            </p>
                            <p className="type-meta text-ink-muted mt-2">Core Services</p>
                          </div>
                          <div className="p-6 col-span-2 sm:col-span-1">
                            <p className="type-display text-accent">
                              <CountUp to={100} suffix="%" />
                            </p>
                            <p className="type-meta text-ink-muted mt-2">Typed Tokens</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </details>
            </div>
          </section>
        </main>

        {/* Stage 3 — Minimal Footer pointing to #work, #services, #about, #contact */}
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
