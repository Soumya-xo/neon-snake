import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import ScoreBoard from './components/ScoreBoard'
import StartScreen from './components/StartScreen'
import GameBoard from './components/GameBoard'
import StatsPanel from './components/StatsPanel'
import Leaderboard from './components/Leaderboard'
import { useGameLoop } from './hooks/useGameLoop'
import { useKeyboardControls } from './hooks/useKeyboardControls'
import { useSound } from './hooks/useSound'
import { GAME_STATUS } from './utils/constants'
import {
  getSavedDifficulty,
  setSavedDifficulty,
  getStats,
  recordGameResult,
  getLeaderboard,
  addLeaderboardEntry,
} from './utils/storage'

export default function App() {
  const [difficulty, setDifficulty] = useState(getSavedDifficulty)
  const [stats, setStats] = useState(getStats)
  const [leaderboard, setLeaderboard] = useState(getLeaderboard)
  const [isNewHighScore, setIsNewHighScore] = useState(false)

  const { muted, toggleMuted, playEat, playGameOver, playClick } = useSound()

  // Runs whenever the game ends: persist stats + leaderboard entry
  const handleGameOver = useCallback(
    (finalScore) => {
      playGameOver()
      const updatedStats = recordGameResult(finalScore)
      setStats(updatedStats)
      const updatedBoard = addLeaderboardEntry(finalScore, difficulty)
      setLeaderboard(updatedBoard)
    },
    [difficulty, playGameOver]
  )

  const {
    snake,
    food,
    score,
    highScore,
    status,
    startGame,
    togglePause,
    requestDirection,
    setStatus,
  } = useGameLoop({
    difficulty,
    onEat: playEat,
    onGameOver: handleGameOver,
  })

  // Track whether the score that ended the game was a new high score
  useEffect(() => {
    if (status === GAME_STATUS.GAME_OVER) {
      setIsNewHighScore(score > 0 && score >= highScore)
    }
  }, [status, score, highScore])

  const handleSelectDifficulty = useCallback((name) => {
    playClick()
    setDifficulty(name)
    setSavedDifficulty(name)
  }, [playClick])

  const handleStart = useCallback(() => {
    playClick()
    startGame()
  }, [playClick, startGame])

  const handleRestart = useCallback(() => {
    playClick()
    startGame()
  }, [playClick, startGame])

  const handleMenu = useCallback(() => {
    playClick()
    setStatus(GAME_STATUS.IDLE)
  }, [playClick, setStatus])

  const handleTogglePause = useCallback(() => {
    if (status === GAME_STATUS.RUNNING || status === GAME_STATUS.PAUSED) {
      playClick()
      togglePause()
    }
  }, [status, playClick, togglePause])

  // Keyboard controls active only while playing/paused (not on menus)
  useKeyboardControls({
    onDirection: requestDirection,
    onTogglePause: handleTogglePause,
    enabled: status === GAME_STATUS.RUNNING || status === GAME_STATUS.PAUSED,
  })

  const isPlaying =
    status === GAME_STATUS.RUNNING ||
    status === GAME_STATUS.PAUSED ||
    status === GAME_STATUS.GAME_OVER

  return (
    <div className="min-h-screen flex flex-col items-center px-4 pb-10">
      <Header muted={muted} onToggleMute={() => { toggleMuted(); playClick() }} />

      <main className="w-full max-w-3xl flex flex-col items-center gap-6">
        {isPlaying && (
          <ScoreBoard score={score} highScore={highScore} difficulty={difficulty} />
        )}

        {status === GAME_STATUS.IDLE ? (
          <StartScreen
            difficulty={difficulty}
            onSelectDifficulty={handleSelectDifficulty}
            onStart={handleStart}
          />
        ) : (
          <GameBoard
            snake={snake}
            food={food}
            score={score}
            highScore={highScore}
            status={status}
            isNewHighScore={isNewHighScore}
            onRequestDirection={requestDirection}
            onTogglePause={handleTogglePause}
            onRestart={handleRestart}
            onMenu={handleMenu}
          />
        )}

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatsPanel stats={stats} />
          <Leaderboard entries={leaderboard} />
        </div>
      </main>

      <footer className="mt-8 text-center text-slate-400 dark:text-white/30 text-xs">
        Built with React, Vite, Tailwind CSS & Canvas API
      </footer>
    </div>
  )
}
