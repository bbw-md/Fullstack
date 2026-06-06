import { useState, useEffect, useCallback, useRef } from 'react'
import './Apod.css'

async function toggleFavourite(date, isFav, favId, setIsFav, setFavId) {
  if (isFav) {
    await fetch(`/api/favourites/${favId}`, { method: 'DELETE' })
    setIsFav(false)
    setFavId(null)
  } else {
    const res = await fetch('/api/favourites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    })
    if (res.ok) {
      const data = await res.json()
      setIsFav(true)
      setFavId(data.id)
    }
  }
}

const today = () => new Date().toISOString().split('T')[0]

const addDays = (dateStr, days) => {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

export default function Apod() {
  const [date, setDate] = useState(today())
  const [apod, setApod] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [isFav, setIsFav] = useState(false)
  const [favId, setFavId] = useState(null)

  // Ref auf den aktiven AbortController – verhindert Race Conditions und
  // doppelte Requests durch React 18 StrictMode
  const abortControllerRef = useRef(null)

  const fetchApod = useCallback(async (targetDate) => {
    // Laufende Anfrage abbrechen, bevor eine neue gestartet wird
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    const controller = new AbortController()
    abortControllerRef.current = controller

    setLoading(true)
    setError(null)
    setApod(null)
    try {
      const url = targetDate
        ? `/api/nasa/apod?date=${targetDate}`
        : '/api/nasa/apod'
      const res = await fetch(url, { signal: controller.signal })
      if (!res.ok) {
        // JSON-Fehlermeldung des Backends auslesen (enthält aussagekräftigere Texte)
        let errMsg = `Fehler ${res.status}: ${res.statusText}`
        try {
          const errData = await res.json()
          errMsg = errData.message || errMsg
        } catch {
          // JSON-Parsing fehlgeschlagen → Fallback auf Status-Text
        }
        throw new Error(errMsg)
      }
      const data = await res.json()
      // Nur State setzen, wenn dieser Request noch der aktive ist (Race-Condition-Schutz)
      if (!controller.signal.aborted) {
        setApod(data)
        // Favoriten-Status für das geladene Datum prüfen
        fetch(`/api/favourites/check?date=${data.date}`)
          .then(r => r.json())
          .then(({ isFavourite }) => {
            setIsFav(isFavourite)
            if (!isFavourite) setFavId(null)
          })
          .catch(() => {})
      }
    } catch (err) {
      // AbortError ignorieren – passiert beim kontrollierten Abbruch (StrictMode, Navigation)
      if (err.name !== 'AbortError' && !controller.signal.aborted) {
        setError(err.message)
      }
    } finally {
      // loading nur zurücksetzen, wenn dieser Controller noch der aktive ist.
      // Ohne diese Prüfung würde ein abgebrochener Request das loading=true
      // des nachfolgenden Requests (z. B. bei Navigation) überschreiben.
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    fetchApod(date)
    // Cleanup: laufende Anfrage abbrechen, wenn Komponente ausgehängt wird
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleDateSubmit = (e) => {
    e.preventDefault()
    fetchApod(date)
  }

  const navigate = (days) => {
    const newDate = addDays(date, days)
    if (newDate > today()) return
    setDate(newDate)
    fetchApod(newDate)
  }

  return (
    <div className="apod">
      {/* Datum-Navigation */}
      <div className="apod-controls">
        <button
          className="nav-btn"
          onClick={() => navigate(-1)}
          disabled={loading}
          title="Vorheriger Tag"
        >
          ← Zurück
        </button>

        <form onSubmit={handleDateSubmit} className="date-form">
          <input
            type="date"
            value={date}
            max={today()}
            min="1995-06-16"
            onChange={(e) => setDate(e.target.value)}
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            Laden
          </button>
        </form>

        <button
          className="nav-btn"
          onClick={() => navigate(1)}
          disabled={loading || date >= today()}
          title="Nächster Tag"
        >
          Weiter →
        </button>
      </div>

      {/* Inhalt */}
      {loading && (
        <div className="apod-loading">
          <div className="spinner" />
          <p>Bild wird geladen…</p>
        </div>
      )}

      {error && (
        <div className="apod-error">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => fetchApod(date)}>
            Erneut versuchen
          </button>
        </div>
      )}

      {apod && !loading && (
        <div className="apod-card">
          {/* Medien */}
          <div className="apod-media-wrapper">
            {apod.mediaType === 'video' ? (
              <div className="apod-video-wrapper">
                <iframe
                  src={apod.url}
                  title={apod.title}
                  allowFullScreen
                  className="apod-video"
                />
              </div>
            ) : (
              <div
                className={`apod-image-container ${fullscreen ? 'fullscreen' : ''}`}
                onClick={() => setFullscreen(!fullscreen)}
              >
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="apod-image"
                  loading="lazy"
                />
                <div className="apod-image-overlay">
                  <span>{fullscreen ? '✕ Schliessen' : '🔍 Vergrössern'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="apod-info">
            <div className="apod-meta">
              <span className="apod-date-badge">{apod.date}</span>
              {apod.copyright && (
                <span className="apod-copyright">© {apod.copyright.trim()}</span>
              )}
              <span className={`apod-type-badge ${apod.mediaType}`}>
                {apod.mediaType === 'video' ? '🎬 Video' : '📷 Bild'}
              </span>
            </div>
            <h2 className="apod-title">{apod.title}</h2>
            <p className="apod-explanation">{apod.explanation}</p>
            <div className="apod-actions">
              {apod.hdurl && apod.mediaType !== 'video' && (
                <a
                  href={apod.hdurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  🖼 HD-Bild öffnen
                </a>
              )}
              <button
                className={`btn-fav ${isFav ? 'active' : ''}`}
                onClick={() =>
                  toggleFavourite(apod.date, isFav, favId, setIsFav, setFavId)
                }
                title={isFav ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}
              >
                {isFav ? '❤️ Gespeichert' : '🤍 Merken'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Overlay */}
      {fullscreen && apod && (
        <div className="fullscreen-overlay" onClick={() => setFullscreen(false)}>
          <img src={apod.hdurl || apod.url} alt={apod.title} />
          <button className="close-btn">✕</button>
        </div>
      )}
    </div>
  )
}

