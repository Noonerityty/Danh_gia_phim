package com.movieapp.watchlist.dto;

public class AddToWatchlistRequest {
    private String imdbId;  // OMDB movie ID

    public AddToWatchlistRequest() {
    }

    public AddToWatchlistRequest(String imdbId) {
        this.imdbId = imdbId;
    }

    public String getImdbId() {
        return imdbId;
    }

    public void setImdbId(String imdbId) {
        this.imdbId = imdbId;
    }
}
