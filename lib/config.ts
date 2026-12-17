// ─────────────────────────────────────────────────────────────
// Company details — edit this file to update the whole website.
// ─────────────────────────────────────────────────────────────

const phoneDigits = '918143911103'; // country code + number, digits only

export const company = {
  name: 'AaxiomCrest Technologies',
  shortName: 'AaxiomCrest',
  tagline: 'Software Development & Digital Engineering',
  founded: 2023,
  description:
    'AaxiomCrest Technologies designs and engineers custom software, web and mobile apps, enterprise platforms and AI-powered solutions for growing businesses.',
  url: 'https://www.aaxiomcrest.com', // TODO: confirm your live domain
  logoSrc: '/aaxiomcrest-mark.png',

  email: 'info@aaxiomcrest.com', // TODO: confirm your business email
  phone: '+91 81439 11103',
  phoneHref: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}`,
  whatsappMessage: 'Hi AaxiomCrest, I would like to discuss a software project.',
  address: 'India',
  hours: 'Mon – Sat, 9:30 AM – 7:00 PM IST',

  // Leave empty ('') to hide a social link.
  linkedin: '',
  instagram: '',

  // Optional: paste a form endpoint (Formspree, Web3Forms, Getform or your own API)
  // to receive form submissions directly. Empty = form sends via WhatsApp or email.
  formEndpoint: '',
};

export const waLink = (text: string = company.whatsappMessage) =>
  `${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav: [string, string][] = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Services', '/services/'],
  ['Solutions', '/solutions/'],
  ['Industries', '/industries/'],
  ['Technology', '/technology/'],
  ['Careers', '/careers/'],
  ['Contact', '/contact/'],
];
