/**
 * TodoForm.jsx – Formular zum Erstellen neuer Aufgaben
 * ─────────────────────────────────────────────────────
 *
 * Konzepte in dieser Komponente:
 *
 * 1. CONTROLLED COMPONENTS:
 *    Input-Werte werden im React-State gespeichert.
 *    React kontrolliert den Wert des Inputs – nicht der Browser.
 *    value={formData.title} + onChange={handleChange}
 *
 * 2. EVENT-HANDLER:
 *    Funktionen die auf Benutzeraktionen reagieren.
 *    e = Event-Objekt (enthält Infos über das Ereignis)
 *    e.target = das HTML-Element das das Event ausgelöst hat
 *
 * 3. PROPS:
 *    Daten die von der übergeordneten Komponente übergeben werden.
 *    { onAdd } = Destructuring der Props
 *
 * @param {{ onAdd: Function }} props
 */

import { useState } from 'react';
import './TodoForm.css';

function TodoForm({ onAdd }) {

  // Formularfelder als State-Objekt verwalten
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  /**
   * Generischer Change-Handler für alle Input-Felder.
   *
   * e.target.name  → Name des Input-Elements (entspricht dem State-Key)
   * e.target.value → Aktuell eingetippter Wert
   *
   * Spread-Operator (...prev): Alle bisherigen Felder behalten,
   * nur das geänderte Feld aktualisieren.
   */
  const handleChange = (e) => {
    const { name, value } = e.target; // Destructuring
    setFormData(prev => ({
      ...prev,       // { title: 'alt', description: 'alt' }
      [name]: value, // { title: 'neu' }  (computed property name)
    }));
    // Ergebnis: { title: 'neu', description: 'alt' }
  };

  /**
   * Formular abschicken.
   *
   * e.preventDefault() → Verhindert das Standard-Verhalten des Browsers
   * (= Seite neu laden). Bei React-Formularen IMMER notwendig!
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validierung: Titel darf nicht leer sein (nach trim = Leerzeichen entfernen)
    if (!formData.title.trim()) return;

    // Daten an die übergeordnete Komponente übergeben (Callback)
    onAdd(formData);

    // Formular zurücksetzen
    setFormData({ title: '', description: '' });
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2 className="todo-form__title">✏️ Neue Aufgabe</h2>

      {/* Titel-Feld */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Aufgabe <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className="form-input"
          value={formData.title}      /* Controlled: Wert aus State */
          onChange={handleChange}     /* Update State bei Eingabe */
          placeholder="Was muss erledigt werden?"
          maxLength={100}
          required
          autoComplete="off"
        />
      </div>

      {/* Beschreibungs-Feld */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Beschreibung <span className="optional">(optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          className="form-textarea"
          value={formData.description}
          onChange={handleChange}
          placeholder="Weitere Details zur Aufgabe..."
          rows={3}
          maxLength={500}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        ➕ Aufgabe hinzufügen
      </button>
    </form>
  );
}

export default TodoForm;

