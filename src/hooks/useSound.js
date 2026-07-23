import { useCallback, useRef, useState, useEffect } from 'react'
import { getMuted, setMuted as persistMuted } from '../utils/storage'

/**
 * useSound
 * Generates short game sound effects on the fly using the Web Audio API
 * (oscillators + gain envelopes) instead of shipping binary audio files.
 * This keeps the project dependency-free and instantly runnable.
 */
export function useSound() {
  const [muted, setMutedState] = useState(getMuted)
  const audioCtxRef = useRef(null)

  // Lazily create the AudioContext on first user interaction
  // (browsers block autoplay of audio contexts before a user gesture).
  const getContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      audioCtxRef.current = new AudioContext()
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }
    return audioCtxRef.current
  }, [])

  const playTone = useCallback(
    (frequency, duration, type = 'sine', gainValue = 0.15) => {
      if (muted) return
      try {
        const ctx = getContext()
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()

        oscillator.type = type
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        gainNode.gain.setValueAtTime(gainValue, ctx.currentTime)
        // Exponential decay gives a natural "pluck" envelope
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)

        oscillator.start()
        oscillator.stop(ctx.currentTime + duration)
      } catch {
        // Audio not supported / blocked — fail silently, never break gameplay
      }
    },
    [muted, getContext]
  )

  // Rising two-note "pop" when food is eaten
  const playEat = useCallback(() => {
    playTone(660, 0.08, 'triangle', 0.18)
    setTimeout(() => playTone(880, 0.1, 'triangle', 0.15), 60)
  }, [playTone])

  // Descending "buzz" on collision / game over
  const playGameOver = useCallback(() => {
    playTone(220, 0.25, 'sawtooth', 0.2)
    setTimeout(() => playTone(140, 0.35, 'sawtooth', 0.18), 120)
  }, [playTone])

  // Short neutral click for UI buttons
  const playClick = useCallback(() => {
    playTone(440, 0.05, 'square', 0.08)
  }, [playTone])

  const toggleMuted = useCallback(() => {
    setMutedState((prev) => {
      const next = !prev
      persistMuted(next)
      return next
    })
  }, [])

  // Keep localStorage in sync if muted changes elsewhere
  useEffect(() => {
    persistMuted(muted)
  }, [muted])

  return { muted, toggleMuted, playEat, playGameOver, playClick }
}
