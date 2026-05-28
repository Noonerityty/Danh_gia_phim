package com.movieapp.movie.dto;

import java.util.List;

public class OmdbRecommendationsResponse {

    private String sourceImdbId;
    private String sourceTitle;
    private List<OmdbMovieDto> recommendations;

    public String getSourceImdbId() {
        return sourceImdbId;
    }

    public void setSourceImdbId(String sourceImdbId) {
        this.sourceImdbId = sourceImdbId;
    }

    public String getSourceTitle() {
        return sourceTitle;
    }

    public void setSourceTitle(String sourceTitle) {
        this.sourceTitle = sourceTitle;
    }

    public List<OmdbMovieDto> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<OmdbMovieDto> recommendations) {
        this.recommendations = recommendations;
    }
}
