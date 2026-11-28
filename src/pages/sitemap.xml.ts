import type { APIRoute } from 'astro';
import { articlePath, dateText, getArticles, sections } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const pages = ['/', '/download/', '/benefits/', '/promotion/', '/project-guide/', ...Object.keys(sections).map((section) => `/${section}/`), '/about/']
    .map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  for (const entry of await getArticles()) {
    pages.push(`<url><loc>${new URL(articlePath(entry), site)}</loc><lastmod>${dateText(entry.data.updated)}</lastmod></url>`);
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
