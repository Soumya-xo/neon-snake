import { useEffect, useRef, useState } from 'react'
import GameCanvas from './GameCanvas'
import PauseOverlay from './PauseOverlay'
import GameOverModal from './GameOverModal'
import ParticleEffect from './ParticleEffect'
import MobileControls from './MobileControls'
import { GAME_STATUS, GRID_SIZE } from '../utils/constants'
import { useSwipeControls } from '../hooks/useSwipeControls'

/**
 * GameBoard
 * The active-play view: canvas + pause/game-over overlays + particle bursts
 * + mobile touch controls. Keeps a lightweight `glowTick` counter (via RAF)
 * purely to animate the food's pulsing glow, independent of the game tick rate.
 */
export default function GameBoard({
  snake,
  food,
  score,
  highScore,
  status,
  isNewHighScore,
  onRequestDirection,
  onTogglePause,
  onRestart,
  onMenu,
}) {
  const containerRef = useRef(null)
  const [canvasSize, setCanvasSize] = useState(480)
  const [glowTick, setGlowTick] = useState(0)
  const [particleTrigger, setParticleTrigger] = useState(0)
  const prevFoodRef = useRef(food)

  // Responsive canvas: shrink to fit small screens while staying square
  useEffect(() => {
    function updateSize() {
      const maxWidth = Math.min(window.innerWidth - 32, 480)
      setCanvasSize(maxWidth)
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Lightweight animation ticker just for the food's glow pulse
  useEffect(() => {
    let raf
    let frame = 0
    function animate() {
      frame += 1
      setGlowTick(frame)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Fire a particle burst whenever the food position changes (i.e. it was eaten)
  useEffect(() => {
    if (prevFoodRef.current.x !== food.x || prevFoodRef.current.y !== food.y) {
      setParticleTrigger((t) => t + 1)
    }
    prevFoodRef.current = food
  }, [food])

  useSwipeControls({
    targetRef: containerRef,
    onDirection: onRequestDirection,
    enabled: status === GAME_STATUS.RUNNING,
  })

  const cellSize = canvasSize / GRID_SIZE
  // Particle position uses the *previous* food's cell (where it was eaten)
  const particlePosition = {
    x: prevFoodRef.current.x * cellSize + cellSize / 2,
    y: prevFoodRef.current.y * cellSize + cellSize / 2,
  }

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div ref={containerRef} className="relative w-full flex justify-center">
        <GameCanvas snake={snake} food={food} canvasSize={canvasSize} glowTick={glowTick} />
        <ParticleEffect trigger={particleTrigger} position={particlePosition} />

        {status === GAME_STATUS.PAUSED && <PauseOverlay onResume={onTogglePause} />}

        {status === GAME_STATUS.GAME_OVER && (
          <GameOverModal
            score={score}
            highScore={highScore}
            isNewHighScore={isNewHighScore}
            onRestart={onRestart}
            onMenu={onMenu}
          />
        )}
      </div>

      {status === GAME_STATUS.RUNNING && (
        <MobileControls onDirection={onRequestDirection} />
      )}
    </div>
  )
}
