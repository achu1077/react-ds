import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import Navbar from '../component/Navbar';
import Sidebar from '../component/Sidebar';
import SearchMovieCard from '../component/SearchMovieCard';
import searchIcon from '../assets/magnifying-glass.svg';
import { withExtraMovies } from '../utils/featuredMovies';
import './search.css';

const MOVIES_API_URL = 'http://localhost:5000/movies';

function Search() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 400);

    return () => clearTimeout(timerId);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovies() {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await axios.get(MOVIES_API_URL, {
          params: debouncedQuery ? { search: debouncedQuery } : undefined,
          signal: controller.signal,
        });

        const movieList = withExtraMovies(response.data, debouncedQuery);
        const normalizedQuery = debouncedQuery.toLowerCase();

        const filteredMovies = normalizedQuery
          ? movieList.filter((movie) =>
              (movie?.name || movie?.title || '')
                .toLowerCase()
                .includes(normalizedQuery)
            )
          : movieList;

        setMovies(filteredMovies);
      } catch (error) {
        if (axios.isCancel(error) || error.name === 'CanceledError') {
          return;
        }
        setMovies([]);
        setErrorMessage(
          error?.response?.data?.message ||
            'Unable to load movies right now. Please make sure the backend server is running.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [debouncedQuery, retryCount]);

  const handleClearSearch = () => {
    setQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
  };

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  return (
    <div className="search-page">
      <Sidebar />
      <Navbar />

      <main className="search-main">
        <section className="search-hero" aria-label="Movie search">
          <h1 className="search-heading">Search Movies</h1>
          <p className="search-subheading">
            Find your favorite movies and series by title.
          </p>

          <div className="search-bar">
            <img
              src={searchIcon}
              alt=""
              className="search-bar-icon"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder="Search by movie name..."
              aria-label="Search by movie name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        <section className="search-results-section" aria-live="polite">
          <div className="search-results-header">
            <h2 className="search-results-title">
              {debouncedQuery
                ? `Results for "${debouncedQuery}"`
                : 'Explore Movies'}
            </h2>
            {!isLoading && !errorMessage && (
              <span className="search-results-count">
                {movies.length} {movies.length === 1 ? 'title' : 'titles'}
              </span>
            )}
          </div>

          {isLoading && (
            <div className="search-status-box" role="status">
              <div className="search-spinner" aria-hidden="true" />
              <p className="search-status-text">Searching movies...</p>
            </div>
          )}

          {!isLoading && errorMessage && (
            <div className="search-status-box search-error-box" role="alert">
              <p className="search-error-title">Something went wrong</p>
              <p className="search-status-text">{errorMessage}</p>
              <button
                type="button"
                className="search-action-btn"
                onClick={handleRetry}
              >
                Try Again
              </button>
            </div>
          )}

          {!isLoading && !errorMessage && movies.length === 0 && (
            <div className="search-status-box">
              <p className="search-empty-title">
                {debouncedQuery
                  ? `No results found for "${debouncedQuery}"`
                  : 'No movies available'}
              </p>
              <p className="search-status-text">
                Try another movie title or check your spelling.
              </p>
              {query && (
                <button
                  type="button"
                  className="search-action-btn"
                  onClick={handleClearSearch}
                >
                  Clear Search
                </button>
              )}
            </div>
          )}

          {!isLoading && !errorMessage && movies.length > 0 && (
            <div className="search-grid">
              {movies.map((movie, index) => (
                <SearchMovieCard
                  key={movie?._id || movie?.id || `${movie?.name || 'movie'}-${index}`}
                  movie={movie}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Search;
