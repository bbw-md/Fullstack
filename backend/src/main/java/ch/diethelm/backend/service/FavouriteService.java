package ch.diethelm.backend.service;

import ch.diethelm.backend.model.ApodDto;
import ch.diethelm.backend.model.Favourite;
import ch.diethelm.backend.repository.FavouriteRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FavouriteService {

    private static final Logger log = LoggerFactory.getLogger(FavouriteService.class);

    private final FavouriteRepository repo;
    private final NasaService nasaService;

    public FavouriteService(FavouriteRepository repo, NasaService nasaService) {
        this.repo = repo;
        this.nasaService = nasaService;
    }

    /** Alle gespeicherten Favoriten, neueste zuerst */
    public List<Favourite> findAll() {
        return repo.findAll()
                .stream()
                .sorted((a, b) -> b.getSavedAt().compareTo(a.getSavedAt()))
                .toList();
    }

    /**
     * APOD-Eintrag für {@code date} (yyyy-MM-dd) als Favorit speichern.
     * Falls das APOD schon in der DB ist, wird der vorhandene Eintrag zurückgegeben.
     */
    public Favourite save(String date) {
        if (date == null || date.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Datum darf nicht leer sein");
        }

        // Bereits vorhanden?
        return repo.findByApodDate(date).orElseGet(() -> {
            log.info("Favorit wird gespeichert für Datum: {}", date);
            ApodDto apod = nasaService.getApod(date);
            Favourite favourite = new Favourite(apod);
            return repo.save(favourite);
        });
    }

    /** Favorit anhand der DB-ID löschen */
    public void delete(Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "Favorit mit ID " + id + " nicht gefunden");
        }
        repo.deleteById(id);
        log.info("Favorit {} gelöscht", id);
    }

    /** Prüft ob ein APOD-Datum bereits als Favorit gespeichert ist */
    public boolean isFavourite(String date) {
        return repo.existsByApodDate(date);
    }
}

