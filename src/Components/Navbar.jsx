
import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiLogOut,
  FiGrid
} from "react-icons/fi";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(
        localStorage.getItem("isLoggedIn") === "true"
      );
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("improveUser");

    setIsLoggedIn(false);
    closeMenu();
    navigate("/login");
  };

  return (
    <nav className="main-navbar">
      <div className="navbar-container">

        <Link
          to="/"
          className="brand-logo"
          onClick={closeMenu}
        >
          improve<span>.</span>
        </Link>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/courses" onClick={closeMenu}>
            Courses
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/my-courses" onClick={closeMenu}>
              My Courses
            </NavLink>
          )}

          {isLoggedIn ? (
            <button
              className="mobile-login"
              onClick={handleLogout}
            >
              Logout <FiLogOut />
            </button>
          ) : (
            <Link
              to="/login"
              className="mobile-login"
              onClick={closeMenu}
            >
              Login <FiArrowUpRight />
            </Link>
          )}

        </div>

        <div className="navbar-actions">

          {isLoggedIn ? (
            <>
              <Link
                to="/dashboard"
                className="navbar-login"
                onClick={closeMenu}
              >
                <FiGrid /> Dashboard
              </Link>

              <button
                className="navbar-login"
                onClick={handleLogout}
              >
                Logout <FiLogOut />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="navbar-login"
                onClick={closeMenu}
              >
                Login <FiArrowUpRight />
              </Link>

              <Link
                to="/signup"
                className="navbar-login"
                onClick={closeMenu}
              >
                Sign Up <FiArrowUpRight />
              </Link>
            </>
          )}

        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
