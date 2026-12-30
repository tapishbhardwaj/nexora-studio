import type { ProjectVisual } from '../../types/studio'

interface ProjectMediaProps {
  visual: ProjectVisual
  title: string
  /** Optional override aspect ratio class (e.g. inside drawer) */
  aspectClassName?: string
  /** Enables editorial hover zoom + desaturation reveal */
  interactive?: boolean
  loading?: 'eager' | 'lazy'
  className?: string
}

const MOTIF_GRADIENTS: Record<ProjectVisual['motif'], string> = {
  acoustics: 'radial-gradient(circle at 72% 48%, rgba(255,85,0,0.12), transparent 46%), linear-gradient(145deg, #181816 0%, #0A0A0A 68%)',
  monolith: 'linear-gradient(125deg, #21211E 0%, #0E0E0D 52%, #0A0A0A 100%)',
  vectra: 'radial-gradient(circle at 50% 42%, rgba(255,85,0,0.14), transparent 38%), linear-gradient(180deg, #161614 0%, #0A0A0A 100%)',
  solis: 'radial-gradient(circle at 68% 36%, rgba(245,244,240,0.08), transparent 45%), linear-gradient(160deg, #1A1A17 0%, #0A0A0A 80%)',
  nocturne: 'linear-gradient(135deg, #1A1A18 0%, #0E0E0D 60%, #0A0A0A 100%)',
  aether: 'radial-gradient(circle at 30% 60%, rgba(255,85,0,0.1), transparent 48%), linear-gradient(160deg, #151513 0%, #0A0A0A 100%)',
}

/**
 * Reusable media frame that preserves intrinsic aspect ratio (zero CLS),
 * applies the quiet monochrome-to-rich hover transition, and provides a
 * tasteful architectural ground if bespoke artwork is unavailable.
 */
export function ProjectMedia({
  visual,
  title,
  aspectClassName,
  interactive = true,
  loading = 'lazy',
  className = '',
}: ProjectMediaProps) {
  const aspect = aspectClassName ?? visual.aspectClass

  return (
    <div
      className={`relative w-full overflow-hidden bg-elevated border border-hairline ${aspect} ${className}`}
      style={visual.src ? undefined : { backgroundImage: MOTIF_GRADIENTS[visual.motif] }}
    >
      {visual.src ? (
        <img
          src={visual.src}
          alt={visual.alt}
          loading={loading}
          decoding="async"
          className={[
            'h-full w-full object-cover object-center',
            interactive
              ? 'brightness-[0.94] contrast-[1.03] saturate-[0.9] transition-[transform,filter] duration-[700ms] ease-editorial group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-[1.04] group-focus-visible:scale-[1.03] group-focus-visible:brightness-100'
              : 'contrast-[1.02]',
          ].join(' ')}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between p-5"
          role="img"
          aria-label={visual.alt}
        >
          <span className="type-meta text-ink-muted">CONCEPT PLATE</span>
          <span className="font-display text-lg tracking-[-0.02em] text-ink-secondary">
            {title}
          </span>
        </div>
      )}

      {/* Subtle inner hairline vignette to anchor dark photography cleanly against #0A0A0A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04]"
      />
    </div>
  )
}
