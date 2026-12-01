import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import defaultHeroBg from "../assets/wp4961946-money-heist-2020-4k-wallpapers.jpg";
import Im from "../assets/1280px-IMDB_Logo_2016.svg.webp";
import netflixLogo from "../assets/netflix-logo.webp";
import MovieCard from "../component/MovieCard";
import Sidebar from "../component/Sidebar";
import TrailerModal from "../component/TrailerModal";
import { isInMyList, MY_LIST_EVENT, toggleMyList } from "../utils/myList";
import { withExtraMovies } from "../utils/featuredMovies";
import "./home.css";

const MOVIES_API_URL = "http://localhost:5000/movies";

const HERO_FALLBACK_MOVIE = {
  _id: "featured-money-heist",
  name: "Money Heist",
  desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police.",
  rating: "8/10",
  releaseYear: "2017",
  genre: "Crime, Thriller",
  poster: defaultHeroBg,
};

function parseRating(movie) {
  const num = parseFloat(String(movie?.rating || movie?.imdb || ""));
  return Number.isNaN(num) ? 0 : num;
}

function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImgSrc, setFailedImgSrc] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [, setListVersion] = useState(0);

  useEffect(() => {
    const syncList = () => setListVersion((prev) => prev + 1);
    window.addEventListener(MY_LIST_EVENT, syncList);
    return () => window.removeEventListener(MY_LIST_EVENT, syncList);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovies() {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const response = await axios.get(MOVIES_API_URL, {
          signal: controller.signal,
        });
        const list = withExtraMovies(response.data);
        setMovies(list);
      } catch (error) {
        if (axios.isCancel(error) || error.name === "CanceledError") return;
        setErrorMessage("Could not load movies from the database.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, []);

  const slides = useMemo(
    () => (movies.length > 0 ? movies : [HERO_FALLBACK_MOVIE]),
    [movies]
  );

  const safeIndex = activeSlideIndex % slides.length;
  const activeMovie = slides[safeIndex];
  const savedInList = isInMyList(activeMovie);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || showTrailer) return undefined;

    const intervalId = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [slides.length, isPaused, showTrailer]);

  const trendingMovies = useMemo(
    () => [...movies].sort((a, b) => parseRating(b) - parseRating(a)),
    [movies]
  );

  const validCover =
    activeMovie?.cover && activeMovie.cover !== "nil" ? activeMovie.cover : null;
  const primaryHeroImage = validCover || activeMovie?.poster || defaultHeroBg;
  const heroImage =
    failedImgSrc === primaryHeroImage ? defaultHeroBg : primaryHeroImage;

  const title = activeMovie?.name || activeMovie?.title || "Featured Movie";
  const rating = activeMovie?.rating || activeMovie?.imdb || "N/A";
  const releaseYear =
    activeMovie?.releaseYear || activeMovie?.year || activeMovie?.release_year || "";
  const genre = activeMovie?.genre || "";
  const description =
    activeMovie?.desc || "Stream this title now on Netflix.";

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePlayFeatured = () => {
    navigate("/watch", { state: { movie: activeMovie } });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <div className="netfilx">
      <Sidebar />
      <main className="main">
        <section
          className="hero"
          aria-label="Featured movies carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="home-topbar">
            <img src={netflixLogo} alt="Netflix" className="home-brand-logo" />
            <button
              type="button"
              className="home-logout-btn"
              onClick={handleLogout}
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
          <img
            key={heroImage}
            src={heroImage}
            alt={title}
            className="hero-bg-img"
            onError={() => {
              if (primaryHeroImage !== defaultHeroBg) {
                setFailedImgSrc(primaryHeroImage);
              }
            }}
          />
          <div className="hero-gradient" aria-hidden="true" />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                className="hero-nav-btn hero-nav-prev"
                onClick={handlePrevSlide}
                aria-label="Previous featured movie"
              >
                ‹
              </button>
              <button
                type="button"
                className="hero-nav-btn hero-nav-next"
                onClick={handleNextSlide}
                aria-label="Next featured movie"
              >
                ›
              </button>
            </>
          )}

          <div className="hero-content">
            <span className="hero-featured-badge">
              {movies.length > 0 ? "Featured From Library" : "Featured"}
            </span>
            <h1 className="hero-title">{title}</h1>

            <div className="hero-stats">
              <div className="imdb-box">
                <img src={Im} alt="IMDb" className="imdb" />
                <p>{rating}</p>
              </div>
              {releaseYear && <span className="hero-meta-chip">{releaseYear}</span>}
              {genre && <span className="hero-meta-chip">{genre}</span>}
            </div>

            <p className="hero-desc">{description}</p>

            <div className="hero-button">
              <button
                type="button"
                className="playbutton"
                onClick={handlePlayFeatured}
              >
                Play
              </button>
              <button
                type="button"
                className="trilerbutton"
                onClick={() => setShowTrailer(true)}
              >
                Watch Trailer
              </button>
              <button
                type="button"
                className={`hero-list-btn ${savedInList ? "is-saved" : ""}`}
                onClick={() => toggleMyList(activeMovie)}
              >
                {savedInList ? "✓ In My List" : "+ My List"}
              </button>
            </div>
          </div>

          {slides.length > 1 && (
            <div className="hero-dots" role="tablist" aria-label="Carousel slides">
              {slides.map((slide, index) => (
                <button
                  key={slide._id || slide.id || slide.name || index}
                  type="button"
                  role="tab"
                  aria-selected={index === safeIndex}
                  aria-label={`Show ${slide.name || `slide ${index + 1}`}`}
                  className={`hero-dot ${index === safeIndex ? "is-active" : ""}`}
                  onClick={() => setActiveSlideIndex(index)}
                />
              ))}
            </div>
          )}
        </section>

        <section className="home-section">
          <MovieCard
            title="New This Week"
            movies={movies}
            isLoading={isLoading}
            errorMessage={errorMessage}
          />

          {movies.length > 0 && (
            <MovieCard title="Trending Now" movies={trendingMovies} />
          )}
        </section>
      </main>

      {showTrailer && (
        <TrailerModal
          movie={activeMovie}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </div>
  );
}

export default Home;
