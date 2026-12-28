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
.sd-brand-gallery .sd-brand-name{position:absolute;bottom:clamp(10px,2vw,28px);left:clamp(10px,2vw,28px);z-index:3;pointer-events:none;max-width:70%;color:#fff0cf;font:700 clamp(12px,1.3vw,21px)/1.2 system-ui,sans-serif;letter-spacing:.07em;padding:7px 12px;border:1px solid #e1b77888;border-radius:10px;background:#0b1019ad;text-shadow:0 1px 5px #000;backdrop-filter:blur(6px)}
.sd-brand-gallery .sd-lamp{z-index:2}
html.sd-adrenaline-ready .sd-brand-gallery .sd-scene-engine{inset:35% 32% 15% 32%}
@media(max-width:820px){html.sd-adrenaline-ready .sd-adrenaline-photo.sd-brand-gallery>img{aspect-ratio:16/9;max-height:none;object-position:center}.sd-brand-gallery .sd-brand-fade{background-position:center}.sd-brand-gallery .sd-brand-name{bottom:8px;left:8px;font-size:11px;padding:5px 8px}}
@media(prefers-reduced-motion:reduce){.sd-brand-gallery .sd-brand-fade{transition:none}}
`;
  document.head.append(style);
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
      const scenes = data.scenes?.filter(s => /^[a-z0-9-]+$/.test(s.id) && typeof s.name === 'string' && /^brand-gallery\/[a-z0-9-]+\.webp$/.test(s.image) && /^brand-gallery\/[a-z0-9-]+\.webp$/.test(s.small)) || [];
      if (!scenes.length) return;
      const pin = new URL(location.href).searchParams.get('brand');
      let index = Math.max(0, scenes.findIndex(s => s.id === pin)), timer, busy = false;
      const pinned = scenes.some(s => s.id === pin);
      const overlay = document.createElement('div'); overlay.className = 'sd-brand-fade'; overlay.setAttribute('aria-hidden','true');
      const label = document.createElement('span'); label.className = 'sd-brand-name'; label.setAttribute('aria-hidden','true');
      let active = null, first = true;
      const path = s => new URL(mq.matches?s.small:s.image, location.href).href;
      const preload = (url) => new Promise((resolve,reject) => {
        const image = new Image(); image.decoding = 'async'; image.onload=()=>image.decode().catch(()=>{}).then(resolve); image.onerror=reject; image.src=url;
      });
      function schedule(){clearTimeout(timer);if(!document.hidden&&!pinned&&!reduced.matches&&scenes.length>1)timer=setTimeout(next,INTERVAL);}
      function mark(s,url){
        base.src=url;base.alt='';photo.dataset.brand=s.id;photo.dataset.brandGallery='ready';
        label.textContent=s.name;label.title='Original editorial illustration • '+s.name;active=s;first=false;
      }
      async function display(i, instant=false) {
        if(busy)return false;
        busy=true;const s=scenes[i],url=path(s);
        try{
          await preload(url);
          if(first){photo.classList.add('sd-brand-gallery');photo.append(overlay,label);mark(s,url)}
          else if(instant||reduced.matches){overlay.classList.remove('is-visible');mark(s,url)}
          else{overlay.style.backgroundImage='url('+JSON.stringify(url)+')';await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));overlay.classList.add('is-visible');await new Promise(resolve=>setTimeout(resolve,FADE+50));mark(s,url);overlay.style.transition='none';overlay.classList.remove('is-visible');void overlay.offsetWidth;overlay.style.transition='';}
          index=i;return true;
        }catch(e){return false}finally{busy=false;}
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
