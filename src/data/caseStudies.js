import { portfolioImages } from './portfolioImages.js';

// Curated client reviews & unified 6-project portfolio (3×2 symmetric grid)

export const aiUgcShowcase = {
  id: 'ai-videos-ugc-ads',
  title: 'AI Videos, Garment Look & UGC Ads',
  subtitle: 'Five vertical 9:16 reels — AI narratives, modern garment look, talking-head presenter, and UGC AI ads.',
  videos: [
    {
      id: 'ugc-oud-ad',
      badge: 'UGC AI Ad',
      format: '34s',
      title: 'OUD AL AZEEZ — White Oud',
      subtitle: 'Fragrance Direct-Response Ad',
      analysis:
        'Identity hook in formal suit, macro spray & bottle shots, notes & 6–8h lasting, kinetic captions.',
      tags: ['Hook Script', 'UGC Ad'],
      src: '/videos/ugc-oud-ad.mp4',
      poster: '/videos/posters/ugc-oud-ad.jpg',
    },
    {
      id: 'ugc-ronin-ad',
      badge: 'UGC AI Ad',
      format: '27s',
      title: 'Ronin R-740 Vivid',
      subtitle: 'Tech Demo & WhatsApp CTA',
      analysis:
        'Buyer-checklist opener, unboxing & fit cuts, 13mm drivers / app EQ / 25h battery specs, direct CTA.',
      tags: ['Product Demo', 'UGC Ad'],
      src: '/videos/ugc-ronin-ad.mp4',
      poster: '/videos/posters/ugc-ronin-ad.jpg',
    },
    {
      id: 'ai-mujahid-narrative',
      badge: 'AI Video',
      format: '30s',
      title: 'Mujahid Travel — Umrah',
      subtitle: 'AI Brand Storytelling Reel',
      analysis:
        'Presenter narration blended with AI Makkah & Kaaba B-roll, clean serif overlays, booking CTA.',
      tags: ['AI B-Roll', 'Storytelling'],
      src: '/videos/ai-mujahid-narrative.mp4',
      poster: '/videos/posters/ai-mujahid-narrative.jpg',
    },
    {
      id: 'ai-mujahid-explainer',
      badge: 'AI Presenter',
      format: '36s',
      title: 'Mujahid — 3 Checks',
      subtitle: 'Branded Office AI Explainer',
      analysis:
        'Custom-branded office set, consistent AI presenter, floating step pills & smooth framing cuts.',
      tags: ['AI Presenter', 'Explainer'],
      src: '/videos/ai-mujahid-explainer.mp4',
      poster: '/videos/posters/ai-mujahid-explainer.jpg',
    },
    {
      id: 'ai-garment-model',
      badge: 'AI Garment',
      format: '20s',
      title: 'Modern Women’s Wear',
      subtitle: 'AI Garment Model-Look Reel',
      analysis:
        'Pastel embroidered kurta & organza dupatta with full-body motion, close-up embroidery & portraits.',
      tags: ['Model Look', 'Fashion AI'],
      src: '/videos/ai-garment-model.mp4',
      poster: '/videos/posters/ai-garment-model.jpg',
    },
  ],
};

export const editingMotionShowcase = {
  id: 'video-editing-motion-graphics',
  title: 'Premiere Pro & Claude Code Motion Graphics',
  subtitle: 'Commercial edits in Adobe Premiere Pro paired with code-driven 1080×1920 motion graphics built using Claude Code & Antigravity.',
  videos: [
    {
      id: 'premiere-fr-edit-1',
      badge: 'Premiere Pro',
      format: '31s',
      title: 'FR Software — Edit 01',
      subtitle: 'Talking-Head + 3D Icon Pop-Ups',
      analysis:
        'Premiere Pro edit with animated module cards (Purchases, Inventory, Billing, Stock), captions & SFX.',
      tags: ['Premiere Pro', 'SFX'],
      src: '/videos/premiere-fr-edit-1.mp4',
      poster: '/videos/posters/premiere-fr-edit-1.jpg',
    },
    {
      id: 'premiere-fr-edit-2',
      badge: 'Premiere Pro',
      format: '31s',
      title: 'FR Software — Edit 02',
      subtitle: 'POS Dashboard & Brand Edit',
      analysis:
        'Desktop POS & profit-ratio screen mockups, Stock/Inventory motion callouts & highlight subtitles.',
      tags: ['Premiere Pro', 'Mockups'],
      src: '/videos/premiere-fr-edit-2.mp4',
      poster: '/videos/posters/premiere-fr-edit-2.jpg',
    },
    {
      id: 'claude-baby-choice',
      badge: 'Claude Code',
      format: '19s',
      title: 'Baby Choice — Collection',
      subtitle: 'Claude Code & Antigravity Ad',
      analysis:
        'Confetti reveal, outfit showcase cards, circular fabric-zoom detail, 6-piece grid & wholesale CTA.',
      tags: ['Claude Code', 'Antigravity'],
      src: '/videos/claude-baby-choice.mp4',
      poster: '/videos/posters/claude-baby-choice.jpg',
    },
    {
      id: 'claude-mr-visuals',
      badge: 'Claude Code',
      format: '21s',
      title: 'MR Visual — CapCut Pro',
      subtitle: 'Dark Luxury Motion Ad',
      analysis:
        'Timeline animation, mobile export preview, editorial typography, Rs. 600 reveal & WhatsApp CTA.',
      tags: ['Claude Code', 'Antigravity'],
      src: '/videos/claude-mr-visuals.mp4',
      poster: '/videos/posters/claude-mr-visuals.jpg',
    },
  ],
};

export const clientReviews = [
  {
    name: 'Bilal Qureshi',
    role: 'Retail Operations Lead',
    company: 'FR Software Solutions',
    service: 'Video Editing & Social Media',
    rating: 5,
    quote:
      'HS Solutions turned our technical POS software features into crisp Premiere Pro reels and clean LinkedIn & Facebook carousels. Our organic reach jumped +240% and retail store owners began messaging us directly.',
  },
  {
    name: 'Anum Siddiqui',
    role: 'Founder',
    company: 'Saadgi Wear',
    service: 'AI Garment & Organic Social',
    rating: 5,
    quote:
      'Their styling reels, consistent Instagram & TikTok scheduling, and AI garment visuals helped us grow +380% organically without overspending on studio shoots — converting views straight into WhatsApp orders.',
  },
  {
    name: 'Shaikh Muhammad Rafay',
    role: 'Video Editor & Creator',
    company: 'Personal Portfolio Client',
    service: 'Personal Portfolio Website',
    rating: 5,
    quote:
      'Clean typography, fast loading on both desktop and mobile, and a clear project layout that presents my editing skills professionally to clients right from the first scroll.',
  },
];

// Unified 6-project portfolio (3×2 symmetric grid)
export const caseStudies = [
  {
    slug: 'shaikh-muhammad-rafay-portfolio',
    serviceOption: 'Personal Portfolio Website',
    title: 'Shaikh Muhammad Rafay — Portfolio',
    category: 'Website Development',
    status: 'Live Project',
    badgeLabel: 'Live Site',
    clientType: 'Personal Video Editor Portfolio',
    image: portfolioImages['rafay-portfolio'],
    summary:
      'Clean light-mode personal website for video editor Shaikh Muhammad Rafay highlighting Adobe Premiere Pro skills, featured edits, and inquiries.',
    goal: 'Present a sharp editing identity across YouTube long-form edits, 9:16 reels, and color grading.',
    solution:
      'Built a fast, mobile-first portfolio with portrait framing, skill breakdown, project categories, and seamless live web hosting.',
    deliverables: [
      'Custom hero & personal branding',
      'Skills & editing philosophy sections',
      'Featured video category cards',
      'Live domain hosting & contact flow',
    ],
    tools: ['Web Design', 'Responsive UI', 'Live Hosting'],
    liveUrl: 'https://shaikhmuhammadrafay.vercel.app/',
  },
  {
    slug: 'hyder-shaikh-portfolio',
    serviceOption: 'Personal Portfolio Website',
    title: 'Hyder Shaikh — Portfolio',
    category: 'Website Development',
    status: 'Live Project',
    badgeLabel: 'Live Site',
    clientType: 'Digital Marketer & Strategist Portfolio',
    image: portfolioImages['hyder-portfolio'],
    summary:
      'Modern portfolio website with pill navigation, interactive case studies, verified social media analytics galleries, and CV download.',
    goal: 'Showcase real campaign work, social media growth proof, and editing capability clearly for clients and teams.',
    solution:
      'Structured clean case-study routes with watermarked proof images, CV download, and fast live cloud hosting.',
    deliverables: [
      'Pill navigation & bold hero section',
      'Interactive case-study proof pages',
      'CV download & direct contact links',
      'Responsive desktop & mobile UX',
    ],
    tools: ['HTML / CSS / JS', 'Case Studies', 'Live Hosting'],
    liveUrl: 'https://hydershaikhportfolio.vercel.app/',
  },
  {
    slug: 'ai-videos-ugc-ads',
    serviceOption: 'AI Videos & UGC Ads',
    title: 'AI Videos, Garment Look & UGC Ads',
    category: 'AI Videos & UGC Ads',
    status: 'Live Project',
    badgeLabel: '5 Reels',
    clientType: 'Fashion, Fragrance, Tech & Travel Brands',
    image: portfolioImages['ai-garment'],
    summary:
      'Five vertical reels covering UGC AI ads, AI brand storytelling, custom-branded AI presenter explainers, and modern AI garment model-look video.',
    goal: 'Create high-retention video ads and studio-style garment visuals without expensive shoots.',
    solution:
      'Hook-first scripting, consistent AI visuals and lighting, macro product cuts, kinetic captions, and clear CTAs.',
    deliverables: [
      'OUD AL AZEEZ & Ronin UGC AI ads',
      'Mujahid Travel AI brand narrative',
      'Branded office AI presenter explainer',
      'Modern women’s wear AI garment look reel',
    ],
    tools: ['AI Video Engines', 'Google Flow AI', 'Premiere Pro'],
    videos: aiUgcShowcase.videos,
    liveUrl: '',
  },
  {
    slug: 'video-editing-motion-graphics',
    serviceOption: 'Video Editing & Motion Graphics',
    title: 'Video Editing & Motion Graphics',
    category: 'Video Editing & Motion Graphics',
    status: 'Live Project',
    badgeLabel: '4 Reels',
    clientType: 'Software, Retail & Digital Brands',
    image: portfolioImages['video-ai-editing'],
    summary:
      'Commercial edits in Adobe Premiere Pro paired with custom 1080×1920 code-driven motion graphics crafted using Claude Code & Antigravity.',
    goal: 'Deliver polished commercial edits and sharp motion graphics faster with cohesive branding.',
    solution:
      'Combined Premiere Pro pacing, UI mockups, and SFX with programmatic motion graphics built via Claude Code & Antigravity.',
    deliverables: [
      '2× FR Software Solutions edits (Premiere Pro)',
      'Baby Choice apparel motion ad (Claude Code)',
      'MR Visual CapCut Pro promo (Claude Code)',
      'Sound design & crisp 9:16 exports',
    ],
    tools: ['Premiere Pro', 'Claude Code', 'Antigravity'],
    videos: editingMotionShowcase.videos,
    liveUrl: '',
  },
  {
    slug: 'fr-software-social-media',
    serviceOption: 'Social Media Management',
    title: 'FR Software Solutions — Social Media',
    category: 'Social Media',
    status: 'Live Project',
    badgeLabel: '+240% Reach',
    clientType: 'B2B POS Software Company',
    image: portfolioImages['fr-social-1'],
    summary:
      'Organic social management across LinkedIn, Facebook & Instagram delivering +240% organic reach, 3.5× profile visits, and 24+ monthly creatives.',
    goal: 'Turn technical POS features into clear, benefit-driven content that reaches retail business owners.',
    solution:
      'Structured monthly calendars, infographic carousels, crossposted reels, and weekly Business Suite analytics.',
    deliverables: [
      'Monthly content calendars & strategy',
      '24+ infographic carousels & graphics',
      'Crossposted reels & copywriting',
      'LinkedIn, Facebook & Instagram management',
    ],
    tools: ['Meta Business Suite', 'Canva', 'Buffer'],
    stats: [
      { value: '+240%', label: 'Organic Reach' },
      { value: '3', label: 'Platforms' },
      { value: '24+', label: 'Creatives / Mo' },
      { value: '3.5×', label: 'Profile Visits' },
    ],
    evidence: [
      {
        image: portfolioImages['fr-social-1'],
        title: 'Meta Business Suite Content Calendar',
        caption: 'Daily scheduled publishing crossposted across Facebook & Instagram.',
      },
      {
        image: portfolioImages['fr-social-2'],
        title: 'Organic Interactions & Insights',
        caption: '301 interactions (+138.9%), 114 visits (+67.6%), 241 3-sec views (+731%).',
      },
    ],
    liveUrl: '',
  },
  {
    slug: 'saadgi-wear-social-media',
    serviceOption: 'Social Media Management',
    title: 'Saadgi Wear — Social Media',
    category: 'Social Media',
    status: 'Live Project',
    badgeLabel: '+380% Reach',
    clientType: 'E-Commerce Hijab & Modest Fashion Brand',
    image: portfolioImages['saadgi-2'],
    summary:
      'Zero-ad organic growth across Instagram, TikTok, YouTube & Facebook — +380% reach, 13.1K video views, and +52% organic orders.',
    goal: 'Convert styling reels and product visuals into steady DMs and direct online orders without heavy ad spend.',
    solution:
      'Consistent drape tutorials, fabric close-ups, crossposted reels, and streamlined DM-to-WhatsApp order replies.',
    deliverables: [
      'Organic strategy across 4 platforms',
      '35+ monthly reels, posts & stories',
      'Product close-ups & styling tutorials',
      'DM-to-WhatsApp conversion workflow',
    ],
    tools: ['Instagram', 'TikTok Studio', 'YouTube Studio'],
    stats: [
      { value: '+380%', label: 'Organic Reach' },
      { value: '4', label: 'Channels' },
      { value: '35+', label: 'Creatives / Mo' },
      { value: '+52%', label: 'Organic Orders' },
    ],
    evidence: [
      {
        image: portfolioImages['saadgi-1'],
        title: 'Channel Video Analytics',
        caption: '13.1K views & 3.7K engaged views across styling videos (7 Sept – 11 Oct 2026).',
      },
      {
        image: portfolioImages['saadgi-2'],
        title: 'Reels Publishing Schedule',
        caption: 'Consistent modest fashion reels crossposted across Instagram & Facebook.',
      },
      {
        image: portfolioImages['saadgi-3'],
        title: 'Engagement & Discovery Insights',
        caption: '237 interactions (+330.9%), 208 non-follower reach (+511.8%), 454 3-sec views.',
      },
    ],
    liveUrl: '',
  },
];
