package com.movieapp.watchlist.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.movieapp.auth.security.UserPrincipal;
import com.movieapp.watchlist.dto.AddToWatchlistRequest;
import com.movieapp.watchlist.dto.IsInWatchlistResponse;
import com.movieapp.watchlist.dto.WatchlistItemDto;
import com.movieapp.watchlist.service.WatchlistService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/watchlist")
public class WatchlistController {
    private final WatchlistService watchlistService;

    public WatchlistController(WatchlistService watchlistService) {
        this.watchlistService = watchlistService;
    }

    private String getCurrentUserId() {
        var principal = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return principal.getId();
    }

    @PostMapping
    public ResponseEntity<Void> addToWatchlist(@Valid @RequestBody AddToWatchlistRequest request) {
        String userId = getCurrentUserId();
        watchlistService.addToWatchlist(userId, request.getMovieId());
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping("/{movieId}")
    public ResponseEntity<Void> removeFromWatchlist(@PathVariable String movieId) {
        String userId = getCurrentUserId();
        watchlistService.removeFromWatchlist(userId, movieId);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<WatchlistItemDto>> getWatchlist() {
        String userId = getCurrentUserId();
        List<WatchlistItemDto> watchlist = watchlistService.getUserWatchlist(userId);
        return ResponseEntity.ok(watchlist);
    }

    @GetMapping("/{movieId}")
    public ResponseEntity<IsInWatchlistResponse> isInWatchlist(@PathVariable String movieId) {
        String userId = getCurrentUserId();
        boolean isInWatchlist = watchlistService.isInWatchlist(userId, movieId);
        return ResponseEntity.ok(new IsInWatchlistResponse(isInWatchlist));
    }
}
