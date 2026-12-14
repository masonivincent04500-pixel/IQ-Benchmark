'use strict';
const fs=require('node:fs'),path=require('node:path');
const old=JSON.parse(fs.readFileSync('baseline/comparatif.json','utf8')),aq=JSON.parse(fs.readFileSync('baseline-aq/comparatif-3-moteurs.json','utf8')),profiles=JSON.parse(fs.readFileSync('profiles.json','utf8'));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),arms=['public','v2','v2aq','v2shards','v2mil','v2all'];
const rows=profiles.map((p,id)=>{
 const prior=old.find(x=>x.id===id),aqRow=aq.rows.find(x=>x.id===id);
 if(!prior||prior.profile!==p.name||!prior.public||!prior.v2||prior.public.attempts!==5000||prior.v2.attempts!==5000||prior.public.stage!=='done'||prior.v2.stage!=='done')throw Error('Référence incompatible: '+id);
 const row={id,profile:p.name,public:prior.public,v2:prior.v2,v2aq:aqRow?.v2aq??null,errors:{}};
 for(const arm of arms.slice(3)){
  try{const x=JSON.parse(fs.readFileSync(path.join('output','iq-'+arm+'-'+id,'summary.json'),'utf8'));
   if(x.id!==id||x.profile!==p.name||x.arm!==arm||x.armVariant!==arm||x.attempts!==5000||x.stage!=='done'||!same(x.params,prior.v2.params))throw Error('Résultat incompatible');
   row[arm]=x;
  }catch(e){row[arm]=null;row.errors[arm]=e.message;}
 }
 row.scores=Object.fromEntries(arms.map(a=>[a,row[a]?.final?.points??null]));
 const delta=(a,b)=>row.scores[a]==null||row.scores[b]==null?null:row.scores[a]-row.scores[b];
 row.deltas={aq:delta('v2aq','v2'),shards:delta('v2shards','v2'),military:delta('v2mil','v2'),combined:delta('v2all','v2'),combinedVsPublic:delta('v2all','public')};
 row.bestHistorical=Math.max(row.scores.public,row.scores.v2,row.scores.v2aq??0);
 row.bestObserved=Math.max(...Object.values(row.scores).filter(Number.isFinite));
 row.winners=arms.filter(a=>row.scores[a]===row.bestObserved);
 return row;
});
const totals=Object.fromEntries(arms.map(a=>{
 const done=rows.filter(r=>r[a]?.stage==='done'),base=done.reduce((n,r)=>n+r.scores.v2,0),score=done.reduce((n,r)=>n+r.scores[a],0);
 return [a,{completed:done.length,attempts:done.reduce((n,r)=>n+r[a].attempts,0),score,deltaV2:score-base,improved:done.filter(r=>r.scores[a]>r.scores.v2).length,regressed:done.filter(r=>r.scores[a]<r.scores.v2).length}];
}));
const report={profiles:profiles.length,totals,rows};fs.writeFileSync('comparatif-6-moteurs.json',JSON.stringify(report,null,2));console.log(JSON.stringify({totals,rows:rows.map(r=>({id:r.id,profile:r.profile,scores:r.scores,deltas:r.deltas,winners:r.winners,errors:r.errors}))},null,2));
if(arms.some(a=>totals[a].completed!==profiles.length))process.exitCode=1;
