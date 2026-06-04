package com.movieapp.watchlist.dto;

import java.time.Instant;

public class WatchlistItemDto {
    private String id;
    private String imdbId;  // OMDB movie ID
    private String movieTitle;
    private String posterUrl;
    private Instant addedAt;

    public WatchlistItemDto() {
    }

    public WatchlistItemDto(String id, String imdbId, String movieTitle, String posterUrl, Instant addedAt) {
        this.id = id;
        this.imdbId = imdbId;
        this.movieTitle = movieTitle;
        this.posterUrl = posterUrl;
        this.addedAt = addedAt;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getImdbId() {
        return imdbId;
    }

    public void setImdbId(String imdbId) {
        this.imdbId = imdbId;
    }

    public String getMovieTitle() {
        return movieTitle;
    }

    public void setMovieTitle(String movieTitle) {
        this.movieTitle = movieTitle;
    }

    public String getPosterUrl() {
        return posterUrl;
    }

    public void setPosterUrl(String posterUrl) {
        this.posterUrl = posterUrl;
    }

    public Instant getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(Instant addedAt) {
        this.addedAt = addedAt;
    }
}
