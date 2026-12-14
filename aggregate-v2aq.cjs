'use strict';
const fs=require('node:fs'),path=require('node:path');
const old=JSON.parse(fs.readFileSync('baseline/comparatif.json','utf8')),profiles=JSON.parse(fs.readFileSync('profiles.json','utf8'));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const rows=profiles.map((p,id)=>{
 const prior=old.find(x=>x.id===id);if(!prior||prior.profile!==p.name||!prior.public||!prior.v2||prior.public.attempts!==5000||prior.v2.attempts!==5000||prior.public.stage!=='done'||prior.v2.stage!=='done')throw Error('Référence incompatible: '+id);
 let current=null,error=null;
 try{current=JSON.parse(fs.readFileSync(path.join('output','iq-v2aq-'+id,'summary.json'),'utf8'));
 if(current.id!==id||current.profile!==p.name||current.arm!=='v2aq'||current.attempts!==5000||current.stage!=='done'||!same(current.params,prior.v2.params))throw Error('Résultat incompatible');}
 catch(e){error=e.message;current=null;}
 const a=prior.public.final.points,b=prior.v2.final.points,c=current?.final?.points??null;
 return {id,profile:p.name,public:prior.public,v2:prior.v2,v2aq:current,error,deltaPublic:c===null?null:c-a,deltaV2:c===null?null:c-b,deltaBest:c===null?null:c-Math.max(a,b)};
});
const done=rows.filter(r=>r.v2aq),sum=f=>done.reduce((n,r)=>n+f(r),0);
const total={profiles:rows.length,completed:done.length,newAttempts:sum(r=>r.v2aq.attempts),publicIQ:sum(r=>r.public.final.points),v2IQ:sum(r=>r.v2.final.points),v2aqIQ:sum(r=>r.v2aq.final.points),improvedVsPublic:done.filter(r=>r.deltaPublic>0).length,regressedVsPublic:done.filter(r=>r.deltaPublic<0).length,improvedVsV2:done.filter(r=>r.deltaV2>0).length,regressedVsV2:done.filter(r=>r.deltaV2<0).length,improvedVsBoth:done.filter(r=>r.deltaBest>0).length,regressedVsBest:done.filter(r=>r.deltaBest<0).length};
fs.writeFileSync('comparatif-3-moteurs.json',JSON.stringify({total,rows},null,2));
console.log(JSON.stringify({total,rows:rows.map(r=>({id:r.id,profile:r.profile,public:r.public.final.points,v2:r.v2.final.points,v2aq:r.v2aq?.final?.points??null,deltaPublic:r.deltaPublic,deltaV2:r.deltaV2,error:r.error}))},null,2));
if(done.length!==profiles.length)process.exitCode=1;
