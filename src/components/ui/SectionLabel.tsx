interface SectionLabelProps {
  index?: string
  label: string
  className?: string
  accentDot?: boolean
}

export function SectionLabel({
  index,
  label,
  className = '',
  accentDot = false,
}: SectionLabelProps) {
  return (
    <p className={`type-meta flex items-center gap-2.5 text-ink-muted ${className}`}>
      {accentDot ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent shrink-0"
        />
      ) : null}
      {index ? <span className="text-accent">{index}</span> : null}
      {index ? (
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
      ) : null}
      <span>{label}</span>
    </p>
  )
}
