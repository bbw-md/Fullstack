package ch.diethelm.backend.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 1: MODEL (Entity / Datenmodell)
 * ═══════════════════════════════════════════════════════════════
 *
 * Die Todo-Klasse repräsentiert eine Aufgabe.
 * Mit @Entity wird sie automatisch als Datenbanktabelle gespeichert.
 *
 * ┌─────────────────────────────────────────────────────────┐
 * │  Java-Klasse  →  JPA/Hibernate  →  Datenbanktabelle    │
 * │  Todo.java    →  @Entity        →  todos (Tabelle)      │
 * │  Long id      →  @Id            →  id (Primärschlüssel) │
 * │  String title →  @Column        →  title (Spalte)       │
 * └─────────────────────────────────────────────────────────┘
 *
 * LOMBOK-Annotationen (reduzieren Boilerplate-Code):
 * @Data           → Generiert: Getter, Setter, equals(), hashCode(), toString()
 * @NoArgsConstructor → Generiert: leeren Konstruktor (JPA benötigt diesen!)
 * @AllArgsConstructor → Generiert: Konstruktor mit allen Feldern
 * @Builder        → Ermöglicht Builder-Pattern: Todo.builder().title("...").build()
 */
@Entity
@Table(name = "todos")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Todo {

    /**
     * Primärschlüssel – wird automatisch von der Datenbank vergeben (Auto-Increment).
     * @Id          → Diese Spalte ist der Primärschlüssel
     * @GeneratedValue → Wert wird automatisch generiert (1, 2, 3, ...)
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Titel der Aufgabe.
     * nullable = false → Pflichtfeld! Darf nicht leer sein.
     */
    @Column(nullable = false)
    private String title;

    /**
     * Optionale Beschreibung der Aufgabe.
     * length = 500 → Maximal 500 Zeichen erlaubt.
     */
    @Column(length = 500)
    private String description;

    /**
     * Status: wurde die Aufgabe erledigt?
     * false = offen, true = erledigt
     *
     * Boolean (Wrapper) statt boolean (Primitiv):
     * → Wrapper erlaubt null beim JSON-Deserialisieren (robuster!)
     * → Primitiver boolean würde bei null-Wert eine Exception werfen
     * → In JPA-Entities sind Wrapper-Typen generell bevorzugt
     */
    @Column(nullable = false)
    @Builder.Default
    private Boolean completed = false;

    /**
     * Erstellungsdatum – wird automatisch beim Speichern gesetzt.
     * updatable = false → Kann nachträglich NICHT mehr geändert werden.
     * @CreationTimestamp → Hibernate setzt diesen Wert automatisch.
     */
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}

