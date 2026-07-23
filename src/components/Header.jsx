import { useTheme } from '../context/ThemeContext'

/**
 * Header
 * Top bar with the app title plus theme (dark/light) and mute toggles.
 */
export default function Header({ muted, onToggleMute }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="w-full max-w-3xl flex items-center justify-between py-4">
      <h1 className="font-display text-lg sm:text-xl font-bold tracking-widest text-slate-800 dark:text-white/90">
        🐍 <span className="neon-text">NEON</span> SNAKE
      </h1>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 border border-black/10 hover:border-neon-greenText/50 dark:bg-white/5 dark:border-white/10 dark:hover:border-neon-green/50 transition-colors text-lg"
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>

        <button
          onClick={toggleTheme}
          aria-label="Toggle dark/light theme"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 border border-black/10 hover:border-neon-greenText/50 dark:bg-white/5 dark:border-white/10 dark:hover:border-neon-green/50 transition-colors text-lg"
          title="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
