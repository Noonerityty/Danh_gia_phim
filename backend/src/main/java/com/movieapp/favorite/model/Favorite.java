package com.movieapp.favorite.model;

import java.time.Instant;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

@Document(collection = "favorites")
public class Favorite {
    @Id
    private String id;
    private ObjectId userId;
    @Field("imdbId")
    private String movieId;  // IMDB ID (e.g., "tt0107362")
    private Instant addedAt;

    public Favorite() {
    }

    public Favorite(ObjectId userId, String movieId) {
        this.userId = userId;
        this.movieId = movieId;
        this.addedAt = Instant.now();
    }

    public Favorite(String userId, String movieId) {
        this.userId = new ObjectId(userId);
        this.movieId = movieId;
        this.addedAt = Instant.now();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public ObjectId getUserId() {
        return userId;
    }

    public void setUserId(ObjectId userId) {
        this.userId = userId;
    }

    public String getMovieId() {
        return movieId;
    }

    public void setMovieId(String movieId) {
        this.movieId = movieId;
    }

    public Instant getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(Instant addedAt) {
        this.addedAt = addedAt;
    }
}
