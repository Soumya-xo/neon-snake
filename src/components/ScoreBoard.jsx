/**
 * ScoreBoard
 * Compact glass-card HUD shown above the game canvas.
 * Purely presentational — receives everything via props to avoid
 * coupling it to game state management.
 */
export default function ScoreBoard({ score, highScore, difficulty }) {
  return (
    <div className="glass-card w-full flex items-center justify-between px-6 py-4 animate-fadeIn">
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-white/50">Score</p>
        <p className="font-display text-2xl neon-text">{score}</p>
      </div>

      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-white/50">Difficulty</p>
        <p className="font-display text-sm font-semibold text-neon-blueText dark:text-neon-blue">{difficulty}</p>
      </div>

      <div className="text-right">
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-white/50">High Score</p>
        <p className="font-display text-2xl text-neon-pinkText dark:text-neon-pink">{highScore}</p>
      </div>
    </div>
  )
}
