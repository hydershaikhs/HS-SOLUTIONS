import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, Send, ShieldCheck, Calendar, MessageCircle } from 'lucide-react';
import { submitLead } from '../utils/submitLead.js';
import { buildWhatsAppInquiryUrl, serviceOptions, timelineOptions } from '../data/siteConfig.js';
import './CalendlyModal.css';

export default function CalendlyModal({
  isOpen,
  onClose,
  defaultService = '',
  defaultMessage = '',
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: defaultService || serviceOptions[0],
    timeline: timelineOptions[0],
    message: defaultMessage || '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: defaultService || serviceOptions[0],
        timeline: timelineOptions[0],
        message: defaultMessage || '',
      });
      setStatus('idle');
      setError('');
      document.body.classList.add('modal-locked');
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);
      return () => {
        clearTimeout(timer);
        document.body.classList.remove('modal-locked');
      };
    }
    document.body.classList.remove('modal-locked');
    return undefined;
  }, [isOpen, defaultService, defaultMessage]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await submitLead(formData, 'strategy');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <span className="badge-soft modal-badge">
            <Calendar size={13} className="icon-accent" /> Free Project Consultation
          </span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={19} />
          </button>
        </div>

        {status !== 'success' ? (
          <>
            <div className="modal-header">
              <h2 id="modal-title">Book a Strategy Call</h2>
              <p>Tell us about your website, video, or marketing goals. Our team replies within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="m-name">Full Name *</label>
                  <input
                    ref={nameInputRef}
                    id="m-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="m-email">Email Address *</label>
                  <input
                    id="m-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="m-phone">Phone / WhatsApp *</label>
                  <input
                    id="m-phone"
                    type="tel"
                    required
                    placeholder="+92 300 0000000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="m-service">Service Needed</label>
                  <select
                    id="m-service"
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
                <div className="form-group full-width">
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
                <div className="form-group full-width">
                  <label htmlFor="m-msg">Project Details</label>
                  <textarea
                    id="m-msg"
                    rows={3}
                    placeholder="Share your goals, references, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              </div>

              {status === 'error' && <p className="form-error">{error}</p>}

              <div className="modal-submit-actions">
                <button type="submit" className="btn btn-primary btn-full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending Request...' : <>Request Strategy Call <Send size={15} /></>}
                </button>
                <a
                  href={buildWhatsAppInquiryUrl(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-full"
                >
                  <MessageCircle size={15} /> Send Brief on WhatsApp
                </a>
              </div>
              <div className="privacy-note">
                <ShieldCheck size={14} /> Confidential &amp; direct — no spam, no long-term lock-ins.
              </div>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="success-icon-wrap">
              <CheckCircle2 size={54} className="icon-accent" />
            </div>
            <h2>Request Received</h2>
            <p>
              Thank you, <strong>{formData.name}</strong>. We have received your inquiry and will get back to{' '}
              <strong>{formData.email}</strong> within 24 hours.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done &amp; Return
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
