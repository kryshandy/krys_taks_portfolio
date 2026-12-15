import type { APIRoute } from 'astro';

// robots.txt généré au build pour pointer vers le sitemap de l'adresse réelle du site.
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? '').replace(/\/+$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /sw.js',
    '',
    `Sitemap: ${origin}/sitemap-index.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
