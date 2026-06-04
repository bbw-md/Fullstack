package ch.diethelm.backend.repository;

import ch.diethelm.backend.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * ═══════════════════════════════════════════════════════════════
 * SCHICHT 2: REPOSITORY (Datenbankzugriff)
 * ═══════════════════════════════════════════════════════════════
 *
 * Das Repository ist die Datenbankschicht.
 * Es stellt alle Methoden für den DB-Zugriff bereit.
 *
 * Durch das Erweitern von JpaRepository<Todo, Long> erhalten wir
 * automatisch folgende Methoden – OHNE eine einzige Zeile SQL!
 *
 *  findAll()           → SELECT * FROM todos
 *  findById(id)        → SELECT * FROM todos WHERE id = ?
 *  save(todo)          → INSERT INTO todos ... (neu) oder UPDATE ... (bestehend)
 *  deleteById(id)      → DELETE FROM todos WHERE id = ?
 *  count()             → SELECT COUNT(*) FROM todos
 *  existsById(id)      → SELECT COUNT(*) > 0 FROM todos WHERE id = ?
 *
 * Generics: JpaRepository<Todo, Long>
 *   Todo → welche Entity verwaltet wird
 *   Long → Datentyp des Primärschlüssels
 */
@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {

    /**
     * Spring Data JPA generiert automatisch SQL aus dem Methodennamen!
     *
     * findByCompleted(true)
     *   → SELECT * FROM todos WHERE completed = true
     *
     * Namenskonvention: findBy + Feldname + Bedingung
     */
    List<Todo> findByCompleted(boolean completed);

    /**
     * findByTitleContainingIgnoreCase("spring")
     *   → SELECT * FROM todos WHERE LOWER(title) LIKE '%spring%'
     *
     * Containing = enthält den Suchbegriff (LIKE '%...%')
     * IgnoreCase = Gross-/Kleinschreibung ignorieren
     */
    List<Todo> findByTitleContainingIgnoreCase(String keyword);
}

