import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DIRECTIONS,
  GAME_STATUS,
  OPPOSITE_DIRECTION,
} from '../utils/constants'
import {
  getInitialSnake,
  generateFood,
  getNextHead,
  isWallCollision,
  isSelfCollision,
  getSpeedForScore,
} from '../utils/gameLogic'
import { getHighScore, setHighScore as persistHighScore } from '../utils/storage'

/**
 * useGameLoop
 * Owns all core Snake game state and logic:
 *  - snake body, food position, direction, score, status
 *  - a requestAnimationFrame loop that only advances the game every
 *    `tickInterval` ms (interval shrinks as score grows -> gradual speed-up)
 *  - collision detection (walls + self)
 *  - queued-direction handling to avoid the "180° turn" bug even when
 *    multiple keys are pressed within a single tick
 *
 * `difficulty` is the difficulty key ('Easy' | 'Medium' | 'Hard').
 * `onEat` / `onGameOver` are optional callbacks (used to trigger sound/particles).
 */
export function useGameLoop({ difficulty, onEat, onGameOver }) {
  const [snake, setSnake] = useState(getInitialSnake)
  const [food, setFood] = useState(() => generateFood(getInitialSnake()))
  const [directionName, setDirectionName] = useState('RIGHT')
  const [score, setScore] = useState(0)
  const [highScore, setHighScoreState] = useState(getHighScore)
  const [status, setStatus] = useState(GAME_STATUS.IDLE)

  // Refs used inside the RAF loop so the callback always sees fresh values
  // without needing to be re-created every render (avoids re-render churn).
  const directionRef = useRef(directionName)
  const queuedDirectionRef = useRef(null) // next direction requested by the player
  const snakeRef = useRef(snake)
  const foodRef = useRef(food)
  const scoreRef = useRef(score)
  const statusRef = useRef(status)
  const rafIdRef = useRef(null)
  const lastTickRef = useRef(0)

  // Keep refs in sync with state
  useEffect(() => { snakeRef.current = snake }, [snake])
  useEffect(() => { foodRef.current = food }, [food])
  useEffect(() => { scoreRef.current = score }, [score])
  useEffect(() => { statusRef.current = status }, [status])
  useEffect(() => { directionRef.current = directionName }, [directionName])

  /** Resets all state to start a brand new game. */
  const resetGame = useCallback(() => {
    const initialSnake = getInitialSnake()
    setSnake(initialSnake)
    setFood(generateFood(initialSnake))
    setDirectionName('RIGHT')
    directionRef.current = 'RIGHT'
    queuedDirectionRef.current = null
    setScore(0)
    lastTickRef.current = 0
  }, [])

  const startGame = useCallback(() => {
    resetGame()
    setStatus(GAME_STATUS.RUNNING)
  }, [resetGame])

  const togglePause = useCallback(() => {
    setStatus((prev) => {
      if (prev === GAME_STATUS.RUNNING) return GAME_STATUS.PAUSED
      if (prev === GAME_STATUS.PAUSED) return GAME_STATUS.RUNNING
      return prev
    })
  }, [])

  /**
   * Called by keyboard/swipe hooks. We don't apply the direction immediately —
   * we queue it and only commit it on the next tick. This prevents a player
   * from pressing "Down" then "Left" within the same frame and sneaking a
   * 180° turn past the opposite-direction check.
   */
  const requestDirection = useCallback((name) => {
    const current = directionRef.current
    if (OPPOSITE_DIRECTION[current] === name) return // ignore illegal 180° turn
    queuedDirectionRef.current = name
  }, [])

  /** One discrete grid step: move, check collisions, check food. */
  const tick = useCallback(() => {
    // Commit any queued direction change now
    if (queuedDirectionRef.current) {
      directionRef.current = queuedDirectionRef.current
      setDirectionName(queuedDirectionRef.current)
      queuedDirectionRef.current = null
    }

    const currentSnake = snakeRef.current
    const direction = DIRECTIONS[directionRef.current]
    const head = currentSnake[0]
    const newHead = getNextHead(head, direction)

    // --- Collision checks ---
    if (isWallCollision(newHead) || isSelfCollision(newHead, currentSnake)) {
      setStatus(GAME_STATUS.GAME_OVER)
      onGameOver?.(scoreRef.current)
      return
    }

    const ateFood = newHead.x === foodRef.current.x && newHead.y === foodRef.current.y
    const newSnakeBody = [newHead, ...currentSnake]

    if (ateFood) {
      // Grow: keep the tail (don't pop it), place new food, bump score
      const newFood = generateFood(newSnakeBody)
      setFood(newFood)
      setScore((prev) => {
        const next = prev + 1
        if (next > highScore) {
          setHighScoreState(next)
          persistHighScore(next)
        }
        return next
      })
      onEat?.()
      setSnake(newSnakeBody)
    } else {
      // Normal move: drop the tail to keep length constant
      newSnakeBody.pop()
      setSnake(newSnakeBody)
    }
  }, [highScore, onEat, onGameOver])

  // --- The RAF loop itself ---
  useEffect(() => {
    function loop(timestamp) {
      rafIdRef.current = requestAnimationFrame(loop)

      if (statusRef.current !== GAME_STATUS.RUNNING) {
        lastTickRef.current = timestamp
        return
      }

      const interval = getSpeedForScore(difficulty, scoreRef.current)
      if (timestamp - lastTickRef.current >= interval) {
        lastTickRef.current = timestamp
        tick()
      }
    }

    rafIdRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafIdRef.current)
  }, [difficulty, tick])

  return {
    snake,
    food,
    score,
    highScore,
    status,
    directionName,
    startGame,
    togglePause,
    requestDirection,
    setStatus,
  }
}
