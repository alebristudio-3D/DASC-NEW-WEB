async(page)=>{
 const routes=['','oferta-educativa','administracion-y-sistemas','mercadotecnia-digital','diseno-interactivo','sistemas-computacionales','ingenieria-en-software','ingenieria-industrial','maestria-en-calidad-y-productividad','educacion-continua','admisiones','contacto','comparar-carreras','comparar-sistemas-software','test-vocacional','orientador-puebla','calendario-dasc-2026-completo','calendarios','nosotros','convocatoria-de-becas'];
 const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [320,360,430])for(const route of routes){
  await page.setViewportSize({width,height:740});await page.goto('http://127.0.0.1:4322/'+route+(route?'/':''),{waitUntil:'networkidle'});
  const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await necessary.isVisible())await necessary.click();
  if(route==='educacion-continua')await page.locator('.course-detail').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
  if(route==='comparar-carreras'){const checks=page.locator('[data-comparison-options] input');await checks.nth(0).check();await checks.nth(1).check();}
  const state=await page.evaluate(()=>{
   const clipped=[],smallControls=[],tinyInputs=[];
   for(const el of document.querySelectorAll('main *, .navbar *, footer *')){
    if(!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||el.closest('[aria-hidden=true],.sr-only')||['SCRIPT','STYLE','NOSCRIPT','OPTION'].includes(el.tagName))continue;
    const rect=el.getBoundingClientRect();if(!rect.width||!rect.height)continue;
    if(el.matches('button,summary,input:not([type=checkbox]):not([type=radio]),select,textarea')&&rect.height<40)smallControls.push({tag:el.tagName,cls:String(el.className),height:Math.round(rect.height),text:el.textContent.trim().slice(0,35)});
    if(el.matches('input:not([type=checkbox]):not([type=radio]),select,textarea')&&parseFloat(getComputedStyle(el).fontSize)<16)tinyInputs.push({tag:el.tagName,font:getComputedStyle(el).fontSize});
    if(el.closest('table,[data-comparison],.fc,.comparison-scroll'))continue;
    for(const node of el.childNodes)if(node.nodeType===3&&node.textContent.trim()){const r=document.createRange();r.selectNodeContents(node);const box=r.getBoundingClientRect();if(box.width&&(box.left < -2||box.right >innerWidth+2))clipped.push(node.textContent.trim().slice(0,45));}
   }
   return{overflow:document.documentElement.scrollWidth>innerWidth,clipped:clipped.slice(0,5),smallControls:smallControls.slice(0,6),tinyInputs:tinyInputs.slice(0,3)};
  });results.push({width,route,...state});
 }
 return{pages:results.length,issues:results.filter(r=>r.overflow||r.clipped.length||r.smallControls.length||r.tinyInputs.length),errors};
}
