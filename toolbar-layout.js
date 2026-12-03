"use strict";
(()=>{const bar=document.querySelector('.gem-toolbar');if(!bar)return;
const ids=['language-toggle','program-toggle','gem-toggle','spark-toggle','pwa-install','telegram-chat','garage-toggle'];
const buttons=ids.map(id=>document.getElementById(id));if(buttons.some(b=>!b))return;
const lang=window.SunlightLanguage.options().find(x=>x.id===window.SunlightLanguage.get());buttons[0].dataset.flag=lang?.flag||'world';
const short={'gem-toggle':'💎','spark-toggle':'✦','pwa-install':'↓','telegram-chat':'✈','garage-toggle':'🚘'};
const initialA11y=buttons.map(b=>b.getAttribute('aria-label')||'');
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');let frame=0;
function fit(){frame=0;const available=bar.clientWidth;if(!available)return;const family=getComputedStyle(buttons[0]).fontFamily||'sans-serif';
 for(let i=0;i<buttons.length;i++){const b=buttons[i],text=b.textContent.trim();b.title=text;b.setAttribute('aria-label',initialA11y[i]&&initialA11y[i]!==text?initialA11y[i]+': '+text:text);b.dataset.sdShort=short[b.id]||'';}
 const program=window.SunlightPrograms?.current?.();buttons[1].dataset.sdShort=program==='uk-left'?'GB':program==='eu-right'?'EU':'SD';
 const middle=[buttons[0].textContent.trim(),program==='uk-left'?SDT('toolbar.short.gb'):program==='eu-right'?SDT('toolbar.short.eu'):'SDrive1.2 ▾',SDT('toolbar.short.style'),SDT('toolbar.short.mode'),SDT('toolbar.short.app'),SDT('toolbar.short.chat'),SDT('toolbar.short.car')];
 buttons.forEach((b,i)=>b.dataset.sdMedium=middle[i]);
 function pick(labels){for(const size of [12,11.5,11,10.5])for(const pad of [8,6,4]){if(ctx)ctx.font='400 '+size+'px '+family;const needed=labels.reduce((sum,label)=>sum+(ctx?ctx.measureText(label).width:label.length*size*.62)+2*pad+4,0)+25+6*5+38;if(needed<=available)return {size,pad}}return null;}
 let chosen=pick(buttons.map(b=>b.textContent.trim())),medium=false;if(!chosen){chosen=pick(middle);medium=!!chosen;}
 bar.classList.toggle('sd-toolbar-medium',medium);bar.classList.toggle('sd-toolbar-compact',!chosen);bar.style.setProperty('--sd-toolbar-font',(chosen?.size||11)+'px');bar.style.setProperty('--sd-toolbar-pad',(chosen?.pad||5)+'px');}
 function schedule(){if(!frame)frame=requestAnimationFrame(fit);}
 const obs=new MutationObserver(schedule);for(const b of buttons)obs.observe(b,{childList:true,subtree:true,characterData:true});
 if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(bar);window.addEventListener('resize',schedule,{passive:true});document.fonts?.ready?.then(schedule);fit();
})();
