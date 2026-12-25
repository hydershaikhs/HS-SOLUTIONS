import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig.js';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return undefined;

    const obs = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle('footer-in-view', entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    obs.observe(footer);
    return () => {
      obs.disconnect();
      document.body.classList.remove('footer-in-view');
    };
  }, []);

  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with HS Solutions on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="whatsapp-svg-icon"
        fill="#ffffff"
        aria-hidden="true"
      >
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.417.638 4.687 1.754 6.654L2 30l7.583-1.722A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.46 11.46 0 0 1-5.957-1.664l-.427-.254-4.5 1.022.978-4.358-.279-.449A11.43 11.43 0 0 1 4.5 16c0-6.351 5.149-11.5 11.5-11.5S27.5 9.649 27.5 16 22.351 27.5 16 27.5zm6.38-8.618c-.35-.175-2.069-1.02-2.39-1.136-.32-.117-.553-.175-.786.175-.233.35-.902 1.136-1.106 1.37-.203.233-.408.262-.758.087-.35-.175-1.478-.545-2.815-1.737-1.04-.928-1.743-2.073-1.947-2.423-.203-.35-.022-.539.153-.713.157-.156.35-.408.525-.612.175-.204.233-.35.35-.583.117-.233.058-.437-.029-.612-.087-.175-.786-1.895-1.077-2.594-.283-.68-.571-.588-.786-.598-.203-.01-.437-.012-.671-.012s-.612.087-.932.437c-.32.35-1.223 1.195-1.223 2.913s1.253 3.378 1.428 3.61c.175.233 2.467 3.767 5.978 5.284.836.36 1.488.575 1.996.736.838.267 1.601.23 2.204.14.672-.1 2.069-.846 2.362-1.664.291-.816.291-1.516.204-1.664-.087-.146-.32-.233-.671-.408z" />
      </svg>
      <span className="whatsapp-tooltip">Chat on WhatsApp</span>
    </a>
  );
}
