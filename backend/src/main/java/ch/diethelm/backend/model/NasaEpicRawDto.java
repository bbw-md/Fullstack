package ch.diethelm.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Roh-DTO zur Deserialisierung der NASA EPIC API-Antwort.
 * Unbekannte Felder (dscovr_j2000_position usw.) werden ignoriert.
 */
@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class NasaEpicRawDto {

    private String identifier;
    private String caption;
    private String image;       // Dateiname ohne Erweiterung, z. B. "epic_1b_20230606003456"
    private String date;        // "2023-06-06 00:34:56"
    private Coords coords;

    @Data
    @NoArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Coords {

        @JsonProperty("centroid_coordinates")
        private Centroid centroidCoordinates;

        @Data
        @NoArgsConstructor
        @JsonIgnoreProperties(ignoreUnknown = true)
        public static class Centroid {
            private Double lat;
            private Double lon;
        }
    }
}

