'use strict';
(function(root){
 const cats=['A1','A','B1','B','C1','C','D1','D','BE','C1E','CE','D1E','DE','T'];
 function shuffled(a,random=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function pool(data,cfg,cat){if(!cats.includes(cat))throw new Error('Unsupported category');const sections=new Set([...cfg.common_sections,...cfg.category_specific_sections[cat]]);const excluded=new Set(cfg.excluded_question_ids||[]);return data.questions.filter(q=>sections.has(q.section)&&!excluded.has(q.id));}
 function bucket(q,cfg,cat){const section=+q.section, group=cfg.category_specific_sections[cat];if(q.section==='37')return 'first_aid';if(q.section===group[1])return 'vehicle_structure_operation';if(q.section==='35'||q.section===group[3])return 'road_safety';if(section>=1&&section<=34)return 'traffic_rules';return null;}
 function exam(data,cfg,cat,random=Math.random){const eligible=pool(data,cfg,cat);const distribution=cfg.exam.official_distribution;const selected=[];for(const [key,count] of Object.entries(distribution)){const p=eligible.filter(q=>bucket(q,cfg,cat)===key);if(p.length<count)throw new Error('Not enough questions: '+key);selected.push(...shuffled(p,random).slice(0,count));}return shuffled(selected,random);}
 function validate(data,answers,cfg){const ids=new Set();if(data.questions.length!==2332||Object.keys(answers).length!==2332)throw new Error('Incomplete bank');for(const q of data.questions){if(ids.has(q.id)||!q.question||!q.options.some(o=>o.number===answers[q.id])||q.options.some(o=>!o.text))throw new Error('Invalid question '+q.id);ids.add(q.id);}for(const cat of cats)exam(data,cfg,cat);return true;}
 function result(answered,errors,expired=false){return {finished:expired||errors>=3||answered>=20,passed:!expired&&answered===20&&errors<=2};}
 function examState(qs,answers,deadline,now=Date.now){
  if(qs.length!==20||new Set(qs.map(q=>q.id)).size!==20)throw Error('Invalid exam ticket');
  const statuses=Array(qs.length).fill(null);let score=0,errors=0;
  function outcome(){return result(score+errors,errors,now()>=deadline);}
  function answer(i,number){if(!Number.isInteger(i)||i<0||i>=qs.length||statuses[i]!==null||outcome().finished||!qs[i].options.some(o=>o.number===number))return false;const ok=number===answers[qs[i].id];statuses[i]={number,ok};if(ok)score++;else errors++;return true;}
  function nextOpen(i){for(let k=1;k<=qs.length;k++){const j=(i+k)%qs.length;if(statuses[j]===null)return j;}return -1;}
  return {answer,nextOpen,outcome,get score(){return score;},get errors(){return errors;},get statuses(){return statuses.map(s=>s?{...s}:null);}};
 }
 const api={cats,pool,bucket,exam,validate,result,shuffled,examState};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.UAEngine=api;
})(typeof window!=='undefined'?window:globalThis);
