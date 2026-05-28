package com.movieapp.watchlist.dto;

public class IsInWatchlistResponse {
    private boolean inWatchlist;

    public IsInWatchlistResponse() {
    }

    public IsInWatchlistResponse(boolean inWatchlist) {
        this.inWatchlist = inWatchlist;
    }

    public boolean isInWatchlist() {
        return inWatchlist;
    }

    public void setInWatchlist(boolean inWatchlist) {
        this.inWatchlist = inWatchlist;
    }
}
