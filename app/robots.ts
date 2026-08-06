import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/dashboard', '/api/auth', '/login', '/signup'],
    },
    sitemap: 'https://agencyportall.vercel.app/sitemap.xml',
  };
}