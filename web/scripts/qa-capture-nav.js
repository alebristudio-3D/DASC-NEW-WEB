async(page)=>{
 const results=[];
 for(const width of [320,375,390,412,430]){
  await page.setViewportSize({width,height:844});await page.goto('http://127.0.0.1:4322/administracion-y-sistemas/',{waitUntil:'networkidle'});
  await page.locator('.program-jump').scrollIntoViewIfNeeded();
  const state=await page.evaluate(()=>{const links=Array.from(document.querySelectorAll('.program-jump a'));const boxes=links.map(a=>{const r=a.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,height:r.height}});let overlap=false;for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)overlap=true;}return{overlap,boxes,overflow:document.documentElement.scrollWidth>innerWidth};});
  await page.screenshot({path:'output/captura-corregida-'+width+'.png'});results.push({width,...state});
 }
 return results;
}
