async(page)=>{
 const routes=["","administracion-y-sistemas","admisiones","alumnos","calendario-dasc-2026-completo","calendarios","capacitacion-empresas","comparar-carreras","comparar-sistemas-software","contacto","convocatoria-de-becas","cookies","curso-computacion-basica","curso-excel-1","curso-excel-2","curso-excel-3","curso-ia-contenidos","curso-mantenimiento-pc","curso-marketing-digital-pymes","curso-power-bi","curso-powerpoint-ia","curso-presentaciones-canva","diseno-interactivo","educacion-continua","estudia-mientras-trabajas","ficha-carrera","ingenieria-en-software","ingenieria-industrial","ingenierias","licenciaturas","maestria-en-administracion","maestria-en-calidad-y-productividad","maestria-en-innovacion-y-gestion-de-proyectos-de-ti","maestrias","mercadotecnia-digital","modalidad-hyflex","nosotros","oferta-educativa","privacidad-web","reglamento","sistemas-computacionales","sitemap","test-vocacional","orientador-puebla"];
 routes.push('guia-de-ingreso');
 const results=[];const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,390]){await page.setViewportSize({width,height:900});
 for(const route of routes){await page.goto('http://127.0.0.1:4322/'+route+(route?'/':''),{waitUntil:'networkidle'});
 const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await necessary.isVisible())await necessary.click();
 const expand=page.locator('[data-expand-plan]');if(await expand.count())await expand.click();
 if(route==='test-vocacional')await page.getByRole('button',{name:'Comenzar test',exact:true}).click();
 if(route==='comparar-carreras'){const checks=page.locator('[data-comparison-options] input');await checks.nth(0).check();await checks.nth(1).check();}
 if(route==='orientador-puebla')await page.locator('[data-start]').click();
 if(route==='calendario-dasc-2026-completo'){await page.locator('#modalidad').selectOption('semestral');await page.locator('#turnoPrograma').selectOption('matutino');await page.locator('#grupo').selectOption('nuevo');await page.locator('#btnConsultar').click();}
 if(route==='educacion-continua')await page.locator('.course-detail').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
 const audit=await page.evaluate(()=>{
  const rgb=s=>{const nums=s.match(/[\d.]+/g);return nums?[+nums[0],+nums[1],+nums[2],nums[3]===undefined?1:+nums[3]]:[0,0,0,0];};
  const blend=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3]));
  const luminance=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  const failures=[];const clipped=[];let checked=0;
  for(const el of document.querySelectorAll('body *')){
   if(['SCRIPT','STYLE','OPTION','NOSCRIPT'].includes(el.tagName)||el.closest('astro-dev-toolbar')||!Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent.trim())||!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||el.matches(':disabled')||el.closest('[aria-hidden=true]'))continue;
   const rect=el.getBoundingClientRect();if(!rect.width||!rect.height)continue;
   if(innerWidth<768&&!el.closest('table,[data-comparison],.fc,.comparison-scroll'))for(const node of el.childNodes){if(node.nodeType!==3||!node.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(node);const box=range.getBoundingClientRect();if(box.width&&(box.left < -2 || box.right > innerWidth+2))clipped.push({text:node.textContent.trim().slice(0,50),cls:String(el.className),left:Math.round(box.left),right:Math.round(box.right)});}
   const cs=getComputedStyle(el);const ancestors=[];let node=el;while(node){ancestors.unshift(node);node=node.parentElement;}
   let bg=[255,255,255];for(const parent of ancestors)bg=blend(rgb(getComputedStyle(parent).backgroundColor),bg);
   const fg=blend(rgb(cs.webkitTextFillColor||cs.color),bg);const a=luminance(fg),b=luminance(bg);const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);const size=parseFloat(cs.fontSize);const target=size>=24||size>=18.66&&parseInt(cs.fontWeight)>=700?3:4.5;checked++;
   if(ratio+.02<target)failures.push({text:el.textContent.trim().replace(/\s+/g,' ').slice(0,65),ratio:+ratio.toFixed(2),target,fg:cs.color,bg:bg.map(Math.round),cls:String(el.className).slice(0,80)});
  }
  return{checked,failures:failures.slice(0,10),failureCount:failures.length,clipped:clipped.slice(0,8),overflow:document.documentElement.scrollWidth>innerWidth};
 });results.push({route,width,...audit});}}
 return {pages:results.length,textNodes:results.reduce((n,r)=>n+r.checked,0),failedPages:results.filter(r=>r.failureCount||r.overflow||r.clipped.length),errors};
}
