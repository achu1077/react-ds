import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import plu from "../assets/plus.svg";
import tum from "../assets/thumbs-up.svg";
import defaultVideo from "../assets/InShot_20261109_142125059.mp4";
import MovieCard from "../component/MovieCard";
import Sidebar from "../component/Sidebar";
import TrailerModal from "../component/TrailerModal";
import { getMovieKey, isInMyList, MY_LIST_EVENT, toggleMyList } from "../utils/myList";
import { getTrailerSource } from "../utils/trailer";
import { withExtraMovies } from "../utils/featuredMovies";

import './movies.css';

const DEFAULT_MOVIE = {
  _id: 'default-stranger-things',
  name: 'Stranger Things',
  desc: 'In 1983, a boy vanishes from a sleepy town. To find him, his friends put their courage to the test — but a dark force lurks under the surface.',
  cast: 'Winona Ryder, David Harbour, Millie Bobby Brown',
  genre: 'TV Drama, US Sci-Fi TV',
  releaseYear: '2025',
  rating: 'U/A 16+',
  video: defaultVideo,
};

function Watch() {
  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [movies, setMovies] = useState([]);
  const [likedMovieKey, setLikedMovieKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [, setListVersion] = useState(0);

  const activeMovie = location.state?.movie || DEFAULT_MOVIE;
  const activeMovieKey = getMovieKey(activeMovie);
  const isShuffled = Boolean(location.state?.shuffled);
  const savedInList = isInMyList(activeMovie);
  const liked = likedMovieKey === activeMovieKey;

  useEffect(() => {
    const syncList = () => setListVersion((prev) => prev + 1);
    window.addEventListener(MY_LIST_EVENT, syncList);
    return () => window.removeEventListener(MY_LIST_EVENT, syncList);
  }, []);

  useEffect(() => {
    axios
      .get('http://localhost:5000/movies')
      .then((response) => {
        setMovies(withExtraMovies(response.data));
      })
      .catch((error) => console.log(error));
  }, []);

  const media = getTrailerSource(
    { ...activeMovie, trailer: activeMovie?.video || activeMovie?.trailer },
    defaultVideo
  );
  const validCover =
    activeMovie?.cover && activeMovie.cover !== 'nil' ? activeMovie.cover : null;
  const posterSrc = validCover || activeMovie?.poster || undefined;
  const title = activeMovie?.name || activeMovie?.title || 'Stranger Things';
  const year = activeMovie?.releaseYear || activeMovie?.year || '2025';
  const rating = activeMovie?.rating || activeMovie?.imdb || 'U/A 16+';
  const description =
    activeMovie?.desc ||
    'In 1983, a boy vanishes from a sleepy town. To find him, his friends put their courage to the test — but a dark force lurks under the surface.';
  const cast =
    activeMovie?.cast || 'Winona Ryder, David Harbour, Millie Bobby Brown';
  const genre = activeMovie?.genre || 'TV Drama, US Sci-Fi TV';

  const handlePlay = () => {
    videoRef.current?.play?.();
  };

  const handleToggleMyList = () => {
    toggleMyList(activeMovie);
  };

  const handleShuffleAnother = () => {
    if (movies.length === 0) return;
    const currentId = activeMovie?._id || activeMovie?.id;
    const pool =
      movies.length > 1 && currentId
        ? movies.filter((m) => (m._id || m.id) !== currentId)
        : movies;
    const nextMovie = pool[Math.floor(Math.random() * pool.length)];
    navigate('/watch', {
      state: { movie: nextMovie, shuffled: true, shuffleKey: Date.now() },
    });
  };

  return (
    <div className="movies-layout">
      <Sidebar />
      <div className="banner">
        <div className="video-container">
          {media.type === 'youtube' ? (
            <iframe
              key={media.src}
              src={media.src}
              title={title}
              className="my-video my-video-frame"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={media.src}
              ref={videoRef}
              className="my-video"
              autoPlay
              controls
              poster={posterSrc}
            >
              <source src={media.src} type="video/mp4" />
            </video>
          )}
        </div>

        <div className="movie-buttons">
          <button type="button" className="play-btn" onClick={handlePlay}>
            Play
          </button>
          <button
            type="button"
            className="shuffle-again-btn"
            onClick={() => setShowTrailer(true)}
          >
            Watch Trailer
          </button>
          <button
            type="button"
            className={`icon-btn ${savedInList ? 'is-saved' : ''}`}
            onClick={handleToggleMyList}
            aria-label={savedInList ? 'Remove from My List' : 'Add to My List'}
            title={savedInList ? 'In My List' : 'Add to My List'}
          >
            {savedInList ? '✓' : <img src={plu} alt="My List" />}
          </button>
          <button
            type="button"
            className={`icon-btn ${liked ? 'is-liked' : ''}`}
            onClick={() =>
              setLikedMovieKey((prev) =>
                prev === activeMovieKey ? null : activeMovieKey
              )
            }
            aria-label="Like"
            title="Like"
          >
            <img src={tum} alt="Like" />
          </button>
          {isShuffled && (
            <button
              type="button"
              className="shuffle-again-btn"
              onClick={handleShuffleAnother}
            >
              Shuffle Again
            </button>
          )}
        </div>

        <div className="content">
          <div className="side1">
            <div className="media-container">
              {isShuffled && <span className="shuffled-badge">Shuffled Pick</span>}
              <h1 className="movie-player-title">{title}</h1>
              <div className="meta-info">
                <div className="year">{year}</div>
                <div className="seasons">HD</div>
                <div className="badge-icon">HD</div>
                <div className="ad-icon">AD)))</div>
                <div className="chat-icon">☁️</div>
              </div>
              <div className="rating-info">
                <span className="maturity-rating">{rating}</span>
                <span className="content-warnings">{genre}</span>
              </div>
            </div>
            <p className="info">{description}</p>
          </div>
          <div className="side2">
            <div className="cast">
              <p>
                <h2>Cast:</h2> {cast}
              </p>

              <p>
                <h2>Genres:</h2> {genre}
              </p>

              <p>
                <h2>This Show Is:</h2>Ominous,Nostalgic,Scary
              </p>
            </div>
          </div>
        </div>
        <MovieCard movies={movies} />
      </div>

      {showTrailer && (
        <TrailerModal
          movie={activeMovie}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </div>
  );
}

export default Watch;
