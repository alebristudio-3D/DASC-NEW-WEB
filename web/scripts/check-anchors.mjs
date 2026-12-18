import fs from 'node:fs';
import path from 'node:path';
import {parseHTML} from 'linkedom';
const root=path.resolve('dist'),files=[],cache=new Map(),issues=[];
function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())walk(file);else if(item.name.endsWith('.html'))files.push(file);}}
walk(root);
const read=file=>{if(!cache.has(file))cache.set(file,parseHTML(fs.readFileSync(file,'utf8')).document);return cache.get(file);};
for(const file of files){const document=read(file);for(const a of document.querySelectorAll('a[href]')){
 const href=a.getAttribute('href');if(!href.includes('#')||/^[a-z][\w+.-]*:|^\/\//i.test(href))continue;
 const [ref,fragment]=href.split('#');if(!fragment)continue;
 let target=ref?path.join(root,decodeURIComponent(ref.split('?')[0])):file;
 if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
 if(fs.existsSync(target)&&!read(target).getElementById(decodeURIComponent(fragment)))issues.push({file:path.relative(root,file),href});
}}
console.log(JSON.stringify({pages:files.length,missingAnchors:issues.length,issues},null,2));
if(issues.length)process.exitCode=1;
