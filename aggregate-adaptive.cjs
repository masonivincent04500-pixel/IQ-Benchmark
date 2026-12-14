'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8')),profiles=read('profiles.json'),old=read('baseline/comparatif.json'),aq=read('baseline-aq/comparatif-3-moteurs.json');
let targeted=null;try{targeted=read('baseline-targeted/comparatif-6-moteurs.json');}catch{}
const arms=['public','v2','v2aq','v2shards','v2mil','v2all','v2adaptive'];
const rows=profiles.map((p,id)=>{
 const a=old.find(x=>x.id===id),b=aq.rows.find(x=>x.id===id),c=targeted?.rows.find(x=>x.id===id);
 const r={id,profile:p.name,public:a.public,v2:a.v2,v2aq:b.v2aq,v2shards:c?.v2shards??null,v2mil:c?.v2mil??null,v2all:c?.v2all??null,v2adaptive:null,error:null};
 try{
  const x=read(path.join('output','iq-v2adaptive-'+id,'summary.json'));
  if(x.id!==id||x.profile!==p.name||x.arm!=='v2adaptive'||x.armVariant!==x.arm||x.attempts!==5000||x.stage!=='done'||JSON.stringify(x.params)!==JSON.stringify(p.spec))throw Error('Résultat incompatible');
  const expected=Number(p.p.strategyMode)===1?[0,1]:[0,1,2,3,4,5,6,7];
  if(JSON.stringify(x.families.map(f=>f.mask))!==JSON.stringify(expected)||x.families.some(f=>f.attempts<400)||x.families.reduce((n,f)=>n+f.attempts,0)!==5000)throw Error('Couverture des combinaisons incorrecte');
  r.v2adaptive=x;
 }catch(e){r.error=e.message;}
 r.scores=Object.fromEntries(arms.map(a=>[a,r[a]?.final?.points??null]));
 r.bestHistorical=Math.max(...arms.slice(0,-1).map(a=>r.scores[a]).filter(Number.isFinite));
 r.deltaHistorical=r.v2adaptive?r.scores.v2adaptive-r.bestHistorical:null;
 r.deltaV2=r.v2adaptive?r.scores.v2adaptive-r.scores.v2:null;
 r.bestObserved=Math.max(...Object.values(r.scores).filter(Number.isFinite));return r;
});
const totals=Object.fromEntries(arms.map(a=>{let done=rows.filter(r=>r[a]);return [a,{completed:done.length,attempts:done.reduce((n,r)=>n+r[a].attempts,0),score:done.reduce((n,r)=>n+r.scores[a],0),deltaV2:done.reduce((n,r)=>n+r.scores[a]-r.scores.v2,0),improved:done.filter(r=>r.scores[a]>r.scores.v2).length,regressed:done.filter(r=>r.scores[a]<r.scores.v2).length}];}));
const summary={profiles:profiles.length,targetedAvailable:!!targeted,totals,rows};fs.writeFileSync('comparatif-adaptatif.json',JSON.stringify(summary,null,2));console.log(JSON.stringify({totals,targetedAvailable:!!targeted,rows:rows.map(r=>({id:r.id,profile:r.profile,scores:r.scores,bestHistorical:r.bestHistorical,deltaHistorical:r.deltaHistorical,mask:r.v2adaptive?.selectedMask,families:r.v2adaptive?.families,error:r.error}))},null,2));
if(totals.v2adaptive.completed!==profiles.length)process.exitCode=1;
