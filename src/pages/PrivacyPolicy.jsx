import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig.js';
import './Legal.css';

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy | HS Solutions';
  }, []);

  return (
    <div className="legal-page">
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: December 2026</p>

      <p>
        {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This page explains what information we collect through this website and how we use it.
      </p>

      <h2>Information We Collect</h2>
      <ul>
        <li>Contact details you submit through our forms (name, email address, phone/WhatsApp number, selected service, and project message).</li>
        <li>Basic usage data such as pages visited, if analytics tools are configured later.</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To respond to your inquiry and discuss your website, creative, or marketing project.</li>
        <li>To improve our website and client experience.</li>
      </ul>

      <h2>Sharing Your Information</h2>
      <p>
        We do not sell or rent your personal information. Inquiry submissions are delivered directly to our business email so our team can respond to you.
      </p>

      <h2>Your Choices</h2>
      <p>
        You may contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> at any time to ask what information we hold about you or request deletion.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or via WhatsApp at {siteConfig.phoneDisplay}.
      </p>
    </div>
  );
}
