import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Calendar,
  Clapperboard,
  Code2,
  Globe,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { services, websiteTypes } from '../data/services.js';
import { servicesDetailImages } from '../data/servicesDetailImages.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Services.css';

const serviceIconMap = {
  Code2,
  Clapperboard,
  Share2,
};

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const location = useLocation();

  useEffect(() => {
    document.title = 'Services | HS Solutions — Web, AI Video, Motion & Social Media';
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }, [location.hash]);

  const openForService = (serviceName) => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> What We Build &amp; Manage
          </span>
          <h1>
            Full-Spectrum <span className="accent-text">Digital &amp; Software</span> Services
          </h1>
          <p>
            Clean websites, AI-powered video &amp; garment model reels, UGC AI ads, Premiere Pro &amp; Claude Code motion graphics, and structured social media management.
          </p>

          <nav className="service-quick-nav" aria-label="Jump to service section">
            {services.map((s) => (
              <button
                key={s.slug}
                type="button"
                className="service-jump-pill"
                onClick={() => scrollToSection(s.slug)}
              >
                <span className="jump-num">{s.number}</span> {s.title}
              </button>
            ))}
            <button
              type="button"
              className="service-jump-pill"
              onClick={() => scrollToSection('website-types')}
            >
              Website Builds
            </button>
          </nav>
        </div>
      </section>

      {/* CORE SERVICES — SINGLE ROW (3 COLUMNS ON DESKTOP) */}
      <section className="section section-white">
        <div className="container">
          <div className="services-row-grid">
            {services.map((s, idx) => {
              const Icon = serviceIconMap[s.icon];
              return (
                <Reveal key={s.slug} delay={idx * 75} className="grid-stretch">
                  <article id={s.slug} className="service-col-card surface-card">
                    <div className="service-col-media protected-media">
                      <img src={servicesDetailImages[s.slug]} alt={s.title} draggable={false} />
                      <div className="media-shield" aria-hidden="true" />
                      <span className="service-col-num">{s.number}</span>
                      <span className="service-col-badge">{s.badge}</span>
                    </div>

                    <div className="service-col-body">
                      <div className="service-col-head">
                        <div className="service-icon-pill">
                          {Icon && <Icon size={18} />}
                        </div>
                        <h2>{s.title}</h2>
                      </div>

                      <p className="service-col-short">{s.short}</p>
                      <p className="service-col-detail">{s.detail}</p>

                      <div className="service-col-deliverables">
                        <h4>What&rsquo;s Included</h4>
                        <ul>
                          {s.deliverables.map((item) => (
                            <li key={item}>
                              <CheckCircle2 size={14} className="icon-accent flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="service-tools-row">
                        {s.tools.map((t) => (
                          <span key={t} className="tool-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="btn btn-primary btn-full service-col-btn"
                        onClick={() => openForService(s.serviceOption)}
                      >
                        <Calendar size={14} /> Discuss {s.title} <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WEBSITE TYPES FOCUS ROW */}
      <section id="website-types" className="section section-surface website-types-anchor">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Website Specialization</span>
              <h2>Types Of Websites We Build</h2>
              <p>Focused, fast, mobile-first web experiences tailored to your brand and launched on your live domain.</p>
            </div>
          </Reveal>

          <div className="web-types-grid">
            {websiteTypes.map((wt, idx) => (
              <Reveal key={wt.title} delay={idx * 60} className="grid-stretch">
                <div className="web-type-card surface-card">
                  <div className="web-type-top">
                    <div className="web-type-icon">
                      <Globe size={17} />
                    </div>
                    <span className="web-type-tag">{wt.tag}</span>
                  </div>
                  <h3>{wt.title}</h3>
                  <p>{wt.desc}</p>
                  <button
                    type="button"
                    className="web-type-cta"
                    onClick={() => openForService(wt.serviceOption)}
                  >
                    Discuss Build <ArrowRight size={14} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section section-white">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div className="cta-band-copy">
                <span className="eyebrow eyebrow-light">Custom Scope</span>
                <h2>Need a combined web, AI video, and growth package?</h2>
                <p>Share your requirements and we will send a tailored scope with clear deliverables and pricing.</p>
              </div>
              <div className="cta-band-actions">
                <button
                  type="button"
                  className="btn btn-accent"
                  onClick={() => openForService('Complete Digital Package')}
                >
                  Request Proposal <ArrowRight size={15} />
                </button>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <MessageCircle size={15} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CalendlyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={selectedService}
      />
    </>
  );
}
