package ch.diethelm.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ApodDto {

    private String date;
    private String title;
    private String explanation;
    private String url;
    private String hdurl;
    private String copyright;

    @JsonProperty("media_type")
    private String mediaType;

    @JsonProperty("service_version")
    private String serviceVersion;

    @JsonProperty("thumbnail_url")
    private String thumbnailUrl;
}

