// prerender.js
// Generates route-specific static HTML shells after `vite build` for clean SEO on Vercel
// without requiring headless Chrome/Puppeteer.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, 'dist');
const indexPath = path.join(distPath, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const SITE_URL = 'https://hs-solutions.vercel.app';
const template = fs.readFileSync(indexPath, 'utf-8');

const routes = [
  {
    path: 'services',
    title: 'Services | HS Solutions — Web, AI Video, Motion &amp; Social Media',
    desc: 'Explore HS Solutions services: portfolio, e-commerce, and personal website development, AI video & garment model production, UGC AI ads, Premiere Pro & Claude Code motion graphics, and social media management.',
  },
  {
    path: 'portfolio',
    title: 'Portfolio | HS Solutions — Build • Create • Elevate',
    desc: 'Watch real AI videos, AI garment model-look reels, UGC AI ads, Adobe Premiere Pro edits, Claude Code & Antigravity motion graphics, and website showcases by HS Solutions.',
  },
  {
    path: 'about',
    title: 'About Us | HS Solutions — Digital &amp; Software Studio',
    desc: 'Learn about HS Solutions — a software and digital studio delivering websites, AI videos & garment model reels, UGC ads, motion graphics, and social media management from Hyderabad, Pakistan.',
  },
  {
    path: 'contact',
    title: 'Contact Us | HS Solutions — Start Your Project',
    desc: 'Contact HS Solutions to discuss a website build, AI video or garment model shoot, motion graphics edit, or social media management. Reply within 24 hours.',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | HS Solutions',
    desc: 'Privacy Policy for HS Solutions.',
  },
  {
    path: 'terms-conditions',
    title: 'Terms &amp; Conditions | HS Solutions',
    desc: 'Terms & Conditions governing HS Solutions website and client services.',
  },
  {
    path: 'cookie-policy',
    title: 'Cookie Policy | HS Solutions',
    desc: 'Cookie Policy for HS Solutions.',
  },
];

for (const route of routes) {
  const dir = path.join(distPath, route.path);
  fs.mkdirSync(dir, { recursive: true });
  const canonical = `${SITE_URL}/${route.path}`;

  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${route.desc}" />`);
  html = html.replace(/property="og:title"\s+content="[^"]*"/, `property="og:title" content="${route.title}"`);
  html = html.replace(/property="og:description"\s+content="[^"]*"/, `property="og:description" content="${route.desc}"`);
  html = html.replace(/property="og:url"\s+content="[^"]*"/, `property="og:url" content="${canonical}"`);
  html = html.replace(/name="twitter:title"\s+content="[^"]*"/, `name="twitter:title" content="${route.title}"`);
  html = html.replace(/name="twitter:description"\s+content="[^"]*"/, `name="twitter:description" content="${route.desc}"`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`);

  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`Generated dist/${route.path}/index.html`);
}
