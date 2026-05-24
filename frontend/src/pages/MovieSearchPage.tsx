import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SearchBar, MovieGrid } from '@/components/movie';
import { movieService } from '@/services/movieService';
import { getRandomMockMovies } from '@/data/mockMovies';
import { ROUTES } from '@/lib/constants';
import type { OmdbSearchItem } from '@/types/movie';

export const MovieSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<OmdbSearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  // Load mock movies on initial mount
  useEffect(() => {
    const mockMovies = getRandomMockMovies(8);
    setMovies(mockMovies);
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    try {
      setIsLoading(true);
      setError(null);
      setSearchQuery(query);
      setCurrentPage(1);
      setIsSearching(true);

      const response = await movieService.searchOmdb(query, 1);

      if (response.Response === 'True') {
        setMovies(response.Search || []);
        setTotalResults(parseInt(response.totalResults) || 0);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(response.Error || 'No results found');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err instanceof Error ? err.message : 'Search failed. Please try again.');
      setMovies([]);
      setTotalResults(0);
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
          setMovies(response.Search || []);
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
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
    [searchQuery]
  );

  const handleResetSearch = useCallback(() => {
    const mockMovies = getRandomMockMovies(8);
    setMovies(mockMovies);
    setSearchQuery('');
    setCurrentPage(1);
    setTotalResults(0);
    setIsSearching(false);
    setError(null);
  }, []);

  const totalPages = Math.ceil(totalResults / 10);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-950">
      {/* Header Background */}
      <div className="py-8 md:py-12 border-b border-blue-800/30 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            {isSearching ? (
              <button 
                onClick={handleResetSearch}
                className="hover:text-yellow-400 transition-colors cursor-pointer"
              >
                Omdb
              </button>
            ) : (
              <Link 
                to={ROUTES.HOME}
                className="hover:text-yellow-400 transition-colors"
              >
                Omdb
              </Link>
            )}
          </h1>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-500 text-red-300 px-6 py-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Results Info */}
        {isSearching && searchQuery && movies.length > 0 && (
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
          isEmpty={!isLoading && isSearching && searchQuery !== '' && movies.length === 0}
        />

        {/* Pagination */}
        {isSearching && searchQuery && movies.length > 0 && (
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
    </div>
  );
};
