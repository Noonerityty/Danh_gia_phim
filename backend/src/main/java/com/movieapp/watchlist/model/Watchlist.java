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
    private String imdbId;  // OMDB movie ID (e.g., "tt0318155")
    private Instant addedAt;

    public Watchlist() {
    }

    public Watchlist(ObjectId userId, String imdbId) {
        this.userId = userId;
        this.imdbId = imdbId;
        this.addedAt = Instant.now();
    }

    public Watchlist(String userId, String imdbId) {
        this.userId = new ObjectId(userId);
        this.imdbId = imdbId;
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

    public String getImdbId() {
        return imdbId;
    }

    public void setImdbId(String imdbId) {
        this.imdbId = imdbId;
    }

    public Instant getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(Instant addedAt) {
        this.addedAt = addedAt;
    }
}
