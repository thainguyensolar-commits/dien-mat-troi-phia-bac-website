import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const paths = ['/', '/gioi-thieu/', '/giai-phap/', '/giai-phap/dien-mat-troi-ho-gia-dinh/', '/san-pham/', '/bao-gia/', '/quy-trinh/', '/lien-he/', '/du-an/', '/blog/', ...posts.map((post) => `/blog/${post.data.slug}/`), ...projects.map((project) => `/du-an/${project.data.slug}/`)];
  const siteOrigin = site ?? new URL('https://dienmattroiphiabac.com');
  const urls = paths.map((path) => `<url><loc>${new URL(path, siteOrigin).toString()}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
