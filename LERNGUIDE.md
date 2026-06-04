# 🎓 Lernanleitung – Fullstack Aufgabenverwaltung

> **Ziel:** Du verstehst, wie ein modernes Fullstack-Webprojekt aufgebaut ist  
> und kannst selbständig Änderungen vornehmen.

---

## 📋 Inhaltsverzeichnis

1. [Projekt starten](#1-projekt-starten)
2. [Phase 1 – Erkundung (Beobachten)](#2-phase-1--erkundung-beobachten)
3. [Phase 2 – Backend verstehen](#3-phase-2--backend-verstehen)
4. [Phase 3 – Frontend verstehen](#4-phase-3--frontend-verstehen)
5. [Phase 4 – Eigene Änderungen](#5-phase-4--eigene-änderungen)
6. [Aufgaben & Erweiterungen](#6-aufgaben--erweiterungen)
7. [Häufige Fehler](#7-häufige-fehler)

---

## 1. Projekt starten

Du brauchst **zwei Terminals** – eines für Backend, eines für Frontend.

### Terminal 1 – Backend
```bash
cd backend
./mvnw spring-boot:run
```
✅ Bereit wenn du siehst: `Started BackendApplication in X seconds`

### Terminal 2 – Frontend
```bash
cd frontend
npm install    # nur beim ersten Mal nötig
npm run dev
```
✅ Bereit wenn du siehst: `Local: http://localhost:5173/`

### Dann öffne im Browser:
| Was | URL |
|-----|-----|
| 🌐 Die App | http://localhost:5173 |
| 🔌 REST-API (JSON) | http://localhost:8080/api/todos |
| 🗄️ Datenbank-Konsole | http://localhost:8080/h2-console |

---

## 2. Phase 1 – Erkundung (Beobachten)

> **Bevor du Code liest – benutze die App!**  
> Verstehe zuerst WAS die App macht, dann WIE sie es macht.

### Schritt 1: Die App benutzen
Öffne http://localhost:5173 und:
- [ ] Füge 2–3 neue Aufgaben hinzu
- [ ] Markiere eine Aufgabe als erledigt (auf den Kreis klicken)
- [ ] Bearbeite eine Aufgabe (✏️-Button, erscheint beim Hover)
- [ ] Lösche eine Aufgabe (🗑️-Button)
- [ ] Wechsle zwischen den Tabs: Alle / Offen / Erledigt

### Schritt 2: Die API direkt anschauen
Öffne http://localhost:8080/api/todos im Browser.  
Du siehst die **rohen JSON-Daten** – das ist was das Backend zurückgibt:

```json
[
  {
    "id": 1,
    "title": "Spring Boot verstehen",
    "description": "REST-APIs, Dependency Injection...",
    "completed": true,
    "createdAt": "2026-06-04T10:00:00"
  },
  ...
]
```

> 💡 **Erkenntnis:** Das Frontend zeigt dieselben Daten – nur schön formatiert!

### Schritt 3: Die Datenbank anschauen
Öffne http://localhost:8080/h2-console und logge dich ein:
- JDBC URL: `jdbc:h2:mem:tododb`
- User: `sa`
- Password: *(leer lassen)*

Führe im SQL-Fenster aus:
```sql
SELECT * FROM TODOS;
```

Verändere eine Aufgabe in der App und führe den Befehl nochmal aus.  
**Was hat sich verändert?**

### Schritt 4: Den Datenfluss beobachten
Öffne den Browser-Entwicklertools (F12) → Tab **Network**:
- Lade die Seite neu → siehst du einen `GET /api/todos` Aufruf?
- Erstelle eine neue Aufgabe → siehst du `POST /api/todos`?
- Lösche eine Aufgabe → siehst du `DELETE /api/todos/X`?

> 💡 **Erkenntnis:** Jede Aktion im Frontend = ein HTTP-Request ans Backend!

---

## 3. Phase 2 – Backend verstehen

> Lies den Code in dieser Reihenfolge (von innen nach aussen):

### 3.1 Das Datenmodell lesen
📄 `backend/src/main/java/ch/diethelm/backend/model/Todo.java`

**Fragen zum Nachdenken:**
- Welche Felder hat eine Aufgabe?
- Was bewirkt `@Entity` und `@Table`?
- Was macht Lombok's `@Data`? (Tipp: Was würdest du ohne Lombok schreiben müssen?)
- Warum braucht JPA einen leeren Konstruktor (`@NoArgsConstructor`)?

**Mini-Aufgabe:** Schreibe in eigenen Worten auf, was diese Klasse macht.

---

### 3.2 Das Repository lesen
📄 `backend/src/main/java/ch/diethelm/backend/repository/TodoRepository.java`

**Fragen zum Nachdenken:**
- Wie viele Methoden hast du selbst geschrieben?
- Woher kommen `findAll()`, `save()`, `deleteById()` usw.?
- Was macht `findByCompleted(boolean completed)` – und warum schreibst du kein SQL?

**Teste in der H2-Konsole**, was diese Methode als SQL generiert:
```sql
SELECT * FROM TODOS WHERE COMPLETED = TRUE;
```

---

### 3.3 Den Service lesen
📄 `backend/src/main/java/ch/diethelm/backend/service/TodoService.java`

**Fragen zum Nachdenken:**
- Warum gibt es eine separate Service-Schicht? (Könnte der Controller nicht direkt das Repository aufrufen?)
- Was bedeutet `@Transactional`?
- Was passiert in `toggleTodo()`? Erkläre den `!`-Operator.
- Was ist ein `Optional<T>`? Was passiert bei `orElseThrow()`?

---

### 3.4 Den Controller lesen
📄 `backend/src/main/java/ch/diethelm/backend/controller/TodoController.java`

**Die HTTP-Methoden verstehen:**

| Methode | Bedeutung | Beispiel |
|---------|-----------|---------|
| `GET` | Daten lesen | Einkaufsliste ansehen |
| `POST` | Etwas erstellen | Neuen Artikel auf die Liste |
| `PUT` | Etwas ersetzen | Artikel komplett ändern |
| `PATCH` | Teilweise ändern | Nur den Status ändern |
| `DELETE` | Etwas löschen | Artikel von der Liste |

**Teste jeden Endpunkt mit dem Browser oder einem REST-Client:**

```
# Alle Todos (Browser-URL reicht)
GET http://localhost:8080/api/todos

# Nur offene Todos
GET http://localhost:8080/api/todos?completed=false

# Ein einzelnes Todo
GET http://localhost:8080/api/todos/1
```

**Für POST/PUT/DELETE** brauchst du ein Tool wie:
- [Postman](https://postman.com) (Desktop-App)
- [Thunder Client](https://thunderclient.com) (VS Code Extension)
- `curl` im Terminal:

```bash
# Neues Todo erstellen
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test-Aufgabe","description":"Erstellt mit curl"}'

# Status umschalten
curl -X PATCH http://localhost:8080/api/todos/1/toggle

# Todo löschen
curl -X DELETE http://localhost:8080/api/todos/1
```

---

## 4. Phase 3 – Frontend verstehen

> Lies den Code in dieser Reihenfolge:

### 4.1 Den API-Layer lesen
📄 `frontend/src/api/todoApi.js`

**Fragen zum Nachdenken:**
- Was ist `async` / `await`?
- Was macht `fetch()`?
- Warum gibt es eine `request()`-Hilfsfunktion? (Tipp: DRY-Prinzip)
- Was passiert wenn `response.ok` false ist?

---

### 4.2 Den Custom Hook lesen
📄 `frontend/src/hooks/useTodos.js`

**Die wichtigsten React-Hooks:**

```javascript
// useState: Lokaler Zustand
const [wert, setWert] = useState(anfangswert);
//     ↑              ↑
//     aktueller Wert  Funktion zum Ändern

// useEffect: Seiteneffekte
useEffect(() => {
  // wird ausgeführt wenn sich deps ändert
}, [deps]);  // [] = nur beim ersten Rendern

// useCallback: Funktion memoizen
const fn = useCallback(() => { ... }, [deps]);
```

**Zeichne den Ablauf auf:**
1. Komponente wird angezeigt → was passiert als erstes?
2. User erstellt eine Aufgabe → welche Funktionen werden aufgerufen?
3. Wie wird der State aktualisiert (ohne die Seite neu zu laden)?

---

### 4.3 Den Komponentenbaum lesen

Öffne diese Dateien und lese von oben nach unten:

```
App.jsx          ← Wurzel: orchestriert alles
  TodoForm.jsx   ← Formular: Controlled Components, onSubmit
  TodoList.jsx   ← Liste: .map() mit key, Filter-Tabs
    TodoItem.jsx ← Einzelelement: Conditional Rendering, Editing
```

**Schlüsselkonzepte in jeder Komponente:**

| Datei | Wichtigstes Konzept | Code-Zeile suchen |
|-------|--------------------|--------------------|
| `TodoForm.jsx` | Controlled Component | `value={formData.title}` |
| `TodoForm.jsx` | Event Handler | `e.preventDefault()` |
| `TodoList.jsx` | Listen-Rendering | `.map(todo => <TodoItem key=...)` |
| `TodoItem.jsx` | Conditional Rendering | `{isEditing ? ... : ...}` |
| `App.jsx` | Unidirektionaler Datenfluss | Props nach unten, Callbacks nach oben |

---

### 4.4 Den Datenfluss verstehen

Beantworte diese Frage schriftlich:

> **Was passiert Schritt für Schritt, wenn der User auf den ✓-Button klickt?**

```
1. User klickt auf den Checkbox-Button in TodoItem
2. ________________________________________
3. ________________________________________
4. ________________________________________
5. ________________________________________
6. React rendert die Komponente neu mit dem neuen State
```

*(Lösung am Ende dieser Anleitung)*

---

## 5. Phase 4 – Eigene Änderungen

> Jetzt bist du dran! Starte mit kleinen Änderungen.

### 🟢 Einfach (< 10 Minuten)

**Aufgabe 1: Farbe ändern**  
Ändere die Hauptfarbe der App in `frontend/src/App.css`:
```css
/* Suche diese Zeile und ändere den Hex-Wert */
--color-primary: #6366f1;  /* z.B. zu #e11d48 für Rot */
```

**Aufgabe 2: Beispieldaten anpassen**  
Ändere die Beispieldaten in `backend/src/main/java/ch/diethelm/backend/config/DataInitializer.java`  
auf deine eigenen Aufgaben. Starte das Backend neu.

**Aufgabe 3: Fehlermeldung anpassen**  
Ändere die Fehlermeldung in `TodoService.java`:
```java
// Suche diese Zeile und ändere den Text
super("Aufgabe mit ID " + id + " wurde nicht gefunden.");
```

---

### 🟡 Mittel (30–60 Minuten)

**Aufgabe 4: Neues Feld hinzufügen – Priorität**

Füge eine Priorität (LOW / MEDIUM / HIGH) hinzu:

**Schritt 1: Backend – Entity erweitern** (`Todo.java`)
```java
// Neues Feld hinzufügen:
private String priority = "MEDIUM"; // LOW, MEDIUM, HIGH
```

**Schritt 2: Backend neu starten**  
Hibernate erstellt die Tabelle automatisch neu (weil `ddl-auto: create-drop`).

**Schritt 3: Frontend – Formular erweitern** (`TodoForm.jsx`)
```jsx
// Neues Select-Feld hinzufügen:
<select name="priority" value={formData.priority} onChange={handleChange}>
  <option value="LOW">🟢 Niedrig</option>
  <option value="MEDIUM">🟡 Mittel</option>
  <option value="HIGH">🔴 Hoch</option>
</select>
```

**Schritt 4: Priorität in `TodoItem.jsx` anzeigen**

---

**Aufgabe 5: Suchfunktion hinzufügen**

Das Backend hat bereits eine Methode dafür!  
Schau in `TodoRepository.java`:
```java
List<Todo> findByTitleContainingIgnoreCase(String keyword);
```

**Schritt 1:** Neuen Endpunkt im Controller:
```java
@GetMapping("/search")
public ResponseEntity<List<Todo>> search(@RequestParam String q) {
    return ResponseEntity.ok(todoRepository.findByTitleContainingIgnoreCase(q));
}
```

**Schritt 2:** Suchfeld im Frontend hinzufügen.

---

### 🔴 Fortgeschritten (2–4 Stunden)

**Aufgabe 6: Fälligkeitsdatum**
- Feld `dueDate` (LocalDate) zur Entity hinzufügen
- Date-Picker im Frontend
- Aufgaben nach Datum sortieren

**Aufgabe 7: Kategorien**
- Neue Entity `Category` erstellen
- `@ManyToOne` Beziehung zwischen Todo und Category
- Filter nach Kategorie im Frontend

**Aufgabe 8: Unit Tests schreiben**
```java
@SpringBootTest
class TodoServiceTest {
    @Test
    void createTodo_shouldSetCompletedToFalse() {
        // Given
        Todo todo = Todo.builder().title("Test").build();
        // When
        Todo result = todoService.createTodo(todo);
        // Then
        assertFalse(result.isCompleted());
    }
}
```

---

## 6. Aufgaben & Erweiterungen

### Verständnisfragen (schriftlich beantworten)

1. Was ist der Unterschied zwischen **Frontend** und **Backend**?
2. Was ist eine **REST-API** und warum brauchen wir sie?
3. Was ist **JSON** und wozu wird es verwendet?
4. Erkläre den Unterschied: `GET` vs `POST` vs `DELETE`
5. Was ist **CORS** und warum ist es notwendig?
6. Was ist **JPA** und was ist **Hibernate**?
7. Was ist der Unterschied zwischen `@Service` und `@Controller`?
8. Was ist ein **Custom Hook** in React?
9. Was ist **State** in React und warum ist er wichtig?
10. Was ist der Unterschied zwischen **Props** und **State**?

---

### Checkliste: Was du verstehen solltest

#### Backend
- [ ] Ich verstehe die 4-Schichten-Architektur (Model → Repository → Service → Controller)
- [ ] Ich kann eine JPA-Entity mit Feldern erstellen
- [ ] Ich verstehe, wie Spring Data JPA SQL aus Methodennamen generiert
- [ ] Ich kann einen neuen REST-Endpunkt hinzufügen
- [ ] Ich verstehe HTTP-Methoden und Statuscodes
- [ ] Ich weiss, was CORS ist und warum es konfiguriert werden muss
- [ ] Ich kann die H2-Konsole für Datenbankabfragen nutzen

#### Frontend
- [ ] Ich verstehe den Komponentenbaum
- [ ] Ich kann `useState` für einfachen State verwenden
- [ ] Ich verstehe `useEffect` und wann es ausgeführt wird
- [ ] Ich kann ein Formular als Controlled Component implementieren
- [ ] Ich verstehe Listen-Rendering mit `.map()` und `key`
- [ ] Ich verstehe Conditional Rendering
- [ ] Ich kann Daten vom Backend abrufen (fetch / async/await)

---

## 7. Häufige Fehler

### ❌ "Failed to fetch" im Browser
**Ursache:** Das Backend läuft nicht.  
**Lösung:** Terminal 1 prüfen → `./mvnw spring-boot:run` ausführen.

---

### ❌ "Port 8080 already in use"
**Ursache:** Ein anderer Prozess belegt Port 8080.  
**Lösung:**
```bash
# Prozess auf Port 8080 finden und beenden
lsof -i :8080
kill -9 <PID>
```

---

### ❌ "Port 5173 already in use"
```bash
lsof -i :5173
kill -9 <PID>
```

---

### ❌ Daten sind nach Backend-Neustart weg
**Das ist normal!** H2 ist eine **In-Memory-Datenbank** – beim Neustart werden alle Daten gelöscht und die Beispieldaten neu geladen. Das ist ideal zum Lernen.  
Wenn du persistente Daten willst → PostgreSQL einbinden (Erweiterungsaufgabe).

---

### ❌ Änderungen im Backend sichtbar machen
Spring Boot DevTools startet automatisch neu wenn du Dateien speicherst.  
Falls nicht: Backend-Terminal stoppen (Ctrl+C) und neu starten.

---

### ❌ Änderungen im Frontend sichtbar machen
Vite HMR (Hot Module Replacement) aktualisiert den Browser automatisch beim Speichern. Falls der Browser sich nicht aktualisiert → F5 drücken.

---

## Lösung: Datenfluss beim Toggle-Klick

```
1. User klickt auf Checkbox-Button in TodoItem
2. onClick={() => onToggle(todo.id)} wird aufgerufen
3. onToggle ist toggleTodo() aus dem useTodos-Hook
4. toggleTodo() ruft todoApi.toggleTodo(id) auf
5. fetch() sendet PATCH /api/todos/1/toggle ans Backend
6. TodoController.toggleTodo() empfängt die Anfrage
7. TodoService.toggleTodo() lädt das Todo, kehrt completed um, speichert
8. Backend gibt das aktualisierte Todo als JSON zurück
9. useTodos aktualisiert den State: setTodos(prev => prev.map(...))
10. React erkennt die State-Änderung und rendert TodoItem neu
11. Die Checkbox zeigt jetzt ✓ (oder nicht)
```

---

*Lernprojekt erstellt für BBW | Spring Boot 4.x + React 19 | Viel Erfolg! 🚀*

