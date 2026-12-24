import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import logoFullWhite from '../assets/brand/hs-logo-full-white.png';
import { siteConfig } from '../data/siteConfig.js';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrap">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-link" aria-label="HS Solutions Home">
              <img src={logoFullWhite} alt="HS Solutions — Build • Create • Elevate" className="footer-logo" />
            </Link>
            <p className="brand-desc">
              A modern software and digital studio delivering portfolio, e-commerce, and personal websites alongside AI video &amp; garment model production, video editing, Meta Ads, and social media management.
            </p>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-wa-pill"
            >
              <MessageCircle size={16} /> Start a Conversation on WhatsApp
            </a>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services#web-development">Website Development</Link></li>
              <li><Link to="/services#video-ai-production">Video Editing &amp; AI Production</Link></li>
              <li><Link to="/services#meta-ads">Meta Ads</Link></li>
              <li><Link to="/services#social-media-management">Social Media Management</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/about">About &amp; Team</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h4>Get In Touch</h4>
            <div className="contact-item">
              <Mail size={16} className="footer-icon" />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <div className="contact-item">
              <MessageCircle size={16} className="footer-icon" />
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="contact-item">
              <Clock size={16} className="footer-icon" />
              <span>{siteConfig.hours}</span>
            </div>
            <div className="contact-item">
              <MapPin size={16} className="footer-icon" />
              <span>{siteConfig.location}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved. {siteConfig.tagline}.
          </p>

          <button type="button" className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
