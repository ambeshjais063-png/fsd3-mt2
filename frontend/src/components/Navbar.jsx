import React from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="2.4" />
              <path
                d="M15.2 15.2L20 20"
                stroke="#38BDF8"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            <strong>Campus Lost &amp; Found</strong>
            <small>Student Recovery Portal</small>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) =>
              `nav-link nav-link-primary ${isActive ? 'active' : ''}`
            }
          >
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
