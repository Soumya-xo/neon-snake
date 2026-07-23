import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ThemeProvider wraps the whole app so any component can toggle dark/light */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
