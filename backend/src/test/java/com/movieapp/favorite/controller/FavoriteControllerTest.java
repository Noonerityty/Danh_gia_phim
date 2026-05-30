package com.movieapp.favorite.controller;

import static org.hamcrest.Matchers.hasSize;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.movieapp.auth.AuthApplication;
import com.movieapp.auth.security.UserPrincipal;
import com.movieapp.favorite.dto.AddToFavoriteRequest;
import com.movieapp.favorite.repository.FavoriteRepository;

@SpringBootTest(classes = AuthApplication.class)
@AutoConfigureMockMvc
@TestPropertySource(properties = {
    "spring.data.mongodb.database=movieapp_test",
    "spring.data.mongodb.uri=mongodb://admin:admin123@localhost:27017/movieapp_test?authSource=admin"
})
public class FavoriteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private FavoriteRepository favoriteRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    private UserPrincipal testPrincipal;
    private String testUserId = "507f1f77bcf86cd799439011";
    private String testMovieId = "507f1f77bcf86cd799439012";
    private org.bson.types.ObjectId userObjectId;
    private org.bson.types.ObjectId movieObjectId;

    @BeforeEach
    public void setUp() {
        favoriteRepository.deleteAll();
        testPrincipal = new UserPrincipal(testUserId, "testuser", "password", "USER", true);
        userObjectId = new org.bson.types.ObjectId(testUserId);
        movieObjectId = new org.bson.types.ObjectId(testMovieId);
    }

    @AfterEach
    public void tearDown() {
        favoriteRepository.deleteAll();
        mongoTemplate.getDb().drop();
    }

    @Test
    public void testAddToFavorites_Success() throws Exception {
        AddToFavoriteRequest request = new AddToFavoriteRequest(testMovieId);

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(post("/api/favorites")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        assert favoriteRepository.findByUserId(userObjectId).size() == 1;
    }

    @Test
    public void testAddToFavorites_Duplicate() throws Exception {
        AddToFavoriteRequest request = new AddToFavoriteRequest(testMovieId);

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(post("/api/favorites")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/favorites")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        assert favoriteRepository.findByUserId(userObjectId).size() == 1;
    }

    @Test
    public void testRemoveFromFavorites_Success() throws Exception {
        com.movieapp.favorite.model.Favorite item = new com.movieapp.favorite.model.Favorite(testUserId, testMovieId);
        favoriteRepository.save(item);
        
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(delete("/api/favorites/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk());

        assert !favoriteRepository.findByUserIdAndMovieId(userObjectId, movieObjectId).isPresent();
    }

    @Test
    public void testGetFavorites_Success() throws Exception {
        favoriteRepository.save(new com.movieapp.favorite.model.Favorite(testUserId, testMovieId));
        favoriteRepository.save(new com.movieapp.favorite.model.Favorite(testUserId, "507f1f77bcf86cd799439013"));

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/favorites")
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].movieId").exists())
                .andExpect(jsonPath("$[0].movieTitle").exists());
    }

    @Test
    public void testGetFavorites_Empty() throws Exception {
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/favorites")
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    public void testIsFavorite_MovieExists() throws Exception {
        favoriteRepository.save(new com.movieapp.favorite.model.Favorite(testUserId, testMovieId));

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/favorites/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.favorite").value(true));
    }

    @Test
    public void testIsFavorite_MovieNotExists() throws Exception {
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/favorites/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.favorite").value(false));
    }

    private static class SimpleAuthentication implements Authentication {
        private final UserPrincipal principal;

        public SimpleAuthentication(UserPrincipal principal) {
            this.principal = principal;
        }

        @Override
        public java.util.Collection<? extends GrantedAuthority> getAuthorities() {
            return java.util.Collections.singleton((GrantedAuthority) () -> "ROLE_USER");
        }

        @Override
        public Object getCredentials() {
            return null;
        }

        @Override
        public Object getDetails() {
            return null;
        }

        @Override
        public Object getPrincipal() {
            return principal;
        }

        @Override
        public boolean isAuthenticated() {
            return true;
        }

        @Override
        public void setAuthenticated(boolean isAuthenticated) throws IllegalArgumentException {
        }

        @Override
        public String getName() {
            return principal.getUsername();
        }
    }
}
