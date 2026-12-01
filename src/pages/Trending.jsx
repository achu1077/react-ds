import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import Navbar from '../component/Navbar';
import Sidebar from '../component/Sidebar';
import SearchMovieCard from '../component/SearchMovieCard';
import { withExtraMovies } from '../utils/featuredMovies';
import './search.css';

const MOVIES_API_URL = 'http://localhost:5000/movies';

function parseRating(movie) {
  const raw = movie?.rating || movie?.imdb || '';
  const num = parseFloat(String(raw));
  return Number.isNaN(num) ? 0 : num;
}

function Trending() {
  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTrending() {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await axios.get(MOVIES_API_URL, {
          signal: controller.signal,
        });
        const list = withExtraMovies(response.data);
        const sorted = [...list].sort((a, b) => parseRating(b) - parseRating(a));
        setMovies(sorted);
      } catch (error) {
        if (axios.isCancel(error) || error.name === 'CanceledError') {
          return;
        }
        setMovies([]);
        setErrorMessage(
          error?.response?.data?.message ||
            'Unable to load trending movies. Please make sure the backend server is running.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchTrending();

    return () => controller.abort();
  }, [retryCount]);

  const genres = useMemo(() => {
    const unique = new Set(['All']);
    movies.forEach((movie) => {
      if (movie?.genre) {
        String(movie.genre)
          .split(',')
          .map((g) => g.trim())
          .filter(Boolean)
          .forEach((g) => unique.add(g));
      }
    });
    return Array.from(unique);
  }, [movies]);

  const filteredMovies = useMemo(() => {
    if (selectedGenre === 'All') return movies;
    return movies.filter((movie) =>
      String(movie?.genre || '')
        .toLowerCase()
        .includes(selectedGenre.toLowerCase())
    );
  }, [movies, selectedGenre]);

  return (
    <div className="search-page">
      <Sidebar />
      <Navbar />

      <main className="search-main">
        <section className="page-banner-header">
          <div>
            <h1 className="search-heading">Trending Now</h1>
            <p className="search-subheading">
              Top picks and popular movies streaming right now.
            </p>
          </div>
        </section>

        {!isLoading && !errorMessage && genres.length > 1 && (
          <div className="filter-pills" role="tablist" aria-label="Filter by genre">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                role="tab"
                aria-selected={selectedGenre === genre}
                className={`filter-pill ${selectedGenre === genre ? 'is-active' : ''}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        )}

        <section className="search-results-section" aria-live="polite">
          <div className="search-results-header">
            <h2 className="search-results-title">
              {selectedGenre === 'All'
                ? 'Top Trending'
                : `Trending in ${selectedGenre}`}
            </h2>
            {!isLoading && !errorMessage && (
              <span className="search-results-count">
                {filteredMovies.length}{' '}
                {filteredMovies.length === 1 ? 'title' : 'titles'}
              </span>
            )}
          </div>

          {isLoading && (
            <div className="search-status-box" role="status">
              <div className="search-spinner" aria-hidden="true" />
              <p className="search-status-text">Loading trending movies...</p>
            </div>
          )}

          {!isLoading && errorMessage && (
            <div className="search-status-box search-error-box" role="alert">
              <p className="search-error-title">Something went wrong</p>
              <p className="search-status-text">{errorMessage}</p>
              <button
                type="button"
                className="search-action-btn"
                onClick={() => setRetryCount((prev) => prev + 1)}
              >
                Try Again
              </button>
            </div>
          )}

          {!isLoading && !errorMessage && filteredMovies.length === 0 && (
            <div className="search-status-box">
              <p className="search-empty-title">No trending titles found</p>
              <p className="search-status-text">
                Try selecting another genre or check back later.
              </p>
            </div>
          )}

          {!isLoading && !errorMessage && filteredMovies.length > 0 && (
            <div className="search-grid">
              {filteredMovies.map((movie, index) => (
                <SearchMovieCard
                  key={movie?._id || movie?.id || `${movie?.name || 'movie'}-${index}`}
                  movie={movie}
                  rank={index + 1}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Trending;
