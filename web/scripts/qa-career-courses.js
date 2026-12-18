async(page)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));const palettes=[];
 for(const slug of ['administracion-y-sistemas','mercadotecnia-digital','diseno-interactivo','sistemas-computacionales','ingenieria-en-software','ingenieria-industrial','maestria-en-calidad-y-productividad','maestria-en-administracion','maestria-en-innovacion-y-gestion-de-proyectos-de-ti']){
  await page.goto('http://127.0.0.1:4322/'+slug+'/',{waitUntil:'networkidle'});
  palettes.push({slug,...await page.evaluate(()=>({hero:getComputedStyle(document.querySelector('.interior-hero')).backgroundColor,text:getComputedStyle(document.querySelector('h1')).color,panels:document.querySelectorAll('[data-study-plan] details').length}))});
  if(['administracion-y-sistemas','ingenieria-en-software','maestria-en-calidad-y-productividad'].includes(slug))await page.screenshot({path:'output/color-'+slug+'.png'});
 }
 await page.goto('http://127.0.0.1:4322/educacion-continua/',{waitUntil:'networkidle'});
 const navCourseLinks=await page.locator('.navbar a[href*="curso-"]').count();
 const navContinuingLinks=await page.locator('.navbar a[href*="educacion-continua"]').count();
 const details=page.locator('.course-detail');const courses=await details.count();
 await details.filter({has:page.getByRole('heading',{name:'Power BI',exact:true})}).locator(':scope > summary').click();
 const form=page.locator('#curso-power-bi [data-course-request]');
 const formReady=await form.isVisible();
 await page.screenshot({path:'output/educacion-concentrada.png'});
 await page.goto('http://127.0.0.1:4322/curso-excel-1/?origen=prueba',{waitUntil:'networkidle'});
 const redirect=page.url(),opens=await page.locator('#curso-excel-1').getAttribute('open');
 return{palettes,navCourseLinks,navContinuingLinks,courses,formReady,redirect,opens,errors};
}
