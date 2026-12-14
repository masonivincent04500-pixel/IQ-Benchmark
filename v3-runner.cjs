'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const id=Number(process.argv[2]),mode=process.argv[3]||'full',smoke=mode==='smoke';
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const profiles=read('profiles.json'),spec=profiles[id];if(!spec||Number(spec.p.strategyMode)===1)throw Error('Profil militaire requis');
const source=fs.readFileSync('experimental.cjs','utf8')+'\n'+fs.readFileSync('v2.cjs','utf8');
const program=fs.readFileSync('v3-search.txt','utf8');
const run=new Function(source+'\n'+program)();
const seeds=[];
for(const name of ['adaptive','public','v2','aq','shards','mil','all','v3']){
 const file=path.join('seeds',name,'guide.json');
 if(fs.existsSync(file)){const g=read(file);if(g.profile.id!==id||JSON.stringify(g.profile.p)!==JSON.stringify(spec.p))throw Error('Profil historique différent');seeds.push({name,savedResult:g.savedResult,policy:g.policy});}
}
if(!seeds.some(x=>x.name==='adaptive'))throw Error('Guide adaptatif absent');
const callSolver=req=>{
 const r=cp.spawnSync('python',['v3-planner.py'],{input:JSON.stringify(req),encoding:'utf8',timeout:Math.max(120000,req.tasks.length*(req.seconds+15)*1000),maxBuffer:32*1024*1024,env:{...process.env,OPENBLAS_NUM_THREADS:'1',OMP_NUM_THREADS:'1'}});
 if(r.error||r.status!==0)throw Error('Solveur: '+(r.error?.message||r.stderr||r.status));
 return JSON.parse(r.stdout);
};
const dir='results/v3-'+id;fs.mkdirSync(dir,{recursive:true});
function save(name,data){const f=path.join(dir,name);fs.writeFileSync(f+'.tmp',JSON.stringify(data,null,2));fs.renameSync(f+'.tmp',f);}
(async()=>{let result=await run(spec.p,seeds,callSolver,{smoke,rounds:smoke?1:5,width:smoke?1:3,seconds:smoke?8:15,notify:x=>console.log(JSON.stringify({id,...x})),save});save('summary.json',{id,profile:spec.name,mode,...result.summary});save('guide.json',{format:'benchmark-guide',profile:spec,policy:result.policy,savedResult:result.guide});console.log(JSON.stringify({id,complete:true,...result.summary}));})().catch(e=>{console.error(e);process.exitCode=1;});
