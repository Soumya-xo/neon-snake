# 🐍 Neon Snake — Modern Snake Game

A polished, portfolio-ready take on the classic Snake game — built with **React**, **Vite**, **Tailwind CSS**, and the **HTML5 Canvas API**. Features a neon-glow dark theme, glassmorphism UI, particle effects, adjustable difficulty, and fully local persistence for high scores, statistics, and a leaderboard.

![Status](https://img.shields.io/badge/status-complete-39ff14?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)

---

## ✨ Features

### Gameplay
- 20×20 grid with smooth, continuous movement driven by `requestAnimationFrame`
- **Arrow keys and WASD** support
- Direction queue prevents illegal **180° instant turns**
- Wall and self-collision detection
- Food never spawns inside the snake's body
- Snake grows on eating food; score increases
- **High score** persisted in `localStorage`
- **Pause / Resume** with the `Space` key
- **Three difficulty levels** — Easy, Medium, Hard
- Speed **gradually increases** as your score climbs (with a difficulty-specific floor)

### Visuals & UX
- Modern **dark theme** with a **Light theme** toggle
- **Glassmorphism** cards throughout the UI
- **Neon green** snake with a glowing head and soft body fade
- **Animated glowing food** (pulsing radial glow)
- **Particle burst** effect every time food is eaten
- Fully **responsive** canvas that scales to any screen size
- Smooth CSS transitions/animations (fade, scale, shake, pulse)
- Animated **start screen** with difficulty picker and control legend
- **Game Over modal** with score summary + "new high score" indicator
- **Pause overlay**
- **Mobile swipe controls** + on-screen D-pad fallback

### Audio
- Food-eaten sound, game-over sound, and button-click sound
- All sounds are **synthesized live with the Web Audio API** — no binary audio files to download, works instantly after `npm install`
- **Mute toggle**, persisted across sessions

### Data & Stats (all local, no backend)
- **Statistics panel**: Games Played, Highest Score, Average Score
- **Local leaderboard** of your top 10 scores (with difficulty tag)
- All persistence via `localStorage` — nothing leaves your browser

---

## 📸 Screenshots

> _Add your own screenshots/GIFs here after running the game locally._

| Start Screen | Gameplay | Game Over |
|---|---|---|
| `docs/screenshot-start.png` | `docs/screenshot-gameplay.png` | `docs/screenshot-gameover.png` |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 (custom neon theme, glassmorphism utilities) |
| Rendering | HTML5 Canvas API |
| Audio | Web Audio API (synthesized SFX) |
| Persistence | Browser `localStorage` |
| Language | JavaScript (ES6+) |

---

## 📂 Project Structure

```
snake-game/
├── public/
│   └── vite.svg
├── src/
│   ├── components/        # Presentational + composed UI components
│   │   ├── GameCanvas.jsx
│   │   ├── GameBoard.jsx
│   │   ├── ParticleEffect.jsx
│   │   ├── ScoreBoard.jsx
│   │   ├── StartScreen.jsx
│   │   ├── PauseOverlay.jsx
│   │   ├── GameOverModal.jsx
│   │   ├── StatsPanel.jsx
│   │   ├── Leaderboard.jsx
│   │   ├── MobileControls.jsx
│   │   └── Header.jsx
│   ├── hooks/              # Reusable custom hooks
│   │   ├── useGameLoop.js       # Core RAF-based game loop & state
│   │   ├── useKeyboardControls.js
│   │   ├── useSwipeControls.js
│   │   └── useSound.js
│   ├── context/
│   │   └── ThemeContext.jsx     # Dark / Light theme provider
│   ├── utils/
│   │   ├── constants.js         # Grid size, difficulty presets, keymaps
│   │   ├── gameLogic.js         # Pure game-logic functions
│   │   └── storage.js           # localStorage helpers
│   ├── styles/
│   │   └── index.css            # Tailwind layers + glass/neon utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Installation

```bash
# 1. Clone or unzip the project
cd snake-game

# 2. Install dependencies
npm install
```

## ▶️ Running Locally

```bash
npm run dev
```

Then open the URL shown in your terminal (default: **http://localhost:5173**).

### Other scripts

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

---

## 🎮 Controls

| Action | Key |
|---|---|
| Move | `Arrow Keys` or `W A S D` |
| Pause / Resume | `Space` |
| Move (mobile) | Swipe on the board, or use the on-screen D-pad |

---

## 🧠 Architecture Notes

- **Game loop**: `useGameLoop` runs a single `requestAnimationFrame` loop and only advances the snake when enough time has elapsed since the last tick (an accumulator pattern), which keeps movement smooth and frame-rate independent while still being tunable per difficulty.
- **Direction queueing**: player input is queued and only committed at the start of the next tick, which — combined with an opposite-direction check — makes the classic "double key press causes instant self-collision" bug impossible.
- **Rendering**: the board is drawn imperatively on `<canvas>` rather than as DOM nodes, avoiding React re-render overhead for something that changes many times per second.
- **Persistence**: all reads/writes to `localStorage` are wrapped in try/catch helpers (`utils/storage.js`) so the game never crashes in private browsing or storage-restricted environments.

---

## 🔮 Future Improvements

- [ ] Online multiplayer / shared global leaderboard (backend required)
- [ ] Additional themes (retro CRT, synthwave, monochrome)
- [ ] Power-ups (speed boost, slow-motion, shrink)
- [ ] Obstacles / wrap-around wall mode
- [ ] Achievements system
- [ ] Replay of last game (input history playback)
- [ ] PWA support for offline installation on mobile

---

## 📄 License

This project is open source and available for personal and portfolio use.
