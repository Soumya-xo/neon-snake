import { useEffect } from 'react'
import { KEY_DIRECTION_MAP } from '../utils/constants'

/**
 * useKeyboardControls
 * Listens for arrow keys / WASD to change direction, and Space to toggle pause.
 * `onDirection` receives a direction name ('UP' | 'DOWN' | 'LEFT' | 'RIGHT').
 * `onTogglePause` is called when Space is pressed.
 * `enabled` lets the caller disable listening (e.g. on the start/game-over screens).
 */
export function useKeyboardControls({ onDirection, onTogglePause, enabled = true }) {
  useEffect(() => {
    if (!enabled) return

    function handleKeyDown(e) {
      // Prevent the page from scrolling when using arrow keys / space
      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Spacebar'].includes(e.key)
      ) {
        e.preventDefault()
      }

      if (e.key === ' ' || e.key === 'Spacebar') {
        onTogglePause?.()
        return
      }

      const direction = KEY_DIRECTION_MAP[e.key]
      if (direction) {
        onDirection?.(direction)
      }
    }

    window.addEventListener('keydown', handleKeyDown, { passive: false })
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onDirection, onTogglePause, enabled])
}
