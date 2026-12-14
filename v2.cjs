
/* IQ V2 laboratory — bounded branching of full, validated trajectories. */
function iqV2Window(pol,t){return (pol.v2Windows||[]).filter(w=>t>=w.from-1e-7&&t<w.until-1e-7).at(-1)||null;}
const IQ_V2_PROFILES=[
 {name:"Débutant — 0 %",eco:0,mil:0,shards:500,origin:"Benchmark 12/12 soir"},
 {name:"Intermédiaire — 60 / 20 %",eco:20,mil:60,shards:500,origin:"Benchmark 12/12 soir"},
 {name:"Avancé — 200 / 100 %",eco:100,mil:200,shards:1000,origin:"Benchmark 12/12 soir"},
 {name:"Expert — 700 %",eco:700,mil:700,shards:2000,origin:"Benchmark 12/12 soir"},
 {name:"Dons — 100 % économie",eco:100,mil:0,shards:1000,donation:true,origin:"Benchmark 12/12 soir"},
 {name:"Débutant — 60 / 0 %",eco:0,mil:60,shards:500,origin:"Benchmark 12/12 matin"},
 {name:"Intermédiaire — 150 / 100 %",eco:100,mil:150,shards:1000,origin:"Benchmark 12/12 matin"},
 {name:"Profil personnalisé — 5 / 5 %",eco:5,mil:[210,115,315,295],shards:500,startC:92500,startS:92500,resources:30,units:15,resourceIds:[28,27,29],origin:"Profil de référence 13/12"},
 {name:"Gros combattant",eco:0,mil:[912,631,636,556],shards:1690,aq:7000,startC:99250,startS:99250,obstacles:6,origin:"Benchmark 12/12 matin"}
];
function iqV2Profile(spec){
 const [atkAttack,defAttack,atkDefense,defDefense]=Array.isArray(spec.mil)?spec.mil:[spec.mil,spec.mil,spec.mil,spec.mil];
 const p={...def,coins:def.coins+(spec.startC||0),supplies:def.supplies+(spec.startS||0),startC:spec.startC||0,startS:spec.startS||0,bonusC:spec.eco,bonusS:spec.eco,atkAttack,defAttack,atkDefense,defDefense,bonusAQ:spec.aq||0,bonusCap:spec.cap||0,resourceLots:(spec.resources||0)/5,armyLots:(spec.units||0)/5,shardBudget:spec.shards,obstacleCount:spec.obstacles??2,obstacleReserve:obstacleCost(spec.obstacles??2),tiles:tiles.map(x=>[...x]),strategyMode:spec.donation?1:0,donationGoodsEnabled:1,donationCurrencyCosts:[...IQ_DON_CURRENCY],donationGoodsCosts:[...IQ_DON_GOODS],donationSeed:1,donationPattern:"",donationGoodsPattern:"",manualVictory:0,humanAQFrom:0,bonusMode:"add",alloyRoundFrom:0,noSaturation:!spec.donation,expRatio:1,expRecruit:1,trials:24,deepTrials:0};
 if(spec.resourceIds)p.fixedResourceIds=[...spec.resourceIds];p.shards=affordableShards(p);return p;
}
// A bounded exact-cover fallback. A timeout is unknown, never an impossibility proof.
let iqV2Deep=false,iqV2ExactCalls=0,iqV2ExactHits=0,iqV2LastVisit=null,iqV2VisitCalls=0;
function iqV2BeginVisit(t,p){if(iqV2LastVisit===t)return;iqV2LastVisit=t;iqV2VisitCalls=0;if(p._spatialBudget)p._spatialBudget.remaining=Math.max(p._spatialBudget.remaining,32);}
function iqV2Fit(ls,ext,p,cache){const counts=Array(SHAPES.length).fill(0);for(const o of ls)counts[B[o.id].shape]++;const key=counts.join(',');if(cache.has(key))return cache.get(key);const result=!!pack(ls,ext,p,true);cache.set(key,result);return result;}
const iqV2LegacySpatial=spatialPack;const iqV2PositiveLayouts=new Map();
spatialPack=function(rows,spots,rects,W,H,attemptLimit=24){
 const first=iqV2LegacySpatial(rows,spots,rects,W,H,attemptLimit);if(first||!iqV2Deep)return first;
 const key=Array.from(rows).join(",")+"|"+spots.map(x=>x.join(",")).join(";")+"|"+RECT_SHAPES.map((_,i)=>rects.filter(r=>r.shape===i).length).join(",");
 if(iqV2PositiveLayouts.has(key)){iqV2ExactHits++;return iqV2PositiveLayouts.get(key);}
 if(iqV2ExactCalls>=48||iqV2VisitCalls>=8)return null;
 const pop=n=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0F0F0F0F)*0x01010101)>>>24;};
 const counts=RECT_SHAPES.map((_,i)=>rects.filter(r=>r.shape===i).length);
 const spare=rows.reduce((n,x)=>n+pop(x),0)-42-rects.reduce((n,r)=>n+r.w*r.h,0);if(spare<0||spare>24)return null;
 iqV2ExactCalls++;iqV2VisitCalls++;
 for(const [hx,hy] of spots.slice(0,2)){if(hx<0||hy<0||hx+6>W||hy+7>H)continue;const m=rows.slice(),mask=63<<hx;let ok=true;for(let y=hy;y<hy+7;y++){if((m[y]&mask)!==mask){ok=false;break;}m[y]&=~mask;}if(!ok)continue;
 let nodes=0,path=[],left=[...counts],dead=new Set();const cap=40000;
 function dfs(y,n,holes){if(++nodes>cap)return false;if(!n)return true;while(y<H&&!m[y])y++;if(y===H)return false;const key=left.join(",")+"|"+holes+"|"+Array.from(m.slice(y)).join(",");if(dead.has(key))return false;
 const x=31-Math.clz32(m[y]&-m[y]);
 for(let i=left.length-1;i>=0;i--)if(left[i]){const {w,h}=RECT_SHAPES[i],bits=((1<<w)-1)<<x;if(x+w>W||y+h>H)continue;let valid=true;for(let k=y;k<y+h;k++)if((m[k]&bits)!==bits){valid=false;break;}if(!valid)continue;for(let k=y;k<y+h;k++)m[k]^=bits;left[i]--;path.push(i,x,y);if(dfs(y,n-1,holes))return true;path.length-=3;left[i]++;for(let k=y;k<y+h;k++)m[k]^=bits;if(nodes>cap)return false;}
 if(holes){m[y]^=1<<x;if(dfs(y,n,holes-1))return true;m[y]^=1<<x;}if(dead.size<20000)dead.add(key);return false;}
 if(dfs(0,rects.length,spare)){iqV2ExactHits++;const found={rects:Uint8Array.from(path),hall:[hx,hy]};if(iqV2PositiveLayouts.size>2500)iqV2PositiveLayouts.clear();iqV2PositiveLayouts.set(key,found);return found;}
 }return null;
};
function iqV2Validate(p,r){if(!validOutcome(r)||!r.history.every((h,i)=>hallGeometryValid(h,p)&&hallGeometryValid(h.beforePlan,p)&&iqCityBoundary(r,i)))throw Error("Parcours non valide");return iqValidateSavedResult(p,r,{base:r.basePol||r.pol,branch:r.branch,step:r.history[0].t});}
function iqV2Result(p,pol,deep,prior=null,t=0){iqSpatialCache.clear();iqV2Deep=deep;iqV2ExactCalls=0;iqV2ExactHits=0;iqV2LastVisit=null;iqV2VisitCalls=0;const budget={remaining:deep?96:48,hits:0};try{let start=prior?iqResumeProfile(p,prior,t,null,true):p;if(prior&&pol.anchorHall){const h=prior.history.find(h=>h.t===t);start={...start,hallX:h.beforePlan.hall[0],hallY:h.beforePlan.hall[1],mobileHall:false};}
 let r=sim({...start,_spatialBudget:budget},pol,true,prior?.branch||[]);if(prior){r=lockRecalcHistory(prior,r,t);if(finalAuditPrefix(prior,t)!==finalAuditPrefix(r,t))throw Error("Passé modifié");}
 iqV2Validate(p,r);return {r,pol:r.basePol||r.pol,hits:iqV2ExactHits};
 }finally{iqV2Deep=false;}}
const iqV2MetricsCache=new WeakMap();
function iqV2Metrics(r,p){let m=iqV2MetricsCache.get(r);if(m)return m;const groups=iqSessionTradeGroups(r,0);let moves=0;for(const h of r.history){const prior=new Map(h.beforePlan.layout.map(o=>[o.uid,o]));for(const o of h.layout){const a=prior.get(o.uid);if(a&&(a.x!==o.x||a.y!==o.y))moves++;}}m={points:r.quantum.points,free:r.history.filter(h=>h.main&&h.t<p.hours-1).reduce((n,h)=>n+iqAnticipationFree(h,p),0),moves:iqSpatialMoveCount(r,0),buildingMoves:moves,shards:r.shardSpend?.remaining,stock:r.stock,transactions:r.history.reduce((n,h)=>n+(h.transactions||[]).length,0),pairs:groups.reduce((n,g)=>n+g.count,0)};iqV2MetricsCache.set(r,m);return m;}
function iqV2Compare(a,b,p){const x=iqV2Metrics(a.r,p),y=iqV2Metrics(b.r,p);if(x.points!==y.points)return y.points-x.points;const d=(y.shards??0)-(x.shards??0);if(d)return d;const xp=x.stock.every((n,j)=>n>=y.stock[j]-1e-7)&&x.stock.some((n,j)=>n>y.stock[j]+1e-7),yp=y.stock.every((n,j)=>n>=x.stock[j]-1e-7)&&y.stock.some((n,j)=>n>x.stock[j]+1e-7);if(xp||yp)return xp?-1:1;return x.pairs-y.pairs||x.moves-y.moves||x.buildingMoves-y.buildingMoves||x.transactions-y.transactions||endScore(y.stock,p)-endScore(x.stock,p);}
function iqV2Signature(x){return x.r.history.map(h=>JSON.stringify([h.t,h.ext,h.stock,h.resources,h.hall,h.quantum.points,h.quantum.balance,h.quantum.troops,h.layout.map(o=>[o.id,o.uid,o.x,o.y,o.active,o.next]).sort((a,b)=>a[1]-b[1]),h.resumeState?.pending,h.resumeState?.hallDue,h.shardSpend])).join("|");}
function iqV2Archive(items,p,max=5){const seen=new Set(),unique=items.sort((a,b)=>iqV2Compare(a,b,p)).filter(x=>{const key=iqV2Signature(x);if(seen.has(key))return false;seen.add(key);return true;});if(unique.length<=max)return unique;const kept=unique.slice(0,Math.min(3,max)),rest=unique.slice(kept.length);const best=kept[0].r.quantum.points,viable=rest.filter(x=>x.r.quantum.points>=best*.94);for(const criterion of ["pairs","free"]){if(kept.length>=max)break;const x=viable.filter(x=>!kept.includes(x)).sort((a,b)=>iqV2Metrics(a.r,p)[criterion]-iqV2Metrics(b.r,p)[criterion]||iqV2Compare(a,b,p))[0];if(x)kept.push(x);}return [...kept,...unique.filter(x=>!kept.includes(x))].slice(0,max);}
function iqV1Archive(items,p,max=3){const seen=new Set();return items.sort((a,b)=>betterOutcome(a.r,b.r,p)?-1:betterOutcome(b.r,a.r,p)?1:0).filter(x=>{const key=iqV2Signature(x);if(seen.has(key))return false;seen.add(key);return true;}).slice(0,max);}
function iqV2Anchor(p,r,after,offset=0){
 const anchors=r.history.filter((h,i)=>i>0&&h.main&&h.t>=Math.max(24,after)&&h.t<p.hours-12&&r.history[i-1].resumeState&&sameDonationCity(r.history[i-1],h.beforePlan));
 if(!anchors.length)return null;
 const bands=[[24,84],[84,156],[156,216],[216,p.hours]],band=bands[offset%bands.length];
 const metric=h=>iqAnticipationFree(h,p)*(1+Math.min(3,h.stock[0]/300000))+Math.min(10,h.stock[2]/250);
 let selected=anchors.filter(h=>h.t>=band[0]&&h.t<band[1]);if(!selected.length)selected=anchors;
 selected.sort((a,b)=>metric(b)-metric(a)||a.t-b.t);
 return selected[Math.floor(offset/4)%selected.length];
}
function iqV2Proposal(p,parent,t,i){
 const root=parent.pol,active=(parent.r.branch||[]).filter(e=>e.t<t&&e.pol).at(-1)?.pol||stageAt(root,t),h=parent.r.history.find(v=>Math.abs(v.t-t)<1e-7),s=h.st;
 const variants=[
 {delta:{cost:Math.max(.05,active.cost*.75),limit:Math.max(24,active.limit),group:40},rank:0,horizon:3,reserve:0,delay:0,name:"Réinvestir"},
 {delta:{qBias:active.qBias*.9,a:active.a*1.25,limit:Math.max(24,active.limit)},rank:1,horizon:4,reserve:0,delay:0,name:"Réorganiser"},
 {delta:{expand:active.expand*.6,cost:active.cost*.8,limit:Math.max(24,active.limit)},rank:0,horizon:4,reserve:0,delay:12,name:"Différer extension"},
 {delta:{qBias:active.qBias*1.1,limit:Math.max(24,active.limit),group:40},rank:0,horizon:2,reserve:0,delay:0,name:"Convertir AQ"},
 {delta:{a:active.a*.8,c:active.c*1.15,s:active.s*.85,cost:active.cost*.8},rank:0,horizon:3,reserve:0,delay:0,name:"Équilibrer"},
 {delta:{qBias:active.qBias*.8,cost:active.cost*1.2},rank:0,horizon:4,reserve:60000,delay:0,name:"Préserver ressources"},
 {delta:{},rank:0,horizon:2,reserve:0,delay:0,name:"Géométrie seule"},
 {delta:{cost:active.cost*.9,limit:Math.max(16,active.limit)},rank:0,horizon:3,reserve:0,delay:0,name:"Budget équilibré",balance:.65}];
 const gap=p.hours-t,free=iqAnticipationFree(h,p),cash=h.stock[0],choices=gap<60?[6,3,7,0,1,4,5,2]:free>=12&&cash>300000?[0,7,1,6,4,3,2,5]:[7,0,4,6,1,5,3,2];
 const v=variants[choices[(Math.floor(i/4)+i%4)%choices.length]],until=Math.min(p.hours,t+12);
 return {...root,anchorHall:i%4!==2,v2Windows:[...(root.v2Windows||[]).filter(w=>w.until<=t||w.from>=until),{from:t,until,delta:v.delta,rank:v.rank,horizon:v.horizon,reserve:v.reserve,delayUntil:t+v.delay,name:v.name,balance:v.balance??0}].sort((a,b)=>a.from-b.from)};
}
function iqV2ClassicProposal(p,parent,t,i){
 const root=parent.pol,active=(parent.r.branch||[]).filter(e=>e.t<t&&e.pol).at(-1)?.pol||stageAt(root,t);
 const variants=[
 {delta:{cost:Math.max(.05,active.cost*.75),limit:Math.max(24,active.limit),group:40},rank:0,horizon:3,reserve:0,delay:0,name:"Réinvestir"},
 {delta:{qBias:active.qBias*.9,a:active.a*1.25,limit:Math.max(24,active.limit)},rank:1,horizon:4,reserve:0,delay:0,name:"Réorganiser"},
 {delta:{expand:active.expand*.6,cost:active.cost*.8,limit:Math.max(24,active.limit)},rank:0,horizon:4,reserve:0,delay:12,name:"Différer extension"},
 {delta:{qBias:active.qBias*1.1,limit:Math.max(24,active.limit),group:40},rank:0,horizon:2,reserve:0,delay:0,name:"Convertir AQ"},
 {delta:{a:active.a*.8,c:active.c*1.15,s:active.s*.85,cost:active.cost*.8},rank:0,horizon:3,reserve:0,delay:0,name:"Équilibrer"},
 {delta:{qBias:active.qBias*.8,cost:active.cost*1.2},rank:0,horizon:4,reserve:60000,delay:0,name:"Préserver ressources"}];
 const v=variants[i%variants.length],until=Math.min(p.hours,t+12);
 return {...root,anchorHall:true,v2Windows:[...(root.v2Windows||[]).filter(w=>w.until<=t||w.from>=until),{from:t,until,delta:v.delta,rank:v.rank,horizon:v.horizon,reserve:v.reserve,delayUntil:t+v.delay,name:v.name}].sort((a,b)=>a.from-b.from)};
}

async function iqV2Benchmark(spec,budget=4,progress=()=>{},stop=()=>false){
 const p=iqV2Profile(spec),common=[],baseline=[],v2=[],log=[];let attempts=0,exactHits=0;iqV2PositiveLayouts.clear();
 const run=async(arm,pol,deep,prior=null,t=0)=>{if(stop())return null;let row={arm,t};try{const x=iqV2Result(p,pol,deep,prior,t);row.score=x.r.quantum.points;row.valid=true;row.exactHits=x.hits;exactHits+=x.hits;return x;}catch(e){row.valid=false;row.error=e.message;return null;}finally{attempts++;log.push(row);await progress({attempts,arm,row});}};
 const families=["ref","eco","hybrid","t3","aq","ext","massAQ","reinvest"];
 for(let i=0;i<budget&&!stop();i++){const x=await run("Commun",explorationPolicy(Math.floor(i/families.length),p,families[i%families.length]),false);if(x)common.push(x);}
 if(!common.length)return {name:spec.name,baseline:null,v2:null,attempts,valid:0,exactHits,log};
 let a=iqV1Archive([...common],p),b=iqV2Archive([...common],p);
 for(let i=0;i<budget&&!stop();i++){
   const parent=a[i%a.length],anchor=iqV2Anchor(p,parent.r,24,i);if(!anchor)break;
   const candidate=windowPolicy(300+i,p,parent.pol,parent.pol,anchor.t);
   const x=await run("V1",candidate,false,parent.r,anchor.t);if(x){baseline.push(x);a=iqV1Archive([...a,x],p);}
 }
 // Separate search archives maintain diversity instead of allowing an early score to erase a family.
 let classic=iqV2Archive([...common],p),adaptive=iqV2Archive([...common],p);
 for(let i=0;i<budget&&!stop();i++){
   const mode=i%4,useClassic=mode===0||mode===3,legacy=mode===2,local=Math.floor(i/4)*2+Number(mode===3),pool=useClassic?classic:adaptive;
   const parent=useClassic?pool[local%pool.length]:local%3===0?pool[0]:pool[local%pool.length],anchor=iqV2Anchor(p,parent.r,24,local);
   if(!anchor)continue;
   const candidate=legacy?windowPolicy(300+i,p,parent.pol,parent.pol,anchor.t):useClassic?iqV2ClassicProposal(p,parent,anchor.t,local):iqV2Proposal(p,parent,anchor.t,local);
   const x=await run(legacy?"V2-historique":useClassic?"V2-classique":"V2-adaptatif",candidate,!legacy,parent.r,anchor.t);
   if(x){v2.push(x);if(useClassic)classic=iqV2Archive([...classic,x],p);else adaptive=iqV2Archive([...adaptive,x],p);b=iqV2Archive([...b,x],p);}
 }
 const rawV1=iqV2Metrics(a[0].r,p),rawV2=iqV2Metrics(b[0].r,p);
 const auditProgress=async(attempt,n,score)=>progress({attempts,arm:"Audit final",auditAttempt:attempt,score});
 const one=await iqV2Finalize(p,a[0],0,auditProgress,stop),two=await iqV2Finalize(p,b[0],0,auditProgress,stop);
 const old=one.r,next=two.r,recommended=iqV2Compare({r:old},{r:next},p)<=0?old:next,metrics=r=>iqV2Metrics(r,p);
 return {name:spec.name,baseline:metrics(old),v2:metrics(next),recommended:metrics(recommended),rawV1,rawV2,audits:{v1:one.audit,v2:two.audit},classic:metrics(classic[0].r),adaptive:metrics(adaptive[0].r),attempts,valid:log.filter(x=>x.valid).length,exactHits,log,baselinePolicy:a[0].pol,v2Policy:b[0].pol};
}

async function iqV2Finalize(p,entry,start=0,progress=()=>{},stop=()=>false){
 let best=entry.r;const audit={before:iqV2Metrics(best,p),steps:[],accepted:0};
 const accept=(candidate,name)=>{if(!candidate||candidate===best)return;try{iqV2Validate(p,candidate);if(finalAuditPrefix(entry.r,start)!==finalAuditPrefix(candidate,start))throw Error("Passé modifié");if(candidate.quantum.points<best.quantum.points)throw Error("Score inférieur");if(candidate.quantum.points===best.quantum.points&&(candidate.stock.some((n,j)=>n<best.stock[j]-1e-7)||(candidate.shardSpend?.remaining??0)<(best.shardSpend?.remaining??0)))throw Error("Économie non certifiée");const restored=iqImportSavedResult(iqExportSavedResult(candidate));iqV2Validate(p,restored);best=candidate;audit.steps.push({name,accepted:true});audit.accepted++;}catch(e){audit.steps.push({name,accepted:false,error:e.message});}};
 if(!stop())try{accept(iqConserveIdentical(p,best,start,8),"Conservation des bâtiments identiques");}catch(e){audit.steps.push({name:"Conservation",error:e.message});}
 if(!stop())try{accept(await iqConserveSessionTrades(p,best,start,4,progress,stop),"Achats et ventes sur toute la session");}catch(e){audit.steps.push({name:"Transactions",error:e.message});}
 if(!stop())try{accept(iqOptimizeHarvestOrder(p,best,start),"Ordre des récoltes");}catch(e){audit.steps.push({name:"Récoltes",error:e.message});}
 if(!stop())try{accept(iqOptimizePreHarvestPlacement(p,best,start),"Placement avant récolte");}catch(e){audit.steps.push({name:"Placement avant récolte",error:e.message});}
 audit.after=iqV2Metrics(best,p);return {r:best,audit};
}

async function iqV2Smoke(){
 const results=[];const test=(name,fn)=>{try{if(!fn())throw Error("Assertion false");results.push({name,ok:true});}catch(e){results.push({name,ok:false,error:e.message});}};
 const p=iqV2Profile(IQ_V2_PROFILES[0]),seed=explorationPolicy(0,p,"ref"),base=iqV2Result(p,seed,false);
 test("Référence historique",()=>base.r.quantum.points>0&&iqV2Validate(p,base.r));
 test("Export puis import",()=>{const r=iqImportSavedResult(iqExportSavedResult(base.r));return iqV2Validate(p,r)&&r.quantum.points===base.r.quantum.points;});
 test("Passé protégé",()=>{const h=base.r.history.find(v=>v.main&&v.t===120);const r=iqV2Result(p,base.pol,false,base.r,h.t).r;return finalAuditPrefix(r,h.t)===finalAuditPrefix(base.r,h.t);});
 test("Stocks négatifs refusés",()=>{const bad={...base.r,stock:[-1,0,0]};return !validOutcome(bad);});
 test("Chevauchement refusé",()=>{const h=base.r.history.find(v=>v.layout.length>1);const layout=h.layout.map(o=>({...o}));layout[1].x=layout[0].x;layout[1].y=layout[0].y;return !hallGeometryValid({...h,layout},p);});
 test("Même géométrie, productions distinctes",()=>{const ids=B.filter(b=>b.shape===B[0].shape&&b.id!==0);return ids.some(b=>b.pc!==B[0].pc||b.ps!==B[0].ps||b.pa!==B[0].pa);});
 test("Budget éclats",()=>base.r.shardSpend.remaining>=0);
 test("Priorité IQ",()=>iqV2Compare(base,{r:{...base.r,quantum:{...base.r.quantum,points:base.r.quantum.points-10},stock:[1e9,1e9,1e9]}},p)<0);
 const audited=await iqV2Finalize(p,base,0);test("Audits sans régression",()=>iqV2Validate(p,audited.r)&&audited.r.quantum.points>=base.r.quantum.points);
 return {results,score:base.r.quantum.points,audit:audited.audit};
}


/* Search the date AND the shape of the economic-to-AQ transition.
 * All choices are judged by the final IQ of a complete replay. */
function iqAQTransitionPolicy(p,seed,start,mode,options={}){
 const root=JSON.parse(JSON.stringify(seed));
 // These operations are tied to the old layout; the original guide remains a candidate.
 for(const k of ['projects','endSwaps','postRules','conservationRules','conservationHarvest','simplifyVisits','skipShortVisits'])delete root[k];
 const patterns={
  progressive:{passes:[1,2,4,6,8,12],lockAt:null},
  aggressive:{passes:[12],lockAt:0},
  hybrid:{passes:[2,4,8,12],lockAt:3},
  flexible:{passes:[12],lockAt:null}
 };
 const pattern=patterns[mode];if(!pattern)throw Error('Mode de conversion inconnu');
 root.aqTransition={start,mode,...pattern,resourceCap:options.resourceCap??p.maxGoods};
 root.massAQ={...globalDefaultMass(p,start),...(root.massAQ||{}),start,batch:options.batch??24,skipNormal:false,
  reserve:options.reserve??1,extensionCash:options.extensionCash??150000,cashMin:options.cashMin??100000,
  t3Only:options.t3Only??false,lookAhead:{strength:options.strength??1,horizon:options.horizon??4,buffer:options.buffer??250000}};
 root.freeSearch=true;
 if(options.forecast&&!root.milForecast)root.milForecast={start:Math.max(0,start-24),reserve:1,weight:.8};
 if(options.shardExt!=null){
  root.shardPlan={...(root.shardPlan||{}),ext:options.shardExt,mode:2,joint:true,order:31,start:Math.min(start,48),until:p.hours,day1:1,day3:1,totalFraction:1,price:.0005,future:.75,chain:true,repeat:true,noT2:true,alloyWeight:2};
 }
 return root;
}
async function iqV2AQSearch(p,original,{extraPolicies=[],maxDates=Infinity,refine=true,progress=()=>{},stop=()=>false}={}){
 if(Number(p.strategyMode)===1||original.branch?.length||original.historyLockFrom>0||original.visualPlacement)
  return {best:original,attempts:0,valid:0,rows:[],reason:'Parcours non militaire ou historique verrouillé'};
 let best=original,attempts=0,valid=0,rows=[],raw=[],seen=new Set(),validated=new Set();
 const roots=[original.basePol||original.pol,...extraPolicies];
 const allDates=mainSchedule(p).filter(t=>t<p.hours-12);
 const dates=allDates.length<=maxDates?allDates:allDates.filter((_,i)=>i===0||i===allDates.length-1||i%Math.ceil(allDates.length/Math.max(1,maxDates-2))===0);
 function summary(r){return {score:r.quantum.points,generated:r.quantum.generated,wins:r.quantum.wins,fights:r.quantum.fights,losses:r.quantum.losses,ext:r.ext,stock:r.stock,shards:r.shardSpend?.remaining};}
 async function evaluate(rootIndex,start,mode,options={}){
  if(stop())return;
  const pol=iqAQTransitionPolicy(p,roots[rootIndex],start,mode,options),key=JSON.stringify(pol);
  if(seen.has(key))return;seen.add(key);attempts++;
  const row={rootIndex,start,mode,options};
  try{
   const r=sim(p,pol,false);if(!validOutcome(r))throw Error('Parcours invalide');
   Object.assign(row,summary(r),{valid:true});valid++;raw.push({row,pol,key});
  }catch(e){row.valid=false;row.error=String(e.message||e).slice(0,200);}
  rows.push(row);
  if(attempts%8===0)await progress({stage:'aq-search',attempts,valid,best:best.quantum.points,rawBest:raw.reduce((n,x)=>Math.max(n,x.row.score),0)});
 }
 // Full timing sweep on the actual schedule; no fixed day.
 for(let rootIndex=0;rootIndex<roots.length&&!stop();rootIndex++){
  for(const start of dates)for(const mode of ['progressive','aggressive','hybrid','flexible'])await evaluate(rootIndex,start,mode);
 }
 // Retain distinct timing/pace families and refine their funding and extension choices.
 const rank=(a,b)=>b.row.score-a.row.score||(b.row.shards??0)-(a.row.shards??0);
 raw.sort(rank);
 if(refine&&!stop()){
  const familyBest=[...new Set(raw.map(x=>x.row.rootIndex+'|'+x.row.mode))].map(k=>raw.find(x=>x.row.rootIndex+'|'+x.row.mode===k));
  const seeds=[...new Set([...raw.slice(0,6),...familyBest])];
  for(const {row} of seeds){
   if(stop())break;const {rootIndex,start,mode}=row,root=roots[rootIndex];
   const ext=root.shardPlan?.ext??Math.min(p.shards,affordableShards(p));
   for(const options of [
    {reserve:.7,buffer:0,extensionCash:0},
    {reserve:1.2,buffer:750000,strength:2},
    {forecast:true,buffer:0,extensionCash:0},
    {t3Only:true,batch:32,buffer:0},
    {resourceCap:Math.max(0,p.maxGoods-2),extensionCash:0},
    ...(ext>0?[{shardExt:ext-1,buffer:0,extensionCash:0},{shardExt:Math.max(0,ext-2),resourceCap:Math.max(0,p.maxGoods-2),buffer:0,extensionCash:0}]:[])
   ])await evaluate(rootIndex,start,mode,options);
  }
 }
 raw.sort(rank);
 const pool=[...new Set([...raw.slice(0,18),...['progressive','aggressive','hybrid','flexible'].map(m=>raw.find(x=>x.row.mode===m)).filter(Boolean)])];
 let selected=null,detailValid=0;
 for(const x of pool){
  if(stop())break;if(x.row.score<best.quantum.points)continue;
  try{
   const d=iqV2Result(p,x.pol,true).r;detailValid++;
   const restored=iqImportSavedResult(iqExportSavedResult(d));iqV2Validate(p,restored);
   x.row.certifiedScore=d.quantum.points;
   if(d.quantum.points>=best.quantum.points&&iqV2Compare({r:d},{r:best},p)<0){best=d;selected=x.row;}
  }catch(e){x.row.detailError=String(e.message||e).slice(0,200);}
  await progress({stage:'aq-certify',attempts,valid,detailValid,best:best.quantum.points});
 }
 return {best,attempts,valid,detailValid,selected,rows,baseline:summary(original),final:summary(best)};
}
