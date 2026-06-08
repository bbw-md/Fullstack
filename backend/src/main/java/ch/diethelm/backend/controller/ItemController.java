package ch.diethelm.backend.controller;

import ch.diethelm.backend.model.Item;
import ch.diethelm.backend.service.ItemService;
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
 * TODO: Passe den Pfad in @RequestMapping auf dein Projekt an!
 *       Beispiele: "/api/produkte", "/api/rezepte", "/api/filme"
 *
 * Der Controller empfängt HTTP-Anfragen und delegiert die
 * Verarbeitung an den Service.
 *
 * HTTP-Methoden und ihre Bedeutung (CRUD):
 * ┌────────┬──────────────┬──────────────────────────────┐
 * │ GET    │ Lesen        │ Daten abrufen                │
 * │ POST   │ Erstellen    │ Neuen Datensatz anlegen      │
 * │ PUT    │ Ersetzen     │ Datensatz vollständig ändern │
 * │ PATCH  │ Teiländerung │ Einzelne Felder ändern       │
 * │ DELETE │ Löschen      │ Datensatz entfernen          │
 * └────────┴──────────────┴──────────────────────────────┘
 *
 * @RestController      → Kombination aus @Controller + @ResponseBody
 *                        Alle Rückgaben werden automatisch als JSON serialisiert.
 * @RequestMapping      → Basis-URL für alle Endpunkte dieser Klasse
 * @RequiredArgsConstructor → Lombok: Konstruktor-Injection des Services
 */
@RestController
@RequestMapping("/api/items") // TODO: Pfad anpassen!
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;

    /**
     * GET /api/items
     *
     * Gibt alle Items zurück.
     * Kein Pfad-Parameter nötig – der Basis-Pfad /api/items reicht.
     *
     * @return 200 OK + Liste aller Items als JSON
     */
    @GetMapping
    public ResponseEntity<List<Item>> getAllItems() {
        List<Item> items = itemService.getAllItems();
        return ResponseEntity.ok(items); // 200 OK
    }

    /**
     * GET /api/items/{id}
     *
     * @PathVariable → Bindet den {id}-Platzhalter aus der URL an den Parameter.
     *   Beispiel: GET /api/items/3 → id = 3
     *
     * @return 200 OK + Item als JSON, oder 404 Not Found
     */
    @GetMapping("/{id}")
    public ResponseEntity<Item> getItemById(@PathVariable Long id) {
        Item item = itemService.getItemById(id);
        return ResponseEntity.ok(item); // 200 OK
    }

    /**
     * POST /api/items
     *
     * @RequestBody → Liest den HTTP-Request-Body und konvertiert ihn von JSON
     *               in ein Java-Objekt (Deserialisierung).
     *
     * Beispiel Request-Body:
     * {
     *   "name": "Mein Eintrag",
     *   "description": "Eine kurze Beschreibung"
     * }
     *
     * @return 201 Created + erstelltes Item als JSON
     */
    @PostMapping
    public ResponseEntity<Item> createItem(@RequestBody Item item) {
        Item created = itemService.createItem(item);
        return ResponseEntity.status(HttpStatus.CREATED).body(created); // 201 Created
    }

    /**
     * PUT /api/items/{id}
     *
     * PUT = vollständige Aktualisierung (alle Felder werden überschrieben).
     * Unterschied zu PATCH: PATCH aktualisiert nur einzelne Felder.
     *
     * @return 200 OK + aktualisiertes Item als JSON
     */
    @PutMapping("/{id}")
    public ResponseEntity<Item> updateItem(
            @PathVariable Long id,
            @RequestBody Item itemDetails) {
        Item updated = itemService.updateItem(id, itemDetails);
        return ResponseEntity.ok(updated); // 200 OK
    }

    /**
     * DELETE /api/items/{id}
     *
     * Void = kein Rückgabewert.
     * HTTP 204 No Content = Standard-Antwort für erfolgreiche Löschungen.
     *
     * @return 204 No Content
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        itemService.deleteItem(id);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

    // TODO: Weitere Endpunkte nach Bedarf hinzufügen!
    //
    // Beispiele:
    //   @GetMapping("/suche")
    //   public ResponseEntity<List<Item>> search(@RequestParam String q) { ... }
    //
    //   @PatchMapping("/{id}/status")
    //   public ResponseEntity<Item> updateStatus(@PathVariable Long id) { ... }
}

