async (page) => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const results=[];
 for(const route of ['', 'oferta-educativa/']){
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:900});
   await page.goto('http://127.0.0.1:4321/'+route,{waitUntil:'networkidle'});
   const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});
   if(await necessary.isVisible())await necessary.click();
   const input=page.getByRole('searchbox',{name:'Buscar carrera, curso o interés'});
   await input.fill('programacion');
   const searchResults=await page.locator('[data-catalog] .program-card:not([hidden])').count();
   await input.fill('inexistente123');
   const empty=await page.locator('[data-catalog-empty]').isVisible();
   await page.locator('[data-reset-catalog]').click();
   const count=await page.locator('[data-catalog] .program-card:not([hidden])').count();
   const checks=page.locator('[data-compare-slug]');
   for(let i=0;i<3;i++)await checks.nth(i).check();
   const fourthDisabled=await checks.nth(3).isDisabled();
   const destination=await page.locator('[data-open-comparison]').getAttribute('href');
   const trayOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   await page.screenshot({path:'output/catalog-'+(route?'oferta':'home')+'-'+width+'.png',fullPage:false});
   await page.locator('[data-clear-comparison-tray]').click();
   results.push({route,width,searchResults,empty,count,fourthDisabled,destination,trayOverflow});
  }
 }
 await page.goto('http://127.0.0.1:4321/ingenieria-en-software/',{waitUntil:'networkidle'});
 const plan=page.locator('[data-study-plan]');
 await page.getByRole('link',{name:'Ver plan de estudios',exact:true}).click();
 await plan.locator('[data-expand-plan]').click();
 const allOpen=await plan.locator('details[open]').count();
 await plan.locator('[data-expand-plan]').click();
 const allClosed=await plan.locator('details[open]').count()===0;
 await page.screenshot({path:'output/plan-modernizado.png',fullPage:false});
 return {results,allOpen,allClosed,errors};
}
