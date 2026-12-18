async(page)=>{
 const routes=['','administracion-y-sistemas','admisiones','alumnos','calendario-dasc-2026-completo','calendarios','capacitacion-empresas','comparar-carreras','comparar-sistemas-software','contacto','convocatoria-de-becas','cookies','diseno-interactivo','educacion-continua','estudia-mientras-trabajas','ficha-carrera','ingenieria-en-software','ingenieria-industrial','ingenierias','licenciaturas','maestria-en-administracion','maestria-en-calidad-y-productividad','maestria-en-innovacion-y-gestion-de-proyectos-de-ti','maestrias','mercadotecnia-digital','modalidad-hyflex','nosotros','oferta-educativa','privacidad-web','reglamento','sistemas-computacionales','sitemap','test-vocacional','orientador-puebla'];
 const results=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 for(const width of [320,390,768,1024,1440])for(const route of [...routes,'guia-de-ingreso']){
  await page.setViewportSize({width,height:900});const response=await page.goto('http://127.0.0.1:4322/'+route+(route?'/':''),{waitUntil:'networkidle'});
  const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await necessary.isVisible())await necessary.click();
  const expand=page.locator('[data-expand-plan]');if(await expand.count())await expand.click();
  if(route==='educacion-continua')await page.locator('.course-detail').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
  if(route==='test-vocacional')await page.getByRole('button',{name:'Comenzar test',exact:true}).click();
  if(route==='orientador-puebla')await page.locator('[data-start]').click();
  const state=await page.evaluate(()=>{
   const overlaps=[],clipped=[],paddedInline=[];
   const visible=el=>el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&!el.closest('[aria-hidden=true],.sr-only')&&!['SCRIPT','STYLE','NOSCRIPT','OPTION'].includes(el.tagName);
   for(const parent of document.querySelectorAll('main,main *')){
    if(!visible(parent))continue;
    if(parent.matches('a,button')&&getComputedStyle(parent).display==='inline'&&parseFloat(getComputedStyle(parent).paddingTop)>5)paddedInline.push(parent.className);
    if(!parent.closest('table,.fc,[data-comparison],.comparison-scroll')){
     for(const node of parent.childNodes)if(node.nodeType===3&&node.textContent.trim()){const range=document.createRange();range.selectNodeContents(node);const box=range.getBoundingClientRect();if(box.width&&(box.left < -2||box.right>innerWidth+2))clipped.push({text:node.textContent.trim().slice(0,45),cls:parent.className});}
    }
    const children=Array.from(parent.children).filter(el=>visible(el)&&!el.closest('table,.fc')&&!['absolute','fixed'].includes(getComputedStyle(el).position)).map(el=>({el,r:el.getBoundingClientRect(),rects:Array.from(el.getClientRects())})).filter(({r})=>r.width>5&&r.height>5);
    if(children.length>40)continue;
    for(let i=0;i<children.length;i++)for(let j=i+1;j<children.length;j++){const a=children[i],b=children[j];for(const ar of a.rects)for(const br of b.rects){const x=Math.min(ar.right,br.right)-Math.max(ar.left,br.left),y=Math.min(ar.bottom,br.bottom)-Math.max(ar.top,br.top);if(x>5&&y>5)overlaps.push({parent:parent.className,a:a.el.className||a.el.tagName,b:b.el.className||b.el.tagName,text:a.el.textContent.trim().slice(0,40),area:Math.round(x*y)});}}
   }
   return{overflow:document.documentElement.scrollWidth>innerWidth,clipped:clipped.slice(0,8),overlaps:overlaps.slice(0,8),paddedInline:[...new Set(paddedInline)].slice(0,8)};
  });results.push({width,route,status:response.status(),...state});
 }
 return{checks:results.length,issues:results.filter(r=>r.status!==200||r.overflow||r.clipped.length||r.overlaps.length||r.paddedInline.length),errors};
}
