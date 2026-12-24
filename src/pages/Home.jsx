import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  Clock,
  Code2,
  Layers,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  Calendar,
} from 'lucide-react';

const serviceIconMap = {
  Code2,
  Clapperboard,
  Share2,
};
import heroShowcase from '../assets/generated/hero-showcase.webp';
import { services } from '../data/services.js';
import { serviceImages } from '../data/serviceImages.js';
import { caseStudies } from '../data/caseStudies.js';
import { teamMembers } from '../data/team.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import FaqItem from '../components/FaqItem.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './Home.css';

const capabilityStrip = [
  'Portfolio Websites',
  'E-Commerce Stores',
  'Personal Portfolios',
  'AI Garment Videos',
  'UGC AI Ads',
  'Premiere Pro Editing',
  'Claude Code Motion Graphics',
  'Social Media Management',
];

const pillars = [
  {
    icon: Layers,
    title: 'Software-Grade Structure',
    desc: 'Every website and digital system is cleanly architected, mobile-first, fast-loading, and ready to scale on Vercel.',
  },
  {
    icon: Sparkles,
    title: 'AI + Creative Production',
    desc: 'We blend hands-on editing with AI video generation and garment model-look production to deliver studio visuals faster.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Account Ownership',
    desc: 'You keep complete ownership of your code repository, domain, social profiles, video assets, and analytics data.',
  },
  {
    icon: Clock,
    title: 'Direct Founder & Lead Access',
    desc: 'Work directly with Hyder Shaikh and Abdul Rafay Shaikh with clear timelines and under-24-hour response times.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    text: 'We align on your business goals, target audience, content needs, and required deliverables before starting.',
  },
  {
    step: '02',
    title: 'Design & Architecture',
    text: 'We map out page structure, brand styling, creative concepts, or ad funnel strategy for your review.',
  },
  {
    step: '03',
    title: 'Build & Production',
    text: 'Websites are engineered cleanly, AI visuals and videos are produced, and campaigns are assembled with care.',
  },
  {
    step: '04',
    title: 'Launch & Elevation',
    text: 'We deploy to Vercel or launch live channels, test across devices, and refine performance around real feedback.',
  },
];

const faqs = [
  {
    q: 'What types of websites does HS Solutions build?',
    a: 'We specialize in three core website types: business and agency portfolio websites, modern e-commerce storefronts, and custom personal portfolio websites for founders, creators, and freelancers — all responsive and ready for Vercel deployment.',
  },
  {
    q: 'What is included in your Video Editing & AI Production service?',
    a: 'We run two dedicated production tracks: (1) AI Videos, AI Garment & Modern Model-Look Reels, UGC AI Videos, and Direct-Response UGC Ads; and (2) Adobe Premiere Pro commercial edits paired with custom code-driven motion graphics crafted using Claude Code & Antigravity.',
  },
  {
    q: 'Do you handle both creative production and social media management?',
    a: 'Yes. We plan monthly content calendars, design branded posts, produce the AI and edited reels, write captions, schedule publishing, and manage day-to-day social presence cleanly.',
  },
  {
    q: 'Can you add our existing projects or custom branding later?',
    a: 'Yes. Our website architecture uses clean, centralized data files so new portfolio items, live URLs, team photos, and service updates can be added cleanly anytime.',
  },
  {
    q: 'How do we start a project with HS Solutions?',
    a: 'Book a quick strategy call using the button below or message us directly on WhatsApp. We reply within 24 hours with a clear plan, scope, and timeline.',
  },
];

const featuredHomeWork = [
  caseStudies.find((c) => c.slug === 'ai-videos-ugc-ads'),
  caseStudies.find((c) => c.slug === 'video-editing-motion-graphics'),
  caseStudies.find((c) => c.slug === 'ecommerce-storefront'),
].filter(Boolean);

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-grid">
            <Reveal direction="left" className="hero-copy">
              <span className="badge-soft hero-badge">
                <span className="badge-dot" /> HS Solutions &bull; {siteConfig.tagline}
              </span>

              <h1 className="hero-title">
                Modern Websites, <span className="accent-text">AI Visuals</span> &amp; Growth Systems Built To Perform
              </h1>

              <p className="hero-sub">
                A software and digital studio crafting portfolio, e-commerce, and personal websites alongside AI videos &amp; garment model reels, UGC AI ads, Premiere Pro &amp; Claude Code motion graphics, and social media management.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setModalOpen(true)}
                >
                  <Calendar size={16} /> Book Strategy Call <ArrowRight size={16} />
                </button>
                <Link to="/portfolio" className="btn btn-outline">
                  Explore Portfolio <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> Vercel-Ready Web Builds
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> AI Video &amp; Model Look
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} className="icon-accent" /> Direct Team Support
                </span>
              </div>
            </Reveal>

            <Reveal direction="right" className="hero-visual-wrap">
              <div className="hero-frame">
                <div className="hero-frame-bar">
                  <div className="frame-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="frame-url">hs-solutions.vercel.app</span>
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
                  <Zap size={16} />
                </div>
                <div>
                  <strong>3 Core Divisions</strong>
                  <span>Web &bull; AI Video &bull; Social</span>
                </div>
              </div>

              <div className="hero-float-chip hero-float-bottom">
                <div className="float-chip-icon">
                  <Users size={16} />
                </div>
                <div>
                  <strong>Under 24h SLA</strong>
                  <span>Direct founder communication</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Minimal Capabilities Strip */}
          <div className="capability-strip" aria-label="Capabilities">
            <span className="capability-strip-label">What We Deliver</span>
            <div className="capability-chips">
              {capabilityStrip.map((item) => (
                <span key={item} className="capability-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SERVICES OVERVIEW (2 × 2 SYMMETRIC GRID)
          ============================================================ */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <span className="eyebrow">Core Services</span>
              <h2>Everything Your Brand Needs Under One Roof</h2>
              <p>Three focused disciplines engineered to help businesses look sharper online, produce faster, and grow consistently.</p>
            </div>
            <Link to="/services" className="btn btn-outline">
              Full Service Details <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-services-grid">
            {services.map((s, idx) => {
              const Icon = serviceIconMap[s.icon];
              return (
                <Reveal key={s.slug} delay={idx * 70} className="grid-stretch">
                  <article className="home-service-card surface-card">
                    <div className="home-service-media protected-media">
                      <img src={serviceImages[s.slug]} alt={s.title} loading="lazy" draggable={false} />
                      <div className="media-shield" aria-hidden="true" />
                      <span className="home-service-num">{s.number}</span>
                      <span className="home-service-badge">{s.badge}</span>
                    </div>

                    <div className="home-service-body">
                      <div className="home-service-title-row">
                        <div className="service-icon-pill">
                          {Icon && <Icon size={20} />}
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
                        Explore {s.title} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          FEATURED PORTFOLIO PREVIEW
          ============================================================ */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <span className="eyebrow">Selected Work</span>
              <h2>Structured To Showcase Real Digital Craft</h2>
              <p>Explore playable AI videos, garment model-look reels, Premiere Pro edits, Claude Code motion graphics, and website showcases.</p>
            </div>
            <Link to="/portfolio" className="btn btn-primary">
              View All Projects <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-work-grid">
            {featuredHomeWork.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 75} className="grid-stretch">
                <Link to={item.showcaseId ? `/portfolio#${item.showcaseId}` : '/portfolio'} className="home-work-card surface-card">
                  <div className="home-work-media protected-media">
                    <img src={item.image} alt={item.title} loading="lazy" draggable={false} />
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
                      Inspect Project <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          WHY HS SOLUTIONS
          ============================================================ */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why HS Solutions</span>
            <h2>Built Like A Modern Technology Partner</h2>
            <p>Clear communication, modern AI-accelerated workflows, and accountable execution from discovery to launch.</p>
          </div>

          <div className="pillars-grid">
            {pillars.map((item, idx) => {
              const PillarIcon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 65} className="grid-stretch">
                  <div className="pillar-card surface-card">
                    <div className="pillar-icon-box">
                      <PillarIcon size={22} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW WE WORK (4-STEP PROCESS)
          ============================================================ */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Process</span>
            <h2>A Clear, Four-Step Delivery Workflow</h2>
            <p>No vague timelines or unnecessary complexity — just focused execution built around your goals.</p>
          </div>

          <div className="process-grid">
            {processSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 70} className="grid-stretch">
                <div className="process-card">
                  <span className="process-step-num">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          LEADERSHIP PREVIEW
          ============================================================ */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <span className="eyebrow">Leadership</span>
              <h2>Led Directly By The Partners</h2>
              <p>Every project is guided hands-on by our leadership team — no outsourced middlemen or hidden hand-offs.</p>
            </div>
            <Link to="/about" className="btn btn-outline">
              About Our Company <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-team-grid">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 80} className="grid-stretch">
                <article className="home-team-card surface-card">
                  <div className="home-team-avatar protected-media">
                    {member.photo ? (
                      <>
                        <img src={member.photo} alt={member.name} draggable={false} />
                        <div className="media-shield" aria-hidden="true" />
                      </>
                    ) : (
                      <div className="avatar-monogram" aria-label={member.name}>
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div className="home-team-info">
                    <span className="home-team-role">{member.role}</span>
                    <h3>{member.name}</h3>
                    <p>{member.bio}</p>
                    <div className="team-focus-tags">
                      {member.focus.map((tag) => (
                        <span key={tag} className="mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ SECTION
          ============================================================ */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Common Questions</h2>
            <p>Quick answers about our websites, AI production, marketing services, and onboarding process.</p>
          </div>

          <div className="faq-list">
            {faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          BOTTOM CTA BAND
          ============================================================ */}
      <section className="section section-surface home-cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Let&rsquo;s Build Together</span>
              <h2>Ready to launch your next website, AI visual, or campaign?</h2>
              <p>Tell us what you are building and our team will respond within 24 hours with a clear plan and estimate.</p>
            </div>
            <div className="cta-band-actions">
              <button type="button" className="btn btn-accent" onClick={() => setModalOpen(true)}>
                Start a Project <ArrowRight size={16} />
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

      <CalendlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
