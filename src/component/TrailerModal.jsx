import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import defaultVideo from '../assets/InShot_20261109_142125059.mp4';
import { getTrailerSource } from '../utils/trailer';
import './TrailerModal.css';

function TrailerModal({ movie, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!movie) return null;

  const title = movie?.name || movie?.title || 'Movie Trailer';
  const year = movie?.releaseYear || movie?.year || movie?.release_year || 'N/A';
  const rating = movie?.rating || movie?.imdb || 'N/A';
  const genre = movie?.genre || 'Movie';
  const description = movie?.desc || 'No description available.';
  const validCover = movie?.cover && movie.cover !== 'nil' ? movie.cover : null;
  const poster = validCover || movie?.poster || undefined;

  const media = getTrailerSource(movie, defaultVideo);

  const handleOpenWatch = () => {
    onClose();
    navigate('/watch', { state: { movie } });
  };

  return createPortal(
    <div
      className="trailer-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} trailer`}
      onClick={onClose}
    >
      <div
        className="trailer-modal-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="trailer-modal-header">
          <div className="trailer-modal-heading-group">
            <span className="trailer-modal-tag">Official Trailer</span>
            <h2 className="trailer-modal-title">{title}</h2>
          </div>
          <button
            type="button"
            className="trailer-modal-close"
            onClick={onClose}
            aria-label="Close trailer"
          >
            ✕
          </button>
        </div>

        <div className="trailer-modal-player">
          {media.type === 'youtube' ? (
            <iframe
              src={media.src}
              title={`${title} trailer`}
              className="trailer-modal-frame"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={media.src}
              src={media.src}
              poster={poster}
              className="trailer-modal-video"
              controls
              autoPlay
            />
          )}
        </div>

        <div className="trailer-modal-footer">
          <div className="trailer-modal-info">
            <div className="trailer-modal-meta">
              <span>★ {rating}</span>
              <span>{year}</span>
              <span>{genre}</span>
            </div>
            <p className="trailer-modal-desc">{description}</p>
          </div>
          <button
            type="button"
            className="trailer-modal-watch-btn"
            onClick={handleOpenWatch}
          >
            Open Full Player
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default TrailerModal;
