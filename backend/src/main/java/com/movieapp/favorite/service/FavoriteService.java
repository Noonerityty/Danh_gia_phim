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
        ObjectId movieObjectId = new ObjectId(movieId);
        boolean exists = favoriteRepository.countByUserIdAndMovieId(userObjectId, movieObjectId) > 0;
        if (!exists) {
            Favorite favorite = new Favorite(userObjectId, movieObjectId);
            favoriteRepository.save(favorite);
        }
    }

    public void removeFromFavorites(String userId, String movieId) {
        ObjectId userObjectId = new ObjectId(userId);
        ObjectId movieObjectId = new ObjectId(movieId);
        favoriteRepository.deleteByUserIdAndMovieId(userObjectId, movieObjectId);
    }

    public List<FavoriteItemDto> getUserFavorites(String userId) {
        ObjectId userObjectId = new ObjectId(userId);
        return favoriteRepository.findByUserId(userObjectId).stream()
                .map(this::toFavoriteItemDto)
                .collect(Collectors.toList());
    }

    public boolean isFavorite(String userId, String movieId) {
        ObjectId userObjectId = new ObjectId(userId);
        ObjectId movieObjectId = new ObjectId(movieId);
        return favoriteRepository.findByUserIdAndMovieId(userObjectId, movieObjectId).isPresent();
    }

    private FavoriteItemDto toFavoriteItemDto(Favorite favorite) {
        try {
            OmdbMovieDto movieDetails = omdbMovieService.getMovieByImdbId(favorite.getMovieId().toString());
            return new FavoriteItemDto(
                favorite.getId(),
                favorite.getMovieId().toString(),
                movieDetails.getTitle(),
                movieDetails.getPoster(),
                favorite.getAddedAt()
            );
        } catch (Exception e) {
            return new FavoriteItemDto(
                favorite.getId(),
                favorite.getMovieId().toString(),
                "Unknown Title",
                "https://via.placeholder.com/300x450?text=Not+Found",
                favorite.getAddedAt()
            );
        }
    }
}
