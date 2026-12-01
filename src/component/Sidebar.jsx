import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import homeIcon from '../assets/house.svg';
import searchIcon from '../assets/magnifying-glass.svg';
import filmIcon from '../assets/film-slate.svg';
import trendIcon from '../assets/trend-up.svg';
import plusIcon from '../assets/plus.svg';
import shuffleIcon from '../assets/shuffle.svg';
import { withExtraMovies } from '../utils/featuredMovies';
import './Sidebar.css';

const MOVIES_API_URL = 'http://localhost:5000/movies';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = location;
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffle = async () => {
    if (isShuffling) return;
    setIsShuffling(true);

    try {
      const response = await axios.get(MOVIES_API_URL);
      const movies = withExtraMovies(response.data);

      if (movies.length === 0) {
        navigate('/watch');
        return;
      }

      const currentMovieId =
        location.state?.movie?._id || location.state?.movie?.id || null;
      const pool =
        movies.length > 1 && currentMovieId
          ? movies.filter((m) => (m._id || m.id) !== currentMovieId)
          : movies;

      const randomMovie = pool[Math.floor(Math.random() * pool.length)];

      navigate('/watch', {
        state: {
          movie: randomMovie,
          shuffled: true,
          shuffleKey: Date.now(),
        },
      });
    } catch {
      navigate('/watch');
    } finally {
      setIsShuffling(false);
    }
  };

  return (
    <aside className="app-sidebar" aria-label="Sidebar navigation">
      <button
        type="button"
        className={`app-sidebar-btn ${pathname === '/search' ? 'active' : ''}`}
        onClick={() => navigate('/search')}
        aria-label="Search"
        title="Search"
      >
        <img src={searchIcon} alt="Search" />
      </button>

      <button
        type="button"
        className={`app-sidebar-btn ${pathname === '/home' ? 'active' : ''}`}
        onClick={() => navigate('/home')}
        aria-label="Home"
        title="Home"
      >
        <img src={homeIcon} alt="Home" />
      </button>

      <button
        type="button"
        className={`app-sidebar-btn ${pathname === '/movies' ? 'active' : ''}`}
        onClick={() => navigate('/movies')}
        aria-label="Movies"
        title="Movies"
      >
        <img src={filmIcon} alt="Movies" />
      </button>

      <button
        type="button"
        className={`app-sidebar-btn ${pathname === '/trending' ? 'active' : ''}`}
        onClick={() => navigate('/trending')}
        aria-label="Trending"
        title="Trending"
      >
        <img src={trendIcon} alt="Trending" />
      </button>

      <button
        type="button"
        className={`app-sidebar-btn ${pathname === '/my-list' ? 'active' : ''}`}
        onClick={() => navigate('/my-list')}
        aria-label="My List"
        title="My List"
      >
        <img src={plusIcon} alt="My List" />
      </button>

      <button
        type="button"
        className={`app-sidebar-btn ${isShuffling ? 'is-shuffling' : ''}`}
        onClick={handleShuffle}
        disabled={isShuffling}
        aria-label="Shuffle a movie"
        title="Shuffle"
      >
        <img src={shuffleIcon} alt="Shuffle" />
      </button>
    </aside>
  );
}

export default Sidebar;
