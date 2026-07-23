import { DIFFICULTY } from '../utils/constants'

/**
 * StartScreen
 * Animated splash shown before the first game / after returning to idle.
 * Lets the player pick a difficulty and shows keyboard shortcut help.
 */
export default function StartScreen({ difficulty, onSelectDifficulty, onStart }) {
  return (
    <div className="glass-card w-full max-w-md p-8 flex flex-col items-center gap-6 animate-scaleIn">
      <div className="text-center">
        <h1 className="font-display text-4xl font-black neon-text tracking-wider animate-pulseGlow">
          NEON SNAKE
        </h1>
        <p className="text-slate-600 dark:text-white/60 mt-2 text-sm">
          Classic snake, reimagined with glow, glass, and gradually rising speed.
        </p>
      </div>

      {/* Difficulty selector */}
      <div className="w-full">
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-white/50 mb-2 text-center">
          Difficulty
        </p>
        <div className="grid grid-cols-3 gap-2">
          {Object.keys(DIFFICULTY).map((key) => (
            <button
              key={key}
              onClick={() => onSelectDifficulty(key)}
              className={`py-2 rounded-lg text-sm font-semibold font-display transition-all duration-200 border ${
                difficulty === key
                  ? 'bg-neon-green text-bgdark-900 border-neon-green shadow-neon'
                  : 'bg-black/5 text-slate-600 border-black/10 hover:border-neon-greenText/60 dark:bg-white/5 dark:text-white/70 dark:border-white/10 dark:hover:border-neon-green/60'
              }`}
            >
              {DIFFICULTY[key].label}
            </button>
          ))}
        </div>
      </div>

      <button onClick={onStart} className="neon-btn w-full text-lg">
        ▶ Start Game
      </button>

      {/* Keyboard shortcut help */}
      <div className="w-full border-t border-black/10 dark:border-white/10 pt-4 text-xs text-slate-500 dark:text-white/50 space-y-1">
        <p className="text-slate-700 dark:text-white/70 font-semibold mb-1">Controls</p>
        <p><span className="text-neon-greenText dark:text-neon-green">Arrow Keys / WASD</span> — Move</p>
        <p><span className="text-neon-greenText dark:text-neon-green">Space</span> — Pause / Resume</p>
        <p><span className="text-neon-greenText dark:text-neon-green">Swipe</span> — Move (on mobile)</p>
      </div>
    </div>
  )
}
