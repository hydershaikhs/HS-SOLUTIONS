import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Film,
  Layers,
  Lock,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import {
  caseStudies,
  portfolioCategories,
} from '../data/caseStudies.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Portfolio.css';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  useEffect(() => {
    document.title = 'Portfolio | HS Solutions — Build • Create • Elevate';
  }, []);

  useEffect(() => {
    if (selectedStudy) {
      document.body.classList.add('modal-locked');
      const onKey = (e) => {
        if (e.key === 'Escape') setSelectedStudy(null);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.classList.remove('modal-locked');
        window.removeEventListener('keydown', onKey);
      };
    }
    return undefined;
  }, [selectedStudy]);

  const handlePlayStart = useCallback((e) => {
    const current = e.currentTarget;
    document.querySelectorAll('video').forEach((v) => {
      if (v !== current && !v.paused) {
        v.pause();
      }
    });
  }, []);

  const filteredGridItems =
    activeFilter === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  const countFor = (cat) =>
    cat === 'All'
      ? caseStudies.length
      : caseStudies.filter((item) => item.category === cat).length;

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> Selected Work &amp; Live Projects
          </span>
          <h1>
            Built For <span className="accent-text">Clarity, Craft &amp; Conversion</span>
          </h1>
          <p>
            Explore all of our real projects in one place — live portfolio websites, AI &amp; garment reels, Premiere Pro &amp; Claude Code motion graphics, and verified social media growth.
          </p>

          <div className="portfolio-summary-pills">
            <span className="summary-pill">
              <Layers size={14} className="icon-accent" /> {caseStudies.length} Real Projects
            </span>
            <span className="summary-pill">
              <Film size={14} className="icon-accent" /> 9 Playable Video Reels Inside Case Studies
            </span>
            <span className="summary-pill">
              <Lock size={13} className="icon-accent" /> Protected Media Previews
            </span>
          </div>
        </div>
      </section>

      {/* UNIFIED PORTFOLIO PROJECT GRID */}
      <section className="section section-white portfolio-main">
        <div className="container">
          <div className="filter-tabs-wrapper" role="tablist" aria-label="Filter portfolio by category">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`filter-tab-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                <span>{cat}</span>
                <span className="filter-count">{countFor(cat)}</span>
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {filteredGridItems.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 55} className="grid-stretch">
                <article className="portfolio-card surface-card">
                  <div className="portfolio-image-wrap protected-media">
                    <img src={item.image} alt={item.title} loading="lazy" draggable={false} />
                    <div className="media-shield" aria-hidden="true" />
                    <span className={`card-status-badge ${item.status === 'Live Project' ? 'is-live' : ''}`}>
                      {item.badgeLabel || item.status}
                    </span>
                    {item.evidence && (
                      <span className="media-watermark">&copy; HS Solutions</span>
                    )}
                  </div>

                  <div className="portfolio-content">
                    <div className="portfolio-meta">
                      <span className="portfolio-cat-tag">{item.category}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="portfolio-card-desc">{item.summary}</p>

                    <div className="portfolio-tools-preview">
                      {item.tools.slice(0, 3).map((t) => (
                        <span key={t} className="mini-tool-chip">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="portfolio-card-actions">
                      <button
                        type="button"
                        className="card-text-btn"
                        onClick={() => setSelectedStudy(item)}
                      >
                        {item.videos ? (
                          <>
                            <Play size={13} /> Watch Reels &amp; Details
                          </>
                        ) : item.evidence ? (
                          <>
                            View Proof &amp; Metrics <ArrowRight size={14} />
                          </>
                        ) : (
                          <>
                            Case Study <ArrowRight size={14} />
                          </>
                        )}
                      </button>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-live-link"
                        >
                          Live Site <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div className="cta-band-copy">
                <span className="eyebrow eyebrow-light">Start Your Project</span>
                <h2>Want websites, AI reels, motion graphics, or social growth like this?</h2>
                <p>Share your requirements or product photos — we will respond within 24 hours with a clear plan.</p>
              </div>
              <div className="cta-band-actions">
                <button type="button" className="btn btn-accent" onClick={() => setCalendlyOpen(true)}>
                  Book Strategy Call <ArrowRight size={15} />
                </button>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <MessageCircle size={15} /> WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Case Study Modal (Displays live screenshots, Social Media evidence & stats, or playable 9:16 reels) */}
      {selectedStudy && (
        <div
          className="case-study-modal-overlay"
          onClick={() => setSelectedStudy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-modal-title"
        >
          <div
            className={`case-study-modal-card ${selectedStudy.videos || selectedStudy.evidence ? 'is-wide' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedStudy(null)}
              aria-label="Close case study"
            >
              <X size={20} />
            </button>

            <div className="cs-modal-header">
              <div className="portfolio-meta">
                <span className="portfolio-cat-tag">{selectedStudy.category}</span>
                <span className={`inline-status ${selectedStudy.status === 'Live Project' ? 'is-live' : ''}`}>
                  {selectedStudy.badgeLabel || selectedStudy.status}
                </span>
              </div>
              <h2 id="cs-modal-title">{selectedStudy.title}</h2>
              <p className="cs-client-type">Ideal for: {selectedStudy.clientType}</p>
            </div>

            {selectedStudy.stats && (
              <div className="social-stats-row modal-stats-row">
                {selectedStudy.stats.map((st) => (
                  <div key={st.label} className="social-stat-box">
                    <strong>{st.value}</strong>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedStudy.videos ? (
              <div className="modal-reels-grid">
                {selectedStudy.videos.map((v) => (
                  <div key={v.id} className="modal-reel-item">
                    <div
                      className="reel-player-wrap protected-media"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                    >
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        controlsList="nodownload noremoteplayback"
                        disablePictureInPicture
                        disableRemotePlayback
                        playsInline
                        preload="metadata"
                        className="reel-video"
                        onPlay={handlePlayStart}
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />
                      <span className="reel-badge">{v.badge}</span>
                      <span className="reel-duration">{v.format}</span>
                      <span className="media-watermark reel-watermark">&copy; HS Solutions</span>
                    </div>
                    <h4>{v.title}</h4>
                    <p>{v.subtitle}</p>
                    <small className="modal-reel-analysis">{v.analysis}</small>
                  </div>
                ))}
              </div>
            ) : selectedStudy.evidence ? (
              <div className={`evidence-grid cols-${selectedStudy.evidence.length} modal-evidence-grid`}>
                {selectedStudy.evidence.map((ev) => (
                  <figure key={ev.title} className="evidence-card">
                    <div className="evidence-img-wrap protected-media">
                      <img src={ev.image} alt={ev.title} draggable={false} />
                      <div className="media-shield" aria-hidden="true" />
                      <span className="media-watermark">&copy; HS Solutions</span>
                    </div>
                    <figcaption>
                      <strong>{ev.title}</strong>
                      <span>{ev.caption}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="cs-modal-img-wrap protected-media">
                <img src={selectedStudy.image} alt={selectedStudy.title} draggable={false} />
                <div className="media-shield" aria-hidden="true" />
                <span className="media-watermark">&copy; HS Solutions</span>
              </div>
            )}

            <div className="cs-details-grid">
              <div className="cs-box">
                <h3>Objective</h3>
                <p>{selectedStudy.goal}</p>
              </div>
              <div className="cs-box">
                <h3>Approach &amp; Build</h3>
                <p>{selectedStudy.solution}</p>
              </div>
            </div>

            <div className="cs-deliverables">
              <h4>Deliverables Included</h4>
              <ul>
                {selectedStudy.deliverables.map((d) => (
                  <li key={d}>
                    <CheckCircle2 size={15} className="icon-accent flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cs-modal-footer">
              <div className="portfolio-tools-preview">
                {selectedStudy.tools.map((t) => (
                  <span key={t} className="mini-tool-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="cs-footer-actions">
                {selectedStudy.liveUrl && (
                  <a
                    href={selectedStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Visit Live Site <ExternalLink size={14} />
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setSelectedStudy(null);
                    setCalendlyOpen(true);
                  }}
                >
                  Request Similar Project <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CalendlyModal isOpen={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
    </>
  );
}
