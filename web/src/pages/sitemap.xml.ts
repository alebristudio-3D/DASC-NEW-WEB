import type {APIRoute} from 'astro';
import pages from '../data/pages.json';
import {url} from '../lib/urls';
export const GET: APIRoute = ({site}) => {
  const routes=['','guia-de-ingreso/',...pages.filter(p=>p.slug!=='404'&&!p.slug.startsWith('curso-')&&!p.robots.includes('noindex')).map(p=>p.slug+'/')];
  const xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(route=>`<url><loc>${new URL(url(route),site).href}</loc></url>`).join('')+'</urlset>';
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
