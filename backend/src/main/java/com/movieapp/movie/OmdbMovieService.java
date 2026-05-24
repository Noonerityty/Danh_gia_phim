package com.movieapp.movie;

import java.net.URI;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.movieapp.movie.dto.OmdbMovieDto;
import com.movieapp.movie.dto.OmdbRecommendationsResponse;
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

    public OmdbRecommendationsResponse getRecommendationsByImdbId(String imdbId, int limit) {
        OmdbMovieDto sourceMovie = getMovieByImdbId(imdbId);

        Set<String> queries = buildRecommendationQueries(sourceMovie);
        Map<String, OmdbSearchResponse.SearchItem> candidateItems = new LinkedHashMap<>();

        for (String query : queries) {
            if (query == null || query.isBlank()) {
                continue;
            }

            try {
                OmdbSearchResponse searchResponse = searchMovies(query, 1);
                if (searchResponse.getSearch() != null) {
                    for (OmdbSearchResponse.SearchItem item : searchResponse.getSearch()) {
                        String candidateId = item.getImdbID();
                        if (candidateId != null && !candidateId.equalsIgnoreCase(imdbId)) {
                            candidateItems.putIfAbsent(candidateId, item);
                        }
                    }
                }
            } catch (IllegalArgumentException ignored) {
                // no results
            }
        }

        List<RecommendationCandidate> scoredCandidates = new ArrayList<>();
        for (String candidateId : candidateItems.keySet()) {
            try {
                OmdbMovieDto candidateMovie = getMovieByImdbId(candidateId);
                int score = scoreCandidate(sourceMovie, candidateMovie);
                if (score > 0) {
                    scoredCandidates.add(new RecommendationCandidate(candidateMovie, score));
                }
            } catch (IllegalArgumentException | IllegalStateException ignored) {
                // invalid or missing candidate details
            }
        }

        scoredCandidates.sort(Comparator
                .comparingInt(RecommendationCandidate::getScore).reversed()
                .thenComparing(candidate -> candidate.getMovie().getTitle(), Comparator.nullsLast(String::compareToIgnoreCase)));

        List<OmdbMovieDto> recommendations = scoredCandidates.stream()
                .limit(Math.max(0, limit))
                .map(RecommendationCandidate::getMovie)
                .collect(Collectors.toList());

        OmdbRecommendationsResponse recommendationsResponse = new OmdbRecommendationsResponse();
        recommendationsResponse.setSourceImdbId(sourceMovie.getImdbID());
        recommendationsResponse.setSourceTitle(sourceMovie.getTitle());
        recommendationsResponse.setRecommendations(recommendations);

        return recommendationsResponse;
    }

    private Set<String> buildRecommendationQueries(OmdbMovieDto movie) {
        Set<String> queries = new LinkedHashSet<>();

        if (movie.getTitle() != null && !movie.getTitle().isBlank()) {
            queries.add(movie.getTitle());
            String[] titleTokens = movie.getTitle().split("[^A-Za-z0-9]+?");
            int added = 0;
            for (String token : titleTokens) {
                if (token.length() > 3 && added < 2) {
                    queries.add(token);
                    added++;
                }
            }
        }

        List<String> genres = parseCommaSeparated(movie.getGenre());
        if (!genres.isEmpty()) {
            queries.add(genres.get(0));
            if (genres.size() > 1) {
                queries.add(genres.get(1));
            }
        }

        String directorLastName = extractLastName(movie.getDirector());
        if (directorLastName != null) {
            queries.add(directorLastName);
        }

        List<String> actors = parseCommaSeparated(movie.getActors());
        if (!actors.isEmpty()) {
            queries.add(extractLastName(actors.get(0)));
        }

        if (movie.getYear() != null && !movie.getYear().isBlank()) {
            queries.add(movie.getYear());
        }

        return queries.stream()
                .filter(q -> q != null && !q.isBlank())
                .limit(6)
                .collect(Collectors.toCollection(LinkedHashSet::new));
    }

    private int scoreCandidate(OmdbMovieDto source, OmdbMovieDto candidate) {
        int score = 0;

        Set<String> sourceGenres = parseCommaSeparatedLower(source.getGenre());
        Set<String> candidateGenres = parseCommaSeparatedLower(candidate.getGenre());
        sourceGenres.retainAll(candidateGenres);
        score += sourceGenres.size() * 5;

        if (source.getDirector() != null && candidate.getDirector() != null
                && source.getDirector().equalsIgnoreCase(candidate.getDirector())) {
            score += 3;
        }

        Set<String> sourceActors = parseCommaSeparatedLower(source.getActors());
        Set<String> candidateActors = parseCommaSeparatedLower(candidate.getActors());
        sourceActors.retainAll(candidateActors);
        score += sourceActors.size() * 2;

        if (source.getYear() != null && source.getYear().equals(candidate.getYear())) {
            score += 1;
        }

        if (source.getType() != null && source.getType().equalsIgnoreCase(candidate.getType())) {
            score += 1;
        }

        return score;
    }

    private List<String> parseCommaSeparated(String value) {
        if (value == null || value.isBlank()) {
            return Collections.emptyList();
        }
        return Arrays.stream(value.split(","))
                .map(String::trim)
                .filter(item -> !item.isBlank())
                .collect(Collectors.toList());
    }

    private Set<String> parseCommaSeparatedLower(String value) {
        if (value == null || value.isBlank()) {
            return Collections.emptySet();
        }
        return Arrays.stream(value.split(","))
                .map(String::trim)
                .filter(item -> !item.isBlank())
                .map(String::toLowerCase)
                .collect(Collectors.toCollection(LinkedHashSet::new));
    }

    private String extractLastName(String names) {
        if (names == null || names.isBlank()) {
            return null;
        }
        String[] tokens = names.split(",");
        if (tokens.length > 0) {
            String first = tokens[0].trim();
            String[] words = first.split("\\s+");
            return words.length > 0 ? words[words.length - 1] : first;
        }
        return null;
    }

    private static class RecommendationCandidate {
        private final OmdbMovieDto movie;
        private final int score;

        public RecommendationCandidate(OmdbMovieDto movie, int score) {
            this.movie = movie;
            this.score = score;
        }

        public OmdbMovieDto getMovie() {
            return movie;
        }

        public int getScore() {
            return score;
        }
    }
}
