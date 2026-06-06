import { useState } from 'react'
import Apod from './components/Apod'
import Favourites from './components/Favourites'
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
          className={`tab-btn ${tab === 'favourites' ? 'active' : ''}`}
          onClick={() => setTab('favourites')}
        >
          ❤️ Meine Favoriten
        </button>
      </nav>

      {/* Inhalt */}
      <main className="app-main">
        {tab === 'apod' ? <Apod /> : <Favourites />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Daten bereitgestellt von der{' '}
          <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer">
            NASA Open APIs
          </a>{' '}
          · Developed with Spring Boot & React
        </p>
      </footer>
    </div>
  )
}

