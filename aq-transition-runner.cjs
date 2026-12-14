'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=x=>fs.readFileSync(path.join(__dirname,x),'utf8');
const run=new Function(read('experimental.cjs')+'\n'+read('v2.cjs')+'\n'+`
return async function(old,beta,notify){
 const p=old.profile.p, original=iqImportSavedResult(old.savedResult);
 iqV2Validate(p,original);
 const z=await iqV2AQSearch(p,original,{extraPolicies:[beta.policy],progress:notify});
 const {best,...report}=z;
 iqV2Validate(p,best);
 if(best.quantum.points<original.quantum.points)throw Error('Régression');
 const restored=iqImportSavedResult(iqExportSavedResult(best));iqV2Validate(p,restored);
 if(restored.quantum.points!==best.quantum.points)throw Error('Export incohérent');
 const metrics=r=>({score:r.quantum.points,generated:r.quantum.generated,spent:r.quantum.spent,wins:r.quantum.wins,fights:r.quantum.fights,losses:r.quantum.losses,ext:r.ext,stock:r.stock,shardSpend:r.shardSpend,...iqV2Metrics(r,p),
 timeline:r.history.filter(h=>h.main).map(h=>({t:h.t,ext:h.ext,stock:h.stock,qa:h.st.qa,prod:h.st.prod,free:iqAnticipationFree(h,p),points:h.quantum.points,culture:h.layout.filter(o=>B[o.id].type==='C').map(o=>B[o.id].name),decor:h.layout.filter(o=>B[o.id].type==='D').map(o=>B[o.id].name)}))});
 return {report:{...report,old:metrics(original),new:metrics(best),betaScore:6960},guide:{...old,policy:best.basePol||best.pol,savedResult:iqExportSavedResult(best)}};
}
`)();
(async()=>{
 const old=JSON.parse(fs.readFileSync('baseline/v2/guide.json','utf8')),beta=JSON.parse(fs.readFileSync('baseline/public/guide.json','utf8'));
 const r=await run(old,beta,x=>console.log(JSON.stringify(x)));
 fs.mkdirSync('aq-transition-results',{recursive:true});fs.writeFileSync('aq-transition-results/report.json',JSON.stringify(r.report,null,2));fs.writeFileSync('aq-transition-results/guide.json',JSON.stringify(r.guide));
 console.log(JSON.stringify({complete:true,attempts:r.report.attempts,valid:r.report.valid,detailValid:r.report.detailValid,baseline:r.report.old.score,score:r.report.new.score,selected:r.report.selected}));
})().catch(e=>{console.error(e);process.exitCode=1;});
