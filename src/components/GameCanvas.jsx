import { useEffect, useRef } from 'react'
import { GRID_SIZE } from '../utils/constants'

/**
 * GameCanvas
 * Pure rendering component — takes the current snake/food state and paints
 * it onto a <canvas>. All drawing happens imperatively inside a single
 * useEffect keyed on the values that actually change the picture, so React
 * never re-renders DOM nodes for the animation itself (canvas draws are cheap
 * and avoid the overhead of diffing hundreds of divs every tick).
 */
export default function GameCanvas({ snake, food, canvasSize = 480, glowTick }) {
  const canvasRef = useRef(null)
  const cellSize = canvasSize / GRID_SIZE

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // --- Clear + background ---
    ctx.clearRect(0, 0, canvasSize, canvasSize)
    ctx.fillStyle = '#0b0f14'
    ctx.fillRect(0, 0, canvasSize, canvasSize)

    // --- Subtle grid lines ---
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'
    ctx.lineWidth = 1
    for (let i = 1; i < GRID_SIZE; i++) {
      ctx.beginPath()
      ctx.moveTo(i * cellSize, 0)
      ctx.lineTo(i * cellSize, canvasSize)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i * cellSize)
      ctx.lineTo(canvasSize, i * cellSize)
      ctx.stroke()
    }

    // --- Animated glowing food ---
    const pulse = 0.5 + 0.5 * Math.sin((glowTick ?? 0) / 8) // 0..1 breathing pulse
    const foodX = food.x * cellSize + cellSize / 2
    const foodY = food.y * cellSize + cellSize / 2
    const foodRadius = (cellSize / 2) * (0.6 + pulse * 0.15)

    ctx.save()
    ctx.shadowColor = '#ff2e88'
    ctx.shadowBlur = 12 + pulse * 14
    ctx.fillStyle = '#ff2e88'
    ctx.beginPath()
    ctx.arc(foodX, foodY, foodRadius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // --- Neon snake body ---
    snake.forEach((segment, index) => {
      const x = segment.x * cellSize
      const y = segment.y * cellSize
      const isHead = index === 0
      const padding = cellSize * 0.08
      const size = cellSize - padding * 2

      ctx.save()
      ctx.shadowColor = '#39ff14'
      ctx.shadowBlur = isHead ? 18 : 8
      // Head is brighter, body fades slightly toward the tail for depth
      const fade = Math.max(0.55, 1 - index * 0.03)
      ctx.fillStyle = isHead
        ? '#39ff14'
        : `rgba(15, 191, 63, ${fade})`

      const radius = cellSize * 0.25
      roundRect(ctx, x + padding, y + padding, size, size, radius)
      ctx.fill()
      ctx.restore()

      // Simple eyes on the head for personality
      if (isHead) {
        ctx.fillStyle = '#05070a'
        const eyeSize = cellSize * 0.09
        ctx.beginPath()
        ctx.arc(x + cellSize * 0.35, y + cellSize * 0.35, eyeSize, 0, Math.PI * 2)
        ctx.arc(x + cellSize * 0.65, y + cellSize * 0.35, eyeSize, 0, Math.PI * 2)
        ctx.fill()
      }
    })
  }, [snake, food, cellSize, canvasSize, glowTick])

  /** Draws a rounded rectangle path and leaves it open for fill/stroke. */
  function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.arcTo(x + width, y, x + width, y + height, radius)
    ctx.arcTo(x + width, y + height, x, y + height, radius)
    ctx.arcTo(x, y + height, x, y, radius)
    ctx.arcTo(x, y, x + width, y, radius)
    ctx.closePath()
  }

  return (
    <canvas
      ref={canvasRef}
      width={canvasSize}
      height={canvasSize}
      className="rounded-2xl border border-neon-green/20 shadow-neon max-w-full h-auto touch-none"
      aria-label="Snake game board"
      role="img"
    />
  )
}
