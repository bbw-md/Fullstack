package ch.diethelm.backend.service;

import ch.diethelm.backend.model.Item;
import ch.diethelm.backend.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 3: SERVICE (Geschäftslogik / Business Logic)
 * ═══════════════════════════════════════════════════════════════
 *
 * TODO: Passe die Klasse auf deine Entity an.
 *       Ersetze "Item" durch deinen Fachbegriff.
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
 * @Service              → Spring registriert diese Klasse als Bean (Singleton)
 * @Transactional        → Alle Methoden laufen in einer DB-Transaktion
 *                         Bei Fehler → automatisches Rollback!
 * @RequiredArgsConstructor → Lombok: Konstruktor für alle final-Felder
 *                            (= Dependency Injection über Konstruktor)
 */
@Service
@Transactional
@RequiredArgsConstructor
public class ItemService {

    // Dependency Injection: Spring injiziert automatisch das Repository.
    // "final" bedeutet: muss im Konstruktor gesetzt werden (sicherste Art der DI).
    private final ItemRepository itemRepository;

    // ─────────────────────────────────────────────────────────
    // READ-Operationen (Lesen)
    // ─────────────────────────────────────────────────────────

    /**
     * Gibt alle Items zurück.
     *
     * @Transactional(readOnly = true) → Optimierung: Hibernate weiß, dass
     * keine Schreiboperationen stattfinden → schnellere DB-Abfrage.
     */
    @Transactional(readOnly = true)
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    /**
     * Sucht ein Item nach ID.
     *
     * findById() gibt ein Optional<Item> zurück.
     * Optional ist ein Container, der entweder einen Wert enthält oder leer ist.
     * .orElseThrow() → Wirft eine Exception wenn kein Item gefunden wurde.
     */
    @Transactional(readOnly = true)
    public Item getItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new NotFoundException(id));
    }

    // ─────────────────────────────────────────────────────────
    // WRITE-Operationen (Schreiben)
    // ─────────────────────────────────────────────────────────

    /**
     * Erstellt ein neues Item.
     *
     * Geschäftsregel: Die ID darf nicht vom Client gesetzt werden –
     * sie wird von der Datenbank vergeben.
     *
     * TODO: Hier eigene Geschäftsregeln ergänzen!
     *       Beispiel: Validierung, Standardwerte setzen, ...
     */
    public Item createItem(Item item) {
        item.setId(null); // Sicherheit: ID darf nicht vom Client gesetzt werden
        // TODO: Weitere Vorbelegungen hier ergänzen
        return itemRepository.save(item);
    }

    /**
     * Aktualisiert ein bestehendes Item vollständig (PUT-Semantik).
     *
     * Vorgehen:
     * 1. Bestehendes Item laden (wirft Exception wenn nicht gefunden)
     * 2. Felder aktualisieren
     * 3. Gespeichertes Item zurückgeben
     *
     * TODO: Alle Felder deiner Entity hier aktualisieren!
     */
    public Item updateItem(Long id, Item itemDetails) {
        Item existing = getItemById(id);            // Schritt 1: Laden
        existing.setName(itemDetails.getName());           // Schritt 2: Aktualisieren
        existing.setDescription(itemDetails.getDescription());
        // TODO: Weitere Felder hier aktualisieren
        return itemRepository.save(existing);       // Schritt 3: Speichern
    }

    /**
     * Löscht ein Item.
     *
     * Wir laden das Item zuerst, um sicherzustellen, dass es existiert.
     * Wenn nicht → NotFoundException (404 statt stummes Ignorieren).
     */
    public void deleteItem(Long id) {
        Item item = getItemById(id); // Existenzprüfung
        itemRepository.delete(item);
    }

    // ─────────────────────────────────────────────────────────
    // Innere Exception-Klasse
    // ─────────────────────────────────────────────────────────

    /**
     * Eigene Exception-Klasse für "nicht gefunden".
     *
     * RuntimeException → Unchecked Exception (muss nicht deklariert werden).
     * Wird vom GlobalExceptionHandler in einen HTTP 404 umgewandelt.
     *
     * TODO: Passe die Fehlermeldung auf deine Entity an.
     */
    public static class NotFoundException extends RuntimeException {
        public NotFoundException(Long id) {
            super("Eintrag mit ID " + id + " wurde nicht gefunden.");
        }
    }
}

