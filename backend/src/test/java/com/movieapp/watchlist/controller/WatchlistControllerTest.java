package com.movieapp.watchlist.controller;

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
import com.movieapp.watchlist.dto.AddToWatchlistRequest;
import com.movieapp.watchlist.repository.WatchlistRepository;

@SpringBootTest(classes = AuthApplication.class)
@AutoConfigureMockMvc
@TestPropertySource(properties = {
    "spring.data.mongodb.database=movieapp_test",
    "spring.data.mongodb.uri=mongodb://admin:admin123@localhost:27017/movieapp_test?authSource=admin"
})
public class WatchlistControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private WatchlistRepository watchlistRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    private UserPrincipal testPrincipal;
    private String testUserId = "507f1f77bcf86cd799439011";
    private String testMovieId = "507f1f77bcf86cd799439012";
    private org.bson.types.ObjectId userObjectId;
    private org.bson.types.ObjectId movieObjectId;

    @BeforeEach
    public void setUp() {
        watchlistRepository.deleteAll();
        testPrincipal = new UserPrincipal(testUserId, "testuser", "password", "USER", true);
        userObjectId = new org.bson.types.ObjectId(testUserId);
        movieObjectId = new org.bson.types.ObjectId(testMovieId);
    }

    @AfterEach
    public void tearDown() {
        watchlistRepository.deleteAll();
        mongoTemplate.getDb().drop();
    }

    @Test
    public void testAddToWatchlist_Success() throws Exception {
        AddToWatchlistRequest request = new AddToWatchlistRequest(testMovieId);

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(post("/api/watchlist")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        assert watchlistRepository.findByUserId(userObjectId).size() == 1;
    }

    @Test
    public void testAddToWatchlist_Duplicate() throws Exception {
        AddToWatchlistRequest request = new AddToWatchlistRequest(testMovieId);

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(post("/api/watchlist")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/watchlist")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
                .with(authentication(auth)))
                .andExpect(status().isCreated());

        assert watchlistRepository.findByUserId(userObjectId).size() == 1;
    }

    @Test
    public void testRemoveFromWatchlist_Success() throws Exception {
        com.movieapp.watchlist.model.Watchlist item = new com.movieapp.watchlist.model.Watchlist(testUserId, testMovieId);
        watchlistRepository.save(item);
        
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(delete("/api/watchlist/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk());

        assert !watchlistRepository.findByUserIdAndMovieId(userObjectId, movieObjectId).isPresent();
    }

    @Test
    public void testGetWatchlist_Success() throws Exception {
        watchlistRepository.save(new com.movieapp.watchlist.model.Watchlist(testUserId, testMovieId));
        watchlistRepository.save(new com.movieapp.watchlist.model.Watchlist(testUserId, "507f1f77bcf86cd799439013"));

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/watchlist")
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].movieId").exists())
                .andExpect(jsonPath("$[0].movieTitle").exists());
    }

    @Test
    public void testGetWatchlist_Empty() throws Exception {
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/watchlist")
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    public void testIsInWatchlist_MovieExists() throws Exception {
        watchlistRepository.save(new com.movieapp.watchlist.model.Watchlist(testUserId, testMovieId));

        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/watchlist/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.inWatchlist").value(true));
    }

    @Test
    public void testIsInWatchlist_MovieNotExists() throws Exception {
        Authentication auth = new SimpleAuthentication(testPrincipal);
        mockMvc.perform(get("/api/watchlist/{movieId}", testMovieId)
                .with(authentication(auth)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.inWatchlist").value(false));
    }

    private static class SimpleAuthentication implements Authentication {
        private final UserPrincipal principal;

        public SimpleAuthentication(UserPrincipal principal) {
            this.principal = principal;
        }

        @Override
        public Object getPrincipal() {
            return principal;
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
        public java.util.Collection<? extends GrantedAuthority> getAuthorities() {
            return java.util.Collections.emptyList();
        }

        @Override
        public String getName() {
            return principal.getUsername();
        }

        @Override
        public boolean isAuthenticated() {
            return true;
        }

        @Override
        public void setAuthenticated(boolean isAuthenticated) throws IllegalArgumentException {
        }
    }
}
