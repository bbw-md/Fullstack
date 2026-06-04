/**
 * App.jsx – Hauptkomponente der Aufgabenverwaltung
 * ─────────────────────────────────────────────────
 *
 * Die App-Komponente ist die Wurzel des Komponentenbaums.
 * Sie orchestriert alle anderen Komponenten.
 *
 * KOMPONENTENBAUM:
 * App
 * ├── <header>   (Titel + Statistiken)
 * ├── <main>
 * │   ├── ErrorBanner  (Fehlermeldung)
 * │   ├── TodoForm     (Formular für neue Aufgaben)
 * │   └── TodoList     (Liste aller Aufgaben)
 * │       └── TodoItem (Einzelne Aufgabe)  [mehrfach]
 * └── <footer>
 *
 * DATENFLUSS (Unidirektional – ein Grundprinzip von React!):
 *
 *   App (State + Funktionen)
 *    │
 *    ├──props──▶ TodoForm  (bekommt: onAdd)
 *    │
 *    └──props──▶ TodoList  (bekommt: todos, onToggle, onDelete, onUpdate)
 *                  │
 *                  └──props──▶ TodoItem  (bekommt: todo, onToggle, onDelete, onUpdate)
 *
 * Daten fliessen immer von OBEN nach UNTEN (Props).
 * Ereignisse fliessen immer von UNTEN nach OBEN (Callbacks).
 */

import { useTodos } from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {

  /**
   * Custom Hook: Gibt alle State-Werte und CRUD-Funktionen zurück.
   * Durch Destructuring holen wir nur was wir brauchen.
   */
  const {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    completedCount,
    openCount,
  } = useTodos();

  return (
    <div className="app">

      {/* ══════════════════ HEADER ══════════════════ */}
      <header className="app-header">
        <div className="app-header__content">
          <h1 className="app-title">📝 Aufgabenverwaltung</h1>
          <p className="app-subtitle">Fullstack-Lernprojekt: Spring Boot + React</p>

          {/* Statistik-Karten */}
          <div className="stats">
            <div className="stat-card">
              <span className="stat-card__number">{todos.length}</span>
              <span className="stat-card__label">Gesamt</span>
            </div>
            <div className="stat-card stat-card--open">
              <span className="stat-card__number">{openCount}</span>
              <span className="stat-card__label">Offen</span>
            </div>
            <div className="stat-card stat-card--done">
              <span className="stat-card__number">{completedCount}</span>
              <span className="stat-card__label">Erledigt</span>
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

        {/* Formular zum Hinzufügen neuer Aufgaben */}
        {/* onAdd={addTodo}: Wenn Formular abgeschickt → addTodo aufrufen */}
        <TodoForm onAdd={addTodo} />

        {/* Ladeindikator oder Liste */}
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Aufgaben werden geladen...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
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
