package com.movieapp.movie;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.movieapp.movie.dto.OmdbMovieDto;
import com.movieapp.movie.dto.OmdbRecommendationsResponse;
import com.movieapp.movie.dto.OmdbSearchResponse;

@RestController
@RequestMapping("/api/movies/omdb")
public class OmdbMovieController {

    private final OmdbMovieService omdbMovieService;

    public OmdbMovieController(OmdbMovieService omdbMovieService) {
        this.omdbMovieService = omdbMovieService;
    }

    @GetMapping("/{imdbId}")
    public ResponseEntity<OmdbMovieDto> getMovieByImdbId(@PathVariable String imdbId) {
        OmdbMovieDto movie = omdbMovieService.getMovieByImdbId(imdbId);
        return ResponseEntity.ok(movie);
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchMovies(
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "tt", required = false) String imdbId,
            @RequestParam(value = "page", required = false, defaultValue = "1") Integer page) {
        if (imdbId != null && !imdbId.isBlank()) {
            OmdbMovieDto movie = omdbMovieService.getMovieByImdbId(imdbId);
            return ResponseEntity.ok(movie);
        }

        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Either title or tt must be provided.");
        }

        OmdbSearchResponse results = omdbMovieService.searchMovies(title, page);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{imdbId}/recommendations")
    public ResponseEntity<OmdbRecommendationsResponse> getRecommendations(
            @PathVariable String imdbId,
            @RequestParam(value = "limit", required = false, defaultValue = "5") Integer limit) {
        OmdbRecommendationsResponse response = omdbMovieService.getRecommendationsByImdbId(imdbId, limit);
        return ResponseEntity.ok(response);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Object> handleBadRequest(IllegalArgumentException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(java.util.Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Object> handleServerError(IllegalStateException ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(java.util.Map.of("error", ex.getMessage()));
    }
}
