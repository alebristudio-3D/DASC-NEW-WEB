async(page)=>{
 const results=[];
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:4322/administracion-y-sistemas/',{waitUntil:'networkidle'});
  const accept=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await accept.isVisible())await accept.click();
  await page.locator('.program-jump').scrollIntoViewIfNeeded();
  await page.screenshot({path:`output/layout-administracion-${width}.png`});
  results.push({width,nav:await page.locator('.program-jump').boundingBox()});
 }
 return results;
}
