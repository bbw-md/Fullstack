/**
 * ═══════════════════════════════════════════════════════════════
 * useTodos.js – Custom React Hook
 * ═══════════════════════════════════════════════════════════════
 *
 * Ein Custom Hook ist eine JavaScript-Funktion, die:
 * 1. Mit "use" beginnt (Konvention!)
 * 2. Andere React-Hooks verwenden darf (useState, useEffect, ...)
 * 3. Zustandslogik aus Komponenten auslagert
 *
 * Warum Custom Hooks?
 * ✅ Trennung: Logik (Hook) von Darstellung (Komponente)
 * ✅ Wiederverwendbar in mehreren Komponenten
 * ✅ Einfacher zu testen
 * ✅ Komponenten werden übersichtlicher
 *
 * Verwendete React-Hooks:
 * - useState    → Lokalen Zustand verwalten
 * - useEffect   → Seiteneffekte (API-Aufrufe, Subscriptions)
 * - useCallback → Funktion nur neu erstellen wenn nötig (Performance)
 */

import { useState, useEffect, useCallback } from 'react';
import * as todoApi from '../api/todoApi';

/**
 * useTodos – Verwaltet alle Todo-Daten und -Operationen.
 *
 * @returns {Object} State-Werte und Funktionen für die Todo-Verwaltung
 */
export function useTodos() {

  // ─────────────────────────────────────────────────────────
  // State-Variablen (useState)
  // useState(initialWert) gibt zurück: [aktueller Wert, Setter-Funktion]
  // ─────────────────────────────────────────────────────────

  const [todos, setTodos]     = useState([]);    // Alle Todos aus der DB
  const [loading, setLoading] = useState(false); // true = Daten werden geladen
  const [error, setError]     = useState(null);  // Fehlermeldung oder null

  // ─────────────────────────────────────────────────────────
  // Todos laden (useCallback für Stabilität)
  //
  // useCallback(fn, [deps]):
  //   fn   = die Funktion
  //   deps = Abhängigkeiten – wird neu erstellt, wenn sich deps ändern
  //   []   = leeres Array → wird NIE neu erstellt
  // ─────────────────────────────────────────────────────────

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoApi.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError('Fehler beim Laden der Aufgaben. Ist das Backend gestartet?');
      console.error('loadTodos Fehler:', err);
    } finally {
      // finally wird IMMER ausgeführt – auch bei Fehler!
      setLoading(false);
    }
  }, []); // Leere Deps → Funktion wird nur einmal erstellt

  // ─────────────────────────────────────────────────────────
  // useEffect – Todos beim ersten Rendern laden
  //
  // useEffect(fn, [deps]):
  //   fn   = wird ausgeführt wenn deps sich ändern
  //   []   = leeres Array → nur beim ersten Rendern (= componentDidMount)
  //
  // Vergleich mit Klassen-Komponenten:
  //   useEffect(() => {...}, []) ≈ componentDidMount()
  // ─────────────────────────────────────────────────────────

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // ─────────────────────────────────────────────────────────
  // CRUD-Funktionen
  // ─────────────────────────────────────────────────────────

  /**
   * Neue Aufgabe hinzufügen.
   * Nach dem Erstellen: neues Todo zum State hinzufügen (kein Re-Fetch nötig).
   */
  const addTodo = async (todoData) => {
    try {
      const newTodo = await todoApi.createTodo(todoData);
      // Spread-Operator: altes Array + neues Element
      // [...prev, newTodo] = [todo1, todo2, ..., neuesTodo]
      setTodos(prev => [...prev, newTodo]);
    } catch (err) {
      setError('Fehler beim Erstellen der Aufgabe.');
      console.error('addTodo Fehler:', err);
    }
  };

  /**
   * Erledigt-Status umschalten.
   * Nach dem Toggle: das geänderte Todo im State ersetzen.
   */
  const toggleTodo = async (id) => {
    try {
      const updated = await todoApi.toggleTodo(id);
      // Array.map(): Gibt neues Array zurück, bei passendem Todo → ersetzen
      setTodos(prev => prev.map(todo => todo.id === id ? updated : todo));
    } catch (err) {
      setError('Fehler beim Aktualisieren der Aufgabe.');
      console.error('toggleTodo Fehler:', err);
    }
  };

  /**
   * Aufgabe löschen.
   * Nach dem Löschen: Todo aus dem State entfernen.
   */
  const deleteTodo = async (id) => {
    try {
      await todoApi.deleteTodo(id);
      // Array.filter(): Gibt neues Array zurück – ohne das gelöschte Todo
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      setError('Fehler beim Löschen der Aufgabe.');
      console.error('deleteTodo Fehler:', err);
    }
  };

  /**
   * Aufgabe aktualisieren.
   * Nach dem Update: das geänderte Todo im State ersetzen.
   */
  const updateTodo = async (id, todoData) => {
    try {
      const updated = await todoApi.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo => todo.id === id ? updated : todo));
    } catch (err) {
      setError('Fehler beim Aktualisieren der Aufgabe.');
      console.error('updateTodo Fehler:', err);
    }
  };

  // ─────────────────────────────────────────────────────────
  // Berechnete Werte (Derived State)
  // Diese Werte werden bei jedem Render neu berechnet
  // ─────────────────────────────────────────────────────────
  const completedCount = todos.filter(t => t.completed).length;
  const openCount = todos.filter(t => !t.completed).length;

  // ─────────────────────────────────────────────────────────
  // Rückgabe: Alles was Komponenten brauchen
  // ─────────────────────────────────────────────────────────
  return {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    loadTodos,
    completedCount,
    openCount,
  };
}

