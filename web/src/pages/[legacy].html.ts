import type { APIRoute } from 'astro';
import pages from '../data/pages.json';
import {url} from '../lib/urls';
export function getStaticPaths(){return pages.filter(p=>p.slug!=='404' && p.slug!=='orientador-puebla').map(page=>({params:{legacy:page.slug}}));}
export const GET: APIRoute = ({params}) => {
  const target=url(`${params.legacy}/`);
  const [destination,anchor]=target.split('#');
  return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${target}"><title>DASC</title><script>location.replace(${JSON.stringify(destination)}+location.search+(${JSON.stringify(anchor||'')}?'#'+${JSON.stringify(anchor||'')}:location.hash))</script></head><body><a href="${target}">Continuar a DASC</a></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8'}});
};
