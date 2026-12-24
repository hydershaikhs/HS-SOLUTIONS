import { portfolioImages } from './portfolioImages.js';
import { siteConfig } from './siteConfig.js';

/*
  HOW TO ADD OR UPDATE PROJECTS:
  - All 9 portfolio cards render in a clean 3×3 grid on desktop (zero orphan cards).
  - Real playable vertical reels live in `aiUgcShowcase` and `editingMotionShowcase`.
  - Real Social Media Management evidence galleries live in `socialMediaShowcase`.
*/

export const portfolioCategories = [
  'All',
  'Website Development',
  'AI Videos & UGC Ads',
  'Video Editing & Motion Graphics',
  'Social Media',
];

export const aiUgcShowcase = {
  id: 'ai-videos-ugc-ads',
  eyebrow: 'Video Showcase 01',
  title: 'AI Videos, AI Garment Look & UGC Ads',
  subtitle:
    'Five vertical 9:16 productions demonstrating AI brand narratives, modern AI garment model-look reels, talking-head AI presenters, and direct-response UGC AI ads.',
  pillars: [
    {
      label: 'AI Videos',
      desc: 'Cinematic brand storytelling and talking-head AI presenters tailored to your niche, office branding, and audience language.',
    },
    {
      label: 'AI Garment Videos',
      desc: 'Modern fashion model-look reels highlighting embroidery, fabric drape, and outfit styling without expensive studio shoots.',
    },
    {
      label: 'UGC AI Videos',
      desc: 'Relatable, native social-feed presenter clips designed to earn trust and hold attention within the first three seconds.',
    },
    {
      label: 'UGC Ads',
      desc: 'Structured hook → benefit → proof → CTA commercial edits crafted to stop the scroll and drive direct WhatsApp or store inquiries.',
    },
  ],
  videos: [
    {
      id: 'ugc-oud-ad',
      badge: 'UGC AI Ad',
      format: '9:16 • 34s',
      title: 'OUD AL AZEEZ — White Oud',
      subtitle: 'Luxury Fragrance Direct-Response Ad',
      analysis:
        'Opens with an identity-driven impression hook in a formal black suit, cuts cleanly to macro perfume spray and bottle hero shots, breaks down fragrance notes and 6–8h lasting, and closes with a crisp purchase cue.',
      tags: ['Hook-First Script', 'Macro Product Cuts', 'Kinetic Captions'],
      src: '/videos/ugc-oud-ad.mp4',
      poster: '/videos/posters/ugc-oud-ad.jpg',
    },
    {
      id: 'ugc-ronin-ad',
      badge: 'UGC AI Ad',
      format: '9:16 • 27s',
      title: 'Ronin R-740 Vivid Earbuds',
      subtitle: 'Tech Product Demo & WhatsApp CTA',
      analysis:
        'Buyer-checklist opener (“sirf look nahi, sound aur battery backup bhi dekhein”), natural unboxing and fit shots, key specs (13mm drivers, app EQ, 25h battery) with orange word-highlight captions, and direct WhatsApp CTA.',
      tags: ['Product Proof', 'Spec Callouts', 'Direct CTA'],
      src: '/videos/ugc-ronin-ad.mp4',
      poster: '/videos/posters/ugc-ronin-ad.jpg',
    },
    {
      id: 'ai-mujahid-narrative',
      badge: 'AI Video',
      format: '9:16 • 30s',
      title: 'Mujahid Travel — Umrah Narrative',
      subtitle: 'AI Brand Storytelling & Makkah B-Roll',
      analysis:
        'Combines warm presenter storytelling with AI-generated Kaaba and Makkah atmospheric B-roll, clean serif overlays (“Tawajjoh Sirf Ibadat Par”), respectful pacing, and a trust-centered Umrah booking call to action.',
      tags: ['AI B-Roll', 'Brand Storytelling', 'Urdu Voiceover'],
      src: '/videos/ai-mujahid-narrative.mp4',
      poster: '/videos/posters/ai-mujahid-narrative.jpg',
    },
    {
      id: 'ai-mujahid-explainer',
      badge: 'AI Presenter',
      format: '9:16 • 36s',
      title: 'Mujahid Travel — 3 Essential Checks',
      subtitle: 'Custom-Branded Office AI Explainer Reel',
      analysis:
        'Consistent AI presenter filmed in a custom-branded office setting with traditional waistcoat styling, numbered floating topic pills (Essential Checks, Hotel Location, Dates & Ziyarat), and dynamic framing transitions.',
      tags: ['Branded AI Set', 'Step Callout Pills', 'Explainer Flow'],
      src: '/videos/ai-mujahid-explainer.mp4',
      poster: '/videos/posters/ai-mujahid-explainer.jpg',
    },
    {
      id: 'ai-garment-model',
      badge: 'AI Garment Look',
      format: '9:16 • 20s',
      title: 'Modern Women’s Wear — Model Look',
      subtitle: 'AI Fashion & Garment Showcase Reel',
      analysis:
        'High-fashion model-look production showcasing a pastel embroidered kurta with multi-tone organza dupatta and quilted handbag — combining full-body movement, neckline embroidery close-ups, framed editorial shots, and portrait smiles.',
      tags: ['AI Model Look', 'Embroidery Detail', 'Fashion Editorial'],
      src: '/videos/ai-garment-model.mp4',
      poster: '/videos/posters/ai-garment-model.jpg',
    },
  ],
};

export const editingMotionShowcase = {
  id: 'video-editing-motion-graphics',
  eyebrow: 'Video Showcase 02',
  title: 'Video Editing & Code-Driven Motion Graphics',
  subtitle:
    'Edited in Adobe Premiere Pro for tight commercial pacing and sound design, paired with bespoke motion graphics engineered through Claude Code & Antigravity.',
  pillars: [
    {
      label: 'Adobe Premiere Pro',
      desc: 'Presenter pacing, animated UI/app pop-ups, dashboard showcase mockups, kinetic subtitles, transitions, and sound design.',
    },
    {
      label: 'Claude Code & Antigravity',
      desc: 'Custom code-driven 1080×1920 motion graphics rendered cleanly at 30fps — kinetic typography, pricing reveals, logo animations, and brand ads.',
    },
  ],
  videos: [
    {
      id: 'premiere-fr-edit-1',
      badge: 'Premiere Pro',
      format: '9:16 • 31s',
      title: 'FR Software Solutions — Edit 01',
      subtitle: 'SaaS Talking-Head + 3D Icon Motion',
      analysis:
        'Edited in Adobe Premiere Pro with clean presenter framing, animated 3D module cards (Purchases, Inventory, Billing, Stock, Cash Book), high-contrast kinetic captions, crisp transitions, and balanced SFX.',
      tags: ['Premiere Pro', '3D UI Pop-Ups', 'Sound Design'],
      src: '/videos/premiere-fr-edit-1.mp4',
      poster: '/videos/posters/premiere-fr-edit-1.jpg',
    },
    {
      id: 'premiere-fr-edit-2',
      badge: 'Premiere Pro',
      format: '9:16 • 31s',
      title: 'FR Software Solutions — Edit 02',
      subtitle: 'POS Dashboard Showcase & Brand Edit',
      analysis:
        'Commercial product reel pairing desktop monitor mockups of live POS and profit-ratio analytics screens with Stock/Inventory callout animations, crisp yellow highlight subtitles, and logo branding.',
      tags: ['Premiere Pro', 'Screen Mockups', 'Kinetic Subtitles'],
      src: '/videos/premiere-fr-edit-2.mp4',
      poster: '/videos/posters/premiere-fr-edit-2.jpg',
    },
    {
      id: 'claude-baby-choice',
      badge: 'Claude Code',
      format: '9:16 • 19s',
      title: 'Baby Choice — Collection Promo',
      subtitle: 'Kids Apparel Code-Driven Motion Ad',
      analysis:
        'Motion graphics ad built using Claude Code & Antigravity (1080×1920 HD): confetti brand reveal, sliding outfit cards (Design 6324 / 6337), circular fabric-zoom callout, 6-piece catalog grid, and wholesale CTA pill.',
      tags: ['Claude Code', 'Antigravity', 'Apparel Catalog'],
      src: '/videos/claude-baby-choice.mp4',
      poster: '/videos/posters/claude-baby-choice.jpg',
    },
    {
      id: 'claude-mr-visuals',
      badge: 'Claude Code',
      format: '9:16 • 21s',
      title: 'MR Visual — CapCut Pro Promo',
      subtitle: 'Dark Luxury Motion Graphics Commercial',
      analysis:
        'Dark obsidian-and-gold motion graphics reel crafted with Claude Code & Antigravity (1080×1920 HD): animated timeline icon, mobile app mockup, editorial kinetic typography, radial Rs. 600 pricing reveal, and WhatsApp CTA.',
      tags: ['Claude Code', 'Antigravity', 'Pricing Reveal'],
      src: '/videos/claude-mr-visuals.mp4',
      poster: '/videos/posters/claude-mr-visuals.jpg',
    },
  ],
};

export const socialMediaShowcase = {
  id: 'social-media-management',
  eyebrow: 'Social Media Showcase 03',
  title: 'Real Social Media Management Results',
  subtitle:
    'Verified organic content calendars, reels publishing, and analytics snapshots from live brand accounts managed across Facebook, Instagram, LinkedIn, TikTok, and YouTube.',
  clients: [
    {
      slug: 'fr-software-social-media',
      client: 'FR Software Solutions',
      tag: 'B2B Software • Organic Growth',
      title: 'FR Software Solutions — Social Media Management',
      summary:
        'Transformed technical POS software features into relatable benefit-driven carousels, pain-point reels, and consistent multi-platform scheduling across LinkedIn, Facebook, and Instagram.',
      stats: [
        { value: '+240%', label: 'Organic Reach' },
        { value: '3', label: 'B2B Platforms' },
        { value: '24+', label: 'Monthly Creatives' },
        { value: '3.5×', label: 'Profile Visits' },
      ],
      evidence: [
        {
          image: portfolioImages['fr-social-1'],
          title: 'Meta Business Suite Content Calendar',
          caption: 'Daily scheduled publishing and multi-format B2B content crossposted across Facebook & Instagram.',
        },
        {
          image: portfolioImages['fr-social-2'],
          title: 'Organic Interactions & Watch Time Insights',
          caption: '301 content interactions (+138.9%), 114 Facebook visits (+67.6%), and 241 3-sec reel views (+731%).',
        },
      ],
    },
    {
      slug: 'saadgi-wear-social-media',
      client: 'Saadgi Wear',
      tag: 'E-Commerce Hijab Brand • Zero-Ad Organic',
      title: 'Saadgi Wear — Social Media Management',
      summary:
        'Built an organic-first content engine across Instagram, TikTok, YouTube, and Facebook — combining aesthetic hijab styling reels, texture close-ups, and DM-to-order flows.',
      stats: [
        { value: '+380%', label: 'Organic Reach' },
        { value: '4', label: 'Active Channels' },
        { value: '35+', label: 'Monthly Creatives' },
        { value: '+52%', label: 'Organic Orders' },
      ],
      evidence: [
        {
          image: portfolioImages['saadgi-1'],
          title: 'Social Channel Video Analytics',
          caption: '13.1K views and 3.7K engaged views driven across short-form styling videos (7 Sept – 11 Oct 2026).',
        },
        {
          image: portfolioImages['saadgi-2'],
          title: 'Meta Business Suite Reels Publishing',
          caption: 'Consistent modest fashion reels published and crossposted across Instagram & Facebook pages.',
        },
        {
          image: portfolioImages['saadgi-3'],
          title: 'Organic Engagement & Discovery Insights',
          caption: '237 content interactions (+330.9%), 208 non-follower discovery (+511.8%), and 454 3-sec views (+42.3%).',
        },
      ],
    },
  ],
};

export const caseStudies = [
  {
    slug: 'shaikh-muhammad-rafay-portfolio',
    title: 'Shaikh Muhammad Rafay — Portfolio',
    category: 'Website Development',
    status: 'Live Project',
    badgeLabel: 'Live Website',
    clientType: 'Personal Video Editor Portfolio',
    image: portfolioImages['rafay-portfolio'],
    summary:
      'A sleek, high-clarity personal portfolio website built for video editor Shaikh Muhammad Rafay — showcasing Adobe Premiere Pro skills, featured edits, editing philosophy, and inquiry flows.',
    goal: 'Present a professional editing identity that highlights retention-focused storytelling, YouTube long-form edits, and 9:16 reels while making it easy for clients to reach out.',
    solution:
      'Engineered a clean light-mode interface with crisp typography, circular portrait framing, skill progress highlights, video showcase categories, and mobile-first navigation on Vercel.',
    deliverables: [
      'Custom personal branding & hero layout',
      'Core editing skill breakdown & philosophy section',
      'Featured video categories (Reels, YouTube, Montage)',
      'Fast Vercel deployment & contact flow',
    ],
    tools: ['React / Web', 'Responsive UI', 'Personal Branding', 'Vercel'],
    liveUrl: 'https://shaikhmuhammadrafay.vercel.app/',
  },
  {
    slug: 'hyder-shaikh-portfolio',
    title: 'Hyder Shaikh — Marketing Portfolio',
    category: 'Website Development',
    status: 'Live Project',
    badgeLabel: 'Live Website',
    clientType: 'Digital Marketer & Strategist Portfolio',
    image: portfolioImages['hyder-portfolio'],
    summary:
      'A modern personal portfolio website for founder Hyder Shaikh — structured with pill navigation, interactive case studies, verified social media evidence galleries, and downloadable CV.',
    goal: 'Showcase real campaign experience, social media management analytics, and editing capability in a clean recruiter- and client-friendly format.',
    solution:
      'Built responsive pill navigation, floating role badges, structured case-study routes with real watermarked evidence screenshots, CV download, and fast Vercel hosting.',
    deliverables: [
      'Pill navigation & bold hero positioning',
      'Interactive case-study pages with analytics proof',
      'Downloadable CV & direct contact links',
      'Responsive desktop & mobile experience',
    ],
    tools: ['HTML / CSS / JS', 'UI Architecture', 'Case Studies', 'Vercel'],
    liveUrl: 'https://hydershaikhportfolio.vercel.app/',
  },
  {
    slug: 'hyder-shaikh-video-editor-portfolio',
    title: 'Hyder Shaikh — Video Editor Portfolio',
    category: 'Website Development',
    status: 'Live Project',
    badgeLabel: 'Live Website',
    clientType: 'Creative Video Editor Portfolio',
    image: portfolioImages['web-personal'],
    summary:
      'A dedicated dark-mode creative portfolio website presenting Adobe Premiere Pro edits, Google Flow AI videos, Claude motion graphics, and UGC ad reels with playable case-study pages.',
    goal: 'Give potential clients a dedicated screening room to watch video reels, explore editing workflows, and submit project inquiries effortlessly.',
    solution:
      'Designed full-page video case studies, responsive 9:16 reel cards, downloadable CV, and smooth section navigation deployed cleanly on Vercel.',
    deliverables: [
      'Full-page playable video case studies',
      'Custom dark-mode creative aesthetic',
      'CV download & WhatsApp inquiry links',
      'Fast responsive Vercel deployment',
    ],
    tools: ['HTML / CSS / JS', 'Video Showcase', 'Responsive Design', 'Vercel'],
    liveUrl: siteConfig.founderPortfolioUrl,
  },
  {
    slug: 'fr-software-social-media',
    title: 'FR Software Solutions — Social Media',
    category: 'Social Media',
    status: 'Live Project',
    badgeLabel: '+240% Reach',
    clientType: 'B2B POS Software Company',
    image: portfolioImages['fr-social-1'],
    summary:
      'Ongoing organic social media management across LinkedIn, Facebook & Instagram — delivering +240% organic reach, 3.5× profile visits, and 24+ branded monthly creatives.',
    goal: 'Turn technical POS software features into approachable, benefit-driven social content that connects with retail store owners and decision-makers.',
    solution:
      'Built structured monthly content calendars, designed infographic carousels and feature explainers in Canva, crossposted reels, and monitored weekly Meta Business Suite analytics.',
    deliverables: [
      'Monthly content calendars & B2B strategy',
      '24+ custom infographic carousels & post designs',
      'Crossposted reels & caption copywriting',
      'LinkedIn, Facebook & Instagram management',
    ],
    tools: ['Meta Business Suite', 'LinkedIn Page Manager', 'Canva', 'Buffer'],
    stats: [
      { value: '+240%', label: 'Organic Reach' },
      { value: '3', label: 'B2B Platforms' },
      { value: '24+', label: 'Monthly Creatives' },
      { value: '3.5×', label: 'Profile Visits' },
    ],
    evidence: [
      {
        image: portfolioImages['fr-social-1'],
        title: 'Meta Business Suite Content Calendar',
        caption: 'Daily scheduled publishing and multi-format B2B content crossposted across Facebook & Instagram.',
      },
      {
        image: portfolioImages['fr-social-2'],
        title: 'Organic Interactions & Watch Time Insights',
        caption: '301 content interactions (+138.9%), 114 Facebook visits (+67.6%), and 241 3-sec reel views (+731%).',
      },
    ],
    showcaseId: 'social-media-management',
    liveUrl: '',
  },
  {
    slug: 'saadgi-wear-social-media',
    title: 'Saadgi Wear — Social Media',
    category: 'Social Media',
    status: 'Live Project',
    badgeLabel: '+380% Reach',
    clientType: 'E-Commerce Hijab & Modest Fashion Brand',
    image: portfolioImages['saadgi-2'],
    summary:
      'Zero-ad-spend organic social growth across Instagram, TikTok, YouTube & Facebook — driving +380% organic reach, 13.1K video views, and +52% organic orders.',
    goal: 'Stand out in the competitive modest fashion niche without relying solely on paid ads by turning styling content into steady DMs and store orders.',
    solution:
      'Executed an organic-first content engine featuring hijab drape tutorials, fabric close-ups, interactive stories, crossposted reels, and fast DM-to-WhatsApp order templates.',
    deliverables: [
      'Organic e-commerce strategy across 4 platforms',
      '35+ monthly styling reels, posts & stories',
      'Fabric texture close-ups & tutorial content',
      'DM-to-WhatsApp order conversion workflow',
    ],
    tools: ['Instagram', 'TikTok Studio', 'YouTube Studio', 'CapCut'],
    stats: [
      { value: '+380%', label: 'Organic Reach' },
      { value: '4', label: 'Active Channels' },
      { value: '35+', label: 'Monthly Creatives' },
      { value: '+52%', label: 'Organic Orders' },
    ],
    evidence: [
      {
        image: portfolioImages['saadgi-1'],
        title: 'Social Channel Video Analytics',
        caption: '13.1K views and 3.7K engaged views driven across short-form styling videos (7 Sept – 11 Oct 2026).',
      },
      {
        image: portfolioImages['saadgi-2'],
        title: 'Meta Business Suite Reels Publishing',
        caption: 'Consistent modest fashion reels published and crossposted across Instagram & Facebook pages.',
      },
      {
        image: portfolioImages['saadgi-3'],
        title: 'Organic Engagement & Discovery Insights',
        caption: '237 content interactions (+330.9%), 208 non-follower discovery (+511.8%), and 454 3-sec views (+42.3%).',
      },
    ],
    showcaseId: 'social-media-management',
    liveUrl: '',
  },
  {
    slug: 'ai-videos-ugc-ads',
    title: 'AI Videos, Garment Look & UGC Ads',
    category: 'AI Videos & UGC Ads',
    status: 'Live Project',
    badgeLabel: '5 Reels',
    clientType: 'Fashion, Fragrance, Tech & Travel Brands',
    image: portfolioImages['ai-garment'],
    summary:
      'Five real vertical reels covering UGC AI ads, brand narrative AI videos, a custom-branded AI presenter explainer, and a modern AI garment model-look showcase.',
    goal: 'Replace generic static posts and expensive studio shoots with scroll-stopping AI narratives, modern apparel model-look visuals, and direct-response UGC ads.',
    solution:
      'Built a repeatable AI + editing pipeline: script hooks tuned to each buyer persona, consistent presenter and garment lighting, macro product inserts, clean kinetic captions, and clear CTAs.',
    deliverables: [
      'Direct-response UGC AI ads (OUD AL AZEEZ & Ronin)',
      'AI brand narrative & Makkah B-roll storytelling',
      'Custom-branded office AI presenter explainer reel',
      'Modern women’s wear AI garment model-look showcase',
    ],
    tools: ['AI Video Engines', 'Google Flow AI', 'AI Garment Look', 'Premiere Pro', 'UGC Strategy'],
    liveUrl: '',
    showcaseId: 'ai-videos-ugc-ads',
    videos: aiUgcShowcase.videos,
  },
  {
    slug: 'video-editing-motion-graphics',
    title: 'Video Editing & Motion Graphics',
    category: 'Video Editing & Motion Graphics',
    status: 'Live Project',
    badgeLabel: '4 Reels',
    clientType: 'Software, Retail & Digital Brands',
    image: portfolioImages['video-ai-editing'],
    summary:
      'Commercial talking-head edits cut in Adobe Premiere Pro alongside custom 1080×1920 code-driven motion graphics crafted using Claude Code & Antigravity.',
    goal: 'Deliver crisp, modern motion design and high-retention commercial edits faster and with full brand consistency across software and e-commerce offers.',
    solution:
      'Combined hands-on Adobe Premiere Pro pacing, UI mockups, and SFX with programmatic motion graphics generated via Claude Code & Antigravity for razor-sharp typography and layouts.',
    deliverables: [
      '2× FR Software Solutions edits (Adobe Premiere Pro)',
      'Baby Choice apparel motion ad (Claude Code & Antigravity)',
      'MR Visual CapCut Pro dark promo (Claude Code & Antigravity)',
      'Sound design, kinetic subtitles & crisp 9:16 exports',
    ],
    tools: ['Adobe Premiere Pro', 'Claude Code', 'Antigravity', 'Motion Graphics', 'Sound Design'],
    liveUrl: '',
    showcaseId: 'video-editing-motion-graphics',
    videos: editingMotionShowcase.videos,
  },
  {
    slug: 'agency-portfolio-website',
    title: 'Company & Agency Portfolio Website',
    category: 'Website Development',
    status: 'Service Showcase',
    clientType: 'Software Companies & Service Brands',
    image: portfolioImages['web-agency'],
    summary:
      'A clean, conversion-focused website architecture built for software companies and agencies — sharp branding, structured service pages, filterable portfolio, and Vercel deployment.',
    goal: 'Give modern companies a credible digital headquarters that explains services clearly, showcases work professionally, and converts visitors into inquiries.',
    solution:
      'Designed with modular React components, mobile-first navigation, responsive grid systems, clean SEO metadata, prerendered routes, and zero-backend AJAX inquiry forms.',
    deliverables: [
      'Custom UI & brand-aligned design system',
      'Home, Services, Portfolio, About & Contact architecture',
      'Filterable portfolio with playable video reels',
      'Mobile hamburger drawer & Vercel deployment setup',
    ],
    tools: ['React', 'Vite', 'Responsive CSS', 'SEO Prerender', 'Vercel'],
    liveUrl: '',
  },
  {
    slug: 'ecommerce-storefront',
    title: 'E-Commerce Storefront Website',
    category: 'Website Development',
    status: 'Service Showcase',
    clientType: 'Apparel, Modest Fashion & Retail Brands',
    image: portfolioImages['web-ecommerce'],
    summary:
      'A sleek, mobile-first online store blueprint designed for fashion and product brands — engineered for fast browsing, crisp product cards, and checkout confidence.',
    goal: 'Deliver a modern shopping experience that makes products look premium on mobile devices where most social-media buyers shop.',
    solution:
      'Built clean category navigation, structured product grids, visual merchandising blocks, clear trust cues, and fast asset delivery tailored for reel-driven traffic.',
    deliverables: [
      'Storefront homepage & collection grid UX',
      'Product detail layout & mobile cart flow',
      'Speed optimization for mobile shoppers',
      'WhatsApp / inquiry order integration option',
    ],
    tools: ['React', 'E-Commerce UX', 'Mobile-First CSS', 'Vercel'],
    liveUrl: '',
  },
];
