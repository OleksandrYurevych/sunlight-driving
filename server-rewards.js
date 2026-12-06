/* Server-authoritative Driving rewards. Legacy local purchase records are not imported or deleted. */
(function(){
'use strict';
const project='sunlight-driving';
let client=null,uid=null,epoch=0,sequence=0,balance=null,owned=new Set(),busy=false,ready=false;
const selections={gem:'emerald',garage:'mercedes'};
function emit(){window.dispatchEvent(new Event('lp-driving-rewards'));}
function reset(next){epoch++;sequence++;uid=next;balance=null;owned=new Set();ready=false;busy=false;selections.gem='emerald';selections.garage='mercedes';emit();}
async function refresh(){
 if(!client||!uid)return false;
 const e=epoch,u=uid,seq=++sequence;
 try{
 const [b,o]=await Promise.all([client.from('sunpoints_balances').select('balance').eq('user_id',u).eq('project_id',project).maybeSingle(),client.from('sunpoints_unlocks').select('reward_id').eq('user_id',u).eq('project_id',project)]);
 if(e!==epoch||seq!==sequence)return false;
 if(b.error||o.error)throw Error('Server unavailable');
 const n=Number(b.data?.balance??0);if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid balance');
 balance=n;owned=new Set((o.data||[]).map(x=>x.reward_id));ready=true;emit();return true;
 }catch{if(e===epoch&&seq===sequence){ready=false;balance=null;emit();}return false;}
}
function sync(s){const next=s?.user?.id||null;if(next!==uid){reset(next);restoreButton.hidden=true;const e=epoch;setTimeout(()=>{if(e!==epoch)return;checkAdmin();if(next)refresh();},0);}}
async function purchase(id){
 if(!client||!uid)return 'guest';if(busy)return 'busy';
 const e=epoch,u=uid;busy=true;
 try{const {data:auth,error:ae}=await client.auth.getSession();if(ae||auth.session?.user?.id!==u||e!==epoch)return 'error';
 const {data,error}=await client.rpc('unlock_sunpoints_reward',{p_project_id:project,p_reward_id:id});
 if(e!==epoch||error)return 'error';const status=data?.status||'error';
 if(status==='ok'||status==='owned'){sequence++;owned.add(id);const n=Number(data.balance);balance=Number.isSafeInteger(n)&&n>=0?n:null;emit();await refresh();if(e!==epoch)return 'error';}
 else if(status==='funds')await refresh();return status;
 }catch{return 'error';}finally{if(e===epoch)busy=false;}
}
async function submit(id,answer){if(!client||!uid)return 'guest';const e=epoch,u=uid;try{const {data:auth,error:ae}=await client.auth.getSession();if(ae||auth.session?.user?.id!==u||e!==epoch)return 'error';const {data,error}=await client.rpc('submit_learning_answer',{p_project_id:project,p_question_id:id,p_answer:String(answer)});if(error||e!==epoch)return 'error';if(data?.status==='correct')await refresh();return e===epoch?(data?.status||'error'):'error';}catch{return 'error';}}
function state(prefix,defaultId){const opened=[...owned].filter(x=>x.startsWith(prefix+':')).map(x=>x.slice(prefix.length+1));return {opened,active:opened.includes(selections[prefix])?selections[prefix]:defaultId};}
function choose(prefix,id,defaultId){if(id!==defaultId&&!owned.has(prefix+':'+id))return false;selections[prefix]=id;return true;}
function message(status){const lang=(document.documentElement.lang||'en').slice(0,2);const messages={en:{guest:'Log in to use server SunPoints.',funds:'Not enough SunPoints.',busy:'Purchase in progress.',error:'Server purchase unavailable. Please retry.'},uk:{guest:'Увійдіть, щоб використовувати SunPoints.',funds:'Недостатньо SunPoints.',busy:'Покупка виконується.',error:'Сервер недоступний. Спробуйте ще раз.'},ru:{guest:'Войдите, чтобы использовать SunPoints.',funds:'Недостаточно SunPoints.',busy:'Покупка выполняется.',error:'Сервер недоступен. Повторите попытку.'}};return (messages[lang]||messages.en)[status]||(messages[lang]||messages.en).error;}

/* Admin-only restoration: the database independently enforces administrator privileges. */
let adminCheck=0;
const restoreButton=document.createElement('button');
restoreButton.type='button';restoreButton.hidden=true;
restoreButton.style.cssText='position:fixed;right:12px;bottom:12px;z-index:1000;padding:8px 12px;border:1px solid #c9a45b;border-radius:10px;background:#183b2b;color:#fff;font-size:12px';
restoreButton.textContent='Restore legacy reward';
function labels(){const l=(document.documentElement.lang||'en').slice(0,2);return l==='uk'?['Відновити покупку','UUID акаунта користувача','ID нагороди (article:…, garage:…, gem:…, section:…)','Підстава та посилання на підтвердження','Підтвердити відновлення без списання балів?']:l==='ru'?['Восстановить покупку','UUID аккаунта пользователя','ID награды (article:…, garage:…, gem:…, section:…)','Основание и ссылка на подтверждение','Подтвердить восстановление без списания баллов?']:['Restore legacy reward','User account UUID','Reward ID (article:…, garage:…, gem:…, section:…)','Reason and evidence reference','Restore this reward without charging points?'];}
async function checkAdmin(){
 const seq=++adminCheck,e=epoch;restoreButton.hidden=true;
 if(!client||!uid)return;
 try{const {data,error}=await client.rpc('is_sunpoints_admin');if(!error&&data===true&&seq===adminCheck&&e===epoch){restoreButton.textContent=labels()[0];restoreButton.hidden=false;}}catch{}
}
restoreButton.addEventListener('click',async()=>{
 const e=epoch,u=uid,L=labels();if(restoreButton.disabled||!u||!client)return;
 const target=prompt(L[1]);if(target===null)return;
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(target.trim())){alert('Invalid UUID');return;}
 const reward=prompt(L[2]);if(!reward?.trim())return;
 const reason=prompt(L[3]);if(!reason||reason.trim().length<10||reason.length>1000){alert('Evidence reference: 10–1000 characters');return;}
 if(!confirm(L[4]))return;
 restoreButton.disabled=true;
 try{const {data:s,error:se}=await client.auth.getSession();if(se||e!==epoch||s.session?.user?.id!==u)return;const {data,error}=await client.rpc('admin_restore_driving_reward',{p_user_id:target.trim(),p_reward_id:reward.trim(),p_reason:reason.trim()});if(e!==epoch)return;alert(error?'Restoration failed':String(data));if(!error&&target.trim()===uid)await refresh();}catch{alert('Restoration failed');}finally{restoreButton.disabled=false;}
});
function mountRestore(){document.body.append(restoreButton);checkAdmin();}
if(document.body)mountRestore();else document.addEventListener('DOMContentLoaded',mountRestore,{once:true});

window.lpDrivingRewards={attach(c){if(client)return;client=c;client.auth.onAuthStateChange((_e,s)=>sync(s));client.auth.getSession().then(({data})=>sync(data?.session)).catch(()=>{});setInterval(()=>{if(uid&&!busy)refresh();},20000);window.addEventListener('focus',()=>{if(uid&&!busy)refresh();});},refresh,purchase,submit,state,choose,message,owns:id=>owned.has(id),balance:()=>balance??0,balanceLabel:()=>balance===null?'—':String(balance),ready:()=>ready};
})();
