/**
 * Leaderboard
 * Shows the top locally-stored scores (no backend — everything lives in
 * localStorage via utils/storage.js). Scrollable if it grows long.
 */
export default function Leaderboard({ entries }) {
  return (
    <div className="glass-card w-full p-5 animate-fadeIn">
      <h3 className="font-display text-sm uppercase tracking-widest text-slate-600 dark:text-white/60 mb-3">
        🏆 Leaderboard (Local)
      </h3>

      {entries.length === 0 ? (
        <p className="text-slate-400 dark:text-white/40 text-sm text-center py-4">
          No scores yet — play a game to get on the board!
        </p>
      ) : (
        <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {entries.map((entry, index) => (
            <li
              key={`${entry.date}-${index}`}
              className="flex items-center justify-between text-sm bg-black/5 dark:bg-white/5 rounded-lg px-3 py-2"
            >
              <span className="flex items-center gap-2">
                <span className="text-slate-400 dark:text-white/40 font-display w-5">#{index + 1}</span>
                <span className="text-slate-700 dark:text-white/80">{entry.difficulty}</span>
              </span>
              <span className="font-display text-neon-greenText dark:text-neon-green font-semibold">
                {entry.score}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
