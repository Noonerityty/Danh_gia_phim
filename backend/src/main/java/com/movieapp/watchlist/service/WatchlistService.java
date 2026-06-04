package com.movieapp.watchlist.service;

import java.util.List;
import java.util.stream.Collectors;

import org.bson.types.ObjectId;
import org.springframework.stereotype.Service;

import com.movieapp.movie.OmdbMovieService;
import com.movieapp.movie.dto.OmdbMovieDto;
import com.movieapp.watchlist.dto.WatchlistItemDto;
import com.movieapp.watchlist.model.Watchlist;
import com.movieapp.watchlist.repository.WatchlistRepository;

@Service
public class WatchlistService {
    private final WatchlistRepository watchlistRepository;
    private final OmdbMovieService omdbMovieService;

    public WatchlistService(WatchlistRepository watchlistRepository, OmdbMovieService omdbMovieService) {
        this.watchlistRepository = watchlistRepository;
        this.omdbMovieService = omdbMovieService;
    }

    public void addToWatchlist(String userId, String imdbId) {
        ObjectId userObjectId = new ObjectId(userId);
        boolean exists = watchlistRepository.countByUserIdAndImdbId(userObjectId, imdbId) > 0;
        if (!exists) {
            Watchlist watchlist = new Watchlist(userObjectId, imdbId);
            watchlistRepository.save(watchlist);
        }
    }

    public void removeFromWatchlist(String userId, String imdbId) {
        ObjectId userObjectId = new ObjectId(userId);
        watchlistRepository.deleteByUserIdAndImdbId(userObjectId, imdbId);
    }

    public List<WatchlistItemDto> getUserWatchlist(String userId) {
        ObjectId userObjectId = new ObjectId(userId);
        return watchlistRepository.findByUserId(userObjectId).stream()
                .map(this::toWatchlistItemDto)
                .collect(Collectors.toList());
    }

    public boolean isInWatchlist(String userId, String imdbId) {
        ObjectId userObjectId = new ObjectId(userId);
        return watchlistRepository.findByUserIdAndImdbId(userObjectId, imdbId).isPresent();
    }

    private WatchlistItemDto toWatchlistItemDto(Watchlist watchlist) {
        try {
            OmdbMovieDto movieDetails = omdbMovieService.getMovieByImdbId(watchlist.getImdbId());
            return new WatchlistItemDto(
                watchlist.getId(),
                watchlist.getImdbId(),
                movieDetails.getTitle(),
                movieDetails.getPoster(),
                watchlist.getAddedAt()
            );
        } catch (Exception e) {
            return new WatchlistItemDto(
                watchlist.getId(),
                watchlist.getImdbId(),
                "Unknown Title",
                "https://via.placeholder.com/300x450?text=Not+Found",
                watchlist.getAddedAt()
            );
        }
    }
}
