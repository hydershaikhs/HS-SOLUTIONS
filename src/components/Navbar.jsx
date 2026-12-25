import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import hsMarkNavy from '../assets/brand/hs-mark-navy.png';
import { siteConfig } from '../data/siteConfig.js';
import CalendlyModal from './CalendlyModal.jsx';
import './Navbar.css';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const progressRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      const bar = progressRef.current;
      if (bar) {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-locked', mobileOpen);
    if (!mobileOpen) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'scrolled' : ''} ${mobileOpen ? 'menu-open' : ''}`}>
        <div className="container navbar-container">
          {/* Transparent HS Mark + Crisp Wordmark */}
          <Link to="/" className="navbar-brand" aria-label="HS Solutions Home">
            <img src={hsMarkNavy} alt="HS Solutions" className="brand-mark" />
            <span className="brand-wordmark">
              <span className="brand-title">{siteConfig.shortName}</span>
              <span className="brand-tagline">BUILD &bull; CREATE &bull; ELEVATE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="navbar-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm navbar-cta-btn"
              onClick={() => setModalOpen(true)}
            >
              Book a Call <ArrowRight size={15} />
            </button>

            <button
              type="button"
              className={`mobile-toggle ${mobileOpen ? 'is-open' : ''}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={22} strokeWidth={2.25} /> : <Menu size={22} strokeWidth={2.25} />}
            </button>
          </div>
        </div>
        <div ref={progressRef} className="navbar-scroll-progress" aria-hidden="true" />
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
      >
        <nav className="mobile-nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowRight size={16} className="mobile-link-arrow" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => {
              setMobileOpen(false);
              setModalOpen(true);
            }}
          >
            Book Strategy Call <ArrowRight size={16} />
          </button>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-full"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
          <p className="mobile-drawer-meta">
            {siteConfig.location} &bull; {siteConfig.phoneDisplay}
          </p>
        </div>
      </aside>

      <CalendlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
