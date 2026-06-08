package ch.diethelm.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Vereinfachtes DTO für einen EPIC-Foto-Eintrag.
 * Enthält vorberechnete Bild-URLs, damit das Frontend keine eigene
 * URL-Logik braucht.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EpicPhotoDto {

    /** Eindeutige NASA-Kennung, z. B. "20230606003456" */
    private String identifier;

    /** Kurzbeschreibung der Aufnahme */
    private String caption;

    /** Aufnahme-Zeitstempel "yyyy-MM-dd HH:mm:ss" */
    private String date;

    /** Vollauflösung PNG (2048 × 2048) */
    private String imageUrl;

    /** Vorschaubild JPG (kleiner, schneller) */
    private String thumbUrl;

    /** Geografische Breite des Erdmittelpunkts im Bild */
    private Double lat;

    /** Geografische Länge des Erdmittelpunkts im Bild */
    private Double lon;
}

