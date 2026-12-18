async(page)=>{
 const cases=[['administracion-y-sistemas',60],['diseno-interactivo',59],['ingenieria-en-software',63],['ingenieria-industrial',62],['maestria-en-administracion',17],['maestria-en-calidad-y-productividad',18],['maestria-en-innovacion-y-gestion-de-proyectos-de-ti',18],['mercadotecnia-digital',60],['sistemas-computacionales',61]];
 const results=[];const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [slug,expected]of cases){await page.goto('http://127.0.0.1:4321/'+slug+'/',{waitUntil:'networkidle'});results.push({slug,expected,actual:await page.locator('[data-study-plan] .plan-period li').count(),periods:await page.locator('[data-study-plan] details').count(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});}
 await page.goto('http://127.0.0.1:4321/oferta-educativa/',{waitUntil:'networkidle'});
 const checks=page.locator('[data-compare-slug]');for(let i=0;i<3;i++)await checks.nth(i).check();
 await page.locator('[data-open-comparison]').click();
 await page.waitForLoadState('networkidle');
 return {results,errors,comparisonColumns:await page.locator('[data-comparison] thead th').count(),selected:await page.locator('[data-comparison-options] input:checked').count()};
}
