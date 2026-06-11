import { useState, useCallback, useEffect } from 'react';
import { 
  SearchBar, 
  MovieGrid,
  HeroBanner,
  TrendingMoviesCarousel,
  PopularMoviesSection
} from '@/components/movie';
import { Header } from '@/components/common';
import { movieService } from '@/services/movieService';
// Routes imported but not used for now
import type { OmdbSearchItem } from '@/types/movie';

export const MovieSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<OmdbSearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  // Homepage state
  const [featuredMovie, setFeaturedMovie] = useState<OmdbSearchItem | null>(null);
  const [trendingMovies, setTrendingMovies] = useState<OmdbSearchItem[]>([]);
  const [popularMovies, setPopularMovies] = useState<OmdbSearchItem[]>([]);
  const [isLoadingHome, setIsLoadingHome] = useState(false);

  // Initialize from sessionStorage or load home
  useEffect(() => {
    const savedSearchState = sessionStorage.getItem('movieSearchState');
    
    if (savedSearchState) {
      // Restore search state if coming back from detail page
      try {
        const state = JSON.parse(savedSearchState);
        setSearchQuery(state.searchQuery);
        setMovies(state.movies);
        setCurrentPage(state.currentPage);
        setTotalResults(state.totalResults);
        setIsSearching(state.isSearching);
        return;
      } catch (err) {
        console.error('Failed to restore search state:', err);
        sessionStorage.removeItem('movieSearchState');
      }
    }

    // Load home page if no saved state
    loadFeaturedMovies();
  }, []);

  const loadFeaturedMovies = async () => {
    try {
      setIsLoadingHome(true);
      setError(null);
      
      // Load featured (random movie)
      const featuredResponse = await movieService.searchOmdb('movie', 1);
      if (featuredResponse.Response === 'True' && featuredResponse.Search?.length) {
        setFeaturedMovie(featuredResponse.Search[0]);
      }

      // Load trending (different search for variety)
      const trendingResponse = await movieService.searchOmdb('action', 1);
      if (trendingResponse.Response === 'True') {
        setTrendingMovies(trendingResponse.Search?.slice(0, 8) || []);
      }

      // Load popular (another variety)
      const popularResponse = await movieService.searchOmdb('drama', 1);
      if (popularResponse.Response === 'True') {
        setPopularMovies(popularResponse.Search?.slice(0, 8) || []);
      }
    } catch (err) {
      console.error('Error loading homepage:', err);
      setError('Failed to load featured movies');
    } finally {
      setIsLoadingHome(false);
    }
  };

  const handleSearch = useCallback(async (query: string) => {
    try {
      setIsLoading(true);
      setError(null);
      setSearchQuery(query);
      setCurrentPage(1);
      setIsSearching(true);

      const response = await movieService.searchOmdb(query, 1);

      if (response.Response === 'True') {
        const searchResults = response.Search || [];
        const totalRes = parseInt(response.totalResults) || 0;
        
        setMovies(searchResults);
        setTotalResults(totalRes);

        // Save search state to sessionStorage
        sessionStorage.setItem('movieSearchState', JSON.stringify({
          searchQuery: query,
          movies: searchResults,
          currentPage: 1,
          totalResults: totalRes,
          isSearching: true,
        }));
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(response.Error || 'No results found');
        sessionStorage.removeItem('movieSearchState');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err instanceof Error ? err.message : 'Search failed. Please try again.');
      setMovies([]);
      setTotalResults(0);
      sessionStorage.removeItem('movieSearchState');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handlePageChange = useCallback(
    async (page: number) => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await movieService.searchOmdb(searchQuery, page);

        if (response.Response === 'True') {
          const searchResults = response.Search || [];
          setMovies(searchResults);
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });

          // Update search state in sessionStorage
          sessionStorage.setItem('movieSearchState', JSON.stringify({
            searchQuery,
            movies: searchResults,
            currentPage: page,
            totalResults,
            isSearching: true,
          }));
        } else {
          setError(response.Error || 'Failed to load page');
        }
      } catch (err) {
        console.error('Pagination error:', err);
        setError('Failed to load page');
      } finally {
        setIsLoading(false);
      }
    },
    [searchQuery, totalResults]
  );

  const handleResetSearch = useCallback(async () => {
    // Clear search state from sessionStorage
    sessionStorage.removeItem('movieSearchState');
    
    // Reset search state immediately
    setSearchQuery('');
    setCurrentPage(1);
    setTotalResults(0);
    setIsSearching(false);
    setMovies([]);
    setError(null);
    
    try {
      setIsLoadingHome(true);
      
      // Reload featured
      const featuredResponse = await movieService.searchOmdb('movie', 1);
      if (featuredResponse.Response === 'True' && featuredResponse.Search?.length) {
        setFeaturedMovie(featuredResponse.Search[0]);
      }

      // Reload trending
      const trendingResponse = await movieService.searchOmdb('action', 1);
      if (trendingResponse.Response === 'True') {
        setTrendingMovies(trendingResponse.Search?.slice(0, 8) || []);
      }

      // Reload popular
      const popularResponse = await movieService.searchOmdb('drama', 1);
      if (popularResponse.Response === 'True') {
        setPopularMovies(popularResponse.Search?.slice(0, 8) || []);
      }
    } catch (err) {
      console.error('Error resetting search:', err);
      setError('Failed to load movies');
    } finally {
      setIsLoadingHome(false);
    }
  }, []);

  const totalPages = Math.ceil(totalResults / 10);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <Header />

      {/* Show Home when not searching */}
      {!isSearching ? (
        <>
          {/* Hero Banner */}
          <HeroBanner movie={featuredMovie} isLoading={isLoadingHome} />

          {/* Search Bar Section */}
          <div className="relative z-20 -mt-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            </div>
          </div>

          {/* Error Message */}
          {error && !isLoadingHome && (
            <div className="mx-4 sm:mx-6 lg:mx-8 mt-6 max-w-6xl">
              <div className="bg-red-900/20 border border-red-500 text-red-300 px-6 py-4 rounded-lg">
                {error}
              </div>
            </div>
          )}

          {/* Trending Carousel */}
          <TrendingMoviesCarousel
            movies={trendingMovies}
            title="Phim Hành động đang thịnh hành"
            isLoading={isLoadingHome}
          />

          {/* Popular Section */}
          <PopularMoviesSection
            movies={popularMovies}
            title="Phim Drama phổ biến"
            isLoading={isLoadingHome}
          />
        </>
      ) : (
        <>
          {/* Search Results View */}
          <div className="sticky top-16 z-10 bg-slate-900 border-b border-blue-800/30 shadow-lg py-6">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <button
                onClick={handleResetSearch}
                className="text-4xl md:text-5xl font-bold text-white hover:text-yellow-400 transition-colors cursor-pointer mb-6"
              >
                ← Back to Home
              </button>
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            </div>
          </div>

          {/* Search Results */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Error Message */}
            {error && (
              <div className="bg-red-900/20 border border-red-500 text-red-300 px-6 py-4 rounded-lg mb-8">
                {error}
              </div>
            )}

            {/* Results Info */}
            {searchQuery && movies.length > 0 && (
              <div className="mb-6">
                <p className="text-gray-400">
                  Found <span className="text-yellow-400 font-semibold">{totalResults}</span> results for{' '}
                  <span className="text-white font-semibold">"{searchQuery}"</span>
                </p>
              </div>
            )}

            {/* Movies Grid */}
            <MovieGrid
              movies={movies}
              isLoading={isLoading}
              isEmpty={!isLoading && searchQuery !== '' && movies.length === 0}
            />

            {/* Pagination */}
            {searchQuery && movies.length > 0 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!hasPrevPage || isLoading}
                  className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-white">
                    Page <span className="font-bold">{currentPage}</span> of{' '}
                    <span className="font-bold">{totalPages}</span>
                  </span>
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!hasNextPage || isLoading}
                  className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
