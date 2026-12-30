import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useMemo, useRef, useState } from 'react'
import { FilterBar } from '../components/portfolio/FilterBar'
import { ProjectDrawer } from '../components/portfolio/ProjectDrawer'
import { ProjectItem } from '../components/portfolio/ProjectItem'
import { SplitText } from '../components/reactbits/SplitText'
import { Reveal } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { FILTER_OPTIONS, PROJECTS } from '../data/projects'
import type { FilterOption, Project } from '../types/studio'

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface SelectedWorkProps {
  /** Use 'h1' only when rendered standalone without the Hero section above it. */
  headingAs?: 'h1' | 'h2'
}

/**
 * Stage 4 — Selected Work & Case Study Drawer.
 *
 * Uses an asymmetric 12-column Swiss monograph rhythm when viewing "All"
 * (wide spread → asymmetric 7/4 staggered pair → reversed split → archive list)
 * and smoothly re-composes into an alternating showcase when filtered by discipline.
 */
export function SelectedWork({ headingAs = 'h2' }: SelectedWorkProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const triggerElementRef = useRef<HTMLButtonElement | null>(null)

  const filterCounts = useMemo<Record<FilterOption, number>>(() => {
    const counts: Record<FilterOption, number> = {
      All: PROJECTS.length,
      Brand: 0,
      Web: 0,
      Motion: 0,
      Product: 0,
    }

    for (const project of PROJECTS) {
      for (const discipline of project.disciplines) {
        counts[discipline] += 1
      }
    }

    return counts
  }, [])

  const filteredProjects = useMemo<Project[]>(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.disciplines.includes(activeFilter))
  }, [activeFilter])

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    [],
  )
  const archiveProjects = useMemo(
    () => PROJECTS.filter((project) => !project.featured),
    [],
  )

  const drawerList = activeFilter === 'All' ? PROJECTS : filteredProjects

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1
    return drawerList.findIndex((item) => item.id === selectedProjectId)
  }, [drawerList, selectedProjectId])

  const selectedProject = selectedIndex >= 0 ? drawerList[selectedIndex] : null

  const handleOpenProject = useCallback(
    (project: Project, triggerEl: HTMLButtonElement) => {
      triggerElementRef.current = triggerEl
      setSelectedProjectId(project.id)
    },
    [],
  )

  const handleCloseDrawer = useCallback(() => {
    setSelectedProjectId(null)
    const triggerToRestore = triggerElementRef.current
    if (triggerToRestore) {
      window.requestAnimationFrame(() => {
        triggerToRestore.focus()
      })
    }
  }, [])

  const handleNavigateDrawer = useCallback(
    (direction: 'prev' | 'next') => {
      if (drawerList.length === 0 || selectedIndex < 0) return
      const offset = direction === 'next' ? 1 : -1
      const nextIndex = (selectedIndex + offset + drawerList.length) % drawerList.length
      setSelectedProjectId(drawerList[nextIndex].id)
    },
    [drawerList, selectedIndex],
  )

  const heroSpread = featuredProjects[0]
  const leftSpread = featuredProjects[1]
  const rightSpread = featuredProjects[2]
  const splitSpread = featuredProjects[3]

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="editorial-container section-padding space-y-14 md:space-y-20"
    >
      {/* Section Header & Accessible Filter Bar */}
      <div className="space-y-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7 space-y-4">
            <SectionLabel index="01" label="SELECTED WORK — CONCEPT ARCHIVE" />
            {headingAs === 'h1' ? (
              <h1 id="selected-work-heading" className="type-display">
                <SplitText text="Selected Work." trigger="mount" />
              </h1>
            ) : (
              <h2 id="selected-work-heading" className="type-display">
                <SplitText text="Selected Work." trigger="inView" />
              </h2>
            )}
          </div>

          <div className="md:col-span-5 md:text-right space-y-2">
            <p className="text-sm leading-relaxed text-ink-secondary md:ml-auto max-w-[40ch]">
              A curated index of fictional agency commissions crafted to illustrate
              brand systems, editorial interfaces, and motion direction.
            </p>
            <p className="type-meta text-ink-muted">
              All clients &amp; metrics are illustrative concepts
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <FilterBar
            options={FILTER_OPTIONS}
            activeFilter={activeFilter}
            counts={filterCounts}
            onSelect={setActiveFilter}
          />
          <p className="type-meta text-ink-muted shrink-0" aria-live="polite">
            Showing {String(filteredProjects.length).padStart(2, '0')} of{' '}
            {String(PROJECTS.length).padStart(2, '0')} concept studies
          </p>
        </div>
      </div>

      {/* Portfolio Layouts */}
      <AnimatePresence mode="wait">
        {activeFilter === 'All' ? (
          <motion.div
            key="layout-all"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="space-y-20 md:space-y-28"
          >
            {/* 01 — Full-width cinematic hero spread */}
            {heroSpread ? (
              <Reveal>
                <ProjectItem
                  project={heroSpread}
                  variant="wide"
                  priority
                  onOpen={handleOpenProject}
                />
              </Reveal>
            ) : null}

            {/* 02 & 03 — Asymmetric staggered pair (7 cols vs 4 cols offset down) */}
            {leftSpread && rightSpread ? (
              <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8 items-start">
                <Reveal className="md:col-span-7">
                  <ProjectItem
                    project={leftSpread}
                    variant="stacked"
                    onOpen={handleOpenProject}
                  />
                </Reveal>
                <Reveal
                  delay={0.1}
                  className="md:col-span-5 lg:col-span-4 lg:col-start-9 md:mt-20 lg:mt-24"
                >
                  <ProjectItem
                    project={rightSpread}
                    variant="stacked"
                    onOpen={handleOpenProject}
                  />
                </Reveal>
              </div>
            ) : null}

            {/* 04 — Reversed horizontal split spread */}
            {splitSpread ? (
              <Reveal>
                <div className="hairline-t pt-12 md:pt-16">
                  <ProjectItem
                    project={splitSpread}
                    variant="split"
                    onOpen={handleOpenProject}
                  />
                </div>
              </Reveal>
            ) : null}

            {/* 05 & 06 — Compact Hairline Archive Index */}
            {archiveProjects.length > 0 ? (
              <Reveal>
                <div className="space-y-5 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                    <h3 className="type-meta text-ink-muted">
                      Archive Index <span className="text-border-strong">/</span>{' '}
                      Additional Concepts
                    </h3>
                    <span className="type-meta text-ink-muted">
                      Select any row to open monograph
                    </span>
                  </div>

                  <div className="divide-y divide-hairline border-b border-hairline">
                    {archiveProjects.map((project) => (
                      <ProjectItem
                        key={project.id}
                        project={project}
                        variant="archive"
                        onOpen={handleOpenProject}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key={`layout-filter-${activeFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8"
          >
            {filteredProjects.map((project, index) => {
              const isWide = index === 0
              const columnClass = isWide
                ? 'md:col-span-12'
                : index % 2 === 1
                  ? 'md:col-span-7'
                  : 'md:col-span-5 md:mt-14'

              return (
                <div key={project.id} className={columnClass}>
                  <ProjectItem
                    project={project}
                    variant={isWide ? 'split' : 'stacked'}
                    priority={isWide}
                    onOpen={handleOpenProject}
                  />
                </div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard-Accessible Case Study Monograph Drawer */}
      <ProjectDrawer
        project={selectedProject}
        totalCount={drawerList.length}
        currentPosition={selectedIndex >= 0 ? selectedIndex : 0}
        onClose={handleCloseDrawer}
        onNavigate={handleNavigateDrawer}
      />
    </section>
  )
}
