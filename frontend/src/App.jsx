import { useState } from 'react'
import Apod from './components/Apod'
import Favourites from './components/Favourites'
import Gibs from './components/Gibs'
import Epic from './components/Epic'
import './App.css'

export default function App() {
  const [tab, setTab] = useState('apod')

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="nasa-logo">
            <span className="nasa-worm">NASA</span>
            <span className="nasa-divider">|</span>
            <span className="nasa-sub">Explorer</span>
          </div>
          <p className="header-tagline">
            Entdecke das Universum — powered by der offiziellen NASA API
          </p>
        </div>
        <div className="header-stars" aria-hidden="true">
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              className="star"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                '--size': `${1 + Math.random() * 2}px`,
              }}
            />
          ))}
        </div>
      </header>

      {/* Tab-Navigation */}
      <nav className="tab-nav">
        <button
          className={`tab-btn ${tab === 'apod' ? 'active' : ''}`}
          onClick={() => setTab('apod')}
        >
          🔭 Bild des Tages
        </button>
        <button
          className={`tab-btn ${tab === 'gibs' ? 'active' : ''}`}
          onClick={() => setTab('gibs')}
        >
          🛰️ Satellitenbilder
        </button>
        <button
          className={`tab-btn ${tab === 'favourites' ? 'active' : ''}`}
          onClick={() => setTab('favourites')}
        >
          ❤️ Meine Favoriten
        </button>
        <button
          className={`tab-btn ${tab === 'epic' ? 'active' : ''}`}
          onClick={() => setTab('epic')}
        >
          🌍 EPIC Erdbilder
        </button>
      </nav>

      {/* Inhalt */}
      <main className="app-main">
        {tab === 'apod' && <Apod />}
        {tab === 'gibs' && <Gibs />}
        {tab === 'favourites' && <Favourites />}
        {tab === 'epic' && <Epic />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Daten bereitgestellt von der{' '}
          <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer">
            NASA Open APIs
          </a>{' '}
          &amp;{' '}
          <a href="https://nasa-gibs.github.io/gibs-api-docs/" target="_blank" rel="noopener noreferrer">
            NASA GIBS
          </a>{' '}
          · Developed with Spring Boot &amp; React
        </p>
      </footer>
    </div>
  )
}

