package ch.diethelm.backend.controller;

import ch.diethelm.backend.model.ApodDto;
import ch.diethelm.backend.service.NasaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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
}
