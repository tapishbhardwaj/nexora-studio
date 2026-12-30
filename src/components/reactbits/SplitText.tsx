import { motion, useReducedMotion } from 'motion/react'

interface SplitTextProps {
  text: string
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  duration?: number
  trigger?: 'mount' | 'inView'
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Adapted from React Bits `SplitText`.
 * Performs a masked upward word-by-word entrance with strict reduced-motion
 * parity and clean screen-reader output.
 */
export function SplitText({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.055,
  duration = 0.72,
  trigger = 'inView',
}: SplitTextProps) {
  const prefersReduced = useReducedMotion()
  const words = text.split(' ')

  if (prefersReduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: '108%', opacity: 0.001 }}
            {...(trigger === 'mount'
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration,
              delay: delay + idx * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </span>
  )
}
