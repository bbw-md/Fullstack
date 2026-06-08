/**
 * ItemForm.jsx – Formular zum Erstellen neuer Einträge
 * ──────────────────────────────────────────────────────
 *
 * TODO: Passe die Felder auf deine Datenstruktur an!
 *       Füge weitere Input-Felder hinzu oder entferne nicht benötigte.
 *
 * Konzepte in dieser Komponente:
 *
 * 1. CONTROLLED COMPONENTS:
 *    Input-Werte werden im React-State gespeichert.
 *    React kontrolliert den Wert des Inputs – nicht der Browser.
 *    value={formData.name} + onChange={handleChange}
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
import './ItemForm.css';

function ItemForm({ onAdd }) {

  // Formularfelder als State-Objekt verwalten
  // TODO: Felder an deine Datenstruktur anpassen!
  const [formData, setFormData] = useState({
    name: '',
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
      ...prev,       // Alle bisherigen Werte übernehmen
      [name]: value, // Nur das geänderte Feld aktualisieren
    }));
  };

  /**
   * Formular abschicken.
   *
   * e.preventDefault() → Verhindert das Standard-Verhalten des Browsers
   * (= Seite neu laden). Bei React-Formularen IMMER notwendig!
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validierung: Name darf nicht leer sein
    if (!formData.name.trim()) return;

    // Daten an die übergeordnete Komponente übergeben (Callback)
    onAdd(formData);

    // Formular zurücksetzen
    setFormData({ name: '', description: '' });
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2 className="item-form__title">✏️ Neuer Eintrag</h2>

      {/* Name-Feld */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="form-input"
          value={formData.name}       /* Controlled: Wert aus State */
          onChange={handleChange}     /* Update State bei Eingabe */
          placeholder="Name eingeben..."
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
          placeholder="Weitere Angaben..."
          rows={3}
          maxLength={500}
        />
      </div>

      {/* TODO: Weitere Felder hier hinzufügen */}

      <button type="submit" className="btn btn-primary">
        ➕ Hinzufügen
      </button>
    </form>
  );
}

export default ItemForm;

