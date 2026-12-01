import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../component/Navbar';
import Sidebar from '../component/Sidebar';
import SearchMovieCard from '../component/SearchMovieCard';
import { clearMyList, getMyList, MY_LIST_EVENT } from '../utils/myList';
import './search.css';

function MyList() {
  const navigate = useNavigate();
  const [savedMovies, setSavedMovies] = useState(() => getMyList());

  useEffect(() => {
    const syncList = () => setSavedMovies(getMyList());
    window.addEventListener(MY_LIST_EVENT, syncList);
    window.addEventListener('storage', syncList);
    return () => {
      window.removeEventListener(MY_LIST_EVENT, syncList);
      window.removeEventListener('storage', syncList);
    };
  }, []);

  return (
    <div className="search-page">
      <Sidebar />
      <Navbar />

      <main className="search-main">
        <section className="page-banner-header">
          <div>
            <h1 className="search-heading">My List</h1>
            <p className="search-subheading">
              Movies and shows you saved to watch later.
            </p>
          </div>
          {savedMovies.length > 0 && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={clearMyList}
            >
              Clear All
            </button>
          )}
        </section>

        <section className="search-results-section" aria-live="polite">
          <div className="search-results-header">
            <h2 className="search-results-title">Saved Titles</h2>
            <span className="search-results-count">
              {savedMovies.length} {savedMovies.length === 1 ? 'title' : 'titles'}
            </span>
          </div>

          {savedMovies.length === 0 ? (
            <div className="search-status-box">
              <p className="search-empty-title">Your list is empty</p>
              <p className="search-status-text">
                Click &quot;+ My List&quot; on any movie card or player page to save titles here.
              </p>
              <div className="page-empty-actions">
                <button
                  type="button"
                  className="search-action-btn"
                  onClick={() => navigate('/trending')}
                >
                  Browse Trending
                </button>
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => navigate('/search')}
                >
                  Search Movies
                </button>
              </div>
            </div>
          ) : (
            <div className="search-grid">
              {savedMovies.map((movie, index) => (
                <SearchMovieCard
                  key={movie?._id || movie?.id || `${movie?.name || 'saved'}-${index}`}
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

export default MyList;
