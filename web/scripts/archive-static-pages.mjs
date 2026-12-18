import fs from 'node:fs';
import path from 'node:path';
const pages=JSON.parse(fs.readFileSync('src/data/pages.json','utf8'));
for(const page of pages)if(!fs.existsSync(`src/content/pages/${page.slug}.html`))throw Error(`Missing migrated page ${page.slug}`);
const archive=path.resolve('.migration-source/pre-astro-root');
fs.mkdirSync(archive,{recursive:true});
for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))) {
  const target=path.join(archive,file);
  if(!fs.existsSync(target))fs.renameSync(path.resolve(file),target);
}
for(const file of fs.readdirSync('public').filter(f=>f.endsWith('.html'))) {
  if(!pages.some(p=>p.slug===file.replace('.html','')))throw Error(`Unmapped public HTML ${file}`);
  fs.unlinkSync(path.resolve('public',file));
}
if(fs.existsSync('public/orientador-puebla/index.html'))fs.unlinkSync('public/orientador-puebla/index.html');
console.log('Static HTML archived; only Astro routes will be published.');
