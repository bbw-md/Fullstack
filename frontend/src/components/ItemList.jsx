/**
 * ItemList.jsx – Liste aller Einträge
 * ─────────────────────────────────────
 *
 * TODO: Passe die Darstellung auf deine Datenstruktur an!
 *       Zeige die Felder deiner Entity an.
 *
 * Konzepte in dieser Komponente:
 *
 * 1. LISTEN-RENDERING mit .map():
 *    Jedes Array-Element wird in ein JSX-Element umgewandelt.
 *    WICHTIG: Das key-Attribut ist Pflicht bei Listen!
 *    → React nutzt den Key um Elemente effizient zu aktualisieren.
 *
 * 2. CONDITIONAL RENDERING:
 *    Unterschiedliche Inhalte je nach Zustand anzeigen.
 *    {items.length === 0 ? <Leer /> : <Liste />}
 *
 * 3. KOMPONENTENHIERARCHIE:
 *    Daten fliessen von oben nach unten (Props).
 *    Ereignisse fliessen von unten nach oben (Callbacks).
 *
 * @param {{ items: Array, onDelete: Function, onUpdate: Function }} props
 */

import './ItemList.css';

function ItemList({ items, onDelete, onUpdate }) {

  // Leere-Liste-Meldung
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Noch keine Einträge vorhanden. Füge deinen ersten Eintrag hinzu!</p>
      </div>
    );
  }

  return (
    <div className="item-list">

      {/*
        .map() Erklärung:
        items.map(item => <div key={...}>...)
        Für jedes Element im Array → ein JSX-Element rendern.
        key={item.id} ist PFLICHT (eindeutig und stabil!)
      */}
      {items.map(item => (
        <div key={item.id} className="item-card">

          {/* ── Inhalt ── */}
          <div className="item-card__content">
            <h3 className="item-card__name">{item.name}</h3>

            {/* Kurzschluss-Auswertung: description && <p>...</p>
                Wenn description leer → nichts rendern */}
            {item.description && (
              <p className="item-card__description">{item.description}</p>
            )}

            {/* Datum formatieren: ISO-String → deutsches Format */}
            {item.createdAt && (
              <span className="item-card__date">
                📅 {new Date(item.createdAt).toLocaleDateString('de-CH', {
                  day: '2-digit', month: '2-digit', year: 'numeric'
                })}
              </span>
            )}

            {/* TODO: Weitere Felder deiner Entity hier anzeigen */}
          </div>

          {/* ── Aktionsbuttons ── */}
          <div className="item-card__actions">
            <button
              onClick={() => onDelete(item.id)}
              className="btn btn-danger btn-sm"
              title="Löschen"
            >
              🗑️ Löschen
            </button>

            {/* TODO: Bearbeitungsfunktion implementieren
                Beispiel:
                <button onClick={() => onUpdate(item.id, { ... })} className="btn btn-ghost btn-sm">
                  ✏️ Bearbeiten
                </button>
            */}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ItemList;

