/**
 * ═══════════════════════════════════════════════════════════════
 * useItems.js – Custom React Hook
 * ═══════════════════════════════════════════════════════════════
 *
 * TODO: Benenne diesen Hook nach deiner Datenart um!
 *       Beispiele: useProdukte, useRezepte, useFilme, ...
 *
 * Ein Custom Hook ist eine JavaScript-Funktion, die:
 * 1. Mit "use" beginnt (Konvention!)
 * 2. Andere React-Hooks verwenden darf (useState, useEffect, ...)
 * 3. Zustandslogik aus Komponenten auslagert
 *
 * Warum Custom Hooks?
 *  Trennung: Logik (Hook) von Darstellung (Komponente)
 *  Wiederverwendbar in mehreren Komponenten
 *  Einfacher zu testen
 *  Komponenten werden übersichtlicher
 *
 * Verwendete React-Hooks:
 * - useState    → Lokalen Zustand verwalten
 * - useEffect   → Seiteneffekte (API-Aufrufe)
 * - useCallback → Funktion nur neu erstellen wenn nötig (Performance)
 */

import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/api';

/**
 * useItems – Verwaltet alle Einträge und CRUD-Operationen.
 *
 * @returns {Object} State-Werte und Funktionen
 */
export function useItems() {

  // ─────────────────────────────────────────────────────────
  // State-Variablen (useState)
  // useState(initialWert) gibt zurück: [aktueller Wert, Setter-Funktion]
  // ─────────────────────────────────────────────────────────

  const [items, setItems]     = useState([]);    // Alle Einträge aus der DB
  const [loading, setLoading] = useState(false); // true = Daten werden geladen
  const [error, setError]     = useState(null);  // Fehlermeldung oder null

  // ─────────────────────────────────────────────────────────
  // Daten laden
  //
  // useCallback(fn, [deps]):
  //   []   = leeres Array → wird NIE neu erstellt
  // ─────────────────────────────────────────────────────────

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getAll();
      setItems(data);
    } catch (err) {
      setError('Fehler beim Laden der Daten. Ist das Backend gestartet?');
      console.error('loadItems Fehler:', err);
    } finally {
      // finally wird IMMER ausgeführt – auch bei Fehler!
      setLoading(false);
    }
  }, []); // Leere Deps → Funktion wird nur einmal erstellt

  // ─────────────────────────────────────────────────────────
  // useEffect – Daten beim ersten Rendern laden
  //
  // useEffect(fn, [deps]):
  //   []   = leeres Array → nur beim ersten Rendern (= componentDidMount)
  // ─────────────────────────────────────────────────────────

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // ─────────────────────────────────────────────────────────
  // CRUD-Funktionen
  // ─────────────────────────────────────────────────────────

  /**
   * Neuen Eintrag hinzufügen.
   * Nach dem Erstellen: neues Item zum State hinzufügen (kein Re-Fetch nötig).
   *
   * @param {Object} data - Die Daten des neuen Eintrags
   */
  const addItem = async (data) => {
    try {
      const newItem = await api.create(data);
      // Spread-Operator: altes Array + neues Element
      setItems(prev => [...prev, newItem]);
    } catch (err) {
      setError('Fehler beim Erstellen des Eintrags.');
      console.error('addItem Fehler:', err);
    }
  };

  /**
   * Eintrag aktualisieren.
   * Nach dem Update: das geänderte Item im State ersetzen.
   *
   * @param {number} id
   * @param {Object} data - Die neuen Daten
   */
  const updateItem = async (id, data) => {
    try {
      const updated = await api.update(id, data);
      // Array.map(): Gibt neues Array zurück, bei passendem Item → ersetzen
      setItems(prev => prev.map(item => item.id === id ? updated : item));
    } catch (err) {
      setError('Fehler beim Aktualisieren des Eintrags.');
      console.error('updateItem Fehler:', err);
    }
  };

  /**
   * Eintrag löschen.
   * Nach dem Löschen: Item aus dem State entfernen.
   *
   * @param {number} id
   */
  const deleteItem = async (id) => {
    try {
      await api.remove(id);
      // Array.filter(): Gibt neues Array zurück – ohne das gelöschte Item
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError('Fehler beim Löschen des Eintrags.');
      console.error('deleteItem Fehler:', err);
    }
  };

  // ─────────────────────────────────────────────────────────
  // Rückgabe: Alles was Komponenten brauchen
  // ─────────────────────────────────────────────────────────
  return {
    items,
    loading,
    error,
    addItem,
    updateItem,
    deleteItem,
    loadItems,
  };
}

