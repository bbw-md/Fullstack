/**
 * ═══════════════════════════════════════════════════════════════
 * todoApi.js – HTTP-Kommunikation mit dem Backend
 * ═══════════════════════════════════════════════════════════════
 *
 * Dieses Modul kapselt alle HTTP-Anfragen an die REST-API.
 * Vorteil: API-Logik ist zentral an einem Ort, nicht verstreut
 * über viele Komponenten.
 *
 * Verwendete Web-APIs:
 * - fetch()     → Eingebaute Browser-API für HTTP-Anfragen
 * - async/await → Moderner Weg für asynchronen Code (statt Callbacks)
 *
 * Async/Await erklärt:
 *   async function foo() { ... }  → Gibt immer ein Promise zurück
 *   await fetch(url)               → Wartet auf das Ergebnis (blockiert NICHT!)
 */

// Basis-URL – dank Vite-Proxy wird /api an http://localhost:8080/api weitergeleitet
const BASE_URL = '/api/todos';

// ─────────────────────────────────────────────────────────────
// Hilfsfunktion (DRY-Prinzip: Don't Repeat Yourself)
// ─────────────────────────────────────────────────────────────

/**
 * Führt eine HTTP-Anfrage aus und gibt die JSON-Antwort zurück.
 * Bei einem Fehler (4xx / 5xx) wird eine Exception geworfen.
 *
 * @param {string} url     - Die URL
 * @param {Object} options - fetch-Optionen (method, body, ...)
 * @returns {Promise<any>} - Die JSON-Antwort oder null (bei 204)
 */
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json', // Sagt dem Server: Ich sende JSON
    },
    ...options, // Spread-Operator: Alle übergebenen Optionen hinzufügen
  });

  // Fehlerbehandlung: HTTP-Statuscodes 4xx und 5xx
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP-Fehler: ${response.status}`);
  }

  // HTTP 204 No Content → kein Body vorhanden
  if (response.status === 204) {
    return null;
  }

  return response.json(); // JSON → JavaScript-Objekt
}

// ─────────────────────────────────────────────────────────────
// API-Funktionen (entsprechen den Backend-Endpunkten)
// ─────────────────────────────────────────────────────────────

/**
 * Alle Todos laden.
 * GET /api/todos
 */
export async function getAllTodos() {
  return request(BASE_URL);
}

/**
 * Ein einzelnes Todo laden.
 * GET /api/todos/:id
 */
export async function getTodoById(id) {
  return request(`${BASE_URL}/${id}`);
}

/**
 * Neues Todo erstellen.
 * POST /api/todos
 *
 * @param {{ title: string, description: string }} todoData
 */
export async function createTodo(todoData) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(todoData), // JavaScript-Objekt → JSON-String
  });
}

/**
 * Todo vollständig aktualisieren.
 * PUT /api/todos/:id
 *
 * @param {number} id
 * @param {Object} todoData
 */
export async function updateTodo(id, todoData) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(todoData),
  });
}

/**
 * Erledigt-Status umschalten.
 * PATCH /api/todos/:id/toggle
 *
 * @param {number} id
 */
export async function toggleTodo(id) {
  return request(`${BASE_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
}

/**
 * Todo löschen.
 * DELETE /api/todos/:id
 *
 * @param {number} id
 */
export async function deleteTodo(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}

