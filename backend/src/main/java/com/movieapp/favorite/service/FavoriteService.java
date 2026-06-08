package com.movieapp.favorite.service;

import java.util.List;
import java.util.stream.Collectors;

import org.bson.types.ObjectId;
import org.springframework.stereotype.Service;

import com.movieapp.movie.OmdbMovieService;
import com.movieapp.movie.dto.OmdbMovieDto;
import com.movieapp.favorite.dto.FavoriteItemDto;
import com.movieapp.favorite.model.Favorite;
import com.movieapp.favorite.repository.FavoriteRepository;

@Service
public class FavoriteService {
    private final FavoriteRepository favoriteRepository;
    private final OmdbMovieService omdbMovieService;

    public FavoriteService(FavoriteRepository favoriteRepository, OmdbMovieService omdbMovieService) {
        this.favoriteRepository = favoriteRepository;
        this.omdbMovieService = omdbMovieService;
    }

    public void addToFavorites(String userId, String movieId) {
        ObjectId userObjectId = new ObjectId(userId);
        boolean exists = favoriteRepository.countByUserIdAndMovieId(userObjectId, movieId) > 0;
        if (!exists) {
            Favorite favorite = new Favorite(userObjectId, movieId);
            favoriteRepository.save(favorite);
        }
    }

    public void removeFromFavorites(String userId, String movieId) {
        ObjectId userObjectId = new ObjectId(userId);
        favoriteRepository.deleteByUserIdAndMovieId(userObjectId, movieId);
    }

    public List<FavoriteItemDto> getUserFavorites(String userId) {
        ObjectId userObjectId = new ObjectId(userId);
        return favoriteRepository.findByUserId(userObjectId).stream()
                .map(this::toFavoriteItemDto)
                .collect(Collectors.toList());
    }

    public boolean isFavorite(String userId, String movieId) {
        ObjectId userObjectId = new ObjectId(userId);
        return favoriteRepository.findByUserIdAndMovieId(userObjectId, movieId).isPresent();
    }

    private FavoriteItemDto toFavoriteItemDto(Favorite favorite) {
        try {
            OmdbMovieDto movieDetails = omdbMovieService.getMovieByImdbId(favorite.getMovieId());
            return new FavoriteItemDto(
                favorite.getId(),
                favorite.getMovieId(),
                movieDetails.getTitle(),
                movieDetails.getPoster(),
                favorite.getAddedAt()
            );
        } catch (Exception e) {
            return new FavoriteItemDto(
                favorite.getId(),
                favorite.getMovieId(),
                "Unknown Title",
                "https://via.placeholder.com/300x450?text=Not+Found",
                favorite.getAddedAt()
            );
        }
    }
}
