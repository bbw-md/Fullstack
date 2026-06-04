package ch.diethelm.backend.controller;

import ch.diethelm.backend.model.Todo;
import ch.diethelm.backend.service.TodoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 4: CONTROLLER (REST-API / Eintrittspunkt)
 * ═══════════════════════════════════════════════════════════════
 *
 * Der Controller empfängt HTTP-Anfragen und gibt HTTP-Antworten zurück.
 * Er delegiert die eigentliche Arbeit an den Service.
 *
 * REST-Endpunkte dieser Klasse:
 * ┌─────────┬──────────────────────────┬────────────────────────┐
 * │ Methode │ URL                      │ Bedeutung              │
 * ├─────────┼──────────────────────────┼────────────────────────┤
 * │ GET     │ /api/todos               │ Alle Todos abrufen     │
 * │ GET     │ /api/todos?completed=true│ Gefiltert abrufen      │
 * │ GET     │ /api/todos/{id}          │ Ein Todo abrufen       │
 * │ POST    │ /api/todos               │ Todo erstellen         │
 * │ PUT     │ /api/todos/{id}          │ Todo aktualisieren     │
 * │ PATCH   │ /api/todos/{id}/toggle   │ Status umschalten      │
 * │ DELETE  │ /api/todos/{id}          │ Todo löschen           │
 * └─────────┴──────────────────────────┴────────────────────────┘
 *
 * HTTP-Statuscodes:
 * 200 OK          → Erfolgreich (GET, PUT, PATCH)
 * 201 Created     → Ressource erfolgreich erstellt (POST)
 * 204 No Content  → Erfolgreich, aber kein Inhalt (DELETE)
 * 404 Not Found   → Ressource nicht gefunden
 *
 * @RestController → @Controller + @ResponseBody
 *                   Alle Rückgabewerte werden automatisch als JSON serialisiert
 * @RequestMapping → Basis-Pfad für alle Methoden dieser Klasse
 */
@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {

    private final TodoService todoService;

    /**
     * GET /api/todos
     * GET /api/todos?completed=true   (nur erledigte)
     * GET /api/todos?completed=false  (nur offene)
     *
     * @RequestParam(required = false) → Der Parameter ist optional.
     *   Wenn nicht angegeben → completed ist null → alle zurückgeben.
     *
     * ResponseEntity<T> → Ermöglicht volle Kontrolle über die HTTP-Antwort
     *   (Statuscode, Header, Body)
     */
    @GetMapping
    public ResponseEntity<List<Todo>> getAllTodos(
            @RequestParam(required = false) Boolean completed) {

        List<Todo> todos;
        if (completed != null) {
            todos = todoService.getTodosByStatus(completed); // Gefiltert
        } else {
            todos = todoService.getAllTodos(); // Alle
        }
        return ResponseEntity.ok(todos); // 200 OK
    }

    /**
     * GET /api/todos/{id}
     *
     * @PathVariable → Bindet den {id}-Platzhalter aus der URL an den Parameter.
     *   Beispiel: GET /api/todos/3 → id = 3
     */
    @GetMapping("/{id}")
    public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
        Todo todo = todoService.getTodoById(id);
        return ResponseEntity.ok(todo); // 200 OK
    }

    /**
     * POST /api/todos
     *
     * @RequestBody → Liest den HTTP-Request-Body und konvertiert ihn von JSON
     *               in ein Java-Objekt (Deserialisierung).
     *
     * Beispiel Request-Body:
     * {
     *   "title": "Aufgabe lernen",
     *   "description": "REST-APIs verstehen"
     * }
     */
    @PostMapping
    public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) {
        Todo created = todoService.createTodo(todo);
        return ResponseEntity.status(HttpStatus.CREATED).body(created); // 201 Created
    }

    /**
     * PUT /api/todos/{id}
     *
     * PUT = vollständige Aktualisierung (alle Felder werden überschrieben).
     * Unterschied zu PATCH: PATCH aktualisiert nur einzelne Felder.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(
            @PathVariable Long id,
            @RequestBody Todo todoDetails) {
        Todo updated = todoService.updateTodo(id, todoDetails);
        return ResponseEntity.ok(updated); // 200 OK
    }

    /**
     * PATCH /api/todos/{id}/toggle
     *
     * PATCH = Teilaktualisierung.
     * Hier: Nur den completed-Status umschalten.
     * Kein Request-Body nötig!
     */
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Todo> toggleTodo(@PathVariable Long id) {
        Todo toggled = todoService.toggleTodo(id);
        return ResponseEntity.ok(toggled); // 200 OK
    }

    /**
     * DELETE /api/todos/{id}
     *
     * Void = kein Rückgabewert.
     * HTTP 204 No Content = Standard-Antwort für erfolgreiche Löschungen.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }
}

