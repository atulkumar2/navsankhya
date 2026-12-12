import type { APIRoute } from 'astro';
import { publishedArticles } from '../lib/content';
import { articlePath } from '../lib/publication.mjs';
export const GET: APIRoute = async ({ site }) => {
  const pages = ['/', '/resume/', '/it/', '/non-it/', '/links/', '/github/', '/contact/']
    .map(route => `<url><loc>${new URL(route, site)}</loc></url>`);
  const articles = (await publishedArticles()).map(entry =>
    `<url><loc>${new URL(articlePath(entry.id), site)}</loc><lastmod>${entry.data.updatedAt ?? entry.data.publishedAt}</lastmod></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages, ...articles].join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
