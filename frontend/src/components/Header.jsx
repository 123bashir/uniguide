import React from "react";
import "./Header.css";
import { Link } from 'react-router-dom';

const Header = ({ onPrivacyClick }) => {
  const handleDevsClick = (e) => {
    e.preventDefault();
    if (onPrivacyClick) onPrivacyClick(false);
    setTimeout(() => {
      const devSection = document.querySelector('.developers-section');
      if (devSection) {
        devSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  const handleProgramClick = (e) => {
    e.preventDefault();
    if (onPrivacyClick) onPrivacyClick(false);
    setTimeout(() => {
      const progSection = document.querySelector('.programs-section');
      if (progSection) {
        progSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  const handleExcosClick = (e) => {
    e.preventDefault();
    if (onPrivacyClick) onPrivacyClick(false);
    setTimeout(() => {
      const excoSection = document.querySelector('.carousel-container');
      if (excoSection) {
        excoSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  const handlePrivacyClick = (e) => {
    e.preventDefault();
    if (onPrivacyClick) onPrivacyClick(true);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (onPrivacyClick) onPrivacyClick(false);
    else window.location.reload();
  };

  return (
    <header className="header sticky-header">
      <div className="header-content">
        <div className="header-left">
          <a href="#home" onClick={handleLogoClick} style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/nacoslogo.png" alt="Logo" className="header-logo-img" />
          </a>
          <span className="header-name">Nacos Northwest University Kano Chapter</span>
        </div>
        <nav className="header-nav">
          <a href="#privacy" className="header-link" onClick={handlePrivacyClick}>Privacy</a>
          <a href="#program" className="header-link" onClick={handleProgramClick}>Program</a>
          <a href="#excos" className="header-link" onClick={handleExcosClick}>Excos</a>
          <a href="#devs" className="header-link" onClick={handleDevsClick}>Devs</a>
        </nav>
        <div className="header-actions">
          <a
            className="header-btn outline"
            href="https://play.google.com/store/apps/details?id=com.smartshot.nacos"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            Download App
          </a>
          <Link to="/login" className="header-btn outline" style={{ textDecoration: 'none', display: 'inline-block' }}>Login</Link>
          <Link to="/register" className="header-btn outline" style={{ textDecoration: 'none', display: 'inline-block' }}>Register</Link>
        </div>
      </div>
    </header>
  );
};

export default Header; 