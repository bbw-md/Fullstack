/**
 * TodoList.jsx – Liste aller Aufgaben mit Filteroptionen
 * ────────────────────────────────────────────────────────
 *
 * Konzepte in dieser Komponente:
 *
 * 1. LISTEN-RENDERING mit .map():
 *    Jedes Array-Element wird in ein JSX-Element umgewandelt.
 *    WICHTIG: Das key-Attribut ist Pflicht bei Listen!
 *    → React nutzt den Key um Elemente effizient zu aktualisieren.
 *
 * 2. FILTER-ZUSTAND:
 *    Lokaler State für den aktiven Filter.
 *    Berechnete (abgeleitete) Werte: filteredTodos
 *
 * 3. KOMPONENTENHIERARCHIE:
 *    TodoList rendert mehrere TodoItem-Komponenten.
 *    Props werden nach unten "durchgereicht" (Prop Drilling).
 */

import { useState } from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

// Filter-Konfiguration als Konstante (ausserhalb der Komponente!)
// Vorteile: Wird nicht bei jedem Render neu erstellt, leicht erweiterbar.
const FILTERS = [
  { value: 'all',       label: '📋 Alle'     },
  { value: 'open',      label: '⏳ Offen'    },
  { value: 'completed', label: '✅ Erledigt' },
];

/**
 * @param {{ todos: Array, onToggle: Function, onDelete: Function, onUpdate: Function }} props
 */
function TodoList({ todos, onToggle, onDelete, onUpdate }) {

  const [activeFilter, setActiveFilter] = useState('all');

  // ABGELEITETER STATE (Derived State):
  // Wird nicht gespeichert, sondern bei jedem Render neu berechnet.
  // Das ist oft besser als einen separaten filteredTodos-State zu haben.
  const filteredTodos = todos.filter(todo => {
    if (activeFilter === 'open')      return !todo.completed;
    if (activeFilter === 'completed') return  todo.completed;
    return true; // 'all' → alle anzeigen
  });

  // Leere-Liste-Meldungen je nach Filter
  const emptyMessages = {
    all:       '📝 Noch keine Aufgaben vorhanden. Füge deine erste Aufgabe hinzu!',
    open:      '🎉 Super! Alle Aufgaben sind erledigt.',
    completed: '⏳ Noch keine Aufgaben erledigt. Leg los!',
  };

  return (
    <div className="todo-list">

      {/* ── Filter-Tabs ── */}
      <div className="filter-tabs" role="tablist">
        {/*
          .map() Erklärung:
          FILTERS.map(filter => <button key={...}>...)
          Für jeden Filter im Array → einen Button rendern.
          key={filter.value} ist PFLICHT (eindeutig und stabil!)
        */}
        {FILTERS.map(filter => (
          <button
            key={filter.value}
            role="tab"
            aria-selected={activeFilter === filter.value}
            className={`filter-tab ${activeFilter === filter.value ? 'filter-tab--active' : ''}`}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
            <span className="filter-tab__count">
              {filter.value === 'all'       && todos.length}
              {filter.value === 'open'      && todos.filter(t => !t.completed).length}
              {filter.value === 'completed' && todos.filter(t =>  t.completed).length}
            </span>
          </button>
        ))}
      </div>

      {/* ── Todo-Einträge oder Leer-Meldung ── */}
      {filteredTodos.length === 0 ? (

        /* LEERE LISTE: Conditional Rendering */
        <div className="empty-state">
          <p>{emptyMessages[activeFilter]}</p>
        </div>

      ) : (

        /* LISTE: .map() für jedes Todo ein TodoItem rendern */
        <div className="todo-list__items">
          {filteredTodos.map(todo => (
            /*
              key={todo.id} → WICHTIG!
              React verwendet den Key um DOM-Elemente zuzuordnen.
              Ohne Key → React re-rendert alles neu (langsam, Bugs möglich).
              Mit Key → React aktualisiert nur die geänderten Elemente.
            */
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;

