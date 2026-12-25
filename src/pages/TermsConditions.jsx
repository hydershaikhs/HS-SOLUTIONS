import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig.js';
import './Legal.css';

export default function TermsConditions() {
  useEffect(() => {
    document.title = 'Terms & Conditions | HS Solutions';
  }, []);

  return (
    <div className="legal-page">
      <h1>Terms &amp; Conditions</h1>
      <p className="legal-updated">Last updated: December 2026</p>

      <p>
        These terms apply when you visit this website or engage {siteConfig.name} for services. By using this site or working with us, you agree to the terms below.
      </p>

      <h2>Our Services</h2>
      <p>
        {siteConfig.name} provides Website Development (portfolio, e-commerce, and personal portfolio websites), Video Editing &amp; AI Production (including AI videos, AI garment model-look reels, UGC AI ads, Adobe Premiere Pro editing, and Claude Code / Antigravity motion graphics), and Social Media Management. Exact scope, timelines, and pricing are agreed individually before each project begins.
      </p>

      <h2>Client Responsibilities</h2>
      <ul>
        <li>Providing accurate requirements, assets, and timely feedback needed to complete the work.</li>
        <li>Ensuring you hold the rights to any logos, product photos, footage, or materials supplied to us.</li>
      </ul>

      <h2>Payments &amp; Ownership</h2>
      <p>
        Payment milestones are agreed before starting each project. Upon full payment, completed deliverables belong to the client unless otherwise stated.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        Digital marketing and organic reach outcomes depend on multiple factors beyond any studio&rsquo;s direct control, and specific numerical outcomes cannot be guaranteed.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms periodically. Continued use of this website constitutes acceptance of the latest version.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </div>
  );
}
