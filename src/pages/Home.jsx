import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clapperboard,
  Clock,
  Code2,
  Layers,
  MessageCircle,
  Quote,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import heroShowcase from '../assets/generated/hero-showcase.webp';
import { services } from '../data/services.js';
import { serviceImages } from '../data/serviceImages.js';
import { caseStudies, clientReviews } from '../data/caseStudies.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import FaqItem from '../components/FaqItem.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Home.css';

const serviceIconMap = {
  Code2,
  Clapperboard,
  Share2,
};

const capabilityStrip = [
  { label: 'Portfolio Websites', to: '/services#web-development' },
  { label: 'E-Commerce Stores', to: '/services#website-types' },
  { label: 'Personal Portfolios', to: '/portfolio?project=shaikh-muhammad-rafay-portfolio' },
  { label: 'AI Garment Videos', to: '/portfolio?project=ai-videos-ugc-ads' },
  { label: 'UGC AI Ads', to: '/portfolio?project=ai-videos-ugc-ads' },
  { label: 'Premiere Pro Editing', to: '/portfolio?project=video-editing-motion-graphics' },
  { label: 'Claude Code Motion Graphics', to: '/portfolio?project=video-editing-motion-graphics' },
  { label: 'Social Media Management', to: '/portfolio?project=fr-software-social-media' },
];

const pillars = [
  {
    icon: Layers,
    title: 'Software-Grade Structure',
    desc: 'Every website is cleanly architected, mobile-first, fast-loading, and ready to scale smoothly on your live domain.',
  },
  {
    icon: Sparkles,
    title: 'AI + Creative Production',
    desc: 'We blend hands-on Premiere Pro editing with AI garment look reels, UGC ads, and Claude Code motion graphics.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Ownership',
    desc: 'Your code repository, domain, social profiles, video assets, and analytics data always stay 100% yours.',
  },
  {
    icon: Clock,
    title: 'Direct Team Support',
    desc: 'Work directly with our core team with clear timelines and under-24-hour replies.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    text: 'We align on your business goals, target audience, content needs, and exact deliverables.',
  },
  {
    step: '02',
    title: 'Design & Architecture',
    text: 'We structure layouts, visual style, creative scripts, or content calendars for your review.',
  },
  {
    step: '03',
    title: 'Build & Production',
    text: 'Websites are engineered cleanly, AI visuals and reels are edited, and brand posts are prepared.',
  },
  {
    step: '04',
    title: 'Launch & Elevation',
    text: 'We launch your website live on your domain or publish across channels, verify devices, and refine results.',
  },
];

const faqs = [
  {
    q: 'What types of websites does HS Solutions build?',
    a: 'We build company and agency portfolio websites, e-commerce storefronts, and personal portfolio websites — mobile-first, fast-loading, and ready to launch live on your custom domain.',
  },
  {
    q: 'What is included in Video Editing & AI Production?',
    a: 'Two focused tracks: (1) AI Videos, AI Garment Model-Look reels, UGC AI Videos, and Direct-Response UGC Ads; and (2) Adobe Premiere Pro commercial edits paired with custom Claude Code & Antigravity motion graphics.',
  },
  {
    q: 'How does your Social Media Management workflow work?',
    a: 'We handle monthly content calendars, branded graphics, short-form reels publishing, caption copywriting, and analytics tracking across Instagram, Facebook, LinkedIn, TikTok, and YouTube.',
  },
  {
    q: 'Can you showcase real websites or custom brand edits later?',
    a: 'Yes. Everything is modularly structured so new live website links, video reels, and social media case studies can be added cleanly anytime.',
  },
  {
    q: 'How fast can we start a project?',
    a: 'Book a quick call or message us on WhatsApp — we reply within 24 hours with a clear plan, timeline, and estimate.',
  },
];

const featuredHomeWork = [
  caseStudies.find((c) => c.slug === 'shaikh-muhammad-rafay-portfolio'),
  caseStudies.find((c) => c.slug === 'ai-videos-ugc-ads'),
  caseStudies.find((c) => c.slug === 'fr-software-social-media'),
].filter(Boolean);

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    document.title = 'HS Solutions | Build • Create • Elevate | Software & Digital Studio';
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="badge-soft hero-badge">
                <span className="badge-dot" /> HS Solutions &bull; {siteConfig.tagline}
              </span>

              <h1 className="hero-title">
                Modern Websites, <span className="accent-text">AI Visuals</span> &amp; Digital Craft Built To Perform
              </h1>

              <p className="hero-sub">
                A software and digital studio crafting portfolio, e-commerce, and personal websites alongside AI videos &amp; garment model reels, UGC AI ads, Premiere Pro &amp; Claude Code motion graphics, and social media management.
              </p>

              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
                  <Calendar size={15} /> Book Strategy Call <ArrowRight size={15} />
                </button>
                <Link to="/portfolio" className="btn btn-outline">
                  Explore Portfolio <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> Custom Live Websites
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> AI Video &amp; Garment Look
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> Direct Team Support
                </span>
              </div>
            </div>

            <div className="hero-visual-wrap">
              <div className="hero-frame">
                <div className="hero-frame-bar">
                  <div className="frame-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="frame-url">hssolutions.studio</span>
                  <span className="frame-pill">Studio</span>
                </div>
                <div className="hero-frame-media protected-media">
                  <img
                    src={heroShowcase}
                    alt="HS Solutions software and digital showcase across laptop and mobile"
                    draggable={false}
                  />
                  <div className="media-shield" aria-hidden="true" />
                </div>
              </div>

              <div className="hero-float-chip hero-float-top">
                <div className="float-chip-icon">
                  <Zap size={15} />
                </div>
                <div>
                  <strong>3 Core Divisions</strong>
                  <span>Web &bull; AI Video &bull; Social</span>
                </div>
              </div>

              <div className="hero-float-chip hero-float-bottom">
                <div className="float-chip-icon">
                  <Users size={15} />
                </div>
                <div>
                  <strong>Under 24h SLA</strong>
                  <span>Direct partner response</span>
                </div>
              </div>
              <div className="hero-mobile-metrics" aria-label="Studio Highlights">
                <div className="hero-mobile-metric">
                  <Zap size={14} className="icon-accent flex-shrink-0" />
                  <span><strong>3 Core Divisions:</strong> Web &bull; AI Video &bull; Social</span>
                </div>
                <div className="hero-mobile-metric">
                  <Users size={14} className="icon-accent flex-shrink-0" />
                  <span><strong>Under 24h SLA:</strong> Direct partner response</span>
                </div>
              </div>
            </div>
          </div>

          {/* Continuous Single-Line Marquee + Running Accent Beam */}
          <div className="capability-marquee" aria-label="What we deliver">
            <span className="capability-strip-label">What We Deliver</span>
            <div className="marquee-viewport">
              <div className="marquee-track">
                {[...capabilityStrip, ...capabilityStrip, ...capabilityStrip, ...capabilityStrip].map(
                  (item, idx) => (
                    <Link key={`${item.label}-${idx}`} to={item.to} className="capability-chip">
                      <span className="chip-dot" aria-hidden="true" />
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
            <div className="marquee-laser-line" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* OUR SERVICES — SINGLE ROW ON DESKTOP */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div className="section-head">
                <span className="eyebrow">What We Build &amp; Manage</span>
                <h2>Our Services</h2>
                <p>Websites, AI &amp; commercial video production, and social media management built to help brands grow.</p>
              </div>
              <Link to="/services" className="btn btn-outline btn-sm">
                Full Service Details <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="home-services-grid">
            {services.map((s, idx) => {
              const Icon = serviceIconMap[s.icon];
              return (
                <Reveal key={s.slug} delay={idx * 90} className="grid-stretch">
                  <article className="home-service-card surface-card">
                    <div className="home-service-media protected-media">
                      <img src={serviceImages[s.slug]} alt={s.title} draggable={false} />
                      <div className="media-shield" aria-hidden="true" />
                      <span className="home-service-num">{s.number}</span>
                      <span className="home-service-badge">{s.badge}</span>
                    </div>

                    <div className="home-service-body">
                      <div className="home-service-title-row">
                        <div className="service-icon-pill">
                          {Icon && <Icon size={18} />}
                        </div>
                        <h3>{s.title}</h3>
                      </div>

                      <p className="home-service-desc">{s.short}</p>

                      <ul className="home-service-list">
                        {s.deliverables.slice(0, 4).map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={14} className="icon-accent flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <Link to={`/services#${s.slug}`} className="home-service-link">
                        Explore {s.title} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED WORK PREVIEW */}
      <section className="section section-white">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div className="section-head">
                <span className="eyebrow">Selected Work</span>
                <h2>Live Sites, AI Reels &amp; Social Results</h2>
                <p>Explore live portfolio builds, AI &amp; Premiere Pro case studies, and verified social growth results.</p>
              </div>
              <Link to="/portfolio" className="btn btn-primary btn-sm">
                View Full Portfolio <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="home-work-grid">
            {featuredHomeWork.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 90} className="grid-stretch">
                <Link to={`/portfolio?project=${item.slug}`} className="home-work-card surface-card">
                  <div className="home-work-media protected-media">
                    <img src={item.image} alt={item.title} draggable={false} />
                    <div className="media-shield" aria-hidden="true" />
                    <span className={`work-status-pill ${item.status === 'Live Project' ? 'is-live' : ''}`}>
                      {item.badgeLabel || item.status}
                    </span>
                  </div>
                  <div className="home-work-body">
                    <span className="work-cat">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="home-work-cta">
                      Inspect Project <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY HS SOLUTIONS */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Why HS Solutions</span>
              <h2>Built Like A Modern Technology Partner</h2>
              <p>Clear communication, AI-accelerated production, and accountable execution from scope to launch.</p>
            </div>
          </Reveal>

          <div className="pillars-grid">
            {pillars.map((item, idx) => {
              const PillarIcon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 75} className="grid-stretch">
                  <div key={item.title} className="pillar-card surface-card">
                    <div className="pillar-icon-box">
                      <PillarIcon size={20} />
                    </div>
                    <div className="pillar-copy">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS */}
      <section className="section section-white">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Our Process</span>
              <h2>A Clear, Four-Step Delivery Workflow</h2>
              <p>Focused execution without vague timelines or unnecessary agency complexity.</p>
            </div>
          </Reveal>

          <div className="process-grid">
            {processSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 75} className="grid-stretch">
                <div className="process-card">
                  <span className="process-step-num">{step.step}</span>
                  <div className="process-copy">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">Client Reviews</span>
              <h2>Trusted By Growing Brands &amp; Creators</h2>
              <p>Feedback from clients we have supported across websites, video production, and organic social media.</p>
            </div>
          </Reveal>

          <div className="reviews-grid">
            {clientReviews.map((rev, idx) => (
              <Reveal key={rev.name} delay={idx * 85} className="grid-stretch">
                <article className="review-card surface-card">
                  <div className="review-top">
                    <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#2563EB" color="#2563EB" />
                      ))}
                    </div>
                    <span className="review-service-pill">{rev.service}</span>
                  </div>

                  <Quote size={20} className="review-quote-icon" />
                  <p className="review-text">&ldquo;{rev.quote}&rdquo;</p>

                  <div className="review-author">
                    <div className="review-avatar" aria-hidden="true">
                      {rev.name
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <strong>{rev.name}</strong>
                      <span>
                        {rev.role} &bull; {rev.company}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DARK MINIMALIST FAQ SECTION */}
      <section className="section section-navy faq-dark-section">
        <div className="container">
          <div className="faq-split-layout">
            <Reveal className="faq-intro">
              <span className="eyebrow eyebrow-light">Common Questions</span>
              <h2>Clear Answers Before We Start</h2>
              <p>
                Everything you need to know about our websites, AI video &amp; garment reels, motion graphics, and social management.
              </p>
              <div className="faq-intro-actions">
                <button type="button" className="btn btn-accent btn-sm" onClick={() => setModalOpen(true)}>
                  Book Strategy Call <ArrowRight size={14} />
                </button>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-sm"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={100} className="faq-list-wrap">
              <div className="faq-dark-list">
                {faqs.map((f, idx) => (
                  <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={idx === 0} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* COMPACT CTA BAND */}
      <section className="section section-white home-cta-section">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div className="cta-band-copy">
                <span className="eyebrow eyebrow-light">Let&rsquo;s Build Together</span>
                <h2>Ready to launch your next website, AI reel, or social system?</h2>
                <p>Share your requirements and we will reply within 24 hours with a clear plan and timeline.</p>
              </div>
              <div className="cta-band-actions">
                <button type="button" className="btn btn-accent" onClick={() => setModalOpen(true)}>
                  Start a Project <ArrowRight size={15} />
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

      <CalendlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
