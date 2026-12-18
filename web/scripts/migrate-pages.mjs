import fs from 'node:fs';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';
import safeParser from 'postcss-safe-parser';

const source = '.migration-source';
const files = fs.readdirSync(source).filter(f => f.endsWith('.html') && f !== 'index.html');
files.push('orientador-puebla/index.html');
const pages = [];
fs.mkdirSync('src/content/pages', { recursive: true });
for (const file of files) {
  const slug = file === 'orientador-puebla/index.html' ? 'orientador-puebla' : file.replace('.html', '');
  const {document} = parseHTML(fs.readFileSync(path.join(source,file),'utf8'));
  const scripts = [];
  for (const script of document.querySelectorAll('script')) {
    if (script.type === 'application/ld+json') continue;
    if (script.src && /(?:privacy|measurement)\.js/.test(script.src)) continue;
    if (script.src) {
      scripts.push({ src: path.posix.normalize(path.posix.join(path.posix.dirname(file),script.getAttribute('src'))), code: '', type: script.type || '' });
    } else scripts.push({src:'',code:script.textContent,type:script.type || ''});
    script.remove();
  }
  const scope = `.migrated-page[data-page="${slug}"]`;
  const styles=[];
  for(const link of document.querySelectorAll('link[rel=stylesheet]')) {
    const href=link.getAttribute('href');
    if(/^https?:/.test(href) || /(?:privacy|fonts-local|tech-campus|unified-system|coherent-shell|palette-accessibility|experience|surfaces)\.css/.test(href)) continue;
    const cssPath=path.posix.normalize(path.posix.join(path.posix.dirname(file),href.split('?')[0]));
    if(fs.existsSync(path.join(source,cssPath))) styles.push({css:fs.readFileSync(path.join(source,cssPath),'utf8'),dir:path.posix.dirname(cssPath)});
  }
  for(const style of document.querySelectorAll('style')) {styles.push({css:style.textContent,dir:path.posix.dirname(file)});style.remove();}
  const css=styles.map(({css,dir})=>{
    const ast=safeParser(css);
    ast.walkAtRules('import',r=>r.remove());
    ast.walkRules(rule=>{
      if(rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
      rule.selector=selectorParser(selectors=>{
        selectors.each(selector=>{
          selector.walkPseudos(n=>{if(n.value===':root')n.replaceWith(selectorParser.className({value:'migrated-page'}));});
          selector.walkTags(n=>{if(n.value==='html'||n.value==='body')n.replaceWith(selectorParser.className({value:'migrated-page'}));});
          const scopeNodes=selectorParser().astSync(scope).nodes[0].nodes;
          if(selector.nodes[0]?.type==='class' && selector.nodes[0].value==='migrated-page') selector.nodes[0].replaceWith(...scopeNodes);
          else {selector.prepend(selectorParser.combinator({value:' '}));for(const node of [...scopeNodes].reverse())selector.prepend(node);}
        });
      }).processSync(rule.selector);
    });
    ast.walkDecls(d=>{d.value=d.value.replace(/url\((['"]?)(?!data:|https?:|#)([^)'"\s]+)\1\)/g,(_,quote,ref)=>`url("__BASE__${path.posix.normalize(path.posix.join(dir,ref))}")`);});
    return ast.toString();
  }).join('\n');
  const main = document.querySelector('main');
  const title = document.querySelector('h1')?.textContent.trim() || document.title.split('|')[0].trim();
  const hero=document.querySelector('.unified-hero');
  const intro=hero?.querySelector('.unified-hero-grid > div > p')?.textContent.trim() || document.querySelector('meta[name=description]')?.getAttribute('content') || '';
  const facts=Array.from(hero?.querySelectorAll('dl > div') || []).map(el=>({label:el.querySelector('dt')?.textContent.trim()||'',value:el.querySelector('dd')?.textContent.trim()||''}));
  const accent=hero?.getAttribute('style')?.match(/--program-accent:\s*(#[\da-f]+)/i)?.[1]||'#003399';
  hero?.remove();
  const host=main||document.body;
  host.querySelectorAll('.site-header,.site-footer,.site-wa,.dasc-wa-float,.site-skip,script,style').forEach(el=>el.remove());
  host.querySelectorAll('h1').forEach(el=>{const h=document.createElement('h2');h.innerHTML=el.innerHTML;for(const attr of el.attributes)h.setAttribute(attr.name,attr.value);el.replaceWith(h);});
  host.querySelectorAll('[style]').forEach(el=>{const s=el.getAttribute('style');el.setAttribute('style',s.replace(/(?:^|;)\s*(?:color|background(?:-color)?|font-family)\s*:[^;]+/gi,''));});
  host.querySelectorAll('[onclick]').forEach(el=>{if(/gtag|dataLayer/.test(el.getAttribute('onclick')))el.removeAttribute('onclick');});
  let html=host.innerHTML;
  // Resolve every original document-relative resource before generating clean routes.
  const {document:fragment}=parseHTML(`<html><body>${html}</body></html>`);
  for(const el of fragment.querySelectorAll('[href],[src],[action],[poster]')) {
    for(const attr of ['href','src','action','poster']) {
      const value=el.getAttribute(attr);
      if(!value || /^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(value))continue;
      el.setAttribute(attr,'__BASE__'+path.posix.normalize(path.posix.join(path.posix.dirname(file),value)));
    }
  }
  html=fragment.body.innerHTML;
  fs.writeFileSync(`src/content/pages/${slug}.html`,html);
  fs.writeFileSync(`src/content/pages/${slug}.css`,css);
  pages.push({slug,title,intro,facts,accent,scripts,bodyClass:document.body.className,robots:document.querySelector('meta[name=robots]')?.getAttribute('content') || 'index, follow'});
}
fs.writeFileSync('src/data/pages.json',JSON.stringify(pages,null,2)+'\n');
console.log(`Migrated ${pages.length} pages, scoped styles and original script dependencies.`);
