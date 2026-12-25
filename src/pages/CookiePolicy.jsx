import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig.js';
import './Legal.css';

export default function CookiePolicy() {
  useEffect(() => {
    document.title = 'Cookie Policy | HS Solutions';
  }, []);

  return (
    <div className="legal-page">
      <h1>Cookie Policy</h1>
      <p className="legal-updated">Last updated: December 2026</p>

      <p>
        This website uses minimal cookies and similar technologies to ensure core functionality and understand site performance.
      </p>

      <h2>Types of Cookies</h2>
      <ul>
        <li>
          <strong>Essential cookies</strong> — needed for basic site navigation and reliability.
        </li>
        <li>
          <strong>Analytics cookies</strong> — help us understand which pages are visited so we can improve the site (only if analytics tools are added later).
        </li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>
        Most browsers allow you to manage or delete cookies through their settings. Blocking cookies may affect some site features.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </div>
  );
}
