package com.movieapp.movie;

import java.net.URI;
import java.util.Collections;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.movieapp.movie.dto.OmdbMovieDto;
import com.movieapp.movie.dto.OmdbSearchResponse;

@Service
public class OmdbMovieService {

    private final RestTemplate restTemplate;
    private final String apiKey;
    private final String baseUrl;

    public OmdbMovieService(@Value("${omdb.api.key:}") String apiKey,
                            @Value("${omdb.api.url:http://www.omdbapi.com/}") String baseUrl) {
        this.restTemplate = new RestTemplate();
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
    }

    public OmdbMovieDto getMovieByImdbId(String imdbId) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException("OMDb API key is not configured. Set omdb.api.key or OMDB_API_KEY.");
        }

        URI uri = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("apikey", apiKey)
                .queryParam("i", imdbId)
                .queryParam("plot", "full")
                .build()
                .toUri();

        OmdbMovieDto response = restTemplate.getForObject(uri, OmdbMovieDto.class);
        if (response == null) {
            throw new IllegalStateException("No response from OMDb API.");
        }

        if (!response.isSuccess()) {
            String message = response.getError() != null ? response.getError() : "Movie not found";
            throw new IllegalArgumentException(message);
        }

        return response;
    }

    public OmdbSearchResponse searchMovies(String title, Integer page) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException("OMDb API key is not configured. Set omdb.api.key or OMDB_API_KEY.");
        }

        URI uri = UriComponentsBuilder.fromHttpUrl(baseUrl)
                .queryParam("apikey", apiKey)
                .queryParam("s", title)
                .queryParam("page", page == null ? 1 : page)
                .build()
                .toUri();

        OmdbSearchResponse response = restTemplate.getForObject(uri, OmdbSearchResponse.class);
        if (response == null) {
            throw new IllegalStateException("No response from OMDb API.");
        }

        if (!response.isSuccess()) {
            String message = response.getError() != null ? response.getError() : "No results";
            throw new IllegalArgumentException(message);
        }

        return response;
    }
}
