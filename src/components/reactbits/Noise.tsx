import { useEffect, useRef } from 'react'

interface NoiseProps {
  tileSize?: number
  patternAlpha?: number
  opacity?: number
  className?: string
}

/**
 * Adapted from React Bits `Noise`.
 * Generates a fine 1:1 repeating analog film-grain tile onto an offscreen canvas
 * and applies it as a lightweight CSS background pattern so grain stays crisp
 * (never blocky or upscaled) at every viewport resolution and uses zero rAF overhead.
 */
export function Noise({
  tileSize = 180,
  patternAlpha = 18,
  opacity = 0.24,
  className = '',
}: NoiseProps) {
  const layerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const canvas = document.createElement('canvas')
    canvas.width = tileSize
    canvas.height = tileSize
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imageData = ctx.createImageData(tileSize, tileSize)
    const data = imageData.data

    for (let i = 0; i < data.length; i += 4) {
      const value = Math.floor(Math.random() * 255)
      data[i] = value
      data[i + 1] = value
      data[i + 2] = value
      data[i + 3] = patternAlpha
    }

    ctx.putImageData(imageData, 0, 0)
    layer.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`
  }, [patternAlpha, tileSize])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full bg-repeat ${className}`}
      style={{
        zIndex: 'var(--z-noise)',
        backgroundSize: `${tileSize}px ${tileSize}px`,
        opacity,
      }}
    />
  )
}
