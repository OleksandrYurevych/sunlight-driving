'use strict';
(function(root){
 const KEY='sunlight-driving-ua-preview-progress-v1';
 const cats=['A1','A','B1','B','C1','C','D1','D','BE','C1E','CE','D1E','DE','T'];
 const langs=['uk','en'];
 const blank=()=>({version:1,lang:'en',cat:'B',done:[],exams:{}});
 const count=v=>Number.isSafeInteger(v)&&v>=0?v:0;
 function sanitize(raw){const s=blank();if(!raw||raw.version!==1)return s;
 if(langs.includes(raw.lang))s.lang=raw.lang;if(cats.includes(raw.cat))s.cat=raw.cat;
 if(Array.isArray(raw.done))s.done=[...new Set(raw.done.filter(x=>typeof x==='string'&&/^UA-\d+(?:\.\d+)?-\d+$/.test(x)))];
 for(const cat of cats){const e=raw.exams?.[cat];if(!e)continue;const attempts=count(e.attempts),passes=Math.min(attempts,count(e.passes));s.exams[cat]={attempts,passes};}
 return s;}
 function create(storage){const storageKey=()=>root.SLDriveLearning?.key(KEY)||KEY;let persistent=true,state=blank(),lastStorageKey=storageKey();function read(){const activeKey=storageKey();if(activeKey!==lastStorageKey){lastStorageKey=activeKey;state=blank();persistent=true}try{const raw=storage().getItem(activeKey);return raw?sanitize(JSON.parse(raw)):blank();}catch{persistent=false;return state;}}
 state=read();function change(fn){if(persistent)state=read();fn(state);state=sanitize(state);try{storage().setItem(storageKey(),JSON.stringify(state));persistent=true;}catch{persistent=false;}return state;}
 return {get(){if(persistent)state=read();return sanitize(state);},saved:()=>persistent,preferences(lang,cat){return change(s=>{s.lang=lang;s.cat=cat;});},correct(id){const s=change(s=>{if(!s.done.includes(id))s.done.push(id);});root.SLDriveLearning?.eu(s,s.cat);return s;},exam(cat,passed){if(!cats.includes(cat))throw Error('Invalid category');const s=change(s=>{const e=s.exams[cat]||{attempts:0,passes:0};e.attempts++;if(passed)e.passes++;s.exams[cat]=e;});root.SLDriveLearning?.eu(s,cat);return s;},stats(pool,cat){const s=this.get(),done=new Set(s.done);return {done:pool.filter(q=>done.has(q.id)).length,total:pool.length,...(s.exams[cat]||{attempts:0,passes:0})};}};
 }
 const api={KEY,create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.UAProgress=api;
})(typeof window!=='undefined'?window:globalThis);
