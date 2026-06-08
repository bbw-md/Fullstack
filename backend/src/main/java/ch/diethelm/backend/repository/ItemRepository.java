package ch.diethelm.backend.repository;

import ch.diethelm.backend.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 2: REPOSITORY (Datenbankzugriff)
 * ═══════════════════════════════════════════════════════════════
 *
 * TODO: Passe den Typ von Item auf deine Entity an.
 *       Beispiel: JpaRepository<Produkt, Long>
 *
 * Das Repository ist die Datenbankschicht.
 * Durch das Erweitern von JpaRepository<Item, Long> erhalten wir
 * automatisch folgende Methoden – OHNE eine einzige Zeile SQL!
 *
 *  findAll()         → SELECT * FROM items
 *  findById(id)      → SELECT * FROM items WHERE id = ?
 *  save(item)        → INSERT ... (neu) oder UPDATE ... (bestehend)
 *  deleteById(id)    → DELETE FROM items WHERE id = ?
 *  count()           → SELECT COUNT(*) FROM items
 *  existsById(id)    → SELECT COUNT(*) > 0 FROM items WHERE id = ?
 *
 * Generics: JpaRepository<Item, Long>
 *   Item → welche Entity verwaltet wird
 *   Long → Datentyp des Primärschlüssels
 */
@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {

    // ─────────────────────────────────────────────────────────
    // Eigene Abfragen: Spring Data JPA generiert automatisch SQL
    // aus dem Methodennamen!
    //
    // Namenskonvention: findBy + Feldname + Bedingung
    // ─────────────────────────────────────────────────────────

    /**
     * Sucht Items nach Name (Gross-/Kleinschreibung egal).
     *
     * findByNameContainingIgnoreCase("tisch")
     *   → SELECT * FROM items WHERE LOWER(name) LIKE '%tisch%'
     */
    List<Item> findByNameContainingIgnoreCase(String keyword);

    // TODO: Weitere eigene Abfragen hier hinzufügen:
    //
    // Beispiele:
    //   List<Item> findByKategorie(String kategorie);
    //   List<Item> findByPreisLessThan(double maxPreis);
    //   List<Item> findByAktivTrue();
}

