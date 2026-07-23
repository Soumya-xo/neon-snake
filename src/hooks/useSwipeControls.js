import { useEffect, useRef } from 'react'

const SWIPE_THRESHOLD = 24 // minimum px distance to register as a swipe

/**
 * useSwipeControls
 * Attaches touch listeners to `targetRef` and translates swipe gestures
 * into direction changes, for mobile play without a keyboard.
 */
export function useSwipeControls({ targetRef, onDirection, enabled = true }) {
  const touchStart = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const el = targetRef?.current
    if (!el || !enabled) return

    function handleTouchStart(e) {
      const touch = e.touches[0]
      touchStart.current = { x: touch.clientX, y: touch.clientY }
    }

    function handleTouchEnd(e) {
      const touch = e.changedTouches[0]
      const dx = touch.clientX - touchStart.current.x
      const dy = touch.clientY - touchStart.current.y

      const absDx = Math.abs(dx)
      const absDy = Math.abs(dy)

      // Ignore small/accidental touches
      if (Math.max(absDx, absDy) < SWIPE_THRESHOLD) return

      if (absDx > absDy) {
        onDirection?.(dx > 0 ? 'RIGHT' : 'LEFT')
      } else {
        onDirection?.(dy > 0 ? 'DOWN' : 'UP')
      }
    }

    el.addEventListener('touchstart', handleTouchStart, { passive: true })
    el.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      el.removeEventListener('touchstart', handleTouchStart)
      el.removeEventListener('touchend', handleTouchEnd)
    }
  }, [targetRef, onDirection, enabled])
}
