/**
 * MobileControls
 * On-screen directional pad, shown as a fallback/companion to swipe gestures
 * on touch devices. Hidden on larger screens via Tailwind's `md:hidden`.
 */
export default function MobileControls({ onDirection }) {
  const btnClass =
    'w-14 h-14 flex items-center justify-center rounded-xl bg-black/5 border border-neon-greenText/40 text-neon-greenText dark:bg-white/5 dark:border-neon-green/30 dark:text-neon-green text-xl active:bg-neon-green active:text-bgdark-900 transition-colors'

  return (
    <div className="md:hidden grid grid-cols-3 grid-rows-3 gap-2 w-48 mx-auto mt-4 select-none">
      <div />
      <button className={btnClass} onClick={() => onDirection('UP')} aria-label="Move up">▲</button>
      <div />

      <button className={btnClass} onClick={() => onDirection('LEFT')} aria-label="Move left">◀</button>
      <div />
      <button className={btnClass} onClick={() => onDirection('RIGHT')} aria-label="Move right">▶</button>

      <div />
      <button className={btnClass} onClick={() => onDirection('DOWN')} aria-label="Move down">▼</button>
      <div />
    </div>
  )
}
