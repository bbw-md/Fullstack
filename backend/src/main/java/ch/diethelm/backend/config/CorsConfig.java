package ch.diethelm.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * CORS-Konfiguration (Cross-Origin Resource Sharing)
 * ─────────────────────────────────────────────────
 *
 * Problem ohne CORS:
 * Das Frontend läuft auf http://localhost:5173 (Vite)
 * Das Backend läuft auf  http://localhost:8080 (Spring Boot)
 *
 * Der Browser blockiert Anfragen zwischen verschiedenen "Origins"
 * (= Kombination aus Protokoll + Domain + Port) – das ist die
 * Same-Origin Policy (Sicherheitsmechanismus des Browsers).
 *
 * Lösung: CORS-Header im Backend konfigurieren.
 * Der Browser prüft diese Header und erlaubt dann die Anfrage.
 *
 * @Configuration → Spring lädt diese Klasse beim Start und
 *                  führt alle @Bean-Methoden aus.
 */
@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry
                    // Für welche Backend-Pfade gilt diese Regel?
                    .addMapping("/api/**")

                    // Welche Frontend-Origins sind erlaubt?
                    .allowedOrigins("http://localhost:5173")

                    // Welche HTTP-Methoden sind erlaubt?
                    .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")

                    // Welche HTTP-Header sind erlaubt?
                    .allowedHeaders("*");
            }
        };
    }
}

