package com.movieapp.watchlist.dto;

public class AddToWatchlistRequest {
    private String movieId;

    public AddToWatchlistRequest() {
    }

    public AddToWatchlistRequest(String movieId) {
        this.movieId = movieId;
    }

    public String getMovieId() {
        return movieId;
    }

    public void setMovieId(String movieId) {
        this.movieId = movieId;
    }
}
