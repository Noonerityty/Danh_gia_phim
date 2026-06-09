package com.movieapp.user.repository;

import java.util.Optional;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.Update;
import org.springframework.stereotype.Repository;

import com.movieapp.user.model.User;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByUsernameOrEmail(String username, String email);
    Optional<User> findById(String id);
    
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);

    @Query("{'_id': ?0}")
    @Update("{ $set: { 'profile': ?1, 'updatedAt': ?2 } }")
    void updateUserProfile(String userId, User.Profile profile, java.util.Date updatedAt);

    List<User> findByIsActive(boolean isActive);
}
