/**
 * TodoItem.jsx – Eine einzelne Aufgabe
 * ─────────────────────────────────────
 *
 * Konzepte in dieser Komponente:
 *
 * 1. CONDITIONAL RENDERING:
 *    Verschiedene JSX-Elemente je nach Zustand anzeigen.
 *    {isEditing ? <EditMode /> : <ViewMode />}
 *
 * 2. IN-PLACE EDITING:
 *    Direkt im Element bearbeiten (ohne extra Seite).
 *    isEditing-State schaltet zwischen Anzeige und Bearbeitung um.
 *
 * 3. PROP TYPES / KOMPONENTENSCHNITTSTELLE:
 *    Durch JSDoc-Kommentare wird die Schnittstelle dokumentiert.
 *
 * @param {{ todo: Object, onToggle: Function, onDelete: Function, onUpdate: Function }} props
 */

import { useState } from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {

  // Lokaler State für den Bearbeitungsmodus
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description || '',
  });

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!editData.title.trim()) return;
    onUpdate(todo.id, { ...todo, ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Änderungen verwerfen → Original-Daten wiederherstellen
    setEditData({ title: todo.title, description: todo.description || '' });
    setIsEditing(false);
  };

  // Datum formatieren: ISO-String → deutsches Format
  const formattedDate = todo.createdAt
    ? new Date(todo.createdAt).toLocaleDateString('de-CH', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : '';

  return (
    /*
     * Template Literals im className:
     * `todo-item ${todo.completed ? 'completed' : ''}`
     * → "todo-item completed"  (wenn erledigt)
     * → "todo-item "           (wenn offen)
     */
    <div className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>

      {/* ── Checkbox (Toggle-Button) ── */}
      <button
        className={`todo-checkbox ${todo.completed ? 'todo-checkbox--checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        title={todo.completed ? 'Als offen markieren' : 'Als erledigt markieren'}
        aria-label={todo.completed ? 'Als offen markieren' : 'Als erledigt markieren'}
      >
        {todo.completed && '✓'}
      </button>

      {/* ── Inhalt (Anzeige- oder Bearbeitungsmodus) ── */}
      <div className="todo-content">

        {/* CONDITIONAL RENDERING mit ternärem Operator */}
        {isEditing ? (

          /* ── BEARBEITUNGSMODUS ── */
          <div className="todo-edit">
            <input
              type="text"
              name="title"
              value={editData.title}
              onChange={handleEditChange}
              className="todo-edit__input"
              autoFocus /* Automatisch fokussieren beim Öffnen */
              maxLength={100}
            />
            <textarea
              name="description"
              value={editData.description}
              onChange={handleEditChange}
              className="todo-edit__textarea"
              rows={2}
              placeholder="Beschreibung..."
              maxLength={500}
            />
            <div className="todo-edit__actions">
              <button onClick={handleSave} className="btn btn-success btn-sm">
                💾 Speichern
              </button>
              <button onClick={handleCancel} className="btn btn-ghost btn-sm">
                ✕ Abbrechen
              </button>
            </div>
          </div>

        ) : (

          /* ── ANZEIGEMODUS ── */
          <div className="todo-view">
            <span className="todo-view__title">{todo.title}</span>

            {/* Kurzschluss-Auswertung: description && <span>...</span>
                Wenn description leer → nichts rendern */}
            {todo.description && (
              <span className="todo-view__description">{todo.description}</span>
            )}

            <span className="todo-view__date">📅 {formattedDate}</span>
          </div>
        )}
      </div>

      {/* ── Aktionsbuttons (nur im Anzeigemodus) ── */}
      {!isEditing && (
        <div className="todo-actions">
          <button
            onClick={() => setIsEditing(true)}
            className="btn btn-ghost btn-sm"
            title="Bearbeiten"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="btn btn-danger btn-sm"
            title="Löschen"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoItem;

