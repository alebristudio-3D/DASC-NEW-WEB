async (page) => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const routes=['test-vocacional','comparar-carreras','comparar-sistemas-software','orientador-puebla','calendario-dasc-2026-completo','calendarios','ingenieria-en-software','contacto','admisiones','curso-excel-1','modalidad-hyflex'];
  const results=[];
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:900});
    for(const slug of routes){
      errors.length=0;
      const response=await page.goto('http://127.0.0.1:4321/'+slug+'/',{waitUntil:'networkidle'});
      results.push({slug,width,status:response.status(),...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,h1:document.querySelectorAll('h1').length,body:document.querySelector('.migrated-page')?.textContent.length,calendar:!!document.querySelector('.fc-view-harness'),loadError:!!document.querySelector('[role=alert]')})),errors:[...errors]});
    }
  }
  return results;
}
