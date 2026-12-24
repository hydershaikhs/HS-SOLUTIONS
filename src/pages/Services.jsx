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

const serviceIconMap = {
  Code2,
  Clapperboard,
  Share2,
};
import { services, websiteTypes } from '../data/services.js';
import { servicesDetailImages } from '../data/servicesDetailImages.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Services.css';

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

  const openForService = (title) => {
    setSelectedService(title);
    setModalOpen(true);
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
            Clean websites, AI-powered video &amp; garment model production, UGC AI ads, Premiere Pro &amp; Claude Code motion graphics, and structured social media management — all delivered by one accountable team.
          </p>

          <nav className="service-jump-nav" aria-label="Jump to service">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="jump-pill">
                <span>{s.number}</span> {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ALTERNATING SERVICE ROWS */}
      <section className="section section-white">
        <div className="container service-rows-stack">
          {services.map((s, idx) => {
            const Icon = serviceIconMap[s.icon];
            const isReverse = idx % 2 === 1;
            return (
              <Reveal key={s.slug} delay={idx * 40}>
                <article
                  id={s.slug}
                  className={`service-split-row ${isReverse ? 'is-reverse' : ''}`}
                >
                  <div className="service-split-media protected-media">
                    <img src={servicesDetailImages[s.slug]} alt={s.title} loading="lazy" draggable={false} />
                    <div className="media-shield" aria-hidden="true" />
                    <span className="service-split-num">{s.number}</span>
                  </div>

                  <div className="service-split-content">
                    <div className="service-meta-line">
                      <div className="service-icon-pill">
                        {Icon && <Icon size={20} />}
                      </div>
                      <span className="service-cat-badge">{s.badge}</span>
                    </div>

                    <h2>{s.title}</h2>
                    <p className="service-split-short">{s.short}</p>
                    <p className="service-split-detail">{s.detail}</p>

                    <div className="service-deliverables-panel">
                      <h4>What&rsquo;s Included</h4>
                      <ul>
                        {s.deliverables.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={15} className="icon-accent flex-shrink-0" />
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

                    <div className="service-split-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => openForService(s.title)}
                      >
                        <Calendar size={15} /> Discuss {s.title} <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* WEBSITE TYPES FOCUS STRIP */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Website Specialization</span>
            <h2>Types Of Websites We Build</h2>
            <p>Focused, fast, mobile-first web experiences tailored to your brand and deployed cleanly on Vercel.</p>
          </div>

          <div className="web-types-grid">
            {websiteTypes.map((wt, idx) => (
              <Reveal key={wt.title} delay={idx * 65} className="grid-stretch">
                <div className="web-type-card surface-card">
                  <div className="web-type-top">
                    <div className="web-type-icon">
                      <Globe size={18} />
                    </div>
                    <span className="web-type-tag">{wt.tag}</span>
                  </div>
                  <h3>{wt.title}</h3>
                  <p>{wt.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section section-white">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Custom Scope</span>
              <h2>Need a combined web, AI video, and growth package?</h2>
              <p>Share your requirements and we will put together a tailored scope with clear deliverables and pricing.</p>
            </div>
            <div className="cta-band-actions">
              <button
                type="button"
                className="btn btn-accent"
                onClick={() => openForService('Complete Digital Package')}
              >
                Request Proposal <ArrowRight size={16} />
              </button>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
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
