/**
 * GameOverModal
 * Displayed after a collision. Shows the final score, whether it was a new
 * high score, and gives the player a way to restart or return to the menu.
 */
export default function GameOverModal({ score, highScore, isNewHighScore, onRestart, onMenu }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-bgdark-900/80 backdrop-blur-sm rounded-2xl animate-fadeIn">
      <div className="glass-card p-8 flex flex-col items-center gap-4 max-w-xs w-full mx-4 animate-shake">
        <h2 className="font-display text-3xl font-black text-neon-pink tracking-wider">
          GAME OVER
        </h2>

        {isNewHighScore && (
          <p className="text-neon-green font-semibold text-sm animate-pulseGlow">
            🏆 New High Score!
          </p>
        )}

        <div className="flex justify-between w-full text-sm">
          <div className="text-center flex-1">
            <p className="text-white/50 uppercase text-xs tracking-widest">Score</p>
            <p className="font-display text-2xl text-white">{score}</p>
          </div>
          <div className="text-center flex-1">
            <p className="text-white/50 uppercase text-xs tracking-widest">Best</p>
            <p className="font-display text-2xl text-neon-pink">{highScore}</p>
          </div>
        </div>

        <div className="flex gap-3 w-full mt-2">
          <button onClick={onMenu} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 hover:border-white/40 transition-colors">
            Menu
          </button>
          <button onClick={onRestart} className="neon-btn flex-1">
            ↻ Restart
          </button>
        </div>
      </div>
    </div>
  )
}
