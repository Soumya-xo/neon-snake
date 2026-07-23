/**
 * PauseOverlay
 * Semi-transparent overlay drawn on top of the canvas while the game
 * is paused. Purely presentational.
 */
export default function PauseOverlay({ onResume }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bgdark-900/70 backdrop-blur-sm rounded-2xl animate-fadeIn">
      <p className="font-display text-3xl font-bold neon-text tracking-widest">
        PAUSED
      </p>
      <button onClick={onResume} className="neon-btn">
        ▶ Resume
      </button>
      <p className="text-white/40 text-xs">Press Space to resume</p>
    </div>
  )
}
