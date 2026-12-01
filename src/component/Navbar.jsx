import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import netflixLogo from '../assets/netflix-logo.webp';
import searchIcon from '../assets/magnifying-glass.svg';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="netflix-navbar">
      <div className="netflix-navbar-inner">
        <div className="netflix-navbar-left">
          <Link to="/home" className="netflix-navbar-brand" onClick={closeMenu}>
            <img src={netflixLogo} alt="Netflix" className="netflix-navbar-logo" />
          </Link>

          <nav
            className={`netflix-nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >
            <NavLink
              to="/home"
              onClick={closeMenu}
              className={({ isActive }) =>
                `netflix-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/movies"
              onClick={closeMenu}
              className={({ isActive }) =>
                `netflix-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              Movies
            </NavLink>
            <Link
              to="/movies"
              onClick={closeMenu}
              className="netflix-nav-link"
            >
              TV Shows
            </Link>
            <NavLink
              to="/trending"
              onClick={closeMenu}
              className={({ isActive }) =>
                `netflix-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              Trending
            </NavLink>
            <NavLink
              to="/my-list"
              onClick={closeMenu}
              className={({ isActive }) =>
                `netflix-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              My List
            </NavLink>
            <NavLink
              to="/search"
              onClick={closeMenu}
              className={({ isActive }) =>
                `netflix-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              Search
            </NavLink>
          </nav>
        </div>

        <div className="netflix-navbar-right">
          <Link
            to="/search"
            className="netflix-navbar-search-btn"
            aria-label="Go to Search page"
            onClick={closeMenu}
          >
            <img src={searchIcon} alt="" className="netflix-navbar-search-icon" />
          </Link>

          <button
            type="button"
            className="netflix-navbar-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="netflix-navbar-toggle-bar" />
            <span className="netflix-navbar-toggle-bar" />
            <span className="netflix-navbar-toggle-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
