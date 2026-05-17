package com.movieapp.movie.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class OmdbSearchResponse {

    private List<SearchItem> search;
    private String totalResults;
    private String response;
    private String error;

    public List<SearchItem> getSearch() {
        return search;
    }

    @JsonProperty("Search")
    public void setSearch(List<SearchItem> search) {
        this.search = search;
    }

    public String getTotalResults() {
        return totalResults;
    }

    public void setTotalResults(String totalResults) {
        this.totalResults = totalResults;
    }

    public String getResponse() {
        return response;
    }

    @JsonProperty("Response")
    public void setResponse(String response) {
        this.response = response;
    }

    public String getError() {
        return error;
    }

    @JsonProperty("Error")
    public void setError(String error) {
        this.error = error;
    }

    public boolean isSuccess() {
        return "True".equalsIgnoreCase(response);
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SearchItem {
        private String title;
        private String year;
        private String imdbID;
        private String type;
        private String poster;

        public String getTitle() {
            return title;
        }

        @JsonProperty("Title")
        public void setTitle(String title) {
            this.title = title;
        }

        public String getYear() {
            return year;
        }

        @JsonProperty("Year")
        public void setYear(String year) {
            this.year = year;
        }

        public String getImdbID() {
            return imdbID;
        }

        @JsonProperty("imdbID")
        public void setImdbID(String imdbID) {
            this.imdbID = imdbID;
        }

        public String getType() {
            return type;
        }

        @JsonProperty("Type")
        public void setType(String type) {
            this.type = type;
        }

        public String getPoster() {
            return poster;
        }

        @JsonProperty("Poster")
        public void setPoster(String poster) {
            this.poster = poster;
        }
    }
}
