import { useEffect, useState } from 'react'

let particleIdCounter = 0

/**
 * ParticleEffect
 * Renders a short-lived burst of small glowing dots at a given canvas-relative
 * position (in pixels) whenever `trigger` changes. Particles animate outward
 * with CSS and remove themselves from the DOM after the animation finishes.
 */
export default function ParticleEffect({ trigger, position }) {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    if (!trigger || !position) return

    const id = ++particleIdCounter
    const particles = Array.from({ length: 8 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 8
      return {
        key: `${id}-${i}`,
        angle,
        distance: 30 + Math.random() * 20,
      }
    })

    setBursts((prev) => [...prev, { id, position, particles }])

    // Clean up this burst after the animation duration
    const timeout = setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id))
    }, 700)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.position.x, top: burst.position.y }}
        >
          {burst.particles.map((p) => (
            <span
              key={p.key}
              className="absolute w-1.5 h-1.5 rounded-full bg-neon-pink animate-floatUp"
              style={{
                transform: `rotate(${p.angle}rad) translateX(${p.distance}px)`,
                boxShadow: '0 0 6px #ff2e88, 0 0 12px #ff2e88',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
