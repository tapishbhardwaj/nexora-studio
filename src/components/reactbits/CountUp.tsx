import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  to: number
  from?: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

/**
 * Adapted from React Bits `CountUp`.
 * Animates tabular numerals once upon entering the viewport.
 */
export function CountUp({
  to,
  from = 0,
  duration = 1.15,
  suffix = '',
  prefix = '',
  className = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReduced = useReducedMotion()
  const [animatedValue, setAnimatedValue] = useState<number>(from)

  useEffect(() => {
    if (prefersReduced || !isInView) return

    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setAnimatedValue(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [duration, from, isInView, prefersReduced, to])

  const displayValue = prefersReduced ? to : animatedValue

  return (
    <span ref={ref} className={`tabular-nums-mono ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}
