async(page)=>{
 const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height]of [[320,740],[375,812],[390,844],[430,932],[844,390]]){
  await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
  await page.evaluate(()=>localStorage.removeItem('dasc-privacy-preferences'));await page.reload({waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Abrir menú',exact:true}).click();
  await page.locator('.navbar .mega > summary').click();
  await page.locator('.navbar a.continuing-nav').scrollIntoViewIfNeeded();
  const menu=await page.evaluate(()=>{const n=document.querySelector('#main-menu').getBoundingClientRect(),p=document.querySelector('.privacy-banner').getBoundingClientRect();return{locked:getComputedStyle(document.body).overflowY==='hidden',abovePrivacy:n.bottom<=p.top+2,overflow:document.documentElement.scrollWidth>innerWidth};});
  await page.screenshot({path:`output/mobile-menu-${width}.png`});
  await page.getByRole('button',{name:'Cerrar menú',exact:true}).click();
  const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await necessary.isVisible())await necessary.click();
  const checks=page.locator('[data-compare-slug]');for(let i=0;i<3;i++)await checks.nth(i).check();
  const tray=await page.evaluate(()=>{const tray=document.querySelector('[data-comparison-tray]').getBoundingClientRect(),wa=document.querySelector('.whatsapp').getBoundingClientRect(),link=document.querySelector('[data-open-comparison]').getBoundingClientRect();return{height:Math.round(tray.height),whatsappClear:wa.bottom<=tray.top,tapHeight:Math.round(link.height),inViewport:link.right<=innerWidth&&link.bottom<=innerHeight};});
  await page.screenshot({path:`output/mobile-compare-${width}.png`});
  await page.locator('[data-open-comparison]').click();await page.waitForLoadState('networkidle');
  const selected=await page.locator('[data-comparison-options] input:checked').count();
  await page.goto('http://127.0.0.1:4322/educacion-continua/#curso-power-bi',{waitUntil:'networkidle'});
  const courseOpen=await page.locator('#curso-power-bi').getAttribute('open')!==null;
  const form=page.locator('#curso-power-bi [data-course-request]');await form.locator('input[name=name]').fill('Revisión móvil');
  const inputFont=await form.locator('input[name=name]').evaluate(n=>getComputedStyle(n).fontSize);
  await form.locator('input[name=name]').scrollIntoViewIfNeeded();
  await page.screenshot({path:`output/mobile-course-${width}.png`});
  results.push({width,height,menu,tray,selected,courseOpen,inputFont});
 }
 return{results,errors};
}
