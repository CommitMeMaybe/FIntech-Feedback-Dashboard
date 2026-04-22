import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const STAGES = [
  { progress: 10, message: "Initializing..." },
  { progress: 20, message: "Loading components..." },
  { progress: 30, message: "Preparing environment..." },
  { progress: 100, message: "Ready!" },
]

function LoadingScreen({ onComplete }) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const runLoading = async () => {
      for (let i = 0; i < STAGES.length - 1; i++) {
        await new Promise((r) => setTimeout(r, 600))
        setStage(i + 1)
      }
      await new Promise((r) => setTimeout(r, 500))
      onComplete()
    }
    setTimeout(runLoading, 100)
  }, [onComplete])

  return (
    <div style={{
      position: "fixed",
      inset: "0",
      display: "flex",
      "flex-direction": "column",
      "align-items": "center",
      "justify-content": "center",
      background: "#863bff",
      gap: "32px",
    }}>
      <svg width="64" height="64" viewBox="0 0 64 64" style={{ animation: "pulse 1.5s ease-in-out infinite" }}>
        <rect width="64" height="64" rx="8" fill="#6b2fd6"/>
        <path d="M32 12L48 32L32 52L16 32Z" fill="white"/>
      </svg>
      <div style={{
        width: "200px",
        height: "4px",
        background: "rgba(255,255,255,0.3)",
        "border-radius": "2px",
        overflow: "hidden",
      }}>
        <div style={{
          width: `${STAGES[stage].progress}%`,
          height: "100%",
          background: "white",
          "border-radius": "2px",
          transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}/>
      </div>
      <p style={{
        color: "rgba(255,255,255,0.8)",
        "font-size": "14px",
        "font-family": "system-ui, -apple-system, sans-serif",
      }}>
        {STAGES[stage].message}
      </p>
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  )
}

function Root() {
  const [loading, setLoading] = useState(true)

  return loading ? (
    <LoadingScreen onComplete={() => setLoading(false)} />
  ) : (
    <App />
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)