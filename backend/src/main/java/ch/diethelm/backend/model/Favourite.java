package ch.diethelm.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "favourites", uniqueConstraints = {
        @UniqueConstraint(columnNames = "apod_date")
})
@Data
@NoArgsConstructor
public class Favourite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "apod_date", nullable = false, unique = true, length = 10)
    private String apodDate;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String url;

    @Column(length = 1000)
    private String hdurl;

    private String mediaType;

    private String copyright;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(nullable = false, updatable = false)
    private LocalDateTime savedAt = LocalDateTime.now();

    /** Bequemer Konstruktor für den Service */
    public Favourite(ApodDto apod) {
        this.apodDate    = apod.getDate();
        this.title       = apod.getTitle();
        this.url         = apod.getUrl();
        this.hdurl       = apod.getHdurl();
        this.mediaType   = apod.getMediaType();
        this.copyright   = apod.getCopyright();
        this.explanation = apod.getExplanation();
        this.savedAt     = LocalDateTime.now();
    }
}

