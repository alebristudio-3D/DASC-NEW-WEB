const base = import.meta.env.BASE_URL.replace(/\/$/,'') + '/';
function normalize(link: Element) {
  const raw=link.getAttribute('href');
  if(!raw || !/\.html(?:[?#]|$)/.test(raw) || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(raw)) return;
  let path=raw.replace(/^\.\//,'').replace(/^(?:\.\.\/)+/,'').replace(/index\.html/,'').replace(/\.html(?=[?#]|$)/,'/');
  const course=path.match(/^(curso-[a-z0-9-]+)\/?(?:\?([^#]*))?(?:#.*)?$/);
  if(course)path='educacion-continua/'+(course[2]?'?'+course[2]:'')+'#'+course[1];
  link.setAttribute('href',path.startsWith('/')?path:base+path);
}
document.querySelectorAll('a[href]').forEach(normalize);
new MutationObserver(records => {for(const record of records){if(record.type==='attributes' && record.target instanceof Element)normalize(record.target);for(const node of record.addedNodes)if(node instanceof Element){if(node.matches('a[href]'))normalize(node);node.querySelectorAll('a[href]').forEach(normalize);}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
// A root base URL keeps legacy JSON requests stable; fragment links stay on their page.
document.addEventListener('click',event=>{
  const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if(!link) return;
  const hash=link.getAttribute('href')!;
  const target=document.getElementById(decodeURIComponent(hash.slice(1)));
  if(target){event.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});history.replaceState(null,'',location.pathname+location.search+hash);}
});
