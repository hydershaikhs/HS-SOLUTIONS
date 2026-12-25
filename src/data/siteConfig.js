// Central configuration for HS Solutions.
// Update email, phone, socials, or custom domain here once and it updates across the entire site.

export const siteConfig = {
  name: 'HS Solutions',
  shortName: 'SOLUTIONS',
  tagline: 'Build • Create • Elevate',
  description:
    'HS Solutions is a software and digital studio building modern portfolio, e-commerce, and personal websites alongside AI video & garment model production, UGC AI ads, Adobe Premiere Pro & Claude Code motion graphics, and social media management.',
  siteUrl: 'https://hs-solutions.vercel.app',
  email: 'supporthssolutionspk@gmail.com',
  phoneDisplay: '+92 326 6739989',
  phoneRaw: '923266739989',
  whatsappUrl:
    'https://wa.me/923266739989?text=Assalam-o-Alaikum%20HS%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  location: 'Hyderabad, Sindh, Pakistan',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM PKT',
  responseSla: 'Under 24 Hours',
  founderPortfolioUrl: 'https://hydershaikhvideoeditor.vercel.app',
  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
};

export const serviceOptions = [
  'Website Development',
  'E-Commerce Website',
  'Personal Portfolio Website',
  'AI Videos & UGC Ads',
  'AI Garment & Model Look Video',
  'Video Editing & Motion Graphics',
  'Social Media Management',
  'Complete Digital Package',
];

export const timelineOptions = [
  'ASAP (This Week)',
  '2–4 Weeks',
  'Flexible / Exploring',
  'Ongoing Monthly',
];

export function buildWhatsAppInquiryUrl({
  name = '',
  email = '',
  phone = '',
  service = '',
  timeline = '',
  message = '',
} = {}) {
  const lines = [
    `Assalam-o-Alaikum ${siteConfig.name}, I would like to discuss a project.`,
    service ? `Service: ${service}` : '',
    timeline ? `Timeline: ${timeline}` : '',
    name ? `Name: ${name}` : '',
    email ? `Email: ${email}` : '',
    phone ? `Phone: ${phone}` : '',
    message ? `Details: ${message}` : '',
  ].filter(Boolean);

  return `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
}
