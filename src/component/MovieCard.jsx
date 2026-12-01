import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import dark from "../assets/dark.jpg";
import "./MovieCard.css";

function MovieRowItem({ item }) {
  const navigate = useNavigate();
  const [failedSrc, setFailedSrc] = useState(null);

  const validCover = item?.cover && item.cover !== "nil" ? item.cover : null;
  const primarySrc = item?.poster || validCover || dark;
  const imgSrc = failedSrc === primarySrc ? dark : primarySrc;
  const title = item?.name || item?.title || "Untitled";
  const rating = item?.rating || item?.imdb;
  const year = item?.releaseYear || item?.year;

  return (
    <button
      type="button"
      className="carousel-card"
      onClick={() => navigate("/watch", { state: { movie: item } })}
    >
      <img
        src={imgSrc}
        alt={title}
        loading="lazy"
        onError={() => {
          if (primarySrc !== dark) {
            setFailedSrc(primarySrc);
          }
        }}
      />
      <div className="carousel-card-info">
        <span className="carousel-card-title">{title}</span>
        {(rating || year) && (
          <span className="carousel-card-meta">
            {rating ? `★ ${rating}` : ""}
            {rating && year ? " • " : ""}
            {year || ""}
          </span>
        )}
      </div>
    </button>
  );
}

function MovieCard({
  movies = [],
  title = "New this week",
  isLoading = false,
  errorMessage = "",
}) {
  const rowRef = useRef(null);

  const scrollRow = (direction) => {
    const container = rowRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.75, 280);
    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="movies">
      <div className="movies-row-header">
        <h2 className="dp">{title}</h2>
        {movies.length > 0 && (
          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => scrollRow("left")}
              aria-label={`Scroll ${title} left`}
            >
              ‹
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => scrollRow("right")}
              aria-label={`Scroll ${title} right`}
            >
              ›
            </button>
          </div>
        )}
      </div>

      {isLoading ? (
        <p className="movies-row-status">Loading movies from database...</p>
      ) : errorMessage ? (
        <p className="movies-row-status movies-row-error">{errorMessage}</p>
      ) : movies.length === 0 ? (
        <p className="movies-row-status">No movies available in database.</p>
      ) : (
        <div className="list" ref={rowRef}>
          {movies.map((item, index) => (
            <MovieRowItem
              key={item._id || item.id || `${item.name || "movie"}-${index}`}
              item={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieCard;
