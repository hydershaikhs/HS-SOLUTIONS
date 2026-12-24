import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  caseStudies,
  featuredProject,
  portfolioCategories,
} from '../data/caseStudies.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Portfolio.css';

const allProjects = [featuredProject, ...caseStudies];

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

  const filteredGridItems =
    activeFilter === 'All'
      ? caseStudies
      : allProjects.filter((item) => item.category === activeFilter);

  const countFor = (cat) =>
    cat === 'All'
      ? allProjects.length
      : allProjects.filter((item) => item.category === cat).length;

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> Selected Work &amp; Showcases
          </span>
          <h1>
            Built For <span className="accent-text">Clarity, Craft &amp; Conversion</span>
          </h1>
          <p>
            Explore our website builds, e-commerce and personal portfolio structures, AI garment model production, video editing, Meta Ads, and social media systems.
          </p>

          <div className="portfolio-summary-pills">
            <span className="summary-pill">
              <Layers size={15} className="icon-accent" /> {allProjects.length} Structured Showcases
            </span>
            <span className="summary-pill">
              <CheckCircle2 size={15} className="icon-accent" /> Web, AI Video, Ads &amp; Social
            </span>
          </div>
        </div>
      </section>

      <section className="section section-white portfolio-main">
        <div className="container">
          {/* Working Category Filters */}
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

          {/* Featured Flagship Card (Shown on All tab so the 3x2 grid below stays symmetric) */}
          {activeFilter === 'All' && (
            <Reveal>
              <article className="featured-project-card">
                <div className="featured-project-media">
                  <img src={featuredProject.image} alt={featuredProject.title} />
                  <span className="card-status-badge">{featuredProject.status}</span>
                </div>
                <div className="featured-project-body">
                  <div className="portfolio-meta">
                    <span className="portfolio-cat-tag">{featuredProject.category}</span>
                    <span className="portfolio-niche-tag">{featuredProject.clientType}</span>
                  </div>
                  <h2>{featuredProject.title}</h2>
                  <p>{featuredProject.summary}</p>
                  <div className="portfolio-tools-preview">
                    {featuredProject.tools.map((t) => (
                      <span key={t} className="mini-tool-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="featured-project-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSelectedStudy(featuredProject)}
                    >
                      View Case Study <ArrowRight size={15} />
                    </button>
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Live Site <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Symmetric Portfolio Grid */}
          <div className="portfolio-grid">
            {filteredGridItems.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 55} className="grid-stretch">
                <article className="portfolio-card surface-card">
                  <div className="portfolio-image-wrap">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className={`card-status-badge ${item.status === 'Live Project' ? 'is-live' : ''}`}>
                      {item.status}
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
                        Case Study <ArrowRight size={14} />
                      </button>
                      {item.liveUrl && (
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

          {filteredGridItems.length === 0 && (
            <div className="no-results-box">
              <p>No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-surface">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Start Your Project</span>
              <h2>Want a website or AI campaign built like this?</h2>
              <p>Share your reference links and goals — we will map out the right structure, timeline, and budget.</p>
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
          <div className="case-study-modal-card" onClick={(e) => e.stopPropagation()}>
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
                  {selectedStudy.status}
                </span>
              </div>
              <h2 id="cs-modal-title">{selectedStudy.title}</h2>
              <p className="cs-client-type">Ideal for: {selectedStudy.clientType}</p>
            </div>

            <div className="cs-modal-img-wrap">
              <img src={selectedStudy.image} alt={selectedStudy.title} />
            </div>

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
