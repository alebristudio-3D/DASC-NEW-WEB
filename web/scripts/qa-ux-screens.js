async(page)=>{
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:1000});
  await page.goto('http://127.0.0.1:4322/nosotros/',{waitUntil:'networkidle'});
  const accept=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await accept.isVisible())await accept.click();
  await page.locator('.dasc-two-col').first().scrollIntoViewIfNeeded();
  await page.screenshot({path:`output/readability-story-${width}.png`});
  await page.goto('http://127.0.0.1:4322/oferta-educativa/',{waitUntil:'networkidle'});
  await page.locator('.program-grid').scrollIntoViewIfNeeded();
  await page.screenshot({path:`output/readability-catalog-${width}.png`});
 }
 return {screenshots:4};
}
