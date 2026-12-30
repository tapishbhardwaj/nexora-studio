import { motion } from 'motion/react'
import type { FilterOption } from '../../types/studio'

interface FilterBarProps {
  options: FilterOption[]
  activeFilter: FilterOption
  counts: Record<FilterOption, number>
  onSelect: (option: FilterOption) => void
}

/**
 * Accessible discipline filter bar using native buttons + aria-pressed.
 * Renders a shared Motion layoutId sliding electric-orange underline that
 * glides smoothly between the active categories.
 */
export function FilterBar({ options, activeFilter, counts, onSelect }: FilterBarProps) {
  return (
    <div
      role="group"
      aria-label="Filter selected work by discipline"
      className="flex flex-nowrap items-center gap-x-5 sm:gap-x-7 overflow-x-auto border-b border-hairline [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {options.map((option) => {
        const isActive = option === activeFilter
        const countLabel = String(counts[option]).padStart(2, '0')

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(option)}
            className={[
              'relative -mb-px inline-flex shrink-0 items-baseline gap-1.5 pb-3.5 pt-1 whitespace-nowrap',
              'font-mono text-[0.75rem] uppercase tracking-[0.08em]',
              'transition-colors duration-[200ms] ease-editorial',
              'focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px]',
              isActive ? 'text-ink-primary' : 'text-ink-muted hover:text-ink-secondary',
            ].join(' ')}
          >
            <span>{option}</span>
            <span
              className={`text-[0.65rem] tabular-nums-mono ${
                isActive ? 'text-accent' : 'text-ink-muted/80'
              }`}
              aria-hidden="true"
            >
              {countLabel}
            </span>

            {isActive ? (
              <motion.span
                layoutId="selected-work-filter-underline"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                transition={{
                  type: 'spring',
                  stiffness: 430,
                  damping: 36,
                  mass: 0.7,
                }}
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
