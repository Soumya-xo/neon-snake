/**
 * StatsPanel
 * Displays cumulative lifetime statistics pulled from localStorage.
 * Purely presentational — receives the computed stats object as a prop.
 */
export default function StatsPanel({ stats }) {
  const average =
    stats.gamesPlayed > 0 ? (stats.totalScore / stats.gamesPlayed).toFixed(1) : '0.0'

  const items = [
    { label: 'Games Played', value: stats.gamesPlayed },
    { label: 'Highest Score', value: stats.highestScore },
    { label: 'Average Score', value: average },
  ]

  return (
    <div className="glass-card w-full p-5 animate-fadeIn">
      <h3 className="font-display text-sm uppercase tracking-widest text-slate-600 dark:text-white/60 mb-3">
        📊 Statistics
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <p className="font-display text-xl text-neon-blueText dark:text-neon-blue">{item.value}</p>
            <p className="text-[11px] text-slate-500 dark:text-white/50 mt-1 leading-tight">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
