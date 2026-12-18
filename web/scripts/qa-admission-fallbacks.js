async(page)=>{
 const assert=(value,message)=>{if(!value)throw Error(message);};
 const context=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:390,height:950}});
 try{
  const fallback=await context.newPage();await fallback.goto('http://127.0.0.1:4322/guia-de-ingreso/');
  assert(await fallback.locator('[data-orientation-option]:visible').count()===10,'No-JS guide options');
  await fallback.goto('http://127.0.0.1:4322/admisiones/');assert(!await fallback.locator('[data-visit-form]').isVisible(),'No-JS form must not submit personal data');assert(await fallback.locator('a[href="tel:2226309002"]').count()>0,'No-JS contact');
 }finally{await context.close();}
 await page.route('**/assets/data/programas.json',route=>route.abort());
 await page.goto('http://127.0.0.1:4322/admisiones/',{waitUntil:'networkidle'});
 assert(await page.getByRole('alert').isVisible(),'Catalog failure message');assert(!await page.locator('[data-visit-form]').isVisible(),'Catalog failure keeps form unavailable');
 await page.unroute('**/assets/data/programas.json');
 const slugs=['administracion-y-sistemas','mercadotecnia-digital','diseno-interactivo','sistemas-computacionales','ingenieria-en-software','ingenieria-industrial','maestria-en-administracion','maestria-en-calidad-y-productividad','maestria-en-innovacion-y-gestion-de-proyectos-de-ti'];
 for(const slug of slugs){
  await page.goto(`http://127.0.0.1:4322/${slug}/`,{waitUntil:'networkidle'});const link=page.locator('.plan-next-step a');const href=await link.getAttribute('href');assert(href.includes(`program=${slug}`),'Plan context');
  await page.goto(new URL(href,page.url()).href,{waitUntil:'networkidle'});assert(await page.locator('[name=program]').inputValue()===slug,`Prefill ${slug}`);
 }
 await page.goto('http://127.0.0.1:4322/admisiones/?program=unknown&intent=unknown',{waitUntil:'networkidle'});assert(await page.locator('[name=program]').inputValue()==='por-definir','Invalid program fallback');assert(await page.locator('[name=intent]').inputValue()==='orientacion','Invalid intent fallback');
 return {noJavaScript:true,catalogFailure:true,programHandoffs:slugs.length,invalidQuery:true};
}
