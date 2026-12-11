// Sitemap generated at build time from the real routes, so a new case page or perspective
// is listed without touching a static file. Hidden cases (oculto) stay out, as on the site.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LANGS, homeHref, caseHref } from '../i18n/ui';

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? '').replace(/\/$/, '');
  const cases = await getCollection('trabajo', (c) => !c.data.oculto);
  const paths = [
    ...LANGS.map(homeHref),
    ...cases.map((c) => caseHref(c.id)),
    '/perspectivas/crt-room/',
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
