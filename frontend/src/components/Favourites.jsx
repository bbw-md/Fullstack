import { useState, useEffect } from 'react'
import './Favourites.css'

export default function Favourites() {
  const [favourites, setFavourites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetch('/api/favourites')
      .then(res => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`)
        return res.json()
      })
      .then(data => { if (!cancelled) setFavourites(data) })
      .catch(e => { if (!cancelled) setError(e.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [reload])

  const remove = async (id) => {
    await fetch(`/api/favourites/${id}`, { method: 'DELETE' })
    setFavourites(prev => prev.filter(f => f.id !== id))
  }

  if (loading) return (
    <div className="fav-loading">
      <div className="spinner" />
      <p>Favoriten werden geladen…</p>
    </div>
  )

  if (error) return (
    <div className="fav-error">
      <span>⚠️</span>
      <p>{error}</p>
      <button onClick={() => setReload(r => r + 1)}>Erneut versuchen</button>
    </div>
  )

  if (favourites.length === 0) return (
    <div className="fav-empty">
      <span className="fav-empty-icon">🌌</span>
      <h3>Noch keine Favoriten gespeichert</h3>
      <p>Klicke bei einem APOD-Eintrag auf „🤍 Merken", um ihn hier zu speichern.</p>
    </div>
  )

  return (
    <div className="fav-grid">
      {favourites.map(fav => (
        <div key={fav.id} className="fav-card">
          <div className="fav-media">
            {fav.mediaType === 'video' ? (
              <div className="fav-video-placeholder">🎬</div>
            ) : (
              <img src={fav.url} alt={fav.title} loading="lazy" />
            )}
          </div>
          <div className="fav-body">
            <div className="fav-meta">
              <span className="apod-date-badge">{fav.apodDate}</span>
              {fav.copyright && (
                <span className="apod-copyright">© {fav.copyright.trim()}</span>
              )}
            </div>
            <h3 className="fav-title">{fav.title}</h3>
            <p className="fav-explanation">{fav.explanation}</p>
            <div className="fav-actions">
              {fav.hdurl && fav.mediaType !== 'video' && (
                <a
                  href={fav.hdurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  🖼 HD öffnen
                </a>
              )}
              <button
                className="btn-remove"
                onClick={() => remove(fav.id)}
                title="Aus Favoriten entfernen"
              >
                🗑 Entfernen
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}



