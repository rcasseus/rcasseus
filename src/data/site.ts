import { existsSync } from 'node:fs';
import { PUBLIC_CONTACT_EMAIL } from 'astro:env/client';

export const site = {
  name: 'Rashan Casseus',
  role: 'Product design leader',
  email: PUBLIC_CONTACT_EMAIL,
  linkedin: 'https://www.linkedin.com/in/rcasseus/',
  medium: 'https://medium.com/@rcasseus',
  dribbble: 'http://rcasseus.dribbble.com/',
  booking: 'https://calendar.app.google/CNf9DDyg1pw1RpUe9',
  resume: '/files/rashan-casseus-resume.pdf',
  // Add a PDF at public/files/portfolio.pdf and the portfolio links appear.
  portfolio: existsSync('public/files/portfolio.pdf') ? '/files/portfolio.pdf' : null,
};

/** Prefix an internal path with the site's base path. */
export function url(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path === '/' ? base || '/' : base + path;
}
