import { STORAGE_KEYS, MAX_LEADERBOARD_ENTRIES } from './constants'

// ---------------------------------------------------
// Small safe wrappers around localStorage so a disabled
// or full storage never crashes the game.
// ---------------------------------------------------

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw !== null ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable (private mode, quota exceeded, etc.) — fail silently
  }
}

/* ---------------- High Score ---------------- */

export function getHighScore() {
  return safeGet(STORAGE_KEYS.HIGH_SCORE, 0)
}

export function setHighScore(score) {
  safeSet(STORAGE_KEYS.HIGH_SCORE, score)
}

/* ---------------- Mute Preference ---------------- */

export function getMuted() {
  return safeGet(STORAGE_KEYS.MUTED, false)
}

export function setMuted(muted) {
  safeSet(STORAGE_KEYS.MUTED, muted)
}

/* ---------------- Difficulty Preference ---------------- */

export function getSavedDifficulty() {
  return safeGet(STORAGE_KEYS.DIFFICULTY, 'Medium')
}

export function setSavedDifficulty(difficulty) {
  safeSet(STORAGE_KEYS.DIFFICULTY, difficulty)
}

/* ---------------- Statistics ---------------- */
// { gamesPlayed, totalScore, highestScore }

export function getStats() {
  return safeGet(STORAGE_KEYS.STATS, {
    gamesPlayed: 0,
    totalScore: 0,
    highestScore: 0,
  })
}

export function recordGameResult(score) {
  const stats = getStats()
  const updated = {
    gamesPlayed: stats.gamesPlayed + 1,
    totalScore: stats.totalScore + score,
    highestScore: Math.max(stats.highestScore, score),
  }
  safeSet(STORAGE_KEYS.STATS, updated)
  return updated
}

/* ---------------- Leaderboard (local only) ---------------- */
// Array of { score, date, difficulty }, sorted desc, capped at MAX_LEADERBOARD_ENTRIES

export function getLeaderboard() {
  return safeGet(STORAGE_KEYS.LEADERBOARD, [])
}

export function addLeaderboardEntry(score, difficulty) {
  const board = getLeaderboard()
  board.push({ score, difficulty, date: new Date().toISOString() })
  board.sort((a, b) => b.score - a.score)
  const trimmed = board.slice(0, MAX_LEADERBOARD_ENTRIES)
  safeSet(STORAGE_KEYS.LEADERBOARD, trimmed)
  return trimmed
}
