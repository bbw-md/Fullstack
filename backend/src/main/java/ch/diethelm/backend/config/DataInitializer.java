package ch.diethelm.backend.config;

import ch.diethelm.backend.model.Todo;
import ch.diethelm.backend.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * DataInitializer – Beispieldaten beim Start der Anwendung laden
 * ───────────────────────────────────────────────────────────────
 *
 * CommandLineRunner ist ein Spring Boot Interface.
 * Die run()-Methode wird automatisch nach dem Start der Anwendung
 * ausgeführt – perfekt für Testdaten!
 *
 * @Component → Spring registriert diese Klasse als Bean
 * @Slf4j     → Lombok: erstellt automatisch einen Logger
 *              Verwendung: log.info("..."), log.error("...")
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final TodoRepository todoRepository;

    @Override
    public void run(String... args) {
        log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        log.info("  Lade Beispieldaten...");
        log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

        // Builder-Pattern: Todo.builder()... .build()
        // Vorteil: Klar lesbar, keine lange Parameterliste!
        todoRepository.save(Todo.builder()
                .title("Spring Boot verstehen")
                .description("REST-APIs, Dependency Injection und Spring-Konzepte erlernen")
                .completed(true)
                .build());

        todoRepository.save(Todo.builder()
                .title("React Grundlagen lernen")
                .description("Komponenten, Props, State und den Component Lifecycle verstehen")
                .completed(true)
                .build());

        todoRepository.save(Todo.builder()
                .title("JPA und Datenbanken erkunden")
                .description("Entities, Repositories und SQL-Abfragen mit Hibernate kennenlernen")
                .completed(false)
                .build());

        todoRepository.save(Todo.builder()
                .title("Fullstack-Projekt fertigstellen")
                .description("Frontend und Backend verbinden – dieses Projekt!")
                .completed(false)
                .build());

        todoRepository.save(Todo.builder()
                .title("API mit Postman testen")
                .description("Alle CRUD-Endpunkte mit Postman oder der H2-Console testen")
                .completed(false)
                .build());

        todoRepository.save(Todo.builder()
                .title("Custom Hook in React schreiben")
                .description("useTodos-Hook verstehen: useState, useEffect, useCallback")
                .completed(false)
                .build());

        log.info("✅ {} Beispiel-Aufgaben erfolgreich geladen!", todoRepository.count());
        log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        log.info("  H2-Konsole:  http://localhost:8080/h2-console");
        log.info("  REST-API:    http://localhost:8080/api/todos");
        log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }
}

