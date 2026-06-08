import { useState } from 'react'
import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import './Gibs.css'

/* ──────────────────────────────────────────────
   GIBS WMTS-Basis (EPSG:3857 / Web Mercator)
   URL-Schema: {base}/{layer}/default/{date}/{matrixSet}/{z}/{y}/{x}.{format}
   z = TileMatrix · y = TileRow · x = TileCol
────────────────────────────────────────────── */
const GIBS_BASE = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best'

/** Kuratierte Auswahl populärer GIBS-Produkte */
const GIBS_LAYERS = [
  /* ── Echtfarben ── */
  {
    id: 'MODIS_Terra_CorrectedReflectance_TrueColor',
    name: 'MODIS Terra – Echtfarben',
    description:
      'Täglich aktualisierte Echtfarbenbilder vom MODIS-Sensor auf dem Terra-Satelliten. ' +
      'Ideal zur Beobachtung von Wolkenmustern, Waldbränden und Vegetationsveränderungen.',
    format: 'jpg',
    matrixSet: 'GoogleMapsCompatible_Level9',
    maxNativeZoom: 9,
    category: 'Echtfarben',
    startDate: '2002-07-03',
    emoji: '🌍',
  },
  {
    id: 'MODIS_Aqua_CorrectedReflectance_TrueColor',
    name: 'MODIS Aqua – Echtfarben',
    description:
      'Echtfarbenbilder vom MODIS-Sensor auf dem Aqua-Satelliten der NASA. ' +
      'Der Satellit überquert den Äquator täglich am Nachmittag.',
    format: 'jpg',
    matrixSet: 'GoogleMapsCompatible_Level9',
    maxNativeZoom: 9,
    category: 'Echtfarben',
    startDate: '2002-07-04',
    emoji: '🛰️',
  },
  {
    id: 'VIIRS_SNPP_CorrectedReflectance_TrueColor',
    name: 'VIIRS Suomi NPP – Echtfarben',
    description:
      'Hochauflösende Echtfarbenbilder vom VIIRS-Sensor auf dem Suomi NPP-Satelliten ' +
      'mit einer räumlichen Auflösung von 375 m.',
    format: 'jpg',
    matrixSet: 'GoogleMapsCompatible_Level9',
    maxNativeZoom: 9,
    category: 'Echtfarben',
    startDate: '2012-01-19',
    emoji: '🌐',
  },
  /* ── Falschfarben ── */
  {
    id: 'MODIS_Terra_CorrectedReflectance_Bands721',
    name: 'MODIS Terra – Falschfarben (7-2-1)',
    description:
      'Falschfarbendarstellung mit den Bändern 7, 2 und 1. ' +
      'Vegetation erscheint grün, Feuer und verbrannte Gebiete leuchten rot/orange, Schnee türkis.',
    format: 'jpg',
    matrixSet: 'GoogleMapsCompatible_Level9',
    maxNativeZoom: 9,
    category: 'Falschfarben',
    startDate: '2002-07-03',
    emoji: '🔴',
  },
  {
    id: 'MODIS_Terra_CorrectedReflectance_Bands367',
    name: 'MODIS Terra – Falschfarben (3-6-7)',
    description:
      'Falschfarbendarstellung mit den Bändern 3, 6 und 7. ' +
      'Besonders gut zur Unterscheidung von Vegetation und verbrannten Flächen geeignet.',
    format: 'jpg',
    matrixSet: 'GoogleMapsCompatible_Level9',
    maxNativeZoom: 9,
    category: 'Falschfarben',
    startDate: '2002-07-03',
    emoji: '🟢',
  },
  /* ── Temperatur ── */
  {
    id: 'MODIS_Terra_Land_Surface_Temp_Day',
    name: 'Landoberfläche – Temperatur (Tag)',
    description:
      'Tageszeitliche Oberflächentemperatur der Landmassen aus MODIS Terra. ' +
      'Heiße Regionen in warmen, kalte Regionen in kühlen Farben dargestellt.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level7',
    maxNativeZoom: 7,
    category: 'Temperatur',
    startDate: '2000-03-05',
    emoji: '🌡️',
  },
  {
    id: 'MODIS_Terra_Land_Surface_Temp_Night',
    name: 'Landoberfläche – Temperatur (Nacht)',
    description:
      'Nächtliche Oberflächentemperatur der Landmassen. ' +
      'Städte und Industriegebiete sind deutlich als Wärmequellen sichtbar.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level7',
    maxNativeZoom: 7,
    category: 'Temperatur',
    startDate: '2000-03-05',
    emoji: '🌙',
  },
  /* ── Eis & Schnee ── */
  {
    id: 'MODIS_Terra_Sea_Ice',
    name: 'Meereis',
    description:
      'Meereisbedeckung aus MODIS Terra-Daten. ' +
      'Besonders geeignet zur Verfolgung von Veränderungen in der Arktis und Antarktis.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level7',
    maxNativeZoom: 7,
    category: 'Eis & Schnee',
    startDate: '2000-03-05',
    emoji: '🧊',
  },
  {
    id: 'MODIS_Terra_Snow_Cover',
    name: 'Schneebedeckung',
    description:
      'Tägliche Schneebedeckung der Landoberfläche – wichtig für Wasserversorgung, ' +
      'Klimaforschung und Naturkatastrophen-Prävention.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level8',
    maxNativeZoom: 8,
    category: 'Eis & Schnee',
    startDate: '2000-03-05',
    emoji: '❄️',
  },
  /* ── Atmosphäre ── */
  {
    id: 'MODIS_Terra_Aerosol',
    name: 'Aerosol-Optische Tiefe',
    description:
      'Konzentration von Aerosolpartikeln in der Atmosphäre. ' +
      'Sichtbar macht dies Staub, Rauch, Smog und natürliche Aerosole.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level6',
    maxNativeZoom: 6,
    category: 'Atmosphäre',
    startDate: '2000-03-05',
    emoji: '💨',
  },
  /* ── Nacht ── */
  {
    id: 'VIIRS_SNPP_DayNightBand_ENCC',
    name: 'Nachtlichter (VIIRS DNB)',
    description:
      'Städtische Lichtquellen und menschliche Aktivität bei Nacht. ' +
      'Verdeutlicht die globale Verteilung von Siedlungen und Infrastruktur.',
    format: 'png',
    matrixSet: 'GoogleMapsCompatible_Level8',
    maxNativeZoom: 8,
    category: 'Nacht',
    startDate: '2012-01-19',
    emoji: '🌃',
  },
]

/** Alle verfügbaren Kategorien (in Reihenfolge des ersten Auftretens) */
const CATEGORIES = ['Alle', ...new Set(GIBS_LAYERS.map((l) => l.category))]

/** Gestern als ISO-String (GIBS meist mit 1 Tag Verzögerung verfügbar) */
const yesterday = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

/* ──────────────────────────────────────────────
   Kategorie-Badge-Farben
────────────────────────────────────────────── */
const CATEGORY_COLORS = {
  'Echtfarben':   { bg: 'rgba(88,166,255,0.12)',  border: 'rgba(88,166,255,0.5)',  text: '#58a6ff' },
  'Falschfarben': { bg: 'rgba(247,129,102,0.12)', border: 'rgba(247,129,102,0.5)', text: '#f78166' },
  'Temperatur':   { bg: 'rgba(255,180,0,0.12)',   border: 'rgba(255,180,0,0.5)',   text: '#ffb400' },
  'Eis & Schnee': { bg: 'rgba(120,210,255,0.12)', border: 'rgba(120,210,255,0.5)', text: '#78d2ff' },
  'Atmosph\u00e4re': { bg: 'rgba(180,120,255,0.12)', border: 'rgba(180,120,255,0.5)', text: '#b478ff' },
  'Nacht':        { bg: 'rgba(63,185,80,0.12)',   border: 'rgba(63,185,80,0.5)',   text: '#3fb950' },
}

function CategoryBadge({ category }) {
  const c = CATEGORY_COLORS[category] ?? {
    bg: 'rgba(88,166,255,0.12)', border: 'rgba(88,166,255,0.5)', text: '#58a6ff',
  }
  return (
    <span
      className="gibs-badge"
      style={{ '--badge-bg': c.bg, '--badge-border': c.border, '--badge-text': c.text }}
    >
      {category}
    </span>
  )
}

/* ──────────────────────────────────────────────
   Hauptkomponente
────────────────────────────────────────────── */
export default function Gibs() {
  const [selectedId, setSelectedId]       = useState(GIBS_LAYERS[0].id)
  const [date, setDate]                   = useState(yesterday())
  const [activeCategory, setActiveCategory] = useState('Alle')
  const [opacity, setOpacity]             = useState(0.9)

  const selectedLayer = GIBS_LAYERS.find((l) => l.id === selectedId) ?? GIBS_LAYERS[0]

  const filteredLayers =
    activeCategory === 'Alle'
      ? GIBS_LAYERS
      : GIBS_LAYERS.filter((l) => l.category === activeCategory)

  /** Kategorie wechseln; falls aktuelle Layer nicht in neuer Kategorie → ersten wählen */
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    const pool = cat === 'Alle' ? GIBS_LAYERS : GIBS_LAYERS.filter((l) => l.category === cat)
    if (!pool.find((l) => l.id === selectedId)) {
      setSelectedId(pool[0].id)
    }
  }

  /** WMTS REST-URL für Leaflet-TileLayer */
  const tileUrl = `${GIBS_BASE}/${selectedLayer.id}/default/${date}/${selectedLayer.matrixSet}/{z}/{y}/{x}.${selectedLayer.format}`

  return (
    <div className="gibs">
      {/* ── Kopfbereich ── */}
      <div className="gibs-intro">
        <div className="gibs-intro-text">
          <h2>🛰️ NASA GIBS – Satellitenbild-Browser</h2>
          <p>
            Über 1.000 Satelliten-Bildprodukte aus NASA's{' '}
            <em>Global Imagery Browse Services</em>. Täglich aktualisiert,
            global verfügbar – hier als interaktive Weltkarte.
          </p>
        </div>
        <a
          href="https://nasa-gibs.github.io/gibs-api-docs/"
          target="_blank"
          rel="noopener noreferrer"
          className="gibs-api-link"
        >
          📖 GIBS API-Docs
        </a>
      </div>

      {/* ── Steuerleiste ── */}
      <div className="gibs-controls-wrapper">
        {/* Kategorien */}
        <div className="gibs-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gibs-controls-row">
          {/* Produkt */}
          <div className="gibs-control-group">
            <label className="gibs-label">Produkt</label>
            <select
              className="gibs-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {filteredLayers.map((layer) => (
                <option key={layer.id} value={layer.id}>
                  {layer.emoji} {layer.name}
                </option>
              ))}
            </select>
          </div>

          {/* Datum */}
          <div className="gibs-control-group">
            <label className="gibs-label">Datum</label>
            <input
              type="date"
              value={date}
              max={yesterday()}
              min={selectedLayer.startDate}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Deckkraft */}
          <div className="gibs-control-group">
            <label className="gibs-label">Deckkraft: {Math.round(opacity * 100)} %</label>
            <input
              type="range"
              min="0.05"
              max="1"
              step="0.05"
              value={opacity}
              onChange={(e) => setOpacity(parseFloat(e.target.value))}
              className="gibs-slider"
            />
          </div>
        </div>
      </div>

      {/* ── Layer-Info-Karte ── */}
      <div className="gibs-layer-info">
        <span className="gibs-layer-emoji" aria-hidden="true">
          {selectedLayer.emoji}
        </span>
        <div className="gibs-layer-details">
          <div className="gibs-layer-title-row">
            <strong>{selectedLayer.name}</strong>
            <CategoryBadge category={selectedLayer.category} />
          </div>
          <p>{selectedLayer.description}</p>
          <span className="gibs-layer-meta">
            Verfügbar ab {selectedLayer.startDate} · Format: {selectedLayer.format.toUpperCase()} ·
            Max. Zoom: {selectedLayer.maxNativeZoom} · WMTS EPSG:3857
          </span>
        </div>
      </div>

      {/* ── Interaktive Karte ── */}
      <div className="gibs-map-container">
        <MapContainer
          center={[30, 15]}
          zoom={3}
          minZoom={2}
          maxZoom={10}
          maxBounds={[[-85.06, -180], [85.06, 180]]}
          maxBoundsViscosity={0.7}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom
        >
          {/* Dunkle Basiskarte (CartoDB Dark Matter) */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            subdomains="abcd"
            maxZoom={19}
            noWrap
          />

          {/* GIBS Satelliten-Overlay (key erzwingt Reload bei Layer/Datum-Wechsel) */}
          <TileLayer
            key={`${selectedLayer.id}__${date}`}
            url={tileUrl}
            attribution='Satellitenbilder: <a href="https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs" target="_blank">NASA GIBS</a>'
            maxNativeZoom={selectedLayer.maxNativeZoom}
            maxZoom={10}
            opacity={opacity}
            tileSize={256}
            noWrap
            bounds={[[-85, -180], [85, 180]]}
          />

          <ZoomControl position="bottomright" />
        </MapContainer>

        <div className="gibs-map-hint">
          🖱️ Scrollen zum Zoomen &nbsp;·&nbsp; Ziehen zum Verschieben
        </div>
      </div>

      {/* ── Protokoll-Informationen ── */}
      <div className="gibs-protocol-grid">
        {[
          {
            icon: '🌐',
            title: 'WMTS (OGC)',
            text: 'Web Map Tile Service – liefert vorgekachelte Satellitenbilder für schnelles Rendering.',
          },
          {
            icon: '🗺️',
            title: 'Projektion EPSG:3857',
            text: 'Web Mercator – Standard für Web-Karten (OpenStreetMap, Google Maps).',
          },
          {
            icon: '📅',
            title: 'Tagesaktuelle Daten',
            text: 'Die meisten Produkte werden innerhalb weniger Stunden nach der Satellitenaufnahme bereitgestellt.',
          },
          {
            icon: '🔍',
            title: 'REST-API',
            text: 'Kachelzugriff via REST-URLs – direkt in jede Kartenbibliothek (Leaflet, OpenLayers, QGIS) integrierbar.',
          },
        ].map(({ icon, title, text }) => (
          <div key={title} className="gibs-info-card">
            <span className="gibs-info-icon">{icon}</span>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>

      {/* ── Fusszeile ── */}
      <div className="gibs-footer">
        <p>
          Satellitenbilder bereitgestellt von{' '}
          <a href="https://earthdata.nasa.gov" target="_blank" rel="noopener noreferrer">
            NASA Earthdata
          </a>{' '}
          über{' '}
          <a
            href="https://nasa-gibs.github.io/gibs-api-docs/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Global Imagery Browse Services (GIBS)
          </a>{' '}
          · OGC WMTS · EPSG:3857 (Web Mercator)
        </p>
      </div>
    </div>
  )
}



