import fs from 'node:fs';
import path from 'node:path';
import {parseHTML} from 'linkedom';
const root=path.resolve('dist');
const problems=[];
let count=0;
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())walk(file);else if(entry.name.endsWith('.html')){
  count++;
  const {document}=parseHTML(fs.readFileSync(file,'utf8'));
  for(const el of document.querySelectorAll('[href],[src],[poster]'))for(const attr of ['href','src','poster']){
    const value=el.getAttribute(attr);
    if(!value||/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(value))continue;
    const ref=decodeURIComponent(value.split(/[?#]/)[0]);
    const base=document.querySelector('base')?.getAttribute('href')||'/';
    const normalized=(ref.startsWith('/')?ref:path.posix.join(base,ref)).replace(new RegExp('^'+(process.env.CHECK_BASE||'/(?!)')),'');
    let target=path.join(root,normalized);
    if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
    if(!fs.existsSync(target))problems.push({file:path.relative(root,file),ref:value});
  }
}}}
walk(root);
console.log(JSON.stringify({htmlFiles:count,brokenLinks:problems.length,problems},null,2));
if(problems.length)process.exitCode=1;
