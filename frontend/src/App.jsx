/**
 * App.jsx – Hauptkomponente
 * ─────────────────────────
 *
 * TODO: Passe den Titel und Untertitel auf dein Projekt an!
 *
 * Die App-Komponente ist die Wurzel des Komponentenbaums.
 * Sie orchestriert alle anderen Komponenten.
 *
 * KOMPONENTENBAUM:
 * App
 * ├── <header>   (Titel + Statistiken)
 * ├── <main>
 * │   ├── ErrorBanner  (Fehlermeldung)
 * │   ├── ItemForm     (Formular für neue Einträge)
 * │   └── ItemList     (Liste aller Einträge)
 * └── <footer>
 *
 * DATENFLUSS (Unidirektional – ein Grundprinzip von React!):
 *
 *   App (State + Funktionen via useItems-Hook)
 *    │
 *    ├──props──▶ ItemForm  (bekommt: onAdd)
 *    │
 *    └──props──▶ ItemList  (bekommt: items, onDelete, onUpdate)
 *
 * Daten fliessen immer von OBEN nach UNTEN (Props).
 * Ereignisse fliessen immer von UNTEN nach OBEN (Callbacks).
 */

import { useItems } from './hooks/useItems';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

function App() {

  /**
   * Custom Hook: Gibt alle State-Werte und CRUD-Funktionen zurück.
   * Durch Destructuring holen wir nur was wir brauchen.
   *
   * TODO: Hook umbenennen wenn du useItems umbenannt hast.
   */
  const {
    items,
    loading,
    error,
    addItem,
    updateItem,
    deleteItem,
  } = useItems();

  return (
    <div className="app">

      {/* ══════════════════ HEADER ══════════════════ */}
      <header className="app-header">
        <div className="app-header__content">
          {/* TODO: Titel und Emoji anpassen */}
          <h1 className="app-title">🚀 Mein Fullstack-Projekt</h1>
          <p className="app-subtitle">Spring Boot + React – BBW Lernprojekt</p>

          {/* Statistik */}
          <div className="stats">
            <div className="stat-card">
              <span className="stat-card__number">{items.length}</span>
              <span className="stat-card__label">Einträge</span>
            </div>
          </div>
        </div>
      </header>

      {/* ══════════════════ MAIN ══════════════════ */}
      <main className="app-main">

        {/* Fehlermeldung (wird nur angezeigt wenn error != null) */}
        {error && (
          <div className="error-banner" role="alert">
            ⚠️ {error}
          </div>
        )}

        {/* Formular zum Hinzufügen neuer Einträge */}
        {/* onAdd={addItem}: Wenn Formular abgeschickt → addItem aufrufen */}
        <ItemForm onAdd={addItem} />

        {/* Ladeindikator oder Liste */}
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Daten werden geladen...</p>
          </div>
        ) : (
          <ItemList
            items={items}
            onDelete={deleteItem}
            onUpdate={updateItem}
          />
        )}
      </main>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="app-footer">
        <p>
          🎓 <strong>BBW Lernprojekt</strong> &nbsp;|&nbsp;
          ☕ Spring Boot &nbsp;↔️&nbsp; ⚛️ React &nbsp;|&nbsp;
          🗄️ H2-Console:&nbsp;
          <a href="http://localhost:8080/h2-console" target="_blank" rel="noreferrer">
            localhost:8080/h2-console
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
