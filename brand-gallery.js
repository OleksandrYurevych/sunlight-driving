/* Sunlight Driving — independent illustrated automotive gallery. */
(() => {
  'use strict';
  const INTERVAL = 54000, FADE = 2400, mq = matchMedia('(max-width:820px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
html.sd-adrenaline-ready .sd-adrenaline-photo-crop>.sd-adrenaline-photo.sd-brand-gallery{margin:0!important;position:relative;overflow:hidden;background:#101821;isolation:isolate}
html.sd-adrenaline-ready .sd-adrenaline-photo.sd-brand-gallery>img{width:100%;height:auto;aspect-ratio:16/7;max-height:650px;object-fit:cover;object-position:center 54%;display:block}
.sd-brand-gallery .sd-brand-fade{position:absolute;inset:0;background-position:center 54%;background-size:cover;opacity:0;pointer-events:none;z-index:1;transition:opacity 2.4s ease}
.sd-brand-gallery .sd-brand-fade.is-visible{opacity:1}
.sd-brand-gallery .sd-brand-meta{position:absolute;bottom:clamp(10px,2vw,28px);left:clamp(10px,2vw,28px);z-index:3;pointer-events:none;max-width:78%;display:flex;align-items:center;flex-wrap:wrap;gap:6px;line-height:1}.sd-brand-gallery .sd-brand-name{pointer-events:none;max-width:100%;color:#fff0cf;font:700 clamp(12px,1.3vw,21px)/1.2 system-ui,sans-serif;letter-spacing:.07em;padding:7px 12px;border:1px solid #e1b77888;border-radius:10px;background:#0b1019ad;text-shadow:0 1px 5px #000;backdrop-filter:blur(6px)}
.sd-brand-gallery .sd-brand-switch{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;min-height:35px;padding:6px 11px;border:1px solid #e1b77899;background:#0a121bde;color:#ffdf9a;border-radius:9px;font:650 clamp(11px,1vw,14px)/1.2 system-ui,sans-serif;text-decoration:none;white-space:normal}.sd-brand-gallery .sd-brand-switch:hover,.sd-brand-gallery .sd-brand-switch:focus-visible{background:#4a3827;outline:2px solid #ffdf9a;outline-offset:2px}.sd-brand-gallery .sd-lamp{z-index:2}
html.sd-adrenaline-ready .sd-brand-gallery .sd-scene-engine{inset:35% 32% 15% 32%}
@media(min-width:1100px) and (pointer:fine){
html.sd-adrenaline-ready body>main>.driving-header{display:flex!important;flex-direction:column!important;position:relative!important}
html.sd-adrenaline-ready body>main>.driving-header>.sl-weather-brandline{order:-30!important;width:min(900px,calc(100% - 330px))!important;max-width:none!important;margin:10px auto 7px!important;min-height:48px}
html.sd-adrenaline-ready body>main>.driving-header>.sl-project-home-row{position:absolute!important;inset:10px auto auto 18px!important;margin:0!important;width:auto!important;z-index:4}
html.sd-adrenaline-ready body>main>.driving-header>.sl-project-home-row .sl-project-home{margin:0!important;min-height:38px!important;padding:7px 12px!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar{order:-20!important;display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center!important;flex-wrap:nowrap!important;gap:6px!important;padding:5px clamp(10px,1.4vw,26px)!important;min-height:50px!important;position:relative!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>.language-wrap{order:1!important;flex:0 0 auto!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>#gem-toggle{order:2!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>#spark-toggle{order:3!important;max-width:min(20vw,290px)!important;white-space:normal!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>:not(.sl-titanium-ecg):not(.language-wrap):not(#gem-toggle):not(#spark-toggle){order:20!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>#lp-shared-notice:not([hidden]){order:20!important;margin-inline-start:auto!important;flex-wrap:nowrap!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar>#sd-lightpoint-login{order:22!important;flex:0 0 auto!important}
html.sd-adrenaline-ready body>main>.driving-header>.gem-toolbar:has(#lp-shared-notice[hidden])>#sd-lightpoint-login{margin-inline-start:auto!important}
}
@media(min-width:600px){html.sd-adrenaline-ready body:has(.sd-brand-gallery){padding-bottom:34px!important}html.sd-adrenaline-ready body:has(.sd-brand-gallery) #sl-project-knowledge-ticker{position:fixed!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;max-width:none!important;margin:0!important;z-index:1000!important}}
@media(max-width:820px){html.sd-adrenaline-ready .sd-adrenaline-photo.sd-brand-gallery>img{aspect-ratio:16/9;max-height:none;object-position:center}.sd-brand-gallery .sd-brand-fade{background-position:center}.sd-brand-gallery .sd-brand-meta{left:8px;bottom:8px;gap:4px}.sd-brand-gallery .sd-brand-name{font-size:11px;padding:5px 8px}.sd-brand-gallery .sd-brand-switch{font-size:11px;min-height:33px;padding:5px 8px}}
@media(prefers-reduced-motion:reduce){.sd-brand-gallery .sd-brand-fade{transition:none}}

html.sd-adrenaline-ready .sd-brand-gallery .sd-lamp{left:var(--sd-lamp-x,0px)!important;top:var(--sd-lamp-y,0px)!important;width:var(--sd-lamp-w,0px)!important;height:var(--sd-lamp-h,0px)!important;transform:translate(-50%,-50%);background:radial-gradient(ellipse,#fffdebca 0%,#fff5cf84 25%,#ffe3a034 52%,transparent 74%);opacity:0!important;z-index:2}
html.sd-adrenaline-ready .sd-lights-on .sd-brand-gallery:not(.sd-brand-changing) .sd-lamp[data-positioned="true"]{opacity:1!important}
html.sd-adrenaline-ready .sd-brand-gallery .sd-scene-lights:disabled{opacity:.45;cursor:default;box-shadow:none}
@media(max-width:820px),(max-width:1100px) and (pointer:coarse){
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact{display:flex!important;flex-flow:row wrap!important;justify-content:center!important;align-items:center!important;align-content:center!important;gap:3px!important;min-height:0!important;padding:4px 5px!important;margin-block:2px 5px!important;border-radius:10px!important;overflow:visible!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact>.sl-project-home-row{position:relative!important;inset:auto!important;display:flex!important;flex:0 0 auto!important;width:auto!important;min-width:0!important;max-width:none!important;margin:0!important;order:-2}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact .sl-project-home{display:grid!important;place-items:center!important;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;min-block-size:32px!important;max-height:32px!important;padding:0!important;margin:0!important;font-size:0!important;border-radius:9px!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact .sl-project-home span{font:700 20px/1 system-ui!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact>.language-wrap{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:3px!important;min-width:0!important;max-width:none!important;width:auto!important;flex:0 0 auto!important;order:-1}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #language-toggle{font-size:0!important;line-height:1!important;display:grid!important;place-items:center!important;gap:0!important;min-width:38px!important;width:38px!important;height:32px!important;min-height:32px!important;min-block-size:32px!important;max-height:32px!important;padding:0!important;overflow:hidden!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #language-toggle::before{width:22px!important;height:15px!important;margin:0!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #language-toggle::after{content:none!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact :is(#gem-toggle,#spark-toggle,#telegram-chat,#garage-toggle,#pwa-install){font-size:0!important;line-height:1!important;place-items:center;flex:0 0 32px!important;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;min-block-size:32px!important;max-height:32px!important;padding:0!important;margin:0!important;border-radius:9px!important;overflow:hidden!important;white-space:nowrap!important;letter-spacing:0!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact :is(#gem-toggle,#spark-toggle,#telegram-chat,#garage-toggle,#pwa-install)::after{content:attr(data-sd-short)!important;font:600 16px/1 system-ui!important;display:block!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #lp-shared-notice:not([hidden]){display:flex!important;flex:0 0 auto!important;align-items:center!important;flex-wrap:nowrap!important;gap:3px!important;width:auto!important;max-width:100%!important;margin:0!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #lp-shared-notice .lp-server-points.sl-titanium-points[data-sl-sp-display]{min-height:32px!important;height:32px!important;min-block-size:32px!important;max-height:32px!important;white-space:nowrap!important;padding:3px 5px!important;border-radius:16px!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #lp-shared-notice .lp-server-points.sl-titanium-points[data-sl-sp-display]::after{font-size:12px!important;line-height:1!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #lp-shared-notice :is(button,a){box-sizing:border-box!important;flex:0 0 auto!important;width:auto!important;min-width:29px!important;min-height:32px!important;height:32px!important;min-block-size:32px!important;padding:0 4px!important;white-space:nowrap!important;font-size:11px!important;line-height:1!important;overflow-wrap:normal!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact .portal-roles,html body>main>.driving-header>.gem-toolbar.sd-mobile-compact span[style*="inline-flex"][style*="margin-inline"]{display:inline-flex!important;flex-wrap:nowrap!important;gap:3px!important;margin:0!important;align-items:center!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #sd-lightpoint-login:not([hidden]){flex:0 0 auto!important;min-width:32px!important;height:32px!important;min-height:32px!important;min-block-size:32px!important;max-height:32px!important;padding:0 5px!important;font-size:12px!important;white-space:nowrap!important}
html.lp-signed-in body>main>.driving-header>.gem-toolbar.sd-mobile-compact #sd-lightpoint-login:not([hidden]){font-size:0!important}
html body>main>.driving-header>.gem-toolbar.sd-mobile-compact #language-menu{left:0!important;right:auto!important;width:min(292px,calc(100vw - 64px))!important;max-width:calc(100vw - 64px)!important}
html body>main>.driving-header>.sl-weather-brandline{margin-block:4px 3px!important}
}

`;
  document.head.append(style);
  const compact=matchMedia('(max-width:820px),(max-width:1100px) and (pointer:coarse)');
  function compactHeader(){
    const header=document.querySelector('main>.driving-header'),bar=header?.querySelector('.gem-toolbar'),home=header?.querySelector('.sl-project-home-row');
    if(!bar||!home)return;
    bar.classList.toggle('sd-mobile-compact',compact.matches);
    if(compact.matches&&home.parentNode!==bar)bar.prepend(home);
    else if(!compact.matches&&home.parentNode===bar)header.prepend(home);
  }
  compact.addEventListener?.('change',compactHeader);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',compactHeader,{once:true});else compactHeader();
  const ready = () => {
    const photo = document.querySelector('.sd-adrenaline-photo');
    const base = photo?.querySelector('img');
    if (!photo || !base) { const observer=new MutationObserver(()=>{if(document.querySelector('.sd-adrenaline-photo img')){observer.disconnect();ready()}});observer.observe(document.body||document.documentElement,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),15000);return; }
    if (photo.dataset.brandGallery) return;
    photo.dataset.brandGallery = 'loading';
    fetch('./brand-gallery.json', {cache:'no-cache'}).then(r => {
      if (!r.ok) throw Error('Gallery manifest unavailable');
      return r.json();
    }).then(data => {
      const all = data.scenes?.filter(s => /^[a-z0-9-]+$/.test(s.id) && typeof s.name === 'string' && /^brand-gallery\/[a-z0-9-]+\.webp$/.test(s.image) && /^brand-gallery\/[a-z0-9-]+\.webp$/.test(s.small)) || [];
      const url = new URL(location.href), historical = all.filter(s=>s.category==='history'), historyMode = url.searchParams.get('gallery')==='history' && historical.length>0;
      const scenes=historyMode?historical:all;
      if (!scenes.length) return;
      const pin = url.searchParams.get('brand');
      let index = Math.max(0, scenes.findIndex(s => s.id === pin)), timer, busy = false;
      const pinned = scenes.some(s => s.id === pin);
      const overlay = document.createElement('div'); overlay.className = 'sd-brand-fade'; overlay.setAttribute('aria-hidden','true');
      const label = document.createElement('span'); label.className = 'sd-brand-name';
      const meta=document.createElement('div');meta.className='sd-brand-meta';meta.append(label);
      const jump=document.createElement('a');jump.className='sd-brand-switch';
      const names={en:['Auto history','All brands'],uk:['Автоісторія','Усі марки'],ru:['Автоистория','Все марки'],pl:['Historia motoryzacji','Wszystkie marki'],ro:['Istoria auto','Toate mărcile'],de:['Autogeschichte','Alle Marken'],fr:['Histoire auto','Toutes les marques'],es:['Historia del automóvil','Todas las marcas'],it:['Storia dell’auto','Tutte le marche'],pt:['História automóvel','Todas as marcas'],nl:['Autogeschiedenis','Alle merken'],sv:['Bilhistoria','Alla märken'],no:['Bilhistorie','Alle merker'],da:['Bilhistorie','Alle mærker'],fi:['Autohistoria','Kaikki merkit'],cs:['Historie automobilů','Všechny značky'],sk:['História áut','Všetky značky'],hu:['Autótörténet','Minden márka'],bg:['Автоистория','Всички марки'],el:['Ιστορία αυτοκινήτου','Όλες οι μάρκες'],tr:['Otomobil tarihi','Tüm markalar'],ar:['تاريخ السيارات','جميع العلامات'],he:['תולדות הרכב','כל המותגים'],fa:['تاریخ خودرو','همه برندها'],hy:['Ավտոմեքենաների պատմություն','Բոլոր ապրանքանիշերը'],ka:['ავტომობილის ისტორია','ყველა მარკა'],az:['Avtomobil tarixi','Bütün markalar'],kk:['Автокөлік тарихы','Барлық маркалар'],zh:['汽车历史','所有品牌'],ja:['自動車の歴史','全ブランド'],ko:['자동차 역사','모든 브랜드'],hi:['वाहन इतिहास','सभी ब्रांड'],bn:['গাড়ির ইতিহাস','সব ব্র্যান্ড'],ur:['گاڑیوں کی تاریخ','تمام برانڈز'],id:['Sejarah mobil','Semua merek'],vi:['Lịch sử ô tô','Mọi thương hiệu'],th:['ประวัติรถยนต์','ทุกแบรนด์'],fil:['Kasaysayan ng kotse','Lahat ng tatak'],sw:['Historia ya magari','Chapa zote'],sr:['Istorija automobila','Svi brendovi']};
      const locale=()=>String(window.SunlightLanguage?.get?.()||document.documentElement.lang||'en').toLowerCase().split('-')[0];
      function updateMeta(s){const lang=locale();if(s){label.textContent=s.labels?.[lang]||s.international||s.name;label.title='Original editorial illustration • '+s.name;}if(historical.length){const a=new URL(location.href);a.searchParams.delete('brand');if(historyMode)a.searchParams.delete('gallery');else a.searchParams.set('gallery','history');jump.href=a.href;jump.textContent=(names[lang]||names.en)[historyMode?1:0];}}
      if(historical.length)meta.append(jump);
      new MutationObserver(()=>updateMeta(active)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      let active = null, first = true;
      const lamps=[...photo.querySelectorAll('.sd-lamp')], light=photo.querySelector('.sd-scene-lights');
      const defaultLightLabel=light?.getAttribute('aria-label')||'Headlights';
      const defaultLightTitle=light?.title||'Headlights';
      function positionHeadlights(){
        const specs=Array.isArray(active?.headlights)?active.headlights.filter(a=>Array.isArray(a)&&a.length===4&&a.every(v=>Number.isFinite(v)&&v>=0&&v<=1)):[];
        if(light){light.disabled=!specs.length;light.setAttribute('aria-label',specs.length?defaultLightLabel:'Headlights not available in this illustration');light.title=specs.length?defaultLightTitle:'Headlights not available in this illustration'}
        const img=base.getBoundingClientRect(),pr=photo.getBoundingClientRect(),iw=base.naturalWidth||1672,ih=base.naturalHeight||941;
        // Object-fit: cover. Match the exact source-image crop and object-position used by CSS.
        const scale=Math.max(img.width/iw,img.height/ih),w=iw*scale,h=ih*scale,position=getComputedStyle(base).objectPosition.split(/\s+/),fraction=v=>v==='center'?.5:v==='left'||v==='top'?0:v==='right'||v==='bottom'?1:v?.endsWith('%')?parseFloat(v)/100:.5;
        const ox=img.left-pr.left+(img.width-w)*fraction(position[0]),oy=img.top-pr.top+(img.height-h)*fraction(position[1]);
        lamps.forEach((lamp,i)=>{const spec=specs[i];if(!spec||!img.width||!img.height){delete lamp.dataset.positioned;return}const [x,y,lw,lh]=spec;lamp.dataset.positioned='true';lamp.style.setProperty('--sd-lamp-x',(ox+x*w)+'px');lamp.style.setProperty('--sd-lamp-y',(oy+y*h)+'px');lamp.style.setProperty('--sd-lamp-w',(lw*w)+'px');lamp.style.setProperty('--sd-lamp-h',(lh*h)+'px')});
      }
      base.addEventListener('load',positionHeadlights);
      if(typeof ResizeObserver==='function')new ResizeObserver(positionHeadlights).observe(photo);
      else window.addEventListener('resize',positionHeadlights,{passive:true});
      const path = s => new URL(mq.matches?s.small:s.image, location.href).href;
      const preload = (url) => new Promise((resolve,reject) => {
        const image = new Image(); image.decoding = 'async'; image.onload=()=>image.decode().catch(()=>{}).then(resolve); image.onerror=reject; image.src=url;
      });
      function schedule(){clearTimeout(timer);if(!document.hidden&&!pinned&&!reduced.matches&&scenes.length>1)timer=setTimeout(next,INTERVAL);}
      function mark(s,url){
        base.src=url;base.alt='';photo.dataset.brand=s.id;photo.dataset.brandGallery='ready';
        active=s;positionHeadlights();updateMeta(s);first=false;
      }
      async function display(i, instant=false) {
        if(busy)return false;
        busy=true;const s=scenes[i],url=path(s);
        try{
          await preload(url);
          if(first){photo.classList.add('sd-brand-gallery');photo.append(overlay,meta);mark(s,url)}
          else if(instant||reduced.matches){overlay.classList.remove('is-visible');mark(s,url)}
          else{photo.classList.add('sd-brand-changing');overlay.style.backgroundImage='url('+JSON.stringify(url)+')';await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));overlay.classList.add('is-visible');await new Promise(resolve=>setTimeout(resolve,FADE+50));mark(s,url);overlay.style.transition='none';overlay.classList.remove('is-visible');void overlay.offsetWidth;overlay.style.transition='';}
          index=i;return true;
        }catch(e){return false}finally{busy=false;photo.classList.remove('sd-brand-changing');}
      }
      async function next(){
        for(let n=1;n<scenes.length;n++){if(await display((index+n)%scenes.length))break;}
        schedule();
      }
      async function init(){
        for(let n=0;n<scenes.length;n++){if(await display((index+n)%scenes.length,true))break;}
        schedule();
      }
      document.addEventListener('visibilitychange',schedule);
      reduced.addEventListener?.('change',schedule);
      mq.addEventListener?.('change',()=>{if(active&&!busy)display(index,true)});
      init();
    }).catch(()=>{photo.dataset.brandGallery='fallback'});
  };
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

