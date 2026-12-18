async(page)=>{
 const results=[];
 for(const width of [320,390,768,1200,1440]){
  await page.setViewportSize({width,height:950});
  for(const route of ['nosotros','oferta-educativa','administracion-y-sistemas','educacion-continua']){
   await page.goto(`http://127.0.0.1:4322/${route}/`,{waitUntil:'networkidle'});
   const accept=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await accept.isVisible())await accept.click();
   if(route==='nosotros')await page.screenshot({path:`output/readability-nosotros-${width}.png`,fullPage:true});
   const state=await page.evaluate(()=>{
    const nav=document.querySelector('.nav-inner'),r=nav.getBoundingClientRect();
    const children=[...nav.children].filter(el=>el.checkVisibility()).map(el=>el.getBoundingClientRect());
    const links=[...document.querySelectorAll('.nav-links>a,.nav-dropdown>summary')].filter(el=>el.checkVisibility()).map(el=>({text:el.textContent.trim(),rect:el.getBoundingClientRect()}));
    return {navFont:getComputedStyle(document.querySelector('.nav-links')).fontSize,navWidth:Math.round(r.width),navOverflow:children.some(b=>b.right>r.right+1||b.left<r.left-1),navWrapped:links.some(l=>l.rect.height>60),current:document.querySelector('.navbar a[aria-current=page]')?.textContent.trim()??null};
   });
   results.push({width,route,...state});
   if(route==='nosotros'){
    if(width<1200)await page.getByRole('button',{name:'Abrir menú',exact:true}).click();
    const summary=page.locator('.mega>summary');if(width>=1200)await summary.hover();else await summary.click();
    await page.screenshot({path:`output/readability-menu-${width}.png`});
    const group=page.locator('.nav-group').first();
    if(width<1200)await group.locator('summary').click();
    if(!await group.locator('a').first().isVisible())throw new Error(`Academic group unavailable at ${width}`);
    await page.keyboard.press('Escape');
   }
  }
 }
 return results;
}
