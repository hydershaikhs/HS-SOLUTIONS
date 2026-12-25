import { siteConfig } from '../data/siteConfig.js';

const FORMSUBMIT_AJAX = `https://formsubmit.co/ajax/${siteConfig.email}`;

export async function submitLead(data, context = 'contact') {
  const subject =
    context === 'strategy'
      ? `Strategy Call Request — ${data.name} (HS Solutions)`
      : `New Project Inquiry: ${data.service || 'General Consultation'} — ${data.name} (HS Solutions)`;

  const autoresponse =
    context === 'strategy'
      ? `Dear ${data.name},\n\nThank you for requesting a strategy call with ${siteConfig.name}.\n\nWe have received your request and our team will contact you within 24 hours to confirm a convenient time.\n\nFor urgent queries, reach us on WhatsApp: ${siteConfig.phoneDisplay}\n\nBest regards,\n${siteConfig.name}\n${siteConfig.tagline}`
      : `Dear ${data.name},\n\nThank you for contacting ${siteConfig.name} regarding ${data.service || 'our services'}.\n\nWe are reviewing your details and will reply to ${data.email} within 24 hours.\n\nFor faster discussion, message us on WhatsApp: ${siteConfig.phoneDisplay}\n\nBest regards,\n${siteConfig.name}\n${siteConfig.tagline}`;

  const payload = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    _autoresponse: autoresponse,
    Name: data.name,
    Email: data.email,
    Phone: data.phone || '',
    Service: data.service || 'Strategy Consultation',
    Timeline: data.timeline || 'Not specified',
    Message: data.message || '',
  };

  const res = await fetch(FORMSUBMIT_AJAX, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error('Could not send your message right now. Please message us on WhatsApp or email directly.');
  }

  const json = await res.json();
  if (json.success === 'false' || json.success === false) {
    throw new Error(json.message || 'Something went wrong. Please try again or reach out on WhatsApp.');
  }
}
