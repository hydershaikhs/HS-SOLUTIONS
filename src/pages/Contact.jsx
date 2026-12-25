import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { submitLead } from '../utils/submitLead.js';
import {
  buildWhatsAppInquiryUrl,
  serviceOptions,
  siteConfig,
  timelineOptions,
} from '../data/siteConfig.js';
import './Contact.css';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service');
  const initialService = serviceOptions.includes(initialServiceParam)
    ? initialServiceParam
    : serviceOptions[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    timeline: timelineOptions[0],
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    document.title = 'Contact Us | HS Solutions — Start Your Project';
  }, []);

  useEffect(() => {
    if (initialServiceParam && serviceOptions.includes(initialServiceParam)) {
      setFormData((prev) => ({ ...prev, service: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? '' : curr));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links still work
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await submitLead(formData, 'contact');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setError('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: serviceOptions[0],
      timeline: timelineOptions[0],
      message: '',
    });
  };

  return (
    <>
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="badge-soft">
            <span className="badge-dot" /> Contact HS Solutions
          </span>
          <h1>
            Let&rsquo;s Build Something <span className="accent-text">Strong Together</span>
          </h1>
          <p>
            Share your project details for a website, AI video &amp; garment model reel, UGC ad, motion graphics edit, or social media management. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container contact-grid">
          {/* Sidebar Info */}
          <Reveal className="grid-stretch">
            <div className="contact-info-wrap">
              <span className="eyebrow">Direct Contact</span>
              <h2>Talk Directly With Our Team</h2>
              <p className="contact-lead-desc">
                Prefer a quick chat or have a project brief ready? Reach us directly by email, WhatsApp, or the form.
              </p>

              <div className="contact-cards-list">
                <div className="contact-card">
                  <div className="c-icon-wrap">
                    <Mail size={20} />
                  </div>
                  <div className="contact-card-body">
                    <strong>Email</strong>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </div>
                  <button
                    type="button"
                    className={`copy-chip-btn ${copiedKey === 'email' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('email', siteConfig.email)}
                    aria-label="Copy email address"
                  >
                    {copiedKey === 'email' ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                  </button>
                </div>

                <div className="contact-card">
                  <div className="c-icon-wrap">
                    <Phone size={20} />
                  </div>
                  <div className="contact-card-body">
                    <strong>Phone &amp; WhatsApp</strong>
                    <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-chip-btn ${copiedKey === 'phone' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('phone', siteConfig.phoneDisplay)}
                    aria-label="Copy phone number"
                  >
                    {copiedKey === 'phone' ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                  </button>
                </div>

                <div className="contact-card">
                  <div className="c-icon-wrap">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-card-body">
                    <strong>Location</strong>
                    <span>{siteConfig.location}</span>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="c-icon-wrap">
                    <Clock size={20} />
                  </div>
                  <div className="contact-card-body">
                    <strong>Working Hours</strong>
                    <span>{siteConfig.hours}</span>
                  </div>
                </div>
              </div>

              <div className="whatsapp-callout">
                <div className="wa-callout-icon">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4>Need a Faster Reply?</h4>
                  <p>Message us directly on WhatsApp to share links, videos, or website ideas right away.</p>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delay={100}>
            <div className="contact-form-card">
              {status !== 'success' ? (
                <form onSubmit={handleSubmit}>
                  <div className="form-head">
                    <h2>Send a Project Inquiry</h2>
                    <p>Tell us what you need and we will get back to you within 24 hours.</p>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="c-name">Full Name *</label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-email">Email Address *</label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="c-phone">Phone / WhatsApp *</label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        placeholder="+92 300 0000000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-service">Service Needed</label>
                      <select
                        id="c-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Preferred Timeline</label>
                    <div className="timeline-pills" role="group" aria-label="Preferred timeline">
                      {timelineOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`timeline-pill ${formData.timeline === opt ? 'is-selected' : ''}`}
                          aria-pressed={formData.timeline === opt}
                          onClick={() => setFormData({ ...formData, timeline: opt })}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-message">Tell Us About Your Project</label>
                    <textarea
                      id="c-message"
                      rows={5}
                      placeholder="Share your website idea, reference links, garment/video needs, or campaign goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {status === 'error' && <p className="form-error">{error}</p>}

                  <div className="contact-submit-actions">
                    <button type="submit" className="btn btn-primary btn-full" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending Message...' : <>Send Inquiry <Send size={16} /></>}
                    </button>
                    <a
                      href={buildWhatsAppInquiryUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-full"
                    >
                      <MessageCircle size={16} /> Send Brief on WhatsApp
                    </a>
                  </div>

                  <div className="form-privacy-note">
                    <ShieldCheck size={14} /> Your information is kept strictly private and used only to respond to your inquiry.
                  </div>
                </form>
              ) : (
                <div className="contact-success-state">
                  <div className="success-icon-wrap">
                    <CheckCircle2 size={60} className="icon-accent" />
                  </div>
                  <h2>Message Received</h2>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. We have received your inquiry about{' '}
                    <strong>{formData.service}</strong> and will reply to <strong>{formData.email}</strong> within 24 hours.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleReset}>
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
