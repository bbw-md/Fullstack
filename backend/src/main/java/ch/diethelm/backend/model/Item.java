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
 * TODO: Benenne diese Klasse nach deinem Fachbegriff um!
 *       Beispiele: Produkt, Rezept, Student, Buch, Film, ...
 *
 * Die Entity-Klasse repräsentiert einen Datensatz in der Datenbank.
 * Mit @Entity wird sie automatisch als Datenbanktabelle gespeichert.
 *
 * ┌─────────────────────────────────────────────────────────┐
 * │  Java-Klasse  →  JPA/Hibernate  →  Datenbanktabelle    │
 * │  Item.java    →  @Entity        →  items (Tabelle)      │
 * │  Long id      →  @Id            →  id (Primärschlüssel) │
 * │  String name  →  @Column        →  name (Spalte)        │
 * └─────────────────────────────────────────────────────────┘
 *
 * LOMBOK-Annotationen (reduzieren Boilerplate-Code):
 * @Data             → Generiert: Getter, Setter, equals(), hashCode(), toString()
 * @NoArgsConstructor → Generiert: leeren Konstruktor (JPA benötigt diesen!)
 * @AllArgsConstructor → Generiert: Konstruktor mit allen Feldern
 * @Builder          → Ermöglicht Builder-Pattern: Item.builder().name("...").build()
 */
@Entity
@Table(name = "items") // TODO: Tabellennamen anpassen (z. B. "produkte", "rezepte")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Item {

    /**
     * Primärschlüssel – wird automatisch von der Datenbank vergeben (Auto-Increment).
     * @Id          → Diese Spalte ist der Primärschlüssel
     * @GeneratedValue → Wert wird automatisch generiert (1, 2, 3, ...)
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Name / Bezeichnung des Eintrags.
     * nullable = false → Pflichtfeld! Darf nicht leer sein.
     *
     * TODO: Felder nach eigenem Bedarf anpassen oder erweitern!
     *       Beispiele: title, produktName, vorname, isbn, ...
     */
    @Column(nullable = false)
    private String name;

    /**
     * Optionale Beschreibung des Eintrags.
     * length = 500 → Maximal 500 Zeichen erlaubt.
     */
    @Column(length = 500)
    private String description;

    /**
     * Erstellungsdatum – wird automatisch beim Speichern gesetzt.
     * updatable = false → Kann nachträglich NICHT mehr geändert werden.
     * @CreationTimestamp → Hibernate setzt diesen Wert automatisch.
     */
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    // TODO: Weitere Felder hier hinzufügen:
    //
    // Beispiele:
    //   private int    preis;
    //   private double bewertung;
    //   private boolean aktiv;
    //   private String kategorie;
}

