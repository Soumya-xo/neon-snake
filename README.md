# 🐍 Neon Snake — Modern Snake Game

A modern reimagining of the classic Snake game built with **React**, **Vite**, **Tailwind CSS**, and the **HTML5 Canvas API**. Designed with a neon-inspired interface, smooth gameplay, responsive controls, particle effects, dynamic difficulty, and local persistence for scores and statistics.

## 🌐 Live Demo

🔗 **Play Now:** https://neon-snake-roan.vercel.app

📂 **GitHub Repository:** https://github.com/Soumya-xo/neon-snake

![Status](https://img.shields.io/badge/status-complete-39ff14?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

# 🚀 Highlights

- ⚡ Smooth Canvas API Rendering
- 🎨 Modern Neon UI with Glassmorphism
- 🌙 Dark & Light Theme Support
- 📱 Fully Responsive Design
- 🎮 Keyboard + Mobile Swipe Controls
- ✨ Particle Effects & Smooth Animations
- 🔊 Web Audio API Sound Effects
- 💾 Local Storage Persistence
- 🏆 Local Top 10 Leaderboard
- 🚀 Deployed on Vercel

---

# 💡 Why this Project?

Neon Snake is a modern recreation of the classic Snake game built using React and the HTML5 Canvas API. The project focuses on smooth gameplay, responsive UI, reusable React components, performance optimization, and browser APIs without relying on any external game engine.

---

# ✨ Features

## 🎮 Gameplay

- 20×20 grid-based gameplay
- Smooth movement powered by `requestAnimationFrame`
- Arrow Keys & WASD controls
- Direction queue preventing illegal 180° turns
- Wall collision detection
- Self collision detection
- Random food spawning
- Snake grows after eating food
- Dynamic score system
- High Score persistence
- Pause / Resume using **Space**
- Three Difficulty Levels
- Speed increases as score grows

---

## 🎨 UI & Visuals

- Neon-inspired interface
- Dark & Light Theme
- Glassmorphism cards
- Glowing snake and food
- Particle explosion effects
- Responsive layout
- Animated Start Screen
- Pause Overlay
- Game Over Modal
- Mobile swipe controls
- On-screen D-Pad

---

## 🔊 Audio

- Food collection sound
- Button click sound
- Game over sound
- Built using the Web Audio API
- No external audio files required
- Mute option with persistence

---

## 📊 Statistics

Everything is stored locally using **localStorage**.

- Highest Score
- Games Played
- Average Score
- Top 10 Leaderboard
- Difficulty-wise Scores

---

# 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS |
| Rendering | HTML5 Canvas API |
| Audio | Web Audio API |
| Storage | localStorage |
| Language | JavaScript (ES6+) |

---

# 📂 Project Structure

```text
neon-snake/
│
├── public/
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
└── README.md
```

---

# ⚙️ Installation

Clone the repository.

```bash
git clone https://github.com/Soumya-xo/neon-snake.git

cd neon-snake

npm install
```

---

# ▶️ Running Locally

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

# 📦 Build

```bash
npm run build
```

---

# 👀 Preview Production Build

```bash
npm run preview
```

---

# 🧹 Lint

```bash
npm run lint
```

---

# 🎮 Controls

| Action | Controls |
|---------|----------|
| Move | Arrow Keys / WASD |
| Pause / Resume | Space |
| Mobile | Swipe / D-Pad |

---

# 🧠 Architecture

### Game Loop

Uses a single `requestAnimationFrame` loop with a time accumulator to provide smooth and frame-rate-independent gameplay.

### Rendering

The game board is rendered using the HTML5 Canvas API instead of DOM elements, reducing unnecessary React re-renders and improving performance.

### State Management

React custom hooks manage game logic, keyboard controls, swipe gestures, audio, and theme management.

### Persistence

High scores, statistics, leaderboard, and user preferences are stored locally using `localStorage`.

---

# 📚 Key Learnings

This project helped strengthen my understanding of:

- HTML5 Canvas API
- React Custom Hooks
- requestAnimationFrame
- Browser Storage
- Performance Optimization
- Responsive UI Design
- Web Audio API
- Component-Based Architecture

---

# 🔮 Future Improvements

- Online Multiplayer
- Global Leaderboard
- Power-ups
- Obstacles
- Additional Themes
- Achievements System
- Replay Feature
- Progressive Web App (PWA)

---

# 🌍 Deployment

The application is deployed on **Vercel** with automatic deployments from GitHub.

**Live Demo:** https://neon-snake-roan.vercel.app

---

# 📄 License

This project is licensed under the **MIT License**.

Feel free to use it for learning, personal projects, and portfolio purposes.

---

# 👨‍💻 Author

**Soumya Nayak**

- GitHub: https://github.com/Soumya-xo

⭐ If you found this project useful, consider giving it a star!