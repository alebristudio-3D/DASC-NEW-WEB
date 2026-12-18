import fs from 'node:fs';
const pages=JSON.parse(fs.readFileSync('src/data/pages.json','utf8'));
const data = pages.filter(p=>/^(administracion-y|mercadotecnia|diseno-interactivo|sistemas-computacionales|ingenieria-|maestria-en-|curso-)/.test(p.slug)).map(page => {
  const {slug,facts}=page;
  return { slug, name:page.title, href:slug+'/', category: slug.startsWith('curso-') ? 'Educación Continua' : slug.startsWith('maestria-') ? 'Maestrías' : slug.startsWith('ingenieria-') ? 'Ingenierías' : 'Licenciaturas', description:page.intro, accent:page.accent, duration:facts.find(f=>/Organización|Duración/.test(f.label))?.value||null, rvoe:facts.find(f=>/RVOE/.test(f.label))?.value||null, source:slug+'/' };
});
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/ofertaEducativa.ts', '// Generated from the reviewed HTML using npm run extract:data.\nexport const ofertaEducativa = ' + JSON.stringify(data,null,2) + ' as const;\nexport type Programa = (typeof ofertaEducativa)[number];\nexport const categorias = ["Licenciaturas", "Ingenierías", "Maestrías", "Educación Continua"] as const;\n');
console.log('Extracted ' + data.length + ' programs and courses');
