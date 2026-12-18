async(page)=>{
 const output=[];
 for(const [route,selector]of [['curso-power-bi','[data-course-facts] b'],['oferta-educativa','[data-catalog] h2'],['diseno-interactivo','.dasc-di-advantages li']]){
  await page.goto('http://127.0.0.1:4321/'+route+'/',{waitUntil:'networkidle'});
  output.push({route,ancestors:await page.evaluate(selector=>{let n=document.querySelector(selector)||Array.from(document.querySelectorAll('b')).find(n=>n.textContent.includes('Fecha ilustrativa'));const list=[];while(n){const cs=getComputedStyle(n);list.push({tag:n.tagName,cls:n.className,bg:cs.backgroundColor,color:cs.color,style:n.getAttribute('style')});n=n.parentElement;}return list;},selector)});
 }
 return output;
}
