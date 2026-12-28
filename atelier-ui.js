/* Independent Sunlight garage navigation. The original 3D controls stay intact. */
(() => {
'use strict';
const words={"en":["Car selection","Paint","Body kit","Wheels & tyres","Window tint · Lights","Interior","Suspension & underbody","Not supported by this model","Language"],"ru":["Выбор автомобиля","Цвет кузова","Обвес","Колёса и шины","Тонировка · Свет","Интерьер","Подвеска и днище","Не поддерживается этой моделью","Язык"],"uk":["Вибір автомобіля","Колір кузова","Обвіс","Колеса та шини","Тонування · Світло","Інтер'єр","Підвіска та днище","Не підтримується цією моделлю","Мова"],"pl":["Nadwozie","Lakier","Pakiet nadwozia","Felgi","Przyciemnienie szyb · Światła","Wnętrze","Podwozie","Model nie obsługuje tej opcji","Język"],"ro":["Caroserie","Culoare","Kit caroserie","Jante","Geamuri fumurii · Lumini","Interior","Dedesubt","Modelul nu acceptă această opțiune","Limbă"],"de":["Karosserie","Lackfarbe","Karosseriepaket","Felgen","Scheibentönung · Licht","Innenraum","Unterboden","Bei diesem Modell nicht verfügbar","Sprache"],"fr":["Carrosserie","Peinture","Kit carrosserie","Jantes","Vitres teintées · Éclairage","Intérieur","Dessous","Non pris en charge par ce modèle","Langue"],"es":["Carrocería","Pintura","Kit de carrocería","Llantas","Tintado de lunas · Luces","Interior","Parte inferior","Este modelo no admite la opción","Idioma"],"it":["Carrozzeria","Vernice","Kit carrozzeria","Cerchi","Vetri oscurati · Luci","Interno","Dal basso","Non supportato da questo modello","Lingua"],"pt":["Carroçaria","Pintura","Kit de carroçaria","Jantes","Vidros escurecidos · Luzes","Interior","Por baixo","Não suportado por este modelo","Idioma"],"nl":["Carrosserie","Lak","Bodykit","Velgen","Raamtint · Verlichting","Interieur","Onder","Niet ondersteund door dit model","Taal"],"sv":["Kaross","Lack","Karosspaket","Fälgar","Tonade rutor · Belysning","Interiör","Underifrån","Stöds inte av denna modell","Språk"],"no":["Karosseri","Lakk","Karosseripakke","Felger","Tonede ruter · Lys","Interiør","Nedenfra","Støttes ikke av denne modellen","Språk"],"da":["Karrosseri","Lak","Karrosserisæt","Fælge","Tonede ruder · Lys","Interiør","Nedefra","Understøttes ikke af denne model","Sprog"],"fi":["Korimalli","Maali","Koriosat","Vanteet","Ikkunoiden tummennus · Valot","Sisätila","Alhaalta","Malli ei tue tätä","Kieli"],"cs":["Karoserie","Lak","Bodykit","Kola","Tónování oken · Světla","Interiér","Zespodu","Tento model tuto volbu nepodporuje","Jazyk"],"sk":["Karoséria","Lak","Bodykit","Disky","Tónovanie okien · Svetlá","Interiér","Zdola","Tento model túto voľbu nepodporuje","Jazyk"],"hu":["Karosszéria","Fényezés","Karosszériakészlet","Felnik","Ablaksötétítés · Világítás","Belső","Alulról","Ez a modell nem támogatja","Nyelv"],"bg":["Каросерия","Боя","Боди кит","Джанти","Тониране на стъклата · Светлини","Интериор","Отдолу","Не се поддържа от този модел","Език"],"el":["Αμάξωμα","Χρώμα","Κιτ αμαξώματος","Ζάντες","Φιμέ τζάμια · Φώτα","Εσωτερικό","Από κάτω","Δεν υποστηρίζεται από αυτό το μοντέλο","Γλώσσα"],"tr":["Gövde tipi","Boya","Gövde kiti","Jantlar","Cam filmi · Farlar","İç mekân","Alttan","Bu model desteklemiyor","Dil"],"ar":["هيكل السيارة","الطلاء","طقم الهيكل","الجنوط","تعتيم النوافذ · الإضاءة","الداخل","من الأسفل","هذا النموذج لا يدعم الخيار","اللغة"],"he":["מרכב","צבע","ערכת מרכב","חישוקים","הכהיית חלונות · תאורה","פנימי","מלמטה","הדגם אינו תומך באפשרות","שפה"],"fa":["نوع بدنه","رنگ بدنه","کیت بدنه","رینگ‌ها","دودی شیشه · چراغ‌ها","داخل کابین","از پایین","این مدل پشتیبانی نمی‌کند","زبان"],"hy":["Թափք","Ներկ","Թափքի համալրում","Անվահեծեր","Ապակիների մգեցում · Լույսեր","Սրահ","Ներքևից","Այս մոդելը չի աջակցում","Լեզու"],"ka":["ძარის ტიპი","საღებავი","ძარის კომპლექტი","დისკები","მინების დაბურვა · განათება","ინტერიერი","ქვემოდან","ამ მოდელს არ აქვს მხარდაჭერა","ენა"],"az":["Kuzov","Boya","Kuzov dəsti","Disklər","Şüşə tündlüyü · İşıqlar","İnteryer","Aşağıdan","Bu model dəstəkləmir","Dil"],"kk":["Шанақ","Бояу","Шанақ жиынтығы","Дискілер","Әйнек күңгірттеу · Шамдар","Салон","Астынан","Бұл модель қолдамайды","Тіл"],"zh":["车身类型","车漆颜色","车身套件","轮毂","车窗贴膜 · 灯光","内饰","车底","该车型不支持此选项","语言"],"ja":["ボディタイプ","ボディカラー","ボディキット","ホイール","窓のスモーク · ライト","内装","下から","このモデルは非対応です","言語"],"ko":["차체 유형","도장 색상","바디 키트","휠","창문 틴팅 · 조명","실내","아래에서","이 모델은 지원하지 않음","언어"],"hi":["बॉडी प्रकार","पेंट","बॉडी किट","पहिए","शीशे की टिंट · लाइट","इंटीरियर","नीचे से","यह मॉडल विकल्प का समर्थन नहीं करता","भाषा"],"bn":["বডির ধরন","রঙ","বডি কিট","চাকা","জানালার টিন্ট · আলো","অভ্যন্তর","নিচ থেকে","এই মডেল সমর্থন করে না","ভাষা"],"ur":["باڈی کی قسم","رنگ","باڈی کٹ","پہیے","شیشوں کی ٹِنٹ · لائٹس","اندرونی حصہ","نیچے سے","یہ ماڈل اس اختیار کو سپورٹ نہیں کرتا","زبان"],"id":["Bodi","Cat","Kit bodi","Velg","Kaca gelap · Lampu","Interior","Dari bawah","Tidak didukung model ini","Bahasa"],"vi":["Thân xe","Màu sơn","Bộ body kit","Mâm xe","Kính tối màu · Đèn","Nội thất","Từ dưới","Mô hình này không hỗ trợ","Ngôn ngữ"],"th":["รูปแบบตัวถัง","สีรถ","ชุดแต่ง","ล้อ","ฟิล์มกระจก · ไฟ","ภายใน","มุมล่าง","โมเดลนี้ไม่รองรับ","ภาษา"],"fil":["Katawan ng kotse","Pintura","Body kit","Mga gulong","Tint ng bintana · Ilaw","Panloob","Mula sa ibaba","Hindi suportado ng modelong ito","Wika"],"sw":["Aina ya mwili","Rangi","Kifurushi cha mwili","Magurudumu","Tint ya madirisha · Taa","Ndani","Kutoka chini","Chaguo halitumiki kwa modeli hii","Lugha"],"sr":["Karoserija","Boja","Paket karoserije","Felne","Zatamnjenje stakala · Svetla","Enterijer","Odozdo","Ovaj model ne podržava opciju","Jezik"]};
const refreshLabels={"en":"Refresh","ru":"Обновить","uk":"Оновити","pl":"Odśwież","ro":"Actualizează","de":"Aktualisieren","fr":"Actualiser","es":"Actualizar","it":"Aggiorna","pt":"Atualizar","nl":"Vernieuwen","sv":"Uppdatera","no":"Oppdater","da":"Opdater","fi":"Päivitä","cs":"Obnovit","sk":"Obnoviť","hu":"Frissítés","bg":"Обнови","el":"Ανανέωση","tr":"Yenile","ar":"تحديث","he":"רענון","fa":"تازه‌سازی","hy":"Թարմացնել","ka":"განახლება","az":"Yenilə","kk":"Жаңарту","zh":"刷新","ja":"更新","ko":"새로 고침","hi":"रीफ़्रेश","bn":"রিফ্রেশ","ur":"تازہ کریں","id":"Segarkan","vi":"Làm mới","th":"รีเฟรช","fil":"I-refresh","sw":"Onyesha upya","sr":"Osveži"};
const vinylWords={en:'Vinyls',ru:'Винилы',uk:'Вініли',pl:'Winyle',ro:'Viniluri',de:'Vinylfolien',fr:'Vinyles',es:'Vinilos',it:'Vinili',pt:'Vinil',nl:'Vinyl',sv:'Vinyl',no:'Vinyl',da:'Vinyl',fi:'Vinyylit',cs:'Vinylové polepy',sk:'Vinylové polepy',hu:'Vinilek',bg:'Винили',el:'Βινύλια',tr:'Viniller',ar:'ملصقات الفينيل',he:'מדבקות ויניל',fa:'وینیل‌ها',hy:'Վինիլներ',ka:'ვინილები',az:'Vinillər',kk:'Винилдер',zh:'车身贴纸',ja:'ビニール',ko:'비닐 데칼',hi:'विनाइल',bn:'ভিনাইল',ur:'ونائل',id:'Vinil',vi:'Decal',th:'ไวนิล',fil:'Mga vinyl',sw:'Vinili',sr:'Vinili'};
 const vinylWord=()=>vinylWords[document.documentElement.lang]||vinylWords.en;
 const data=[
 ['model','01','M3 11l2-5h14l2 5v7H3z M5 14h3m8 0h3','model'],
 ['paint','02','M12 3c-5 6-8 9-8 12a8 8 0 0 0 16 0c0-3-3-6-8-12z M8 15a4 4 0 0 0 4 4','paint finish stripe'],
 ['body','03','M2 17l3-7h14l3 7 M2 17h20 M5 17v3m14-3v3 M4 13h16 M7 5h10','kit mirror arch skirt spoiler spoilerColor sunroof plate'],
 ['wheel','04','M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8z M12 2v6m0 8v6M2 12h6m8 0h6','wheel tread rim caliper'],
 ['glass','05','M2 8h13l5 4-5 4H2z M4 8v8m13-9l5-3m-3 8h5m-7 5l5 3','tint glassColor lights'],
 ['cabin','06','M6 3h6v9h8v7H4v-7l2-2z M4 21h16','interior seatInsert dashboard steer trim headliner floor belt'],
 ['under','07','M2 7h20v10H2z M5 7V4m14 3V4M6 13h3l3-4 3 4h3 M6 17v3m12-3v3','height exhaust chassis spring damper'],
 ['vinyl','08','M2 5h20v14H2z M3 16l7-7 4 4 3-3 5 6 M17 7h.01','vinyl vinylPrimary vinylSecondary vinylPlacement vinylSize vinylShift vinylHeight']
];
const menu=document.getElementById('garage-categories'), title=document.getElementById('garage-options-title'), empty=document.getElementById('garage-empty'), rails=['controls','controls-right'].map(id=>document.getElementById(id)), stage=document.getElementById('stage'), native=document.getElementById('language'), modelStatus=document.getElementById('model-status'), options=document.getElementById('garage-options');
if(!menu||!title||!empty||!native)return;
let active='model',dirty=false, queued=false;
const pack=()=>words[document.documentElement.lang]||words.en;
const entries=new Map(data.map((d,i)=>[d[0],{i,fields:d[3].split(' ')}]));
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
for(const [key,n,path] of data){
 const b=document.createElement('button');b.type='button';b.className='garage-category';b.dataset.category=key;
 b.innerHTML='<span class="garage-number">'+n+'</span>'+icon(path)+'<span class="garage-category-label"></span><span class="garage-chevron" aria-hidden="true">›</span>';
 b.addEventListener('click',()=>{active=key;update();options.scrollTop=0;if(key==='vinyl'&&stage.querySelector('[data-view="int"][aria-pressed="true"]'))stage.querySelector('[data-view="ext"]')?.click()});menu.append(b);
}
const allCards=()=>rails.flatMap(r=>[...r.querySelectorAll('.control-card')]);
function update(){
 const labels=pack(), cards=allCards(), loaded=modelStatus.hidden;
 const fields=entries.get(active).fields, matching=cards.filter(c=>fields.includes(c.dataset.field)||active==='body'&&!data.some(d=>d[3].split(' ').includes(c.dataset.field)));
 const supported=matching.filter(c=>c.getAttribute('aria-disabled')!=='true');
 for(const c of cards)c.classList.toggle('garage-hidden',!matching.includes(c)||(loaded&&c.getAttribute('aria-disabled')==='true'));
 [...menu.children].forEach((b,i)=>{b.querySelector('.garage-category-label').textContent=b.dataset.category==='vinyl'?vinylWord():labels[i];b.setAttribute('aria-pressed',String(b.dataset.category===active));});
 title.textContent=active==='vinyl'?vinylWord():labels[entries.get(active).i];
 empty.textContent=labels[7];empty.hidden=!(loaded&&matching.length>0&&!supported.length);
}
const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();syncLanguage()})};
for(const rail of rails)new MutationObserver(schedule).observe(rail,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-disabled']});
new MutationObserver(schedule).observe(modelStatus,{attributes:true,attributeFilter:['hidden']});
const wrap=document.getElementById('atelier-language-tools'), details=document.createElement('details'), summary=document.createElement('summary'), list=document.createElement('div'), reload=document.getElementById('atelier-refresh');
details.className='flag-picker';summary.className='flag-summary';list.className='flag-list';list.setAttribute('role','group');
details.append(summary,list);wrap.insertBefore(details,reload);
let listSignature='';
const makeFlag=o=>{
 const text=o.textContent.trim(), m=text.match(/^([\u{1f1e6}-\u{1f1ff}]{2})\s*/u);
 const code=m?Array.from(m[1]).map(x=>String.fromCharCode(x.codePointAt(0)-127397)).join('').toLowerCase():o.value;
 const label=text.replace(/^([\u{1f1e6}-\u{1f1ff}]{2})\s*/u,'').replace(/^RU\s+(?=Русский)/,'');
 const img=new Image(28,20);img.className='language-flag-image';img.width=28;img.height=20;img.src=code==='ru'?'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20rx%3D%224%22%20fill%3D%22%2326323e%22%2F%3E%3Ctext%20x%3D%2230%22%20y%3D%2227%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2221%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f4d18b%22%3ERU%3C%2Ftext%3E%3C%2Fsvg%3E':'https://flagcdn.com/w80/'+code+'.png';img.alt=code.toUpperCase();img.decoding='async';const name=document.createElement('span');name.textContent=label;return [img,name];
};
function syncLanguage(){
 const o=native.selectedOptions[0];if(!o)return;
 const sig=[...native.options].map(x=>x.value+'|'+x.textContent).join(',');
 if(sig!==listSignature){
   listSignature=sig;list.replaceChildren();
   for(const opt of native.options){const b=document.createElement('button');b.type='button';b.dataset.lang=opt.value;b.append(...makeFlag(opt));b.addEventListener('click',()=>{native.value=opt.value;native.dispatchEvent(new Event('change',{bubbles:true}));details.open=false;summary.focus();schedule()});list.append(b)}
 }
 if(summary.dataset.lang!==o.value||!summary.children.length){summary.dataset.lang=o.value;const arrow=document.createElement('span');arrow.className='flag-arrow';arrow.textContent='⌄';arrow.setAttribute('aria-hidden','true');summary.replaceChildren(...makeFlag(o),arrow);}
 summary.setAttribute('aria-label',pack()[8]);list.setAttribute('aria-label',pack()[8]);for(const b of list.children)b.setAttribute('aria-current',String(b.dataset.lang===o.value));
 const refreshName=refreshLabels[document.documentElement.lang]||refreshLabels.en;reload.title=refreshName;reload.setAttribute('aria-label',refreshName);
 native.classList.add('native-language-hidden');details.hidden=false;
}
details.hidden=true;
new MutationObserver(schedule).observe(native,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label']});
native.addEventListener('change',schedule);
document.addEventListener('click',e=>{if(details.open&&!details.contains(e.target))details.open=false;const target=e.target.closest('button');if(target?.dataset.control&&target.dataset.value!==undefined)dirty=true;else if(target?.closest('#color-dialog'))dirty=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&details.open){details.open=false;summary.focus()}});
document.addEventListener('input',e=>{if(e.target.closest('.control-card,#color-dialog,#save-form'))dirty=true});
document.getElementById('sv-field').addEventListener('pointerdown',()=>dirty=true);
document.getElementById('reset').addEventListener('click',()=>dirty=false);
document.getElementById('save-form').addEventListener('submit',()=>queueMicrotask(()=>{if(document.getElementById('status').textContent&&document.getElementById('status').textContent!=='⚠')dirty=false}));
reload.addEventListener('click',()=>{
 if(typeof window.SLAtelierRefresh==='function'){try{if(window.SLAtelierRefresh()!==false){location.reload();return}}catch{}}
 if(dirty&&!window.confirm(({ru:'Несохранённые изменения будут потеряны. Обновить?',uk:'Незбережені зміни буде втрачено. Оновити?'})[document.documentElement.lang]||'Unsaved changes will be lost. Refresh?'))return;
 location.reload();
});
update();syncLanguage();schedule();
})();