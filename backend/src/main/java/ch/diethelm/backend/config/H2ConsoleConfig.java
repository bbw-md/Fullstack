package ch.diethelm.backend.config;

import org.h2.server.web.JakartaWebServlet;
import org.springframework.boot.web.servlet.ServletRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * H2ConsoleConfig – H2-Datenbankkonsole manuell registrieren
 * ────────────────────────────────────────────────────────────
 *
 * In Spring Boot 4.x muss der H2-Konsolen-Servlet explizit registriert
 * werden, da die automatische Konfiguration den Servlet-Pfad nicht mehr
 * eigenständig einbindet.
 *
 * Erreichbar unter: http://localhost:8080/h2-console/
 *
 * ServletRegistrationBean:
 * Ermöglicht es, beliebige Java-Servlets in eine Spring Boot-Anwendung
 * einzubinden – auch solche aus externen Bibliotheken (wie H2).
 */
@Configuration
public class H2ConsoleConfig {

    /**
     * Registriert den H2-Web-Servlet unter /h2-console/*
     *
     * JakartaWebServlet = die Jakarta EE 9+ kompatible Version
     * des H2-Webservlets (Spring Boot 3+ verwendet Jakarta EE).
     */
    @Bean
    public ServletRegistrationBean<JakartaWebServlet> h2ConsoleServlet() {
        JakartaWebServlet servlet = new JakartaWebServlet();

        ServletRegistrationBean<JakartaWebServlet> registration =
                new ServletRegistrationBean<>(servlet, "/h2-console/*");

        // -webAllowOthers: Zugriff aus dem Browser erlauben
        registration.addInitParameter("-webAllowOthers", "");
        registration.setLoadOnStartup(1);
        registration.setName("H2Console");

        return registration;
    }
}

