import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Film,
  Layers,
  MessageCircle,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
  aiUgcShowcase,
  caseStudies,
  editingMotionShowcase,
  portfolioCategories,
} from '../data/caseStudies.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Portfolio.css';

function VideoReelCard({ video, onPlayStart }) {
  return (
    <article className="reel-card surface-card">
      <div className="reel-player-wrap">
        <video
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          className="reel-video"
          onPlay={onPlayStart}
        />
        <span className="reel-badge">{video.badge}</span>
        <span className="reel-duration">{video.format}</span>
      </div>
      <div className="reel-body">
        <h3>{video.title}</h3>
        <span className="reel-subtitle">{video.subtitle}</span>
        <p>{video.analysis}</p>
        <div className="reel-tags">
          {video.tags.map((tag) => (
            <span key={tag} className="mini-tool-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.title = 'Portfolio | HS Solutions — Build • Create • Elevate';
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash]);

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

  // Pause any other playing video so audio tracks never overlap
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

  const showAiUgcSection =
    activeFilter === 'All' || activeFilter === 'AI Videos & UGC Ads';
  const showEditingSection =
    activeFilter === 'All' || activeFilter === 'Video Editing & Motion Graphics';

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> Selected Work &amp; Live Reels
          </span>
          <h1>
            Built For <span className="accent-text">Clarity, Craft &amp; Conversion</span>
          </h1>
          <p>
            Watch real AI videos, modern AI garment model-look reels, UGC AI ads, Adobe Premiere Pro edits, and Claude Code &amp; Antigravity motion graphics — alongside our website and social media systems.
          </p>

          <div className="portfolio-summary-pills">
            <span className="summary-pill">
              <Film size={15} className="icon-accent" /> 9 Playable Video Reels
            </span>
            <span className="summary-pill">
              <Layers size={15} className="icon-accent" /> {caseStudies.length} Case Studies &amp; Showcases
            </span>
            <span className="summary-pill">
              <CheckCircle2 size={15} className="icon-accent" /> Web, AI Video &amp; Motion
            </span>
          </div>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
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
              <Reveal key={item.slug} delay={idx * 50} className="grid-stretch">
                <article className="portfolio-card surface-card">
                  <div className="portfolio-image-wrap">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className={`card-status-badge ${item.status === 'Live Project' ? 'is-live' : ''}`}>
                      {item.badgeLabel || item.status}
                    </span>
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
                            <Play size={13} /> Watch &amp; Case Study
                          </>
                        ) : (
                          <>
                            Case Study <ArrowRight size={14} />
                          </>
                        )}
                      </button>
                      {item.showcaseId && (
                        <a href={`#${item.showcaseId}`} className="card-live-link">
                          Jump to Reels <ArrowUpRight size={14} />
                        </a>
                      )}
                      {!item.showcaseId && item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-live-link"
                        >
                          Live <ArrowUpRight size={14} />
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

      {/* SHOWCASE 01: AI VIDEOS, AI GARMENT MODEL-LOOK & UGC ADS */}
      {showAiUgcSection && (
        <section id={aiUgcShowcase.id} className="section section-surface showcase-section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{aiUgcShowcase.eyebrow}</span>
              <h2>{aiUgcShowcase.title}</h2>
              <p>{aiUgcShowcase.subtitle}</p>
            </div>

            <div className="showcase-pillars-grid cols-4">
              {aiUgcShowcase.pillars.map((p) => (
                <div key={p.label} className="showcase-pillar-card">
                  <Sparkles size={16} className="icon-accent" />
                  <h3>{p.label}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="reels-grid reels-grid-5">
              {aiUgcShowcase.videos.map((v) => (
                <VideoReelCard key={v.id} video={v} onPlayStart={handlePlayStart} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SHOWCASE 02: VIDEO EDITING & CLAUDE CODE / ANTIGRAVITY MOTION GRAPHICS */}
      {showEditingSection && (
        <section id={editingMotionShowcase.id} className="section section-white showcase-section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{editingMotionShowcase.eyebrow}</span>
              <h2>{editingMotionShowcase.title}</h2>
              <p>{editingMotionShowcase.subtitle}</p>
            </div>

            <div className="showcase-pillars-grid cols-2">
              {editingMotionShowcase.pillars.map((p) => (
                <div key={p.label} className="showcase-pillar-card">
                  <Film size={16} className="icon-accent" />
                  <h3>{p.label}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="reels-grid reels-grid-4">
              {editingMotionShowcase.videos.map((v) => (
                <VideoReelCard key={v.id} video={v} onPlayStart={handlePlayStart} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="section section-surface">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Start Your Project</span>
              <h2>Want AI reels, motion graphics, or a website like these?</h2>
              <p>Share your brand, product photos, or website references — we will plan the right scope and timeline.</p>
            </div>
            <div className="cta-band-actions">
              <button type="button" className="btn btn-accent" onClick={() => setCalendlyOpen(true)}>
                Book Strategy Call <ArrowRight size={16} />
              </button>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedStudy && (
        <div
          className="case-study-modal-overlay"
          onClick={() => setSelectedStudy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-modal-title"
        >
          <div
            className={`case-study-modal-card ${selectedStudy.videos ? 'is-wide' : ''}`}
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

            {selectedStudy.videos ? (
              <div className="modal-reels-grid">
                {selectedStudy.videos.map((v) => (
                  <div key={v.id} className="modal-reel-item">
                    <div className="reel-player-wrap">
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        playsInline
                        preload="metadata"
                        className="reel-video"
                        onPlay={handlePlayStart}
                      />
                      <span className="reel-badge">{v.badge}</span>
                    </div>
                    <h4>{v.title}</h4>
                    <p>{v.subtitle}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cs-modal-img-wrap">
                <img src={selectedStudy.image} alt={selectedStudy.title} />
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
