import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/studio'
import { ProjectMedia } from './ProjectMedia'

interface ProjectItemProps {
  project: Project
  variant: 'wide' | 'stacked' | 'split' | 'archive'
  onOpen: (project: Project, triggerEl: HTMLButtonElement) => void
  className?: string
  priority?: boolean
}

function DisciplineMeta({ project }: { project: Project }) {
  return (
    <span className="type-meta text-ink-muted">
      {project.disciplines.join(' · ')}
    </span>
  )
}

/**
 * Modular editorial project presentation supporting four monograph layouts:
 * - wide: Full 12-column cinematic showcase spread
 * - stacked: Asymmetric vertical/4:3 spread paired across the grid
 * - split: Reversed horizontal split (summary left, wide visual right)
 * - archive: Compact hairline-separated horizontal index row
 *
 * The entire item is triggered by a single accessible native <button>
 * so keyboard navigation and focus restoration work cleanly.
 */
export function ProjectItem({
  project,
  variant,
  onOpen,
  className = '',
  priority = false,
}: ProjectItemProps) {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onOpen(project, event.currentTarget)
  }

  if (variant === 'archive') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Open concept case study: ${project.title}, ${project.disciplines.join(', ')}, ${project.year}`}
        className={[
          'group w-full text-left py-5 md:py-6',
          'flex items-center justify-between gap-4 sm:grid sm:grid-cols-12 sm:items-center',
          'transition-colors duration-[220ms] ease-editorial',
          'hover:bg-charcoal/80 focus-visible:bg-charcoal/80 px-2 -mx-2 rounded-[2px]',
          className,
        ].join(' ')}
      >
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0 sm:col-span-5">
          <span className="type-meta text-ink-muted group-hover:text-accent transition-colors shrink-0 pt-1 sm:pt-0">
            {project.index}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-xl md:text-2xl font-medium tracking-[-0.02em] text-ink-primary transition-transform duration-[320ms] ease-editorial group-hover:translate-x-1.5">
              {project.title}
            </h3>
            <p className="type-meta text-ink-muted mt-1 sm:hidden">
              {project.disciplines.join(' · ')} · {project.year}
            </p>
          </div>
        </div>

        <div className="hidden sm:block sm:col-span-3">
          <DisciplineMeta project={project} />
        </div>

        <div className="hidden sm:flex sm:col-span-2 items-center gap-2">
          <span className="type-meta text-ink-muted border border-hairline px-2 py-0.5">
            Concept
          </span>
        </div>

        <div className="flex items-center justify-end gap-4 shrink-0 sm:col-span-2">
          <div className="hidden lg:block w-20 shrink-0">
            <ProjectMedia
              visual={project.visual}
              title={project.title}
              aspectClassName="aspect-[16/10]"
              loading="lazy"
            />
          </div>
          <span className="type-meta text-ink-muted hidden sm:inline">{project.year}</span>
          <ArrowUpRight
            className="h-4 w-4 text-ink-muted shrink-0 transition-[color,transform] duration-[260ms] ease-editorial group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </button>
    )
  }

  if (variant === 'split') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Open concept case study: ${project.title}`}
        className={`group block w-full text-left ${className}`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-stretch">
          <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col justify-between gap-8 lg:py-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="type-meta text-accent">{project.index}</span>
                <span aria-hidden="true" className="text-border-strong">/</span>
                <span className="type-meta text-ink-muted">CONCEPT · {project.year}</span>
              </div>

              <h3 className="type-display text-ink-primary transition-colors duration-[260ms] ease-editorial group-hover:text-ink-primary/90">
                {project.title}
              </h3>

              <p className="text-ink-secondary text-[0.95rem] leading-[1.6] max-w-[42ch]">
                {project.summary}
              </p>
            </div>

            <div className="space-y-4 pt-5 border-t border-hairline">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <DisciplineMeta project={project} />
                <span className="type-meta inline-flex items-center gap-1.5 whitespace-nowrap text-ink-primary group-hover:text-accent transition-colors">
                  View study
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-[260ms] ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
              {project.metrics[0] ? (
                <p className="type-meta text-ink-muted">
                  Illustrative benchmark:{' '}
                  <span className="text-ink-secondary">{project.metrics[0].value}</span>{' '}
                  {project.metrics[0].label}
                </p>
              ) : null}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <ProjectMedia
              visual={project.visual}
              title={project.title}
              aspectClassName="aspect-[16/10]"
              loading={priority ? 'eager' : 'lazy'}
            />
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Open concept case study: ${project.title}`}
      className={`group block w-full text-left space-y-5 ${className}`}
    >
      <ProjectMedia
        visual={project.visual}
        title={project.title}
        aspectClassName={variant === 'wide' ? 'aspect-[16/9]' : project.visual.aspectClass}
        loading={priority ? 'eager' : 'lazy'}
      />

      <div
        className={
          variant === 'wide'
            ? 'grid grid-cols-1 gap-3 pt-3 border-t border-hairline sm:grid-cols-12 sm:items-start'
            : 'flex flex-col gap-3 pt-3 border-t border-hairline'
        }
      >
        <div className={variant === 'wide' ? 'sm:col-span-6 space-y-1.5' : 'space-y-1.5'}>
          <div className="flex items-center gap-3">
            <span className="type-meta text-accent shrink-0">{project.index}</span>
            <h3
              className={
                variant === 'wide'
                  ? 'type-title text-ink-primary transition-transform duration-[320ms] ease-editorial group-hover:translate-x-1'
                  : 'font-display text-2xl lg:text-[1.85rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink-primary transition-transform duration-[320ms] ease-editorial group-hover:translate-x-1'
              }
            >
              {project.title}
            </h3>
          </div>
          <p className="text-sm text-ink-secondary max-w-[46ch]">
            {project.summary}
          </p>
        </div>

        <div
          className={[
            'flex flex-wrap items-center justify-between gap-x-4 gap-y-2',
            variant === 'wide' ? 'sm:col-span-6 sm:justify-end sm:pt-1' : 'pt-1',
          ].join(' ')}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
            <DisciplineMeta project={project} />
            <span aria-hidden="true" className="text-border-strong hidden md:inline">
              /
            </span>
            <span className="type-meta text-ink-muted">{project.year}</span>
            <span className="type-meta text-ink-muted border border-hairline px-1.5 py-0.5">
              Concept
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-ink-secondary transition-[border-color,color,transform] duration-[260ms] ease-editorial group-hover:border-accent group-hover:text-accent"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-[260ms] ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </button>
  )
}
