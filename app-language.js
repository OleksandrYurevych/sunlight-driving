'use strict';
// One application, one selected locale. Language changes reload only this shared entry point.
(()=>{
 const key='sunlight-driving-language-v1',revision='128-rc11',supportedIds=['en','ru'];
 const url=new URL(location.href);let saved=null;try{saved=localStorage.getItem(key)}catch{}
 const valid=id=>supportedIds.includes(id);
 const explicit=url.searchParams.get('lang'),current=valid(explicit)?explicit:valid(saved)?saved:'en';
 document.documentElement.lang=current;
 try{localStorage.setItem(key,current)}catch{}
 if(url.searchParams.has('lang')){url.searchParams.delete('lang');try{history.replaceState(history.state,'',url.href)}catch{}}
 const dictionaries=Object.create(null);
 const api={get:()=>current,revision,supported:valid,
  options:()=>[{id:'en',label:'English',flag:'gb',ready:true},{id:'ru',label:'Русский',flag:'ru',ready:true}],
  questionLanguages:()=>['en','uk','ru'],
  questionLanguage:pref=>{let v;try{v=localStorage.getItem('sd-course-language-eu')}catch{}return ['en','uk','ru'].includes(v)?v:['en','uk','ru'].includes(pref)?pref:current;},
  britishLanguage:()=>{let v;try{v=localStorage.getItem('sd-course-language-gb')}catch{}return ['en-GB','ru'].includes(v)?v:current==='ru'?'ru':'en-GB';},
  setCourseLanguage(program,id){const gb=program==='uk-left';if(!(gb?['en-GB','ru']:['en','uk','ru']).includes(id))return false;if(window.UAPreview?.hasSession?.()||window.SunlightPrograms?.hasSession?.()){if(!confirm(current==='ru'?'Завершить текущий тест?':'End the current test?'))return false;}try{localStorage.setItem(gb?'sd-course-language-gb':'sd-course-language-eu',id);sessionStorage.setItem('sd-education-reopen','1')}catch{}location.reload();return true;},
  register(id,dict){if(!valid(id)||!dict||typeof dict!=='object')throw Error('Invalid locale '+id);dictionaries[id]=Object.freeze(dict);},
  t(id){const d=dictionaries[current];if(!d||!Object.hasOwn(d,id))throw Error('Missing translation '+current+': '+id);return d[id];},
  applyStatic(){for(const el of document.querySelectorAll('[data-sd-i18n]')){const spec=JSON.parse(el.dataset.sdI18n);for(const [attr,id] of Object.entries(spec.attrs||{}))el.setAttribute(attr,api.t(id));const nodes=[...el.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());for(const [slot,id] of Object.entries(spec.text||{})){if(!nodes[slot])throw Error('Missing static text node '+id);nodes[slot].nodeValue=api.t(id);}}},
  set(id){if(!valid(id))return false;if(id===current)return true;
   const lesson=document.getElementById('lesson');const active=!!(lesson&&!lesson.classList.contains('hidden'))||!!window.UAPreview?.hasSession?.()||!!window.SunlightPrograms?.hasSession?.();
   if(active&&!confirm(current==='ru'?'Сменить язык? Незавершённое занятие или экзамен будет закрыт. Сохранённый прогресс и покупки останутся.':'Change language? Any unfinished practice or exam will end. Saved progress and purchases will remain.'))return false;
   try{localStorage.setItem(key,id)}catch{}
   const next=new URL('./index.html',location.href);next.searchParams.set('lang',id);next.searchParams.set('v',revision);location.replace(next);return true;}
 };
 window.SunlightLanguage=Object.freeze(api);window.SDT=id=>api.t(id);window.SD_LOCALE=current;
})();
