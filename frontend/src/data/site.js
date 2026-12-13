// Static facts needed before (or without) the API: navigation and SEO defaults.
// All editable content comes from the Django API.
export const SITE = {
  name: 'Sakchhyam Rupakheti',
  url: (import.meta.env.VITE_SITE_URL || 'https://sakchhyam.live').replace(/\/$/, ''),
  description:
    'Sakchhyam Rupakheti is a BSc CSIT student and backend-focused developer in Kathmandu, Nepal, working with Python, Django, REST APIs, PostgreSQL and Docker.',
}

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]
