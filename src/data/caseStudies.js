import { portfolioImages } from './portfolioImages.js';
import { siteConfig } from './siteConfig.js';

/*
  HOW TO ADD OR UPDATE REAL CLIENT PROJECTS:
  1. Drop your screenshot/image into `src/assets/generated/` (16:9 ratio looks best).
  2. Import it inside `src/data/portfolioImages.js`.
  3. Add or update an entry below with `status: 'Live Project'` and your `liveUrl`.
  Filters on /portfolio automatically update based on the `category` value.
*/

export const portfolioCategories = [
  'All',
  'Website Development',
  'Video & AI Production',
  'Meta Ads',
  'Social Media',
];

export const featuredProject = {
  slug: 'agency-portfolio-website',
  title: 'Company & Agency Portfolio Website',
  category: 'Website Development',
  status: 'Service Showcase',
  clientType: 'Software Companies & Service Brands',
  image: portfolioImages['web-agency'],
  summary:
    'A clean, conversion-focused website architecture built for software companies, agencies, and B2B service providers — combining sharp brand identity, structured service pages, filterable portfolios, and fast Vercel deployment.',
  goal: 'Give modern companies a credible digital headquarters that explains services clearly, showcases work professionally, and converts visitors into direct inquiries.',
  solution:
    'Designed with modular React components, mobile-first navigation, responsive grid systems, clean SEO metadata, prerendered routes, and zero-backend AJAX inquiry forms ready for any Vercel domain.',
  deliverables: [
    'Custom UI & brand-aligned design system',
    'Home, Services, Portfolio, About & Contact architecture',
    'Filterable portfolio with project detail modal',
    'Mobile hamburger drawer & responsive layouts',
    'Vercel deployment, SEO tags & sitemap setup',
  ],
  tools: ['React', 'Vite', 'Responsive CSS', 'SEO Prerender', 'Vercel'],
  liveUrl: '',
};

export const caseStudies = [
  {
    slug: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Website Development',
    status: 'Live Project',
    clientType: 'Creators, Founders & Freelancers',
    image: portfolioImages['web-personal'],
    summary:
      'A refined, fast-loading personal portfolio website built to highlight skills, experience, video reels, downloadable CV, and direct client inquiry flows.',
    goal: 'Create a memorable personal brand website that helps creators, developers, and video editors win freelance clients and full-time roles.',
    solution:
      'Structured hero positioning, interactive portfolio sections, clean mobile navigation, direct WhatsApp/email contact actions, and instant Vercel hosting.',
    deliverables: [
      'Custom personal branding & hero layout',
      'Project showcase with modal / video previews',
      'CV download & direct contact integration',
      'Responsive desktop, tablet & mobile UX',
    ],
    tools: ['HTML / CSS / JS', 'React', 'Responsive Design', 'Vercel'],
    liveUrl: siteConfig.founderPortfolioUrl,
  },
  {
    slug: 'ecommerce-storefront',
    title: 'E-Commerce Storefront Website',
    category: 'Website Development',
    status: 'Service Showcase',
    clientType: 'Apparel, Modest Fashion & Retail Brands',
    image: portfolioImages['web-ecommerce'],
    summary:
      'A sleek, mobile-first online store blueprint designed for fashion and product brands — engineered for fast browsing, crisp product cards, and higher checkout confidence.',
    goal: 'Deliver a modern shopping experience that makes products look premium on mobile devices where most social-media buyers shop.',
    solution:
      'Built clean category navigation, structured product grids, visual merchandising blocks, clear trust cues, and fast asset delivery tailored for ad-driven traffic.',
    deliverables: [
      'Storefront homepage & collection grid UX',
      'Product detail layout & mobile cart flow',
      'Speed optimization for Meta Ads landing traffic',
      'WhatsApp / inquiry order integration option',
    ],
    tools: ['React', 'E-Commerce UX', 'Mobile-First CSS', 'Vercel'],
    liveUrl: '',
  },
  {
    slug: 'ai-garment-model-production',
    title: 'AI Garment & Model-Look Production',
    category: 'Video & AI Production',
    status: 'Service Showcase',
    clientType: 'Clothing, Hijab & Fashion Brands',
    image: portfolioImages['ai-garment'],
    summary:
      'Studio-style AI model photography and runway-look video production for garment brands — showcasing outfits realistically without expensive studio shoots.',
    goal: 'Help apparel and modest fashion brands turn simple garment photos into crisp lookbook visuals and scroll-stopping video reels.',
    solution:
      'Combined AI visual generation pipelines with post-production color matching, lighting consistency, and vertical reel editing tailored for Instagram, TikTok, and e-commerce stores.',
    deliverables: [
      'AI model-look product photography sets',
      'Short-form garment showcase video reels (9:16)',
      'Consistent studio lighting & backdrop direction',
      'Ready-to-upload catalog & ad variations',
    ],
    tools: ['AI Video Generation', 'Google Flow AI', 'AI Photo Direction', 'Premiere Pro'],
    liveUrl: '',
  },
  {
    slug: 'video-editing-ai-reels',
    title: 'Short-Form Reels & AI Video Editing',
    category: 'Video & AI Production',
    status: 'Service Showcase',
    clientType: 'Brands, Coaches & Content Creators',
    image: portfolioImages['video-ai-editing'],
    summary:
      'High-retention editing for Instagram Reels, TikTok, Shorts, and YouTube paired with custom AI video assets, clean motion captions, and sound design.',
    goal: 'Hold viewer attention from the first three seconds while maintaining a polished, brand-consistent visual standard.',
    solution:
      'Executed tight pacing cuts, purposeful B-roll, AI-generated visual scenes, clean typographic captions, color correction, and balanced audio mixing.',
    deliverables: [
      'Hook-driven short-form vertical edits',
      'Long-form YouTube editing & pacing',
      'AI promo & product storytelling clips',
      'Custom captions, sound design & color grade',
    ],
    tools: ['Adobe Premiere Pro', 'After Effects', 'CapCut Pro', 'Google Flow AI'],
    liveUrl: '',
  },
  {
    slug: 'meta-ads-growth-system',
    title: 'Meta Ads Campaign Architecture',
    category: 'Meta Ads',
    status: 'Service Showcase',
    clientType: 'Lead-Gen & E-Commerce Businesses',
    image: portfolioImages['meta-ads'],
    summary:
      'Structured Facebook & Instagram advertising setups built for measurable leads and sales — covering creative testing, audience layering, tracking, and reporting.',
    goal: 'Replace guesswork ad boosting with a disciplined campaign structure inside the client’s own Meta ad account.',
    solution:
      'Built clean campaign hierarchies, tested static and video/UGC creative angles, configured retargeting audiences and Pixel events, and monitored CPM, CPC, CTR, and ROAS.',
    deliverables: [
      'Full Meta Ads Manager setup & funnel structure',
      'Creative testing matrix (static, reels & UGC)',
      'Retargeting & lookalike audience setup',
      'Clear weekly performance & optimization reports',
    ],
    tools: ['Meta Ads Manager', 'Business Suite', 'Pixel / CAPI', 'Creative Testing'],
    liveUrl: '',
  },
  {
    slug: 'social-media-management-system',
    title: 'Social Media Management System',
    category: 'Social Media',
    status: 'Service Showcase',
    clientType: 'Growing Businesses & D2C Brands',
    image: portfolioImages['social-media'],
    summary:
      'End-to-end management across Instagram, Facebook, and LinkedIn with monthly content calendars, cohesive visual design, copywriting, and scheduling.',
    goal: 'Build a consistent, credible social presence that keeps audiences engaged and converts profile visitors into customers.',
    solution:
      'Planned structured monthly themes, produced branded carousels and reels, wrote clear conversion-focused captions, maintained reliable posting schedules, and tracked reach insights.',
    deliverables: [
      'Monthly content strategy & posting calendar',
      'Custom branded posts, carousels & stories',
      'Reels coordination, captions & hashtags',
      'Community engagement & monthly analytics',
    ],
    tools: ['Meta Business Suite', 'Canva Pro', 'Adobe Photoshop', 'Growth Analytics'],
    liveUrl: '',
  },
];
