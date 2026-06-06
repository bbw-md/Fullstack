package ch.diethelm.backend.config;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(HttpClientErrorException.class)
    public ResponseEntity<Map<String, String>> handleHttpClientError(HttpClientErrorException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_GATEWAY)
                .body(Map.of(
                        "error", "NASA API Fehler",
                        "message", "Die NASA API hat einen Fehler zurückgegeben: " + ex.getStatusCode(),
                        "detail", ex.getMessage() != null ? ex.getMessage().substring(0, Math.min(200, ex.getMessage().length())) : ""
                ));
    }

    @ExceptionHandler(HttpServerErrorException.class)
    public ResponseEntity<Map<String, String>> handleHttpServerError(HttpServerErrorException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_GATEWAY)
                .body(Map.of(
                        "error", "NASA API Server-Fehler",
                        "message", "Die NASA API ist momentan überlastet oder nicht erreichbar. Bitte in einigen Sekunden erneut versuchen.",
                        "detail", ex.getStatusCode().toString()
                ));
    }

    @ExceptionHandler(ResourceAccessException.class)
    public ResponseEntity<Map<String, String>> handleResourceAccessException(ResourceAccessException ex) {
        return ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                        "error", "Verbindungsfehler",
                        "message", "Die NASA API konnte nicht erreicht werden (Timeout). Bitte Internetverbindung prüfen und später erneut versuchen."
                ));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleGenericException(Exception ex) {
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                        "error", "Interner Fehler",
                        "message", ex.getMessage() != null ? ex.getMessage() : "Unbekannter Fehler"
                ));
    }
}

