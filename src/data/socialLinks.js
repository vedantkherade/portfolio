// Configure your personal contact details, resume link, and form provider settings here.
// Environment variables (.env) override the default values below when provided.

export const SITE_CONFIG = {
  brandName: 'vedant.dev',
  fullName: 'Vedant Kherade',
  role: 'Full Stack Developer',
  githubUsername: 'vedantkherade',
  // Configurable email address — replace via VITE_CONTACT_EMAIL or directly below
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'vedantkherade76@gmail.com',
  // Configurable resume download URL (e.g., '/Vedant_Kherade_Resume.pdf' placed in public/ or an external link)
  resumeUrl: import.meta.env.VITE_RESUME_URL || '',
  // Contact Form Provider Configuration (supports Web3Forms, Formspree, EmailJS, or FormSubmit)
  web3formsKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  formspreeFormId: import.meta.env.VITE_FORMSPREE_FORM_ID || '',
  formsubmitTarget: import.meta.env.VITE_FORMSUBMIT_TARGET || '',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@vedantkherade',
    url: 'https://github.com/vedantkherade',
    brandColor: '#24292f',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/vedantkherade',
    url: 'https://www.linkedin.com/in/vedantkherade/',
    brandColor: '#0A66C2',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@vedantkherade_',
    url: 'https://www.instagram.com/vedantkherade_/',
    brandColor: '#E4405F',
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
