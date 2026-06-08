package ch.diethelm.backend.config;

import ch.diethelm.backend.service.ItemService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * GlobalExceptionHandler – Zentrale Fehlerbehandlung
 * ────────────────────────────────────────────────────
 *
 * @RestControllerAdvice → Gilt für alle @RestController-Klassen.
 *
 * Fängt Exceptions zentral ab und gibt strukturierte JSON-Fehler zurück,
 * anstatt einen unverständlichen 500-Fehler zu liefern.
 *
 * WICHTIG: Nur Exceptions abfangen, die wirklich behandelt werden sollen!
 * Ein zu breiter catch-all (Exception.class) kann legitime Framework-
 * Exceptions (z. B. 404-Routing) falsch behandeln.
 *
 * TODO: Falls du eine eigene Exception-Klasse verwendest,
 *       füge hier einen weiteren @ExceptionHandler hinzu.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * Behandelt "nicht gefunden"-Fehler → HTTP 404 Not Found
     *
     * Wird geworfen wenn z. B. ein Item mit der gesuchten ID nicht existiert.
     * Ohne diesen Handler würde Spring einen 500-Fehler zurückgeben!
     *
     * Rückgabe-JSON:
     * {
     *   "status":    404,
     *   "message":   "Eintrag mit ID 5 wurde nicht gefunden.",
     *   "timestamp": "2024-01-15T10:30:00"
     * }
     */
    @ExceptionHandler(ItemService.NotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(RuntimeException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                        "status",    404,
                        "message",   ex.getMessage(),
                        "timestamp", LocalDateTime.now().toString()
                ));
    }
}
