export const COMPANY = {
  name: 'Mallikarjuna Handloom Fabrics',
  shortName: 'MHF',
  founder: 'Mr. Kondal Gurram',
  founderRole: 'Founder & CEO',
  industry: 'Handloom Textile Manufacturing',
  experienceYears: 40,
  experienceLabel: '40 Years',
  businessModel: 'Own Manufacturing',
  tagline: 'One Stop for All Varieties of Ikkat Products',
  supportingTagline: 'Preserving Tradition. Creating Timeless Ikkat.',
  whatsappDisplay: '+91 81253 04034',
  whatsappNumber: '918125304034',
  email: 'malikarjunahandloomfab@gmail.com',
  youtubeUrl: 'https://www.youtube.com/watch?v=16vR9biJ1j4',
  youtubeId: '16vR9biJ1j4',
  youtubeTitle: 'Koyalagudem Ikath (Handloom) Work in 1980',
  copyright: '© 2026 Mallikarjuna Handloom Fabrics. All Rights Reserved.',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(productName: string): string {
  return getWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to know more about your ${productName}.`
  );
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${COMPANY.email}${query ? `?${query}` : ''}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Heritage', href: '#heritage' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    title: '40 Years of Experience',
    subtitle: 'Decades of steady dedication to handloom manufacturing.',
  },
  {
    title: 'Own Manufacturing',
    subtitle: 'Direct control over traditional weaving and variety development.',
  },
  {
    title: 'Diverse Ikkat Collections',
    subtitle: 'A wide selection of fabrics, dupattas, and stoles under one roof.',
  },
  {
    title: 'Traditional Craftsmanship',
    subtitle: 'Rooted in generational Ikkat artistry and timeless patterns.',
  },
] as const;
