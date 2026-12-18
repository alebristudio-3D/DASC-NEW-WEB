import fs from 'node:fs';
const layout='src/layouts/BaseLayout.astro';
let text=fs.readFileSync(layout,'utf8');
if(!text.includes('<base '))text=text.replace('<meta charset="UTF-8"/>','<meta charset="UTF-8"/><base href={url()}/><meta name="robots" content={Astro.props.robots || "index, follow"}/>');
if(!text.includes("import '../scripts/routes'"))text=text.replace("import '../scripts/measurement';","import '../scripts/measurement'; import '../scripts/routes';");
fs.writeFileSync(layout,text);
// The orientador keeps its own dataset namespace when the shared base URL is used.
const orientador='public/orientador-puebla/js/orientador.js';
text=fs.readFileSync(orientador,'utf8').replaceAll('"data/taxonomia.json"','"orientador-puebla/data/taxonomia.json"').replaceAll('"data/oferta-puebla.json"','"orientador-puebla/data/oferta-puebla.json"');
fs.writeFileSync(orientador,text);
// Preserve the page identifier after switching to directory URLs.
for(const file of ['public/js/experience.js','public/js/site.js']){
 text=fs.readFileSync(file,'utf8').replaceAll("location.pathname.split('/').pop()", "location.pathname.split('/').filter(Boolean).pop()");
 fs.writeFileSync(file,text);
}
