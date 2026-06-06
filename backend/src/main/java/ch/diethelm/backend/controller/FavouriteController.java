package ch.diethelm.backend.controller;

import ch.diethelm.backend.model.Favourite;
import ch.diethelm.backend.service.FavouriteService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favourites")
public class FavouriteController {

    private final FavouriteService favouriteService;

    public FavouriteController(FavouriteService favouriteService) {
        this.favouriteService = favouriteService;
    }

    /**
     * GET /api/favourites
     * Alle gespeicherten Favoriten abrufen (neueste zuerst).
     */
    @GetMapping
    public ResponseEntity<List<Favourite>> getAll() {
        return ResponseEntity.ok(favouriteService.findAll());
    }

    /**
     * POST /api/favourites
     * Body: { "date": "2024-01-15" }
     * APOD für das angegebene Datum als Favorit speichern.
     */
    @PostMapping
    public ResponseEntity<Favourite> create(@RequestBody Map<String, String> body) {
        String date = body.get("date");
        Favourite saved = favouriteService.save(date);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    /**
     * DELETE /api/favourites/{id}
     * Favorit anhand der DB-ID entfernen.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        favouriteService.delete(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * GET /api/favourites/check?date=2024-01-15
     * Prüft ob ein Datum bereits als Favorit gespeichert ist.
     */
    @GetMapping("/check")
    public ResponseEntity<Map<String, Boolean>> check(@RequestParam String date) {
        return ResponseEntity.ok(Map.of("isFavourite", favouriteService.isFavourite(date)));
    }
}

