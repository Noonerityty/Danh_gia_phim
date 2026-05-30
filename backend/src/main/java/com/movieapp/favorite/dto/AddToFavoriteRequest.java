package com.movieapp.favorite.dto;

public class AddToFavoriteRequest {
    private String movieId;

    public AddToFavoriteRequest() {
    }

    public AddToFavoriteRequest(String movieId) {
        this.movieId = movieId;
    }

    public String getMovieId() {
        return movieId;
    }

    public void setMovieId(String movieId) {
        this.movieId = movieId;
    }
}
