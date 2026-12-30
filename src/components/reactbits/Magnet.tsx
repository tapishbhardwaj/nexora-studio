import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react'

interface MagnetProps {
  children: ReactNode
  strength?: number
  padding?: number
  disabled?: boolean
  className?: string
}

const POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeMagnetCapability(callback: () => void) {
  const pointerMql = window.matchMedia(POINTER_QUERY)
  const reducedMql = window.matchMedia(REDUCED_QUERY)
  pointerMql.addEventListener('change', callback)
  reducedMql.addEventListener('change', callback)
  return () => {
    pointerMql.removeEventListener('change', callback)
    reducedMql.removeEventListener('change', callback)
  }
}

function getMagnetCapabilitySnapshot() {
  return (
    window.matchMedia(POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_QUERY).matches
  )
}

function getServerSnapshot() {
  return false
}

/**
 * Adapted from React Bits `Magnet`.
 * Applies a subtle, weighted cursor pull on fine-pointer desktop devices only.
 * Automatically disables on touch devices and when prefers-reduced-motion is set.
 */
export function Magnet({
  children,
  strength = 0.22,
  padding = 24,
  disabled = false,
  className = '',
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isActive, setIsActive] = useState(false)
  const supportsMagnet = useSyncExternalStore(
    subscribeMagnetCapability,
    getMagnetCapabilitySnapshot,
    getServerSnapshot,
  )
  const canMagnetize = supportsMagnet && !disabled

  useEffect(() => {
    if (!canMagnetize) return

    const handleMove = (event: MouseEvent) => {
      const node = wrapperRef.current
      if (!node) return

      const rect = node.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const withinX = Math.abs(event.clientX - centerX) <= rect.width / 2 + padding
      const withinY = Math.abs(event.clientY - centerY) <= rect.height / 2 + padding

      if (withinX && withinY) {
        setIsActive(true)
        setOffset({
          x: (event.clientX - centerX) * strength,
          y: (event.clientY - centerY) * strength,
        })
      } else {
        setIsActive(false)
        setOffset({ x: 0, y: 0 })
      }
    }

    const handleLeave = () => {
      setIsActive(false)
      setOffset({ x: 0, y: 0 })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [canMagnetize, padding, strength])

  const appliedOffset = canMagnetize ? offset : { x: 0, y: 0 }

  return (
    <div ref={wrapperRef} className={`inline-block ${className}`}>
      <div
        style={{
          transform: `translate3d(${appliedOffset.x}px, ${appliedOffset.y}px, 0)`,
          transition:
            canMagnetize && isActive
              ? 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: canMagnetize ? 'transform' : undefined,
        }}
      >
        {children}
      </div>
    </div>
  )
}
