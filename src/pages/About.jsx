import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { teamMembers } from '../data/team.js';
import { siteConfig } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import CalendlyModal from '../components/CalendlyModal.jsx';
import './About.css';

const values = [
  {
    icon: Target,
    title: 'Clarity Over Complexity',
    desc: 'We build clean websites, sharp visuals, and focused campaigns that your customers immediately understand and trust.',
  },
  {
    icon: Users,
    title: 'Direct Partner Access',
    desc: 'You work directly with founder Hyder Shaikh and team lead Abdul Rafay Shaikh — accountable leadership on every milestone.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Ownership & Transparency',
    desc: 'Your code, domains, creative assets, and social channels always remain 100% yours. Zero hidden lock-ins.',
  },
  {
    icon: Award,
    title: 'Modern AI-Powered Craft',
    desc: 'From Vercel web deployments to AI video and garment model-look production, we use modern workflows to move faster with better quality.',
  },
];

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    document.title = 'About Us | HS Solutions — Leadership & Vision';
  }, []);

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> About HS Solutions
          </span>
          <h1>
            Built To <span className="accent-text">Build, Create &amp; Elevate</span> Modern Brands
          </h1>
          <p>
            A focused software and digital studio combining website development, AI video &amp; garment model production, UGC ads, motion graphics, and social media management.
          </p>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="section section-white">
        <div className="container story-grid">
          <Reveal direction="left">
            <div className="story-copy">
              <span className="eyebrow">Who We Are</span>
              <h2>One Partner For Web, Creative &amp; Growth</h2>
              <p>
                Businesses often end up juggling separate vendors — one developer for a website, another editor for reels, another photographer for garment shoots, and another manager for social media.
              </p>
              <p>
                We built <strong>HS Solutions</strong> in <strong>{siteConfig.location}</strong> to bring everything together under one structured, partner-led roof: modern websites ready for Vercel, AI videos &amp; garment model production, UGC ads, Premiere Pro &amp; Claude Code motion graphics, and consistent social media management.
              </p>

              <div className="story-highlights">
                <div className="sh-item">
                  <CheckCircle2 size={17} className="icon-accent flex-shrink-0" />
                  <span>Portfolio, E-Commerce &amp; Personal Websites</span>
                </div>
                <div className="sh-item">
                  <CheckCircle2 size={17} className="icon-accent flex-shrink-0" />
                  <span>Video Editing, AI Videos &amp; Garment Model Look Production</span>
                </div>
                <div className="sh-item">
                  <CheckCircle2 size={17} className="icon-accent flex-shrink-0" />
                  <span>Premiere Pro Editing, Claude Code Motion Graphics &amp; Social Media</span>
                </div>
                <div className="sh-item">
                  <MapPin size={17} className="icon-accent flex-shrink-0" />
                  <span>Based in {siteConfig.location} — Serving Clients Worldwide</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="about-snapshot-card">
              <span className="snapshot-eyebrow">Company Snapshot</span>
              <h3>{siteConfig.name}</h3>
              <p className="snapshot-tagline">{siteConfig.tagline}</p>

              <div className="snapshot-list">
                <div className="snapshot-row">
                  <span>Core Services</span>
                  <strong>3 Divisions</strong>
                </div>
                <div className="snapshot-row">
                  <span>Web Builds</span>
                  <strong>Portfolio, Store &amp; Personal</strong>
                </div>
                <div className="snapshot-row">
                  <span>Response Time</span>
                  <strong>{siteConfig.responseSla}</strong>
                </div>
                <div className="snapshot-row">
                  <span>Deployment Stack</span>
                  <strong>React, Vite &amp; Vercel</strong>
                </div>
              </div>

              <button type="button" className="btn btn-primary btn-full" onClick={() => setModalOpen(true)}>
                Work With Us <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Team</span>
            <h2>Meet The Leadership</h2>
            <p>Two dedicated partners leading strategy, creative production, engineering workflows, and client delivery.</p>
          </div>

          <div className="team-cards-grid">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 90} className="grid-stretch">
                <article className="team-profile-card surface-card">
                  <div className="team-photo-box protected-media">
                    {member.photo ? (
                      <>
                        <img src={member.photo} alt={member.name} draggable={false} />
                        <div className="media-shield" aria-hidden="true" />
                      </>
                    ) : (
                      <div className="team-monogram-fill" aria-label={member.name}>
                        <span>{member.initials}</span>
                        <small>{siteConfig.name}</small>
                      </div>
                    )}
                  </div>

                  <div className="team-profile-body">
                    <span className="team-profile-role">{member.role}</span>
                    <h3>{member.name}</h3>
                    <p>{member.bio}</p>

                    <div className="team-tags-row">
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

      {/* CORE VALUES */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Standards</span>
            <h2>How We Work With Every Client</h2>
            <p>Practical engineering and creative standards that guide every website, reel, and campaign we ship.</p>
          </div>

          <div className="values-grid">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={idx * 65} className="grid-stretch">
                  <div className="value-card surface-card">
                    <div className="value-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{v.title}</h3>
                    <p>{v.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-surface">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Start A Conversation</span>
              <h2>Have a project in mind? Let&rsquo;s map it out together.</h2>
              <p>Reach out directly to Hyder and Abdul Rafay to discuss your website, AI video shoot, or growth campaign.</p>
            </div>
            <div className="cta-band-actions">
              <button type="button" className="btn btn-accent" onClick={() => setModalOpen(true)}>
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

      <CalendlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
