package com.movieapp.favorite.dto;

public class IsFavoriteResponse {
    private boolean favorite;

    public IsFavoriteResponse() {
    }

    public IsFavoriteResponse(boolean favorite) {
        this.favorite = favorite;
    }

    public boolean isFavorite() {
        return favorite;
    }

    public void setFavorite(boolean favorite) {
        this.favorite = favorite;
    }
}
