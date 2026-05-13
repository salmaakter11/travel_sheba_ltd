import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import $ from "jquery";

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  const setTheme = (theme) => {
    theme ??= localStorage.theme || "light";
    document.documentElement.dataset.theme = theme;
    localStorage.theme = theme;
  };

  const toggleTheme = () => {
    const current = localStorage.theme === "dark" ? "light" : "dark";
    setTheme(current);
  };

  useEffect(() => {
    // Initialize theme from localStorage
    setTheme();

    // Sticky header scroll effect
    const handleScroll = () => {
      const scroll = $(window).scrollTop();
      if (scroll < 400) {
        $(".header-sticky").removeClass("sticky-bar");
        $("#back-top").fadeOut(300);
      } else {
        $(".header-sticky").addClass("sticky-bar");
        $("#back-top").fadeIn(300);
      }
    };

    $(window).on("scroll", handleScroll);
    return () => $(window).off("scroll", handleScroll);
  }, []);

  return (
    <header className="header-area-two">
      {/* Top Header */}
      <div className="top-header-two">
       <a  target="_blank" href="https://maps.app.goo.gl/5MLhDA6FB5qXYmzZA">
         <h4 className="title text-center text-white m-0">
        Dhaka Trade Centre, 11th Floor, Suite No (A), 99 Kazi Nazrul Islam Avenue, Dhaka-1215
        </h4>
       </a>
        <div className="contact">
          <p className="pera">
            <i className="ri-phone-line" /> 01906-297808
          </p>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header header-sticky header-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="menu-wrapper">
                <div className="main-menu">
                  <nav>
                    <div className="d-flex justify-content-between align-items-center position-relative">
                      {/* Logo */}
                      <div className="logo">
                        <Link to="/" onClick={closeMobileMenu}>
                          <img
                            src="/assets/images/travel-logo.png"
                            alt="logo"
                            className="changeLogo"
                          />
                        </Link>
                      </div>

                      {/* Desktop Menu */}
                      <ul className="listing d-none d-lg-flex gap-4 mb-0" id="navigation">
                        <li className="single-list">
                          <NavLink
                            to="/"
                            className={({ isActive }) =>
                              isActive ? "single link-active" : "single"
                            }
                          >
                            Flight
                          </NavLink>
                        </li>
                        <li className="single-list">
                          <NavLink
                            to="/hotel"
                            className={({ isActive }) =>
                              isActive ? "single link-active" : "single"
                            }
                          >
                            Hotel
                          </NavLink>
                        </li>
                        <li className="single-list">
                          <NavLink
                            to="/holiday"
                            className={({ isActive }) =>
                              isActive ? "single link-active" : "single"
                            }
                          >
                            Holiday
                          </NavLink>
                        </li>
                        <li className="single-list">
                          <a
                            href="https://ekotamart.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="single"
                          >
                            Shop
                          </a>
                        </li>
                        <li className="single-list">
                          <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                              isActive ? "single link-active" : "single"
                            }
                          >
                            Contact
                          </NavLink>
                        </li>
                      </ul>

                      {/* Header Right */}
                      <div className="d-none d-lg-flex align-items-center gap-3">
                        <Link to="/login" className="btn-secondary-sm">
                          Sign In
                        </Link>
                        <button
                          onClick={toggleTheme}
                          className="ToggleThemeButton change-theme-mode border-0 bg-transparent"
                          aria-label="Toggle Theme Mode"
                        >
                          <i className="ri-sun-line" />
                        </button>
                      </div>

                      {/* Mobile Icons */}
                      <div className="d-block d-lg-none d-flex gap-3 align-items-center">
                        <button
                          onClick={toggleTheme}
                          className="ToggleThemeButton change-theme-mode border-0 bg-transparent"
                          aria-label="Toggle Theme"
                        >
                          <i className="ri-sun-line" />
                        </button>
                        <button
                          className="mobile-menu-toggle border-0 bg-transparent"
                          onClick={toggleMobileMenu}
                          aria-label="Toggle Menu"
                        >
                          <i className="ri-menu-line fs-4" />
                        </button>
                      </div>
                    </div>
                  </nav>
                </div>
              </div>

              {/* Mobile Menu */}
              {isMobileOpen && (
                <div className="mobile_menu d-lg-none mt-3">
                  <ul className="mobile-nav-list list-unstyled">
                    <li>
                      <NavLink to="/" onClick={closeMobileMenu}>
                        Flight
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/hotel" onClick={closeMobileMenu}>
                        Hotel
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/holiday" onClick={closeMobileMenu}>
                        Holiday
                      </NavLink>
                    </li>
                    <li>
                      <a
                        href="https://ekotamart.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMobileMenu}
                      >
                        Shop
                      </a>
                    </li>
                    <li>
                      <NavLink to="/contact" onClick={closeMobileMenu}>
                        Contact
                      </NavLink>
                    </li>
                    <li className="sign-btn">
                      <Link to="/login" onClick={closeMobileMenu}>
                        Sign In
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>


    </header>
  );
};

export default Header;
