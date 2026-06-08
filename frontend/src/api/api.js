/**
 * ═══════════════════════════════════════════════════════════════
 * api.js – HTTP-Kommunikation mit dem Backend
 * ═══════════════════════════════════════════════════════════════
 *
 * TODO: Passe BASE_URL auf deinen Backend-Endpunkt an!
 *       Beispiele: '/api/produkte', '/api/rezepte', '/api/filme'
 *
 * Dieses Modul kapselt alle HTTP-Anfragen an die REST-API.
 * Vorteil: API-Logik ist zentral an einem Ort, nicht verstreut
 * über viele Komponenten.
 *
 * Verwendete Web-APIs:
 * - fetch()     → Eingebaute Browser-API für HTTP-Anfragen
 * - async/await → Moderner Weg für asynchronen Code (statt Callbacks)
 */

// Basis-URL – dank Vite-Proxy wird /api an http://localhost:8080/api weitergeleitet
// TODO: Pfad anpassen!
const BASE_URL = '/api/items';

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
 * Alle Einträge laden.
 * GET /api/items
 */
export async function getAll() {
  return request(BASE_URL);
}

/**
 * Einen einzelnen Eintrag laden.
 * GET /api/items/:id
 *
 * @param {number} id
 */
export async function getById(id) {
  return request(`${BASE_URL}/${id}`);
}

/**
 * Neuen Eintrag erstellen.
 * POST /api/items
 *
 * @param {Object} data - Die zu sendenden Daten (z. B. { name, description })
 */
export async function create(data) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(data), // JavaScript-Objekt → JSON-String
  });
}

/**
 * Eintrag vollständig aktualisieren.
 * PUT /api/items/:id
 *
 * @param {number} id
 * @param {Object} data - Die neuen Daten
 */
export async function update(id, data) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Eintrag löschen.
 * DELETE /api/items/:id
 *
 * @param {number} id
 */
export async function remove(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}

// TODO: Weitere API-Funktionen nach Bedarf hinzufügen!
// Beispiel für Suche:
// export async function search(keyword) {
//   return request(`${BASE_URL}/suche?q=${encodeURIComponent(keyword)}`);
// }

