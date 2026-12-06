import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sunpoints-check-'));
let count=0;
function check(file){const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});if(r.status!==0)throw new Error(file+'\n'+r.stderr);count++;}
try{for(const file of ["server-rewards.js","app-core.js","app-ui.js","ua-preview.js","uk-integrated.js","sw.js"])check(file);const html=fs.readFileSync('index.html','utf8');for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){if(/\bsrc\s*=/.test(m[1])||!m[2].trim())continue;const type=m[1].match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1];if(type&&!['module','text/javascript','application/javascript'].includes(type))continue;const f=path.join(dir,'inline-'+count+(type==='module'?'.mjs':'.js'));fs.writeFileSync(f,m[2]);check(f);}console.log('PASS: '+count+' scripts checked');}finally{fs.rmSync(dir,{recursive:true,force:true});}
