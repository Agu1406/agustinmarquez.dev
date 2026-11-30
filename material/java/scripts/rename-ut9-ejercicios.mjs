import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/ev3/ut9_programacionfuncional/pf");
function walk(d,a=[]){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p,a);else if(e.name.endsWith('.java')&&p.includes(`${path.sep}ejercicios${path.sep}`))a.push(p);}return a;}
let n=0;
for(const file of walk(root)){
  const base=path.basename(file);
  let neu=null;
  let m=base.match(/^Ejercicio(\d+)_(.+)_(SIN_RESOLVER|RESUELTO)\.java$/);
  if(m){
    const suf=m[3]==='SIN_RESOLVER'?'_Pendiente':'_Resuelto';
    neu=`E${m[1].padStart(2,'0')}_${m[2]}${suf}.java`;
  }
  if(!neu||neu===base) continue;
  const dest=path.join(path.dirname(file),neu);
  let txt=fs.readFileSync(file,'utf8');
  txt=txt.replaceAll(base.replace(/\.java$/,''), neu.replace(/\.java$/,''));
  txt=txt.replaceAll('https://www.agustinmarquez.dev','https://agustinmarquez.dev');
  fs.writeFileSync(dest,txt); fs.unlinkSync(file); n++; console.log(base,'->',neu);
}
console.log('ut9 renames',n);
