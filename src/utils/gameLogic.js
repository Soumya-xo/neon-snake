import { GRID_SIZE, DIFFICULTY, SPEEDUP_EVERY_N_POINTS, OPPOSITE_DIRECTION } from './constants'

/**
 * Returns the initial snake, positioned in the middle of the grid,
 * 3 segments long, facing RIGHT.
 */
export function getInitialSnake() {
  const mid = Math.floor(GRID_SIZE / 2)
  return [
    { x: mid - 1, y: mid },
    { x: mid - 2, y: mid },
    { x: mid - 3, y: mid },
  ]
}

/**
 * Generates a random food position that does NOT overlap the snake's body.
 * Uses rejection sampling: keeps picking random cells until one is free.
 * With a 20x20 grid this is fast even when the snake is fairly long.
 */
export function generateFood(snake) {
  const occupied = new Set(snake.map((seg) => `${seg.x},${seg.y}`))
  let position
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (occupied.has(`${position.x},${position.y}`))
  return position
}

/**
 * Moves the snake one step in `direction`.
 * Returns the new head position (does not mutate input).
 */
export function getNextHead(head, direction) {
  return { x: head.x + direction.x, y: head.y + direction.y }
}

/** Wall collision: head has moved outside the 0..GRID_SIZE-1 bounds */
export function isWallCollision(head) {
  return head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE
}

/**
 * Self collision: head overlaps any existing body segment.
 * `body` should be the snake array WITHOUT the new head already added.
 */
export function isSelfCollision(head, body) {
  return body.some((seg) => seg.x === head.x && seg.y === head.y)
}

/**
 * Prevents the classic "instant 180° turn into yourself" bug.
 * If the requested new direction is the exact opposite of the current
 * direction, the turn is rejected and the current direction is kept.
 */
export function resolveDirection(currentDirectionName, requestedDirectionName) {
  if (!requestedDirectionName) return currentDirectionName
  if (OPPOSITE_DIRECTION[currentDirectionName] === requestedDirectionName) {
    return currentDirectionName
  }
  return requestedDirectionName
}

/**
 * Calculates the current tick interval (ms) based on difficulty and score.
 * Speed gradually increases (interval decreases) every SPEEDUP_EVERY_N_POINTS,
 * but never goes below the difficulty's minSpeed floor.
 */
export function getSpeedForScore(difficultyName, score) {
  const { baseSpeed, speedStep, minSpeed } = DIFFICULTY[difficultyName]
  const speedUps = Math.floor(score / SPEEDUP_EVERY_N_POINTS)
  const speed = baseSpeed - speedUps * speedStep
  return Math.max(speed, minSpeed)
}
