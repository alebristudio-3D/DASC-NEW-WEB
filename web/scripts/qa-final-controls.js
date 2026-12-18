async(page)=>{
 const results=[];
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
  const accept=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await accept.isVisible())await accept.click();
  if(width<1200)await page.getByRole('button',{name:'Abrir menú',exact:true}).click();
  const summary=page.locator('.mega>summary');
  if(width>=1200)await summary.hover();else await summary.click();
  const open=await page.locator('.mega').getAttribute('open')!==null;
  await page.keyboard.press('Escape');
  const closed=await page.locator('.mega').getAttribute('open')===null;
  const brokenImages=await page.locator('img').evaluateAll(nodes=>nodes.filter(n=>n.complete&&!n.naturalWidth).map(n=>n.src));
  await page.goto('http://127.0.0.1:4322/administracion-y-sistemas/',{waitUntil:'networkidle'});
  await page.locator('.program-jump').scrollIntoViewIfNeeded();await page.waitForTimeout(150);
  const floating=await page.evaluate(()=>{const wa=document.querySelector('.whatsapp'),r=wa.getBoundingClientRect();return{visible:getComputedStyle(wa).visibility!=='hidden',overlap:[...document.querySelectorAll('.program-jump a')].some(a=>{const b=a.getBoundingClientRect();return b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top;})};});
  await page.screenshot({path:`output/final-career-${width}.png`});
  results.push({width,open,closed,brokenImages,floating});
 }
 return results;
}
