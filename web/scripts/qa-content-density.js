async(page)=>{
 const results=[];
 const routes=['nosotros','administracion-y-sistemas','mercadotecnia-digital','diseno-interactivo','sistemas-computacionales','ingenieria-en-software','ingenieria-industrial','maestria-en-administracion','maestria-en-calidad-y-productividad','maestria-en-innovacion-y-gestion-de-proyectos-de-ti','educacion-continua','modalidad-hyflex','admisiones','contacto','alumnos','reglamento','calendarios','capacitacion-empresas'];
 for(const width of [768,1024,1440])for(const route of routes){
  await page.setViewportSize({width,height:950});await page.goto(`http://127.0.0.1:4322/${route}/`,{waitUntil:'networkidle'});
  const cards=await page.evaluate(()=>[...document.querySelectorAll('main article,main aside,main [class*="card"]')].filter(el=>el.checkVisibility()).flatMap(el=>{
   const text=el.querySelector('p'),style=getComputedStyle(el),r=el.getBoundingClientRect();
   const content=r.width-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
   return text&&text.textContent.length>100&&content<220?[{cls:el.className,width:Math.round(r.width),content:Math.round(content),text:text.textContent.trim().slice(0,45)}]:[];
  }));if(cards.length)results.push({width,route,cards});
 }
 return results;
}
