package ch.diethelm.backend.service;

import ch.diethelm.backend.model.ApodDto;
import ch.diethelm.backend.model.EpicPhotoDto;
import ch.diethelm.backend.model.NasaEpicRawDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class NasaService {

    private static final Logger log = LoggerFactory.getLogger(NasaService.class);

    /** Maximale Anzahl Versuche bei temporären NASA-API-Fehlern (503, Timeout usw.) */
    private static final int MAX_RETRIES = 3;

    private final RestClient restClient;

    /**
     * In-Memory-Cache: Datum (yyyy-MM-dd) → APOD-Antwort.
     * Verhindert redundante NASA-API-Aufrufe für dasselbe Datum
     * (z. B. durch den React-18-StrictMode-Doppel-Fetch oder Navigation vor/zurück).
     */
    private final ConcurrentHashMap<String, ApodDto> cache = new ConcurrentHashMap<>();

    @Value("${nasa.api.key}")
    private String apiKey;

    @Value("${nasa.api.base-url}")
    private String baseUrl;

    public NasaService() {
        // Explizite Timeouts verhindern, dass Threads endlos blockieren
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(10_000); // 10 Sekunden Verbindungsaufbau
        factory.setReadTimeout(15_000);    // 15 Sekunden auf Antwort warten

        this.restClient = RestClient.builder()
                .requestFactory(factory)
                .build();
    }

    // -------------------------------------------------------------------------
    // APOD
    // -------------------------------------------------------------------------

    public ApodDto getApod(String date) {
        // Null/leer → heutiges Datum als Cache-Schlüssel verwenden
        String cacheKey = (date != null && !date.isBlank()) ? date : LocalDate.now().toString();

        // Cache-Treffer: NASA API nicht nochmals aufrufen
        ApodDto cached = cache.get(cacheKey);
        if (cached != null) {
            log.info("APOD aus Cache: {}", cacheKey);
            return cached;
        }

        UriComponentsBuilder builder = UriComponentsBuilder
                .fromUriString(baseUrl + "/planetary/apod")
                .queryParam("api_key", apiKey)
                .queryParam("thumbs", true);
        if (date != null && !date.isBlank()) {
            builder.queryParam("date", date);
        }
        String url = builder.toUriString();
        log.info("APOD: {}", url.replace(apiKey, "***"));

        // Retry-Logik: bei 503-Fehlern UND bei Verbindungs-Timeouts (ResourceAccessException)
        Exception lastException = null;
        for (int attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                ApodDto result = restClient.get().uri(url).retrieve().body(ApodDto.class);
                // Erfolgreiche Antwort cachen, damit Folge-Requests sofort bedient werden
                if (result != null) {
                    cache.put(cacheKey, result);
                }
                return result;
            } catch (HttpServerErrorException | ResourceAccessException e) {
                lastException = e;
                log.warn("NASA API nicht erreichbar (Versuch {}/{}): {}",
                        attempt, MAX_RETRIES, e.getMessage());
                if (attempt >= MAX_RETRIES) {
                    break; // Alle Versuche aufgebraucht
                }
                try {
                    // Exponentielles Backoff: 1 s, 2 s, …
                    Thread.sleep(1000L * attempt);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }
        }

        // Letzte Exception nach allen Versuchen weiterwerfen
        if (lastException instanceof HttpServerErrorException hse) {
            throw hse;
        }
        if (lastException instanceof ResourceAccessException rae) {
            throw rae;
        }
        throw new IllegalStateException("Unreachable");
    }

    // -------------------------------------------------------------------------
    // EPIC (Earth Polychromatic Imaging Camera)
    // -------------------------------------------------------------------------

    /** Basis-URL für EPIC-Archivbilder (getrennt von der API-URL) */
    private static final String EPIC_ARCHIVE_BASE = "https://epic.gsfc.nasa.gov/archive/natural";

    /**
     * Gibt alle EPIC-Aufnahmen für ein bestimmtes Datum zurück.
     * Wird kein Datum übergeben, liefert die API die neuesten verfügbaren Bilder.
     *
     * @param date Datum im Format yyyy-MM-dd (oder null/leer für neueste)
     */
    public List<EpicPhotoDto> getEpicPhotos(String date) {
        String endpoint = (date != null && !date.isBlank())
                ? "/EPIC/api/natural/date/" + date
                : "/EPIC/api/natural";

        String url = UriComponentsBuilder
                .fromUriString(baseUrl + endpoint)
                .queryParam("api_key", apiKey)
                .toUriString();

        log.info("EPIC: {}", url.replace(apiKey, "***"));

        NasaEpicRawDto[] raw = restClient.get().uri(url).retrieve()
                .body(NasaEpicRawDto[].class);

        if (raw == null || raw.length == 0) {
            return List.of();
        }

        return Arrays.stream(raw)
                .map(this::toEpicPhotoDto)
                .collect(Collectors.toList());
    }

    /** Konvertiert ein Raw-DTO in das Frontend-DTO mit vorberechneten URLs */
    private EpicPhotoDto toEpicPhotoDto(NasaEpicRawDto raw) {
        // Datums-Teil aus "yyyy-MM-dd HH:mm:ss" extrahieren
        String datePart = raw.getDate().substring(0, 10);   // "2023-06-06"
        String year  = datePart.substring(0, 4);
        String month = datePart.substring(5, 7);
        String day   = datePart.substring(8, 10);

        String imageUrl = String.format("%s/%s/%s/%s/png/%s.png",
                EPIC_ARCHIVE_BASE, year, month, day, raw.getImage());
        String thumbUrl = String.format("%s/%s/%s/%s/thumbs/%s.jpg",
                EPIC_ARCHIVE_BASE, year, month, day, raw.getImage());

        Double lat = null, lon = null;
        if (raw.getCoords() != null && raw.getCoords().getCentroidCoordinates() != null) {
            lat = raw.getCoords().getCentroidCoordinates().getLat();
            lon = raw.getCoords().getCentroidCoordinates().getLon();
        }

        return new EpicPhotoDto(
                raw.getIdentifier(),
                raw.getCaption(),
                raw.getDate(),
                imageUrl,
                thumbUrl,
                lat,
                lon
        );
    }
}
