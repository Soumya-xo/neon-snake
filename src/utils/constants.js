// ---------------------------------------------------
// Game configuration constants
// ---------------------------------------------------

export const GRID_SIZE = 20 // 20x20 grid as required

// Difficulty presets: base speed = ms per tick (lower = faster)
export const DIFFICULTY = {
  Easy: { label: 'Easy', baseSpeed: 160, speedStep: 4, minSpeed: 90 },
  Medium: { label: 'Medium', baseSpeed: 120, speedStep: 6, minSpeed: 60 },
  Hard: { label: 'Hard', baseSpeed: 90, speedStep: 8, minSpeed: 40 },
}

// Every N points scored, the game speeds up (tick interval decreases)
export const SPEEDUP_EVERY_N_POINTS = 5

export const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
}

// Maps keyboard keys (arrows + WASD) to directions
export const KEY_DIRECTION_MAP = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  w: 'UP',
  W: 'UP',
  s: 'DOWN',
  S: 'DOWN',
  a: 'LEFT',
  A: 'LEFT',
  d: 'RIGHT',
  D: 'RIGHT',
}

// Opposite directions — used to prevent instant 180° turns
export const OPPOSITE_DIRECTION = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
}

export const GAME_STATUS = {
  IDLE: 'IDLE', // start screen
  RUNNING: 'RUNNING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
}

// localStorage keys
export const STORAGE_KEYS = {
  HIGH_SCORE: 'snake_high_score',
  MUTED: 'snake_muted',
  DIFFICULTY: 'snake_difficulty',
  STATS: 'snake_stats', // { gamesPlayed, totalScore, highestScore }
  LEADERBOARD: 'snake_leaderboard', // array of { score, date, difficulty }
}

export const MAX_LEADERBOARD_ENTRIES = 10
