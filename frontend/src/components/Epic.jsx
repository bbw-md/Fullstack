import { useState, useEffect, useRef, useCallback } from 'react'
import './Epic.css'

/** Gestern als ISO-String (EPIC-Daten meist mit 1–2 Tagen Verzögerung) */
const yesterday = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

/** Uhrzeit aus "yyyy-MM-dd HH:mm:ss" extrahieren */
const timeOf = (dateStr) => (dateStr ? dateStr.substring(11, 16) + ' UTC' : '–')

/** Koordinaten formatieren */
const fmtCoord = (val, pos, neg) => {
  if (val == null) return '–'
  const dir = val >= 0 ? pos : neg
  return `${Math.abs(val).toFixed(2)}° ${dir}`
}

export default function Epic() {
  const [date, setDate]               = useState(yesterday())
  const [photos, setPhotos]           = useState([])
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState(null)
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [slideshow, setSlideshow]     = useState(false)

  const slideshowRef = useRef(null)
  const abortRef     = useRef(null)

  /* ── Fotos laden ── */
  const fetchPhotos = useCallback(async (targetDate) => {
    if (abortRef.current) abortRef.current.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl

    setLoading(true)
    setError(null)
    setPhotos([])
    setSlideshow(false)
    setLightboxIdx(null)

    try {
      const url = targetDate
        ? `/api/nasa/epic?date=${targetDate}`
        : '/api/nasa/epic'
      const res = await fetch(url, { signal: ctrl.signal })
      if (!res.ok) {
        let msg = `Fehler ${res.status}`
        try { const j = await res.json(); msg = j.message || msg } catch { /* ignore */ }
        setError(msg)
        return
      }
      const data = await res.json()
      if (!ctrl.signal.aborted) setPhotos(data)
    } catch (err) {
      if (err.name !== 'AbortError' && !ctrl.signal.aborted) setError(err.message)
    } finally {
      if (!ctrl.signal.aborted) setLoading(false)
    }
  }, [])

  /* Initial: neueste Aufnahmen laden */
  useEffect(() => {
    fetchPhotos(date)
    return () => { if (abortRef.current) abortRef.current.abort() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Slideshow-Logik ── */
  useEffect(() => {
    if (!slideshow || photos.length === 0) {
      clearInterval(slideshowRef.current)
      return
    }
    slideshowRef.current = setInterval(() => {
      setLightboxIdx(prev => {
        const next = (prev ?? 0) + 1
        if (next >= photos.length) { setSlideshow(false); return prev }
        return next
      })
    }, 1800)
    return () => clearInterval(slideshowRef.current)
  }, [slideshow, photos])

  /* ── Hilfsfunktionen – VOR dem Keyboard-useEffect deklarieren ── */
  const closeLightbox = useCallback(() => {
    setLightboxIdx(null)
    setSlideshow(false)
  }, [])

  const openLightbox = (idx) => {
    setLightboxIdx(idx)
    setSlideshow(false)
  }

  const toggleSlideshow = () => {
    if (!slideshow) { setLightboxIdx(0); setSlideshow(true) }
    else            { setSlideshow(false) }
  }

  /* ── Keyboard-Navigation im Lightbox ── */
  useEffect(() => {
    if (lightboxIdx === null) return
    const handler = (e) => {
      if (e.key === 'ArrowRight') setLightboxIdx(i => Math.min(i + 1, photos.length - 1))
      if (e.key === 'ArrowLeft')  setLightboxIdx(i => Math.max(i - 1, 0))
      if (e.key === 'Escape')     closeLightbox()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIdx, photos.length, closeLightbox])

  const currentPhoto = lightboxIdx !== null ? photos[lightboxIdx] : null

  return (
    <div className="epic">
      {/* ── Intro ── */}
      <div className="epic-intro">
        <div>
          <h2>🌍 EPIC – Die Erde aus dem All</h2>
          <p>
            Die <strong>Earth Polychromatic Imaging Camera (EPIC)</strong> sitzt auf dem
            DSCOVR-Satelliten, <strong>1,5 Millionen km</strong> von der Erde entfernt.
            Jeden Tag fotografiert sie die vollständige Erdscheibe – bis zu 22 Aufnahmen,
            die die Erdrotation sichtbar machen.
          </p>
        </div>
        <a
          href="https://epic.gsfc.nasa.gov"
          target="_blank"
          rel="noopener noreferrer"
          className="epic-api-link"
        >
          🔗 NASA EPIC Portal
        </a>
      </div>

      {/* ── Steuerleiste ── */}
      <div className="epic-controls">
        <div className="epic-control-group">
          <label className="epic-label">Datum</label>
          <input
            type="date"
            value={date}
            max={yesterday()}
            min="2015-06-13"
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="epic-controls-actions">
          <button
            className="btn-primary"
            onClick={() => fetchPhotos(date)}
            disabled={loading}
          >
            🔍 Laden
          </button>
          <button
            className="btn-latest"
            onClick={() => {
              const d = yesterday()
              setDate(d)
              fetchPhotos(d)
            }}
            disabled={loading}
          >
            ⚡ Neueste
          </button>
        </div>
      </div>

      {/* ── Ladezustand ── */}
      {loading && (
        <div className="epic-loading">
          <div className="spinner" />
          <p>Erdaufnahmen werden geladen…</p>
        </div>
      )}

      {error && (
        <div className="epic-error">
          <span>⚠️</span>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => fetchPhotos(date)}>
            Erneut versuchen
          </button>
        </div>
      )}

      {!loading && !error && photos.length === 0 && (
        <div className="epic-empty">
          <span className="epic-empty-icon">🌑</span>
          <h3>Keine Aufnahmen verfügbar</h3>
          <p>Für dieses Datum liegen keine EPIC-Bilder vor. Versuche ein anderes Datum.</p>
        </div>
      )}

      {/* ── Galerie ── */}
      {photos.length > 0 && !loading && (
        <>
          <div className="epic-gallery-header">
            <span className="epic-count-badge">📸 {photos.length} Aufnahmen</span>
            <button
              className={`btn-slideshow ${slideshow ? 'running' : ''}`}
              onClick={toggleSlideshow}
            >
              {slideshow ? '⏹ Slideshow stoppen' : '▶ Slideshow abspielen'}
            </button>
          </div>

          <div className="epic-grid">
            {photos.map((photo, idx) => (
              <div
                key={photo.identifier}
                className={`epic-thumb ${lightboxIdx === idx ? 'active' : ''}`}
                onClick={() => openLightbox(idx)}
                title={`Aufnahme ${idx + 1} – ${timeOf(photo.date)}`}
              >
                <img
                  src={photo.thumbUrl}
                  alt={`Erde ${photo.date}`}
                  loading="lazy"
                />
                <div className="epic-thumb-overlay">{timeOf(photo.date)}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── Infokacheln ── */}
      <div className="epic-info-grid">
        {[
          { icon: '🛰️', title: 'DSCOVR-Satellit', text: 'Am Lagrange-Punkt L1 stationiert – 1,5 Mio. km von der Erde entfernt, stets auf die sonnenzugewandte Seite ausgerichtet.' },
          { icon: '📷', title: 'Vollscheiben-Bild', text: '2048 × 2048 Pixel, 10 Schmalbandfilter (UV bis NIR) – einzigartige Perspektive auf die gesamte Erde.' },
          { icon: '🔄', title: 'Bis zu 22 Bilder/Tag', text: 'Alle ca. 65 Minuten eine Aufnahme – die Erdrotation wird in der Slideshow sichtbar.' },
          { icon: '📅', title: 'Seit Juni 2015', text: 'Das EPIC-Archiv reicht bis zum 13. Juni 2015 – über 10 Jahre Erde aus dem All.' },
        ].map(({ icon, title, text }) => (
          <div key={title} className="epic-info-card">
            <span className="epic-info-icon">{icon}</span>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {currentPhoto && (
        <div
          className="epic-lightbox"
          onClick={(e) => { if (e.target === e.currentTarget) closeLightbox() }}
        >
          <div className="epic-lightbox-inner">
            {/* Bild + Navigation */}
            <div className="epic-lightbox-img-wrap">
              <button
                className="lb-nav-btn prev"
                onClick={() => setLightboxIdx(i => Math.max(i - 1, 0))}
                disabled={lightboxIdx === 0}
              >◀</button>

              <img src={currentPhoto.imageUrl} alt={`Erde ${currentPhoto.date}`} />

              <button
                className="lb-nav-btn next"
                onClick={() => setLightboxIdx(i => Math.min(i + 1, photos.length - 1))}
                disabled={lightboxIdx === photos.length - 1}
              >▶</button>
            </div>

            {/* Info */}
            <div className="epic-lightbox-info">
              <div className="lb-info-group">
                <span className="lb-info-label">Aufnahme-Zeit</span>
                <span className="lb-info-value">{currentPhoto.date}</span>
              </div>
              <div className="lb-info-group">
                <span className="lb-info-label">Breitengrad</span>
                <span className="lb-info-value">{fmtCoord(currentPhoto.lat, 'N', 'S')}</span>
              </div>
              <div className="lb-info-group">
                <span className="lb-info-label">Längengrad</span>
                <span className="lb-info-value">{fmtCoord(currentPhoto.lon, 'O', 'W')}</span>
              </div>
              <div className="lb-info-group">
                <span className="lb-info-label">Kennung</span>
                <span className="lb-info-value" style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>
                  {currentPhoto.identifier}
                </span>
              </div>
              {currentPhoto.caption && (
                <p className="lb-info-caption">{currentPhoto.caption}</p>
              )}
            </div>

            {/* Aktionen */}
            <div className="epic-lightbox-actions">
              <button className="lb-close-btn" onClick={closeLightbox}>✕ Schliessen</button>
              <a
                href={currentPhoto.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lb-download-btn"
              >
                ⬇ Original PNG (2048 × 2048)
              </a>
              <span className="lb-counter">
                {lightboxIdx + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
