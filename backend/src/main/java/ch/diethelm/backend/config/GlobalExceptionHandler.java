package ch.diethelm.backend.config;

import ch.diethelm.backend.service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * GlobalExceptionHandler – Zentrale Fehlerbehandlung
 * ────────────────────────────────────────────────────
 *
 * Fängt Exceptions zentral ab und gibt strukturierte JSON-Fehler zurück.
 *
 * WICHTIG: Nur Exceptions abfangen, die wirklich behandelt werden sollen!
 * Ein zu breiter catch-all (Exception.class) kann legitime Framework-
 * Exceptions (wie 404-Routing) falsch behandeln.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 404 Not Found – Todo wurde nicht gefunden.
     */
    @ExceptionHandler(TodoService.TodoNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(
            TodoService.TodoNotFoundException ex) {

        Map<String, Object> body = Map.of(
                "timestamp", LocalDateTime.now().toString(),
                "status", HttpStatus.NOT_FOUND.value(),
                "message", ex.getMessage()
        );

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    /**
     * 404 Not Found – URL/Ressource existiert nicht (z.B. falsche API-URL).
     *
     * NoResourceFoundException wird von Spring MVC geworfen wenn kein
     * passender Controller oder keine statische Ressource gefunden wird.
     * Ohne diesen Handler würde unser catch-all eine 500-Antwort zurückgeben!
     *
     * @throws NoResourceFoundException weiterwerfen → Spring gibt selbst 404 zurück
     */
    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<Void> handleNoResource(NoResourceFoundException ex)
            throws NoResourceFoundException {
        // Weitergeben damit Spring MVC den Standard-404 liefert
        throw ex;
    }

    /**
     * 500 Internal Server Error – Unerwarteter Fehler.
     *
     * Nur als letzter Ausweg – bekannte Exceptions immer explizit behandeln!
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneral(Exception ex) {

        Map<String, Object> body = Map.of(
                "timestamp", LocalDateTime.now().toString(),
                "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "message", "Ein unerwarteter Fehler ist aufgetreten."
        );

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }
}
