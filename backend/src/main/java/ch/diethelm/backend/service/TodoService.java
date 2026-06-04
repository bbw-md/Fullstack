package ch.diethelm.backend.service;

import ch.diethelm.backend.model.Todo;
import ch.diethelm.backend.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 3: SERVICE (Geschäftslogik / Business Logic)
 * ═══════════════════════════════════════════════════════════════
 *
 * Der Service enthält die gesamte Geschäftslogik.
 * Er sitzt zwischen Controller (API) und Repository (DB).
 *
 * ┌────────────┐    ┌─────────┐    ┌────────────┐    ┌────┐
 * │ Controller │ →  │ Service │ →  │ Repository │ →  │ DB │
 * └────────────┘    └─────────┘    └────────────┘    └────┘
 *
 * Warum eine Service-Schicht?
 * ✅ Trennung von Verantwortlichkeiten (Separation of Concerns)
 * ✅ Geschäftsregeln zentral verwalten
 * ✅ Wiederverwendbar für verschiedene Controller
 * ✅ Einfacher zu testen (Unit Tests)
 *
 * @Service         → Spring registriert diese Klasse als Bean (Singleton)
 * @Transactional   → Alle Methoden laufen in einer DB-Transaktion
 *                    Bei Fehler → automatisches Rollback!
 * @RequiredArgsConstructor → Lombok: Konstruktor für alle final-Felder
 *                            (= Dependency Injection über Konstruktor)
 */
@Service
@Transactional
@RequiredArgsConstructor
public class TodoService {

    // Dependency Injection: Spring injiziert automatisch das Repository
    // "final" bedeutet: muss im Konstruktor gesetzt werden (sicherste Art der DI)
    private final TodoRepository todoRepository;

    // ─────────────────────────────────────────────────────────
    // READ-Operationen (Lesen)
    // ─────────────────────────────────────────────────────────

    /**
     * Gibt alle Todos zurück.
     *
     * @Transactional(readOnly = true) → Optimierung: Hibernate weiß, dass
     * keine Schreiboperationen stattfinden → schnellere DB-Abfrage.
     */
    @Transactional(readOnly = true)
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    /**
     * Sucht ein Todo nach ID.
     *
     * findById() gibt ein Optional<Todo> zurück.
     * Optional ist ein Container, der entweder einen Wert enthält oder leer ist.
     * .orElseThrow() → Wirft eine Exception wenn kein Todo gefunden wurde.
     */
    @Transactional(readOnly = true)
    public Todo getTodoById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));
    }

    /**
     * Gibt Todos nach Status (offen / erledigt) zurück.
     */
    @Transactional(readOnly = true)
    public List<Todo> getTodosByStatus(boolean completed) {
        return todoRepository.findByCompleted(completed);
    }

    // ─────────────────────────────────────────────────────────
    // WRITE-Operationen (Schreiben)
    // ─────────────────────────────────────────────────────────

    /**
     * Erstellt ein neues Todo.
     *
     * Geschäftsregel: Neue Todos sind immer "offen" (completed = false).
     * Der id-Wert wird ignoriert, da er von der DB generiert wird.
     */
    public Todo createTodo(Todo todo) {
        todo.setId(null);           // Sicherheit: ID darf nicht vom Client gesetzt werden
        todo.setCompleted(false);   // Neue Aufgaben sind immer offen (null nicht erlaubt)
        return todoRepository.save(todo);
    }

    /**
     * Aktualisiert ein bestehendes Todo vollständig (PUT-Semantik).
     *
     * Vorgehen:
     * 1. Bestehendes Todo laden (wirft Exception wenn nicht gefunden)
     * 2. Felder aktualisieren
     * 3. Gespeichertes Todo zurückgeben
     */
    public Todo updateTodo(Long id, Todo todoDetails) {
        Todo existingTodo = getTodoById(id);     // Schritt 1: Laden
        existingTodo.setTitle(todoDetails.getTitle());           // Schritt 2: Aktualisieren
        existingTodo.setDescription(todoDetails.getDescription());
        // null-sicher: Falls completed nicht mitgesendet wurde, alten Wert behalten
        if (todoDetails.getCompleted() != null) {
            existingTodo.setCompleted(todoDetails.getCompleted());
        }
        return todoRepository.save(existingTodo); // Schritt 3: Speichern
    }

    /**
     * Schaltet den Erledigt-Status um (Toggle).
     * true → false, false → true
     *
     * Der Ausrufezeichen-Operator ! kehrt den Boolean-Wert um.
     */
    public Todo toggleTodo(Long id) {
        Todo todo = getTodoById(id);
        // Boolean.TRUE.equals() ist null-sicher (kein NullPointerException)
        todo.setCompleted(!Boolean.TRUE.equals(todo.getCompleted()));
        return todoRepository.save(todo);
    }

    /**
     * Löscht ein Todo.
     *
     * Wir laden das Todo zuerst, um sicherzustellen, dass es existiert.
     * Wenn nicht → TodoNotFoundException (404 statt stummes Ignorieren).
     */
    public void deleteTodo(Long id) {
        Todo todo = getTodoById(id); // Existenzprüfung
        todoRepository.delete(todo);
    }

    // ─────────────────────────────────────────────────────────
    // Innere Exception-Klasse
    // ─────────────────────────────────────────────────────────

    /**
     * Eigene Exception-Klasse für "Todo nicht gefunden".
     *
     * RuntimeException → Unchecked Exception (muss nicht deklariert werden).
     * Wird vom GlobalExceptionHandler in einen HTTP 404 umgewandelt.
     */
    public static class TodoNotFoundException extends RuntimeException {
        public TodoNotFoundException(Long id) {
            super("Aufgabe mit ID " + id + " wurde nicht gefunden.");
        }
    }
}

