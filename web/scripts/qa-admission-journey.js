async(page)=>{
 const results=[],errors=[];page.on('pageerror',error=>errors.push(error.message));
 const assert=(value,message)=>{if(!value)throw Error(message);};
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:950});await page.goto('http://127.0.0.1:4322/guia-de-ingreso/',{waitUntil:'networkidle'});
  const accept=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await accept.isVisible())await accept.click();
  await page.screenshot({path:`output/education-guide-top-${width}.png`});
  const stage=page.locator('#study-stage'),interest=page.locator('#study-interest'),visible=()=>page.locator('[data-orientation-option]:visible').count();
  assert(await visible()===6,`Initial options ${width}`);
  await interest.selectOption('tecnologia');assert(await visible()===2,'Technology options');
  await interest.selectOption('todos');await stage.selectOption('trabajo');assert(await page.locator('[data-work-context]').isVisible(),'Work context');
  await stage.selectOption('posgrado');assert(await visible()===3,'Masters options');
  await interest.selectOption('diseno');assert(await visible()===0&&await page.locator('[data-orientation-empty]').isVisible(),'Empty state');
  await stage.selectOption('curso');assert(await visible()===1&&await interest.isDisabled(),'Course grouping');
  for(const href of await page.locator('[data-orientation-option]:visible h3 a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))))assert(href.endsWith('/educacion-continua/'),'Course hub links');
  await page.locator('.journey-faq details summary').first().click();assert(await page.locator('.journey-faq details').first().getAttribute('open')!==null,'FAQ');
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Guide overflow');
  await page.screenshot({path:`output/education-guide-${width}.png`,fullPage:true});
  await page.goto('http://127.0.0.1:4322/admisiones/?program=ingenieria-en-software&intent=costos',{waitUntil:'networkidle'});
  const form=page.locator('[data-visit-form]');await form.waitFor({state:'visible'});
  assert(await form.locator('[name=program]').inputValue()==='ingenieria-en-software','Program handoff');
  assert(await form.locator('[name=intent]').inputValue()==='costos','Intent handoff');
  assert(!await form.locator('[data-visit-preferences]').isVisible(),'Conditional dates');
  await form.locator('[name=name]').fill('Persona QA');await form.locator('[name=message]').fill('Quiero conocer el costo total. <img src=x>');await form.locator('input[type=checkbox]').check();
  const before=page.context().pages().length;await form.getByRole('button',{name:'Revisar mi consulta'}).click();
  const preview=form.locator('[data-consultation-preview]');assert(await preview.isVisible(),'Preview');
  const href=await preview.locator('[data-open-prepared]').getAttribute('href');const message=new URL(href).searchParams.get('text');
  assert(message.includes('Ingeniería en Software')&&message.includes('Desglose de costos')&&!message.includes('EJEMPLO DE PRUEBA'),'Prepared contents');
  assert(await preview.locator('img').count()===0,'Escaped text');assert(page.context().pages().length===before,'No automatic WhatsApp');
  assert(!await page.evaluate(()=>Object.values(localStorage).join().includes('Persona QA')),'No personal data stored');
  await page.screenshot({path:`output/education-preview-${width}.png`});
  await form.locator('[name=intent]').selectOption('visita');assert(!await preview.isVisible()&&await form.locator('[name=date]').isEnabled(),'Preview invalidation / date');
  await form.locator('[name=program]').selectOption('por-definir');await form.locator('[name=intent]').selectOption('orientacion');await form.getByRole('button',{name:'Revisar mi consulta'}).click();assert((await preview.textContent()).includes('Todavía estoy explorando'),'Undecided inquiry');
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Admission overflow');
  const analytics=await page.evaluate(()=>JSON.stringify(window.dataLayer||[]));assert(!analytics.includes('Persona QA')&&!analytics.includes('admissions_message_prepared'),'Consent-gated measurement');
  results.push({width,guide:true,filters:true,preview:true,undecided:true,privacy:true});
 }
 return {results,errors};
}
