package ch.diethelm.backend.service;

import ch.diethelm.backend.model.ApodDto;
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
import java.util.concurrent.ConcurrentHashMap;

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
}
