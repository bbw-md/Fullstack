package ch.diethelm.backend.controller;

import ch.diethelm.backend.model.ApodDto;
import ch.diethelm.backend.model.EpicPhotoDto;
import ch.diethelm.backend.service.NasaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/nasa")
public class NasaController {

    private final NasaService nasaService;

    public NasaController(NasaService nasaService) {
        this.nasaService = nasaService;
    }

    /**
     * GET /api/nasa/apod
     * GET /api/nasa/apod?date=2024-01-15
     */
    @GetMapping("/apod")
    public ResponseEntity<ApodDto> getApod(
            @RequestParam(required = false) String date) {
        ApodDto apod = nasaService.getApod(date);
        return ResponseEntity.ok(apod);
    }

    /**
     * GET /api/nasa/epic
     * GET /api/nasa/epic?date=2023-06-06
     * Gibt alle EPIC-Aufnahmen für das angegebene Datum zurück.
     * Ohne date-Parameter werden die neuesten verfügbaren Bilder geliefert.
     */
    @GetMapping("/epic")
    public ResponseEntity<List<EpicPhotoDto>> getEpicPhotos(
            @RequestParam(required = false) String date) {
        List<EpicPhotoDto> photos = nasaService.getEpicPhotos(date);
        return ResponseEntity.ok(photos);
    }
}
