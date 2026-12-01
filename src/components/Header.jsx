import { useState, useRef, useEffect } from "react";
import { navLinks } from "../data/index.js";
import "../styles/header.css";

export default function Header({ cartCount, onCartOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const mobileNavRef = useRef(null);

  // Close mobile menu when a nav link is clicked
  function handleNavClick() {
    setMenuOpen(false);
  }

  // Close mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(e) {
      if (
        mobileNavRef.current &&
        !mobileNavRef.current.contains(e.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [menuOpen]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="header" role="banner">
      <div className="container">
        <div className="header__inner">
          {/* Logo */}
          <a href="#" className="header__logo" aria-label="TableTap — home">
            <div className="header__logo-icon" aria-hidden="true">TT</div>
            <span className="header__logo-text">TableTap</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="header__nav" aria-label="Main navigation">
            <ul className="header__nav-list" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="header__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right-side actions */}
          <div className="header__actions">
            {/* Cart button */}
            <button
              className="header__cart-btn"
              onClick={onCartOpen}
              aria-label={
                cartCount > 0
                  ? `Open cart, ${cartCount} item${cartCount !== 1 ? "s" : ""}`
                  : "Open cart, empty"
              }
              id="cart-open-btn"
            >
              {/* Shopping cart icon (inline SVG, role=img suppressed — label on button) */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && (
                <span className="header__cart-badge" aria-hidden="true">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              ref={hamburgerRef}
              className="header__hamburger"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="header__hamburger-bar" aria-hidden="true" />
              <span className="header__hamburger-bar" aria-hidden="true" />
              <span className="header__hamburger-bar" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <nav
        id="mobile-nav"
        ref={mobileNavRef}
        className={`header__mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul className="header__mobile-nav-list" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="header__mobile-nav-link"
                onClick={handleNavClick}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
