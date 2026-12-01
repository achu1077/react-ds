import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import fallbackPoster from '../assets/dark.jpg';
import { isInMyList, MY_LIST_EVENT, toggleMyList } from '../utils/myList';
import TrailerModal from './TrailerModal';
import './SearchMovieCard.css';

function SearchMovieCard({ movie, rank }) {
  const navigate = useNavigate();
  const [failedSrc, setFailedSrc] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [, setListVersion] = useState(0);

  useEffect(() => {
    const syncSaved = () => setListVersion((prev) => prev + 1);
    window.addEventListener(MY_LIST_EVENT, syncSaved);
    return () => window.removeEventListener(MY_LIST_EVENT, syncSaved);
  }, []);

  const validCover = movie?.cover && movie.cover !== 'nil' ? movie.cover : null;
  const primarySrc = movie?.poster || validCover || fallbackPoster;
  const imgSrc = failedSrc === primarySrc ? fallbackPoster : primarySrc;
  const saved = isInMyList(movie);

  const title = movie?.name || movie?.title || 'Untitled';
  const rating = movie?.rating || movie?.imdb || 'N/A';
  const genre = movie?.genre || 'Movie';
  const releaseYear = movie?.releaseYear || movie?.year || movie?.release_year || 'N/A';
  const description = movie?.desc || 'No description available.';
  const cast = movie?.cast || '';

  const handlePosterError = () => {
    if (primarySrc !== fallbackPoster) {
      setFailedSrc(primarySrc);
    }
  };

  const handleWatch = () => {
    navigate('/watch', { state: { movie } });
  };

  const handleToggleMyList = (event) => {
    event.stopPropagation();
    toggleMyList(movie);
  };

  return (
    <article className="search-card" tabIndex={0}>
      <div className="search-card-media">
        <img
          src={imgSrc}
          alt={`${title} poster`}
          className="search-card-poster"
          loading="lazy"
          onError={handlePosterError}
        />

        {typeof rank === 'number' && (
          <span className="search-card-rank-badge" aria-label={`Rank ${rank}`}>
            #{rank}
          </span>
        )}

        <span className="search-card-rating-badge" aria-label={`Rating ${rating}`}>
          ★ {rating}
        </span>

        <div className="search-card-overlay">
          <h3 className="search-card-overlay-title">{title}</h3>
          <div className="search-card-overlay-meta">
            <span>★ {rating}</span>
            <span>{releaseYear}</span>
            <span>{genre}</span>
          </div>
          <p className="search-card-overlay-desc">{description}</p>
          {cast && <p className="search-card-overlay-cast">Cast: {cast}</p>}
          <div className="search-card-actions">
            <button
              type="button"
              className="search-card-play-btn"
              onClick={handleWatch}
            >
              Watch Now
            </button>
            <button
              type="button"
              className="search-card-trailer-btn"
              onClick={() => setShowTrailer(true)}
            >
              Trailer
            </button>
            <button
              type="button"
              className={`search-card-list-btn ${saved ? 'is-saved' : ''}`}
              onClick={handleToggleMyList}
              aria-label={saved ? `Remove ${title} from My List` : `Add ${title} to My List`}
            >
              {saved ? '✓ In List' : '+ My List'}
            </button>
          </div>
        </div>
      </div>

      <div className="search-card-body">
        <h2 className="search-card-title" title={title}>
          {title}
        </h2>
        <div className="search-card-meta">
          <span className="search-card-year">{releaseYear}</span>
          <span className="search-card-dot" aria-hidden="true">•</span>
          <span className="search-card-genre" title={genre}>
            {genre}
          </span>
        </div>
      </div>

      {showTrailer && (
        <TrailerModal movie={movie} onClose={() => setShowTrailer(false)} />
      )}
    </article>
  );
}

export default SearchMovieCard;
