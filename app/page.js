'use client'

import { useState, useEffect, useRef } from 'react'
import IDCard from './components/IDCard'
import Terminal from './components/Terminal'
import './globals.css'

export default function Home() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const timeStr = now.toLocaleTimeString('en-US', { hour12: false })
      const dateStr = now.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      })
      setTime(`${dateStr}, ${timeStr}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="portfolio">
      <div className="top-bar">
        <div className="name-section">
          <div className="name">Samarpit Jain</div>
          <div className="subtitle">Software Developer</div>
        </div>
      </div>

      <div className="main-container">
        <div className="left-panel">
          <IDCard />
        </div>

        <div className="right-panel">
          <Terminal />
        </div>
      </div>

      <div className="bottom-footer">
        <span>samarpit@portfolio:~$</span>
        <span>{time}</span>
      </div>
    </div>
  )
}
