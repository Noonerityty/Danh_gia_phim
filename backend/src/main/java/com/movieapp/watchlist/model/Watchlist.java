package com.movieapp.watchlist.model;

import java.time.Instant;

import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "watchlist")
public class Watchlist {
    @Id
    private String id;
    private ObjectId userId;
    private ObjectId movieId;
    private Instant addedAt;

    public Watchlist() {
    }

    public Watchlist(ObjectId userId, ObjectId movieId) {
        this.userId = userId;
        this.movieId = movieId;
        this.addedAt = Instant.now();
    }

    public Watchlist(String userId, String movieId) {
        this.userId = new ObjectId(userId);
        this.movieId = new ObjectId(movieId);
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

    public ObjectId getMovieId() {
        return movieId;
    }

    public void setMovieId(ObjectId movieId) {
        this.movieId = movieId;
    }

    public Instant getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(Instant addedAt) {
        this.addedAt = addedAt;
    }
}
