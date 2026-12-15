function aqMultiple(n){return Math.floor((Math.max(0,n)+1e-7)/10)*10;}
function hourlyAQReady(p,hour){return hour/p.interval+(p.humanAQFrom!=null&&hour>p.humanAQFrom+1e-8?-5/60/p.interval-1e-8:1e-9);}
function hourlyTicks(from,to){return Array.from({length:Math.max(0,Math.floor(to+1e-8)-Math.floor(from+1e-8))},(_,i)=>Math.floor(from+1e-8)+i+1);}


const raw=[
['Maison à étages','H',1,2,2,10000,0,0,70,0,12500,0,10,0,0],['Château','H',1,2,2,14000,0,0,60,0,7500,0,10,10,0],['Propriété','H',1,2,2,16000,0,0,50,0,3750,0,10,20,0],['Maison à charpente','H',2,2,2,30000,50000,200,110,0,25000,0,75,0,0],['Maison en grès brun','H',2,2,2,42000,60000,200,90,0,15000,0,75,10,0],['Appartements','H',2,2,2,48000,70000,200,80,0,7500,0,75,20,0],['Maison en bois','H',3,2,2,210000,200000,1000,150,0,130000,0,250,0,0],['Maison de ville','H',3,2,2,294000,240000,1000,130,0,78000,0,250,10,0],['Manoir','H',3,2,2,336000,280000,1000,110,0,39000,0,250,20,0],
['Tannerie','P',1,3,3,12000,0,0,-30,0,0,12000,10,0,0],['Brasserie','P',1,3,3,19200,0,0,-30,0,0,4800,10,0,20],['Ferme','P',1,4,5,16800,0,0,-30,0,0,7200,10,0,10],['Cordonnier','P',2,3,3,36000,50000,200,-60,0,0,24000,75,0,0],['Alchimiste','P',2,3,2,50400,60000,200,-60,0,0,14400,75,0,10],['Marchand d’épices','P',2,3,3,57600,70000,200,-60,0,0,9600,75,0,20],['Boulangerie','P',3,4,3,84000,100000,1000,-120,0,0,60000,250,0,0],['Moulin','P',3,3,4,117600,120000,1000,-120,0,0,36000,250,0,10],['Tonnellerie','P',3,3,4,134400,140000,1000,-120,0,0,24000,250,0,20],
['Place du marché','C',1,3,3,12000,0,0,0,125,0,0,0,0,0],['Église','C',1,3,3,16800,0,0,0,160,0,0,0,0,0],['Palais','C',1,4,4,19200,0,0,0,225,0,0,0,0,0],['Potence','C',2,2,2,36000,36000,100,0,250,0,0,0,0,0],['Imprimeur','C',2,3,3,50400,43200,100,0,375,0,0,0,0,0],['Bibliothèque','C',2,4,4,57600,50400,100,0,500,0,0,0,0,0],['Pilori','C',3,2,2,120000,120000,500,0,750,0,0,0,0,0],['Cartographe','C',3,3,2,192000,168000,500,0,900,0,0,0,0,0],['Médecin','C',3,3,3,168000,144000,500,0,1125,0,0,0,0,0],
['Corderie','R',2,3,2,45000,22500,200,-100,0,0,0,0,0,0],['Apiculteur','R',2,3,3,45000,22500,200,-100,0,0,0,0,0,0],['Manufacture de poudre','R',2,3,3,45000,22500,200,-100,0,0,0,0,0,0],['Atelier de catapultes','M',1,3,3,15000,7500,0,-100,0,0,0,0,0,0],['Atelier de trébuchets','M',2,3,3,45000,22500,200,-100,0,0,0,0,0,0],['Atelier de canons','M',3,3,4,75000,37500,1000,-100,0,0,0,0,0,0]];
raw.push(['Briqueterie','R',2,3,3,45000,22500,200,-100,0,0,0,0,0,0],['Fonderie de cuivre','R',2,3,3,45000,22500,200,-100,0,0,0,0,0,0]);
const IQ_DECOR_RAW=[
 ['Cyprès',1,50000,50000,200,25,10,0],
 ['Haie fleurie',1,50000,50000,200,25,0,10],
 ['Bassin',2,200000,200000,750,75,25,25],
 ['Panneaux',1,75000,62500,200,25,15,0],
 ['Gargouille',1,75000,62500,200,25,0,15],
 ['Drapeau',1,300000,250000,750,75,20,20],
 ['Tour en ruine',2,100000,75000,200,25,45,0],
 ['Bosquet',2,100000,75000,200,25,0,45],
 ['Statue marine',1,400000,300000,750,75,30,30]
];
const IQ_DECOR_IDS=IQ_DECOR_RAW.map((v,i)=>raw.length+i);
for(let [name,size,c,s,a,e] of IQ_DECOR_RAW)raw.push([name,'D',1,size,size,c,s,a,0,-e,0,0,0,0,0]);
const RESOURCE_IDS=[27,28,29,33,34],RESOURCE_NAMES=['cordes','miel (unités)','poudre (unités)','briques','cuivre'];
const B=raw.map(([name,type,tier,w,h,c,s,a,pop,e,pc,ps,pa,bc,bs],id)=>({id,name,type,tier,w:h,h:w,area:w*h,cost:[c,s,a],pop,e,pc,ps,pa,bc,bs}));
IQ_DECOR_IDS.forEach((id,i)=>{B[id].red=IQ_DECOR_RAW[i][6];B[id].blue=IQ_DECOR_RAW[i][7];});
const QDATA=[[50,0],[50,500],[90,1250],[60,0],[130,500],[200,2500],[120,0],[180,750],[260,1000]];
B.forEach(b=>{[b.qa,b.cap]=b.type==='C'?QDATA[b.id-18]:[0,0]});
const PRICE=Object.freeze([30,60,90,130,180,240,310,390,480,580,700]),LOTS=[[2,10000,8000],[6,27000,21600],[12,48000,38400],[20,70000,56000]], W=28,H=28;
const def={hours:264-1/60,interval:12,eveningGap:12,startTime:"08:00",eveningTime:"20:00",coins:450000,supplies:75000,alloy:0,shards:18,maxGoods:PRICE.length,weightC:1,weightS:1,weightA:1,mode:"evolve",liquidate:false,phaseWeights:[[1,1,3],[1,1.5,1.5],[1,1,.5],[1,1,0]],hallX:0,hallY:0,hallW:6,hallH:7,mobileHall:true,extraVisit:false,bonusMode:'add',alloyRoundFrom:0,hc:50000,hs:50000,ha:15,refundAlloy:true,trials:240,fixed:true,qaInitial:100000,qaCap:200000,qaRate:5000,qaReserve:0,combatCost:3500,travelDaily:1000,bonusC:0,bonusS:0,bonusCFlat:0,bonusSFlat:0,resourceLots:0,armyLots:0,stockR3:20,stockR4:20,bonusAQ:0,bonusCap:0,shardBudget:0,obstacleReserve:0,stockR0:20,stockR1:20,stockR2:20,army0:8,army1:8,army2:8,army3:8,army4:8,army5:0,army6:0,winRateT3:100,lossT3:0.35,canonBuildHours:10,atkAttack:0,defAttack:0,atkDefense:0,defDefense:0,winRateT2:100,pointsWin:10,winRate:100,lossT1:0.6,lossT2:0.35,qaWeight:1.5,armyReserve:8,intermediate:1,temporary:1,lossFreeHours:24,reserveSafety:1.25};
// 12 × 16 plus adjacent 4 × 4 plots in a documented assumed order.
const legacyTiles=[[12,0],[12,4],[12,8],[12,12],[0,16],[4,16],[8,16],[12,16],[16,0],[16,4],[16,8],[16,12],[16,16],[0,20]];
// Ordre des parcelles supplémentaire provisoire : à confronter à la carte réelle.
const tiles=[...legacyTiles,[4,20],[8,20],[12,20],[16,20],[20,0],[20,4],[20,8],[20,12],[20,16],[20,20],[24,0],[24,4],[24,8],[24,12],[24,16]];
const IQ_REAL_TILES=[[16,4],[16,8],[16,12],[16,16],[4,20],[8,20],[12,20],[16,20],[20,4],[20,8],[20,12],[20,16],[20,20],[0,4],[0,8],[0,12],[0,16],[4,0],[8,0],[12,0],[16,0],[16,24],[20,24],[24,4],[24,8],[24,12],[24,16],[24,20],[24,24]];
function iqMapOrigin(p){return p?.mapRevision===2?4:0;}
function iqRealConnected(selected){const open=new Set();for(let y=4;y<20;y+=4)for(let x=4;x<16;x+=4)open.add(x+','+y);let left=selected.slice();while(left.length){let next=left.filter(([x,y])=>![[4,0],[-4,0],[0,4],[0,-4]].some(([dx,dy])=>open.has((x+dx)+','+(y+dy))));if(next.length===left.length)return false;for(const pos of left)if(!next.includes(pos))open.add(pos.join(','));left=next;}return true;}
const SHARD_PRICE=Object.freeze(Array.from({length:18},(_,i)=>100+50*i));
const SHARD_TOTAL=Object.freeze([0,...SHARD_PRICE.map((_,i)=>(i+1)*(100+25*i))]);
const MAX_SHARD_EXTENSIONS=SHARD_PRICE.length,MAX_RESOURCE_EXTENSIONS=PRICE.length,MAX_EXTENSIONS=MAX_SHARD_EXTENSIONS+MAX_RESOURCE_EXTENSIONS;
const RESOURCE_TOTAL=Object.freeze([0,...PRICE.map((_,i)=>PRICE.slice(0,i+1).reduce((a,b)=>a+b,0))]);
const OBSTACLE_PRICE=Object.freeze([10,25,50,75,...Array(11).fill(90)]);
const OBSTACLE_TOTAL=Object.freeze([0,...OBSTACLE_PRICE.map((_,i)=>OBSTACLE_PRICE.slice(0,i+1).reduce((a,b)=>a+b,0))]);
function obstacleCost(n){if(!Number.isInteger(n)||n<0||n>OBSTACLE_PRICE.length)throw Error('Nombre d’obstacles invalide (0 à 15).');return OBSTACLE_TOTAL[n];}
function obstacleSelection(value){let v=String(value);if(/^legacy:[0-9]+$/.test(v)){let cost=Number(v.slice(7));if(!Number.isSafeInteger(cost)||cost<0||cost>100000)throw Error('Réserve d’éclats invalide.');return {count:null,cost};}if(!/^(?:[0-9]|1[0-5])$/.test(v))throw Error('Nombre d’obstacles invalide (0 à 15).');return {count:Number(v),cost:obstacleCost(Number(v))};}
function affordableShards(p){let budget=Math.max(0,p.shardBudget-p.obstacleReserve),n=0;while(n<MAX_SHARD_EXTENSIONS&&SHARD_TOTAL[n+1]<=budget)n++;return Math.min(n,(p.tiles||tiles).length);}
def.shards=MAX_SHARD_EXTENSIONS;
function board(ext,p,unmarked=false){let m=new Int8Array(W*H).fill(-1);const origin=iqMapOrigin(p);for(let y=origin;y<origin+16;y++)for(let x=origin;x<origin+12;x++)m[y*W+x]=0;for(let i=0;i<ext;i++){let [x,y]=(p.tiles||tiles)[i];for(let j=y;j<y+4;j++)for(let k=x;k<x+4;k++)m[j*W+k]=0}if(!unmarked)for(let y=p.hallY;y<p.hallY+p.hallH;y++)for(let x=p.hallX;x<p.hallX+p.hallW;x++)m[y*W+x]=-2;return m}
// Cache indépendant par géométrie, sans purge lors des déplacements du HDV.
const packCache=new Map(),boardCache=new Map(),geometryKeys=new WeakMap();
const FULL_MASK=(1<<W)-1;
function geomKey(p){let t=p.tiles||tiles,k=geometryKeys.get(t);if(k===undefined){k=t.map(v=>v.join(',')).join(';');geometryKeys.set(t,k);}return (p.mapRevision===2?'real2|':'legacy|')+k;}
function geometry(ext,p){let key=geomKey(p)+'|'+ext,old=boardCache.get(key);if(old)return old;let m=board(ext,p,true),rows=new Int32Array(H),opts=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y*W+x]===0)rows[y]|=1<<x;
for(let y=0;y<=H-7;y++)for(let x=0;x<=W-6;x++){let mask=63<<x,ok=true;for(let j=y;j<y+7;j++)if((rows[j]&mask)!==mask){ok=false;break;}if(!ok)continue;let edge=0;for(let i=x;i<x+6;i++){edge+=(y===0||!(rows[y-1]&(1<<i)))?1:0;edge+=(y+7===H||!(rows[y+7]&(1<<i)))?1:0;}for(let j=y;j<y+7;j++){edge+=(x===0||!(rows[j]&(1<<(x-1))))?1:0;edge+=(x+6===W||!(rows[j]&(1<<(x+6))))?1:0;}opts.push({x,y,edge});}opts.sort((a,b)=>b.edge-a.edge||a.y-b.y||a.x-b.x);let z={rows,opts};if(boardCache.size>512)boardCache.clear();boardCache.set(key,z);return z;}
const SHAPES=[...new Set(B.map(b=>b.w*32+b.h))].sort((a,b)=>a-b);for(let b of B)b.shape=SHAPES.indexOf(b.w*32+b.h);
const RECT_SHAPES=SHAPES.map(key=>({w:key>>5,h:key&31}));
function fitRows(rows,w,h,mode){let bestX=mode>=3?-1:W,bestY=-1,byCol=mode===2||mode===5,reverse=mode>=3;for(let y=0;y<=H-h;y++){let free=rows[y];for(let j=1;j<h&&free;j++)free&=rows[y+j];if(!free)continue;let valid=free;for(let j=1;j<w&&valid;j++)valid&=free>>>j;if(!valid)continue;let x=reverse?31-Math.clz32(valid):31-Math.clz32(valid&-valid);if(!byCol)return [x,y];if(bestY<0||(reverse?x>bestX:x<bestX)){bestX=x;bestY=y;if(x===(reverse?W-w:0))break;}}return bestY<0?null:[bestX,bestY];}
function spatialPack(rows,spots,rects,W,H,attemptLimit=24){
 const pop=n=>{n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0F0F0F0F)*0x01010101)>>>24;};
 const area=rows.reduce((n,x)=>n+pop(x),0);if(rects.reduce((n,r)=>n+r.w*r.h,42)>area)return null;
 const orders=[...Array(3)].map((_,mode)=>[...rects].sort((a,b)=>mode===0?b.w*b.h-a.w*a.h||b.h-a.h:mode===1?b.h-a.h||b.w-a.w:b.w-a.w||b.h-a.h));
 const good=spots.filter(([x,y])=>x>=0&&y>=0&&x+6<=W&&y+7<=H&&Array.from({length:7},(_,i)=>(rows[y+i]&(63<<x))===(63<<x)).every(Boolean));
 const select=good.length<=8?good:[...good.slice(0,5),good[Math.floor(good.length/3)],good[Math.floor(good.length*2/3)],good.at(-1)];
 let attempts=0;
 for(const [hx,hy] of select)for(let mode=0;mode<3;mode++){
   if(attempts++>=attemptLimit)return null;
   let m=rows.slice(),pos=[];for(let j=hy;j<hy+7;j++)m[j]&=~(63<<hx);
   let ok=true;for(const r of orders[mode]){let bx=-1,by=-1,bscore=-Infinity;
     for(let y=0;y<=H-r.h;y++){let valid=m[y];for(let j=1;j<r.h;j++)valid&=m[y+j];for(let j=1;j<r.w&&valid;j++)valid&=valid>>>1;while(valid){let bit=valid&-valid,x=31-Math.clz32(bit);valid^=bit;let mask=((1<<r.w)-1)<<x;let c=(y===0?r.w:r.w-pop(m[y-1]&mask))+(y+r.h===H?r.w:r.w-pop(m[y+r.h]&mask));for(let j=y;j<y+r.h;j++){c+=x===0||!(m[j]&(1<<(x-1)))?1:0;c+=x+r.w===W||!(m[j]&(1<<(x+r.w)))?1:0;}let score=c*1000+(mode===1?-x*H-y:mode===2?x*H-y:-y*W-x);if(score>bscore){bscore=score;bx=x;by=y;}}}
     if(bx<0){ok=false;break;}let mask=((1<<r.w)-1)<<bx;for(let j=by;j<by+r.h;j++)m[j]&=~mask;pos.push(r.shape,bx,by);
   }if(ok)return {rects:Uint8Array.from(pos),hall:[hx,hy]};
 }return null;
}
const iqSpatialCache=new Map();
function pack(list,ext,p,feasibleOnly=false){let counts=Array(SHAPES.length).fill(0);for(let o of list)counts[B[o.id].shape]++;let key=geomKey(p)+'|'+ext+'|'+p.hallX+','+p.hallY+','+(p.mobileHall?1:0)+'|'+counts.join(',')+'|'+(p._deepPack?1:0);let cached=packCache.get(key);
if(cached===undefined){let {rows,opts}=geometry(ext,p),spots=[[p.hallX,p.hallY]];if(p.mobileHall)spots.push(...opts.filter(o=>o.x!==p.hallX||o.y!==p.hallY).slice(0,p._deepPack?opts.length:8).map(o=>[o.x,o.y]));let rects=[];for(let i=0;i<counts.length;i++)for(let j=0;j<counts[i];j++)rects.push({shape:i,...RECT_SHAPES[i]});let orders=[...Array(3)].map((_,mode)=>[...rects].sort((a,b)=>mode===0?b.w*b.h-a.w*a.h:mode===1?b.h-a.h||b.w-a.w:b.w-a.w||b.h-a.h));cached=null;
outer:for(let [hx,hy] of spots){let mask=63<<hx,valid=hy>=0&&hx>=0&&hx+6<=W&&hy+7<=H;for(let j=hy;valid&&j<hy+7;j++)valid=(rows[j]&mask)===mask;if(!valid)continue;let start=rows.slice();for(let j=hy;j<hy+7;j++)start[j]&=~mask;for(let mode=0;mode<6;mode++){let m=start.slice(),pos=[],ok=true;for(let r of orders[mode%3]){let xy=fitRows(m,r.w,r.h,mode);if(!xy){ok=false;break;}let [x,y]=xy,bits=((1<<r.w)-1)<<x;for(let j=y;j<y+r.h;j++)m[j]&=~bits;pos.push(r.shape,x,y);}if(ok){cached={rects:Uint8Array.from(pos),hall:[hx,hy]};break outer;}}}
if(packCache.size>=90000){let it=packCache.keys();for(let i=0;i<15000;i++)packCache.delete(it.next().value);}packCache.set(key,cached);}
if(!cached&&p._spatialBudget){let extra=iqSpatialCache.get(key);if(extra===undefined&&p._spatialBudget.remaining>0){const {rows,opts}=geometry(ext,p),spots=[[p.hallX,p.hallY],...(p.mobileHall?opts.filter(o=>o.x!==p.hallX||o.y!==p.hallY).map(o=>[o.x,o.y]):[])],rects=[];for(let i=0;i<counts.length;i++)for(let j=0;j<counts[i];j++)rects.push({shape:i,...RECT_SHAPES[i]});p._spatialBudget.remaining--;extra=spatialPack(rows,spots,rects,W,H);if(iqSpatialCache.size>=4000)iqSpatialCache.clear();iqSpatialCache.set(key,extra);}if(extra){cached=extra;p._spatialBudget.hits++;}}if(!cached)return null;if(feasibleOnly===true)return true;if(feasibleOnly===2)return {hall:cached.hall};let groups=Array.from({length:SHAPES.length},()=>[]);for(let o of list)groups[B[o.id].shape].push(o);let ix=Array(SHAPES.length).fill(0),out=[];for(let i=0;i<cached.rects.length;i+=3){let shape=cached.rects[i];out.push({...groups[shape][ix[shape]++],x:cached.rects[i+1],y:cached.rects[i+2]});}out.hall=cached.hall;return out;}
// Présentation stable : conserver les bâtiments survivants par identifiant, puis placer les nouveaux.
// Ne change jamais une composition ni le résultat économique ; le placement de secours est déjà validé.
function stablePlan(list,ext,p,fallback,prior){let {rows}=geometry(ext,p),old=new Map((prior||[]).map(o=>[o.uid,o])),hall=prior?.hall||[p.hallX,p.hallY];let sameHall=(a,b)=>a[0]===b[0]&&a[1]===b[1];let attempts=[hall];if(!sameHall(hall,fallback.hall))attempts.push(fallback.hall);let best=null,bestCost=Infinity;let cost=out=>((sameHall(out.hall,hall)?0:10000)+out.reduce((n,o)=>{let a=old.get(o.uid);return n+(a&&(a.x!==o.x||a.y!==o.y)?1:0);},0));let consider=out=>{let c=cost(out);if(c<bestCost){bestCost=c;best=out;}};
for(let hh of attempts){let [hx,hy]=hh,mask=63<<hx,valid=true;for(let j=hy;j<hy+7;j++)if((rows[j]&mask)!==mask)valid=false;if(!valid)continue;for(let keep of [true,false]){let m=rows.slice(),out=[],todo=[];for(let j=hy;j<hy+7;j++)m[j]&=~mask;let put=(o,x,y)=>{let b=B[o.id],bits=((1<<b.w)-1)<<x;if(x<0||y<0||x+b.w>W||y+b.h>H)return false;for(let j=y;j<y+b.h;j++)if((m[j]&bits)!==bits)return false;for(let j=y;j<y+b.h;j++)m[j]&=~bits;out.push({...o,x,y});return true;};for(let o of list){let a=old.get(o.uid);if(!keep||!a||!put(o,a.x,a.y))todo.push(o);}todo.sort((a,b)=>B[b.id].area-B[a.id].area||B[b.id].h-B[a.id].h);let ok=true;for(let o of todo){let b=B[o.id],xy=fitRows(m,b.w,b.h,0);if(!xy||!put(o,...xy)){ok=false;break;}}if(ok){out.hall=hh;consider(out);if(bestCost===0)return best;}}}
consider(fallback);return best;}
function fac(r){return r<=.2?.2:r<=.6?.6:r<=.8?.8:r<=1.2?1:r<=1.4?1.1:r<2?1.2:1.5}
function roundedAlloyActive(p){return true;}
function alloyProduction(pa,n10,n75,f,p){return roundedAlloyActive(p)?n10*Math.round(10*f)+n75*Math.round(75*f)+((pa-10*n10-75*n75)/250)*Math.round(250*f)+p.ha:pa*f+p.ha;}
function stat(list,p,t=Infinity,readyOnly=false){let pop=0,used=0,e=0,pc=0,ps=0,pa=0,n10=0,n75=0,bc=0,bs=0,area=0,qa=0,cap=0,red=0,blue=0;for(let o of list){let b=B[o.id];area+=b.area;if(readyOnly&&o.active>t){if(b.pop<0)used-=b.pop;continue}pop+=Math.max(0,b.pop);used+=Math.max(0,-b.pop);e+=b.e;pc+=b.pc;ps+=b.ps;pa+=b.pa;n10+=Number(b.pa===10);n75+=Number(b.pa===75);bc+=b.bc;bs+=b.bs;qa+=b.qa;cap+=b.cap;red+=b.red||0;blue+=b.blue||0}let ratio=pop?e/pop:0,f=fac(ratio),mult=x=>f+x/100;return {alloyRound:roundedAlloyActive(p),n10,n75,economyAdd:true,pop,used,free:pop-used,e,ratio,f,area,bc,bs,pc,ps,pa,qa,cap,red,blue,prod:[pc*mult(bc+p.bonusC)+p.hc,ps*mult(bs+p.bonusS)+p.hs,alloyProduction(pa,n10,n75,f,p)],multC:mult(bc+p.bonusC),multS:mult(bs+p.bonusS)}}
function adjusted(base,remove,add,p){let z={...base};for(let side=0;side<2;side++){let arr=side?add:remove,sign=side?1:-1;for(let o of arr){let b=B[o.id];z.pop+=sign*Math.max(0,b.pop);z.used+=sign*Math.max(0,-b.pop);z.e+=sign*b.e;z.area+=sign*b.area;z.bc+=sign*b.bc;z.bs+=sign*b.bs;z.pc+=sign*b.pc;z.ps+=sign*b.ps;z.pa+=sign*b.pa;z.n10+=sign*Number(b.pa===10);z.n75+=sign*Number(b.pa===75);z.qa+=sign*b.qa;z.cap+=sign*b.cap;z.red+=sign*(b.red||0);z.blue+=sign*(b.blue||0);}}z.free=z.pop-z.used;z.ratio=z.pop?z.e/z.pop:0;z.f=fac(z.ratio);let mult=x=>z.f+x/100;z.economyAdd=true;z.alloyRound=roundedAlloyActive(p);z.multC=mult(z.bc+p.bonusC);z.multS=mult(z.bs+p.bonusS);z.prod=[z.pc*z.multC+p.hc,z.ps*z.multS+p.hs,alloyProduction(z.pa,z.n10,z.n75,z.f,p)];return z}
function addStat(a,b,p){let pop=a.pop+Math.max(0,b.pop),used=a.used+Math.max(0,-b.pop),e=a.e+b.e,ratio=pop?e/pop:0,f=fac(ratio),bc=a.bc+b.bc,bs=a.bs+b.bs,pc=a.pc+b.pc,ps=a.ps+b.ps,pa=a.pa+b.pa,n10=a.n10+Number(b.pa===10),n75=a.n75+Number(b.pa===75),mC=f+(bc+p.bonusC)/100,mS=f+(bs+p.bonusS)/100;return {pop,used,free:pop-used,e,ratio,f,area:a.area+b.area,bc,bs,pc,ps,pa,qa:a.qa+b.qa,cap:a.cap+b.cap,red:a.red+(b.red||0),blue:a.blue+(b.blue||0),prod:[pc*mC+p.hc,ps*mS+p.hs,alloyProduction(pa,n10,n75,f,p)],alloyRound:roundedAlloyActive(p),n10,n75,economyAdd:true,multC:mC,multS:mS};}
function rng(s){const f=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};f.state=()=>s;return f}
const lotsCache=new Map();
function lots(q){let cached=lotsCache.get(q);if(cached)return cached;let v=computeLots(q);lotsCache.set(q,v);return v;}
function computeLots(q){let a=Array(q+21).fill(null);a[0]={c:0,s:0,n:[0,0,0,0]};for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<4;j++){let [n,c,s]=LOTS[j],k=i+n;if(k>=a.length)continue;if(!a[k]||a[k].c>a[i].c+c){let v=[...a[i].n];v[j]++;a[k]={c:a[i].c+c,s:a[i].s+s,n:v}}}let best=null;for(let i=Math.max(0,q);i<a.length;i++)if(a[i]&&(!best||a[i].c<best.c))best={...a[i],qty:i};return best}
const ART=[{ix:3,id:30,name:'catapulte(s)',loss:'lossT1',win:'winRate',lots:[[1,5000,4000],[3,13500,10800],[6,24000,19200],[10,35000,28000]]},{ix:5,id:31,name:'trébuchet(s)',loss:'lossT2',win:'winRateT2',lots:[[1,6000,5000],[3,16200,13500],[6,28800,24000],[10,42000,35000]]},{ix:6,id:32,name:'canon(s)',loss:'lossT3',win:'winRateT3',lots:[[1,7000,6000],[3,21000,18000],[5,35000,30000],[10,70000,60000]]}];
// Compare le coût des pertes par combat gagné, en jeu manuel.
// Approximation stratégique, pas le moteur tactique officiel. Stats classiques et adversaire-type évolutif.
const IQ_MILITARY_MODEL='iq-hybrid-hourly-aq-20261210';
const IQ_EXTENSION_FIX='owned-resource-purchase-v1';
const ENEMY_DAILY_BONUS=Object.freeze([10,20,30,40,50,60,70,90,150,200,275,275]);
const IQ_ADVANCED_BONUS=Object.freeze([20,30,40,50,60,70,80,100,175,225,325,325]);
const IQ_BOSS_BONUS=Object.freeze([30,40,50,60,70,80,90,110,200,250,375,375]);
// Calendrier public conservé : première journée 08 h - minuit, puis changement à minuit.
function iqDifficulty(t){return Math.max(0,Math.min(11,Math.floor((t+8+1e-8)/24)));}
function enemyBonus(t,node='normal'){return (node==='boss'?IQ_BOSS_BONUS:['normal','unlimited'].includes(node)?ENEMY_DAILY_BONUS:IQ_ADVANCED_BONUS)[iqDifficulty(t)];}
// 15 unités médiévales, valeurs provisoires hors observations IQ. Aucune capacité spéciale.
const IQ_MEDIEVAL=[
 [[13,13,1,16],[12,13,1,22],[9,8,5,22],[6,3,13,6],[12,18,1,11]],
 [[20,16,1,16],[16,17,1,24],[20,10,5,12],[9,4,14,6],[16,26,1,12]],
 [[25,25,1,16],[22,25,1,24],[24,12,6,12],[13,4,12,6],[23,33,1,12]]
].map((row,t)=>row.map(([a,d,r,m],c)=>({a,d,r,m,c,t,bonus:t+5,hill:c===3?(t===2?4:3):0})));
const UNIT_STATS=[...IQ_MEDIEVAL[0],IQ_MEDIEVAL[1][3],IQ_MEDIEVAL[2][3]];
const IQ_COUNTER=[1,2,4,4,0];
// Cartes du Trial, source : https://support.innogames.com/kb/ForgeOfEmpires/en_DK/5213
// Les quatre orientations sont répétées ; le nombre de combats par joueur sur un nœud
// n'est pas déterminé par la carte. Échantillon de parcours individuel, progression collective supposée.
// 4 icônes de combat ordinaire par couleur, dont 3 facultatives ; distinction des petits
// boucliers avancés provisoire. Aucun don, y compris au nœud infini.
const IQ_MAP_LAYOUTS=Object.freeze([
 {id:'A',levels:[1,5,9],start:'NE',normalPerSide:1,optionalPerSide:3,lieutenantPerSide:1,garrisonPerSide:1,fortressPerSide:1,bossPerSide:1},
 {id:'B',levels:[2,6,10],start:'SO',normalPerSide:1,optionalPerSide:3,lieutenantPerSide:1,garrisonPerSide:1,fortressPerSide:1,bossPerSide:1},
 {id:'C',levels:[3,7,11],start:'SE',normalPerSide:1,optionalPerSide:3,lieutenantPerSide:1,garrisonPerSide:1,fortressPerSide:1,bossPerSide:1},
 {id:'D',levels:[4,8,12],start:'NO',normalPerSide:1,optionalPerSide:3,lieutenantPerSide:1,garrisonPerSide:1,fortressPerSide:1,bossPerSide:1}
]);
function iqMapLayout(day){return IQ_MAP_LAYOUTS[day%4];}
// Capacités indicatives transmises par le joueur ; elles servent uniquement à pondérer
// les types de rencontres de coût équivalent. Aucune progression de guilde ni limite de combats.
const IQ_TYPICAL_NODE_POINTS=400;
function iqNodeOptions(day,demand=0,pointsWin=10){
 const m=iqMapLayout(day),finite=[
 {type:'normal',node:'normal',count:m.normalPerSide},
 {type:'optional',node:'normal',count:m.optionalPerSide},
 {type:'lieutenant',node:'lieutenant',count:m.lieutenantPerSide},
 {type:'boss',node:'boss',count:m.bossPerSide}
 ].filter(v=>v.count>0).map(v=>({...v,weight:v.count*IQ_TYPICAL_NODE_POINTS,g:2}));
 const finitePoints=finite.reduce((n,v)=>n+v.weight,0);
 return [...finite,{type:'unlimited',node:'unlimited',count:1,weight:Math.max(IQ_TYPICAL_NODE_POINTS,demand*pointsWin-finitePoints),g:2}];
}
function iqUnitCost(ix){let art=ART.find(a=>a.ix===ix);if(!art)return 1000;let lot=art.lots.at(-1);return (lot[1]+lot[2])/lot[0];}
function iqEncounterOptions(t,p,ix,demand=0){
 return iqNodeOptions(iqDifficulty(t),demand,p.pointsWin||10).map(o=>{let m=military(t,p,ix,o.node,o.g);return {...o,...m,category:o.type+'_'+m.side,rank:iqExpectedCost(m,iqUnitCost(ix))};});
}
function iqChooseEncounter(options,counts={}){
 let best=null,ratio=o=>((counts[o.category]||0)+1)/o.weight;
 for(let o of options){if(!best||o.rank<best.rank-1e-8||Math.abs(o.rank-best.rank)<=1e-8&&(ratio(o)<ratio(best)-1e-12||Math.abs(ratio(o)-ratio(best))<=1e-12&&o.win>best.win))best=o;}
 return best;
}
function iqBestEncounter(t,p,ix,demand=0,counts={}){return iqChooseEncounter(iqEncounterOptions(t,p,ix,demand),counts);}
const IQ_GARRISON_BONUS=50,IQ_FORTRESSES_CLEARED=true;
const IQ_BOSS_WAVES=[[[1,1,1,3,3,3,2,2],[4,4,4,4,0,0,0]],[[1,1,4,4,3,3,3,3],[4,0,0,0,0,0,0]]];
const IQ_FORMATIONS=[[0,1,4,2,3,4,2,0],[1,1,2,1,3,4,0,3],[4,4,0,2,3,4,2,3]];
const IQ_SCENARIOS=new Map(),IQ_MIL_CACHE=new Map();
function iqScenarios(day,node){
 const key=day+'|'+node;if(IQ_SCENARIOS.has(key))return IQ_SCENARIOS.get(key);
 let level=day+1,out=[];
 if(level===11&&node==='boss')out=IQ_BOSS_WAVES.map(waves=>waves.map(w=>w.map(c=>IQ_MEDIEVAL[2][c])));
 else{let advanced=!['normal','unlimited'].includes(node),count=level===1?4:level===2?5:level<=4?6:level<=6?7:8,waveCount=node==='boss'&&level>=8?2:1;
 count=Math.min(8,count+(advanced?1:0)+(node==='boss'?1:0));
 for(let k=0;k<3;k++){let waves=[];for(let w=0;w<waveCount;w++){let n=w?Math.min(8,count-1):count;if(level===1&&!advanced)n=4+(k%2);let units=[];for(let i=0;i<n;i++){let tier=level<6?0:level<9?(level===6&&i%2===0?0:1):level<11?(i%2===0?1:2):2;units.push(IQ_MEDIEVAL[tier][IQ_FORMATIONS[(k+w)%3][i]]);}waves.push(units);}out.push(waves);}}
 IQ_SCENARIOS.set(key,out);return out;
}
function iqDamageBounds(attack,defense,hp=10){let effective=Math.max(.001,attack*(.5+Math.max(1,Math.min(10,hp))/20)),ratio=Math.max(0,defense)/effective;return [Math.max(1,Math.round(10*Math.pow(.38,ratio))),Math.max(1,Math.round(10*Math.pow(.62,ratio)))];}
function iqUnitPower(u,v,mul,defMul){let bonus=IQ_COUNTER[u.c]===v.c?u.bonus:0;return {attack:u.a*mul+bonus+u.hill*.20,defense:u.d*defMul+bonus};}
const IQ_COMBAT_TRIALS=12;
// Tactical approximation on axial hex coordinates, not the proprietary game engine.
// Deployment distances and terrain costs are varied deterministically across trials.
// Both sides follow the same rules. No damage is possible outside attack range.
function iqScenarioOutcome(u,waves,a,d,enemy){
 const dirs=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
 const distance=(x,y,X,Y)=>Math.max(Math.abs(x-X),Math.abs(y-Y),Math.abs(x+y-X-Y));
 const compiled=waves.map(wave=>wave.map(v=>{
  const own=iqUnitPower(u,v,a,d),opp=iqUnitPower(v,u,enemy,enemy);
  const hits=[],backs=[],hitsFar=[],backsFar=[];
  for(let hp=1;hp<=10;hp++){
   hits.push(iqDamageBounds(own.attack,opp.defense,hp));backs.push(iqDamageBounds(opp.attack,own.defense,hp));
   // Classical Cannon Dug-In is a provisional assumption for quantum cannons.
   hitsFar.push(iqDamageBounds(own.attack,opp.defense+(v.t===2&&v.c===3?14:0),hp));
   backsFar.push(iqDamageBounds(opp.attack,own.defense+(u.t===2&&u.c===3?14:0),hp));
  }
  return {v,hits,backs,hitsFar,backsFar};
 }));
 let wins=0,totalLoss=0,winLoss=0,wounded=0;
 for(let trial=0;trial<IQ_COMBAT_TRIALS;trial++){
  const random=rng(52931+trial*971),hp=Array(8).fill(10),gap=[10,12,14][trial%3],terrain=[2,2,3,3][Math.floor(trial/3)%4];
  let won=true;
  const damage=b=>b[0]+Math.floor(random()*(b[1]-b[0]+1));
  for(let wave of compiled){
   const own=hp.map((h,i)=>({hp:h,i,own:true,u,x:i%2,y:Math.floor(i/2),ret:false})),opp=wave.map((w,i)=>({hp:10,i,own:false,u:w.v,x:gap-(i%2),y:Math.floor(i/2),ret:false}));
   const all=[...own,...opp],alive=arr=>arr.some(z=>z.hp>0);
   // Medieval initiative approximated by movement; equal speed favors attacker.
   const order=[...all].sort((x,y)=>y.u.m-x.u.m||Number(y.own)-Number(x.own)||x.i-y.i);
   function strike(att,def,dist){
    const row=wave[att.own?def.i:att.i],far=dist>2;
    const table=att.own?(far?row.hitsFar:row.hits):(far?row.backsFar:row.backs);
    def.hp=Math.max(0,def.hp-damage(table[att.hp-1]));
   }
   for(let round=0;round<40&&alive(own)&&alive(opp);round++){
    for(let z of all)z.ret=false;
    for(let z of order){
     if(z.hp<=0)continue;
     const foes=z.own?opp:own;let target=null,dist=Infinity;
     // Choose the closest living enemy, then prefer wounded targets in reach.
     for(let f of foes){if(f.hp<=0)continue;let d0=distance(z.x,z.y,f.x,f.y);if(d0<dist||(d0===dist&&f.hp<target.hp)){target=f;dist=d0;}}
     if(!target)break;
     const move=Math.floor(z.u.m/terrain);
     if(dist>z.u.r){
      for(let j=0;j<move&&dist>z.u.r;j++){
       let step=null,best=dist;
       for(let [dx,dy] of dirs){let X=z.x+dx,Y=z.y+dy;if(X< -2||X>gap+2||Y< -3||Y>7)continue;let d0=distance(X,Y,target.x,target.y);
        if(d0>=best||all.some(f=>f!==z&&f.hp>0&&f.x===X&&f.y===Y))continue;step=[X,Y];best=d0;
       }
       if(!step)break;z.x=step[0];z.y=step[1];dist=best;
      }
     }
     let chosen=null,chosenDist=0;
     for(let f of foes){if(f.hp<=0)continue;let d0=distance(z.x,z.y,f.x,f.y);if(d0>z.u.r)continue;
      if(!chosen||f.hp<chosen.hp||f.hp===chosen.hp&&d0<chosenDist){chosen=f;chosenDist=d0;}
     }
     if(!chosen)continue;
     strike(z,chosen,chosenDist);
     // A surviving melee/fast unit can retaliate once per round against melee.
     if(chosen.hp>0&&z.u.r===1&&chosen.u.r===1&&chosenDist===1&&!chosen.ret){chosen.ret=true;strike(chosen,z,1);}
    }
   }
   own.forEach((z,i)=>hp[i]=z.hp);
   if(alive(opp)||!alive(own)){won=false;break;}
  }
  const lost=won?hp.filter(x=>x===0).length:8;totalLoss+=lost;
  if(won){wins++;winLoss+=lost;wounded+=hp.filter(x=>x>0&&x<10).length;}
 }
 return {win:wins/IQ_COMBAT_TRIALS,loss:totalLoss/IQ_COMBAT_TRIALS,winLoss:wins?winLoss/wins:8,wounded:wins?wounded/wins:0};
}
function iqPreferredSide(p,g=0){let b=IQ_GARRISON_BONUS*Math.max(0,Math.min(2,g));let red={side:'red',attack:(Number(p.atkAttack)||0)+(p.iqDecorRed||0)+b,defense:(Number(p.defAttack)||0)+(p.iqDecorRed||0)+b},blue={side:'blue',attack:(Number(p.atkDefense)||0)+(p.iqDecorBlue||0)+b,defense:(Number(p.defDefense)||0)+(p.iqDecorBlue||0)+b};let power=x=>(1+x.attack/100)*(1+x.defense/100);return power(blue)>power(red)?blue:red;}
function iqEarlyNoLoss(){return false;}
function military(t,p,ix,node='normal',g=node==='boss'?2:0){
 let day=iqDifficulty(t),side=iqPreferredSide(p,g),mode=Number(p.manualVictory)||0,key=[day,node,ix,side.attack,side.defense,side.side,mode,p.expRatio||0].join('|'),old=IQ_MIL_CACHE.get(key);if(old)return old;if(p.expRatio){let threshold=day>=9?3:2,enemy=1+enemyBonus(t,node)/100;if(Math.min(1+side.attack/100,1+side.defense/100)/enemy>threshold)return {win:1,loss:0,winLoss:0,modelWin:1,wounded:0,side:side.side};}if(mode===2)return {win:1,loss:0,winLoss:0,modelWin:1,wounded:0,side:side.side};
 let outcomes=iqScenarios(day,node).map(w=>iqScenarioOutcome(UNIT_STATS[ix],w,1+side.attack/100,1+side.defense/100,1+enemyBonus(t,node)/100));
 let win=outcomes.reduce((s,x)=>s+x.win,0)/outcomes.length,loss=outcomes.reduce((s,x)=>s+x.loss,0)/outcomes.length,winLoss=win?outcomes.reduce((s,x)=>s+x.win*x.winLoss,0)/(outcomes.length*win):8,wounded=win?outcomes.reduce((s,x)=>s+x.win*x.wounded,0)/(outcomes.length*win):0;
 let out=mode===1?{win:1,loss:win?winLoss:7,winLoss:win?winLoss:7,modelWin:win,wounded,side:side.side}:{win,loss,winLoss,modelWin:win,wounded,side:side.side};if(IQ_MIL_CACHE.size>=100000)IQ_MIL_CACHE.clear();IQ_MIL_CACHE.set(key,out);return out;
}
function iqNodeLabel(k){let [type,side]=String(k).split('_');return ({normal:'normal',optional:'facultatif',lieutenant:'lieutenant',boss:'boss',unlimited:'infini',garrison:'garnison',fortress:'forteresse'}[type]||type)+' '+({red:'rouge',blue:'bleu'}[side]||'');}
function iqManualAdvice(t,p,demand=0){return ART.map((a,i)=>{const m=iqBestEncounter(t,{...p,manualVictory:0},a.ix,demand);return {...m,tier:i+1,name:a.name,build:buildHours(a.id,p),id:a.id};}).sort((a,b)=>b.win-a.win||a.rank-b.rank||a.tier-b.tier);}
function iqExpectedCost(m,unitCost){return m.win>0?(unitCost*(m.loss+.05)+100)/m.win:1e12;}
function buildHours(id,p){return id===30?5/3600:id===31?1:id===32?p.canonBuildHours:[0,5/3600,1,10][B[id].tier];}
function tierOrder(t,p,pol){let available=[0,1,2],cost=i=>{let a=ART[i],l=a.lots.at(-1),m=iqBestEncounter(t,p,a.ix),duration=buildHours(a.id,p),costUnit=(l[1]+l[2])/l[0];return (iqExpectedCost(m,costUnit)+duration*120)*(i===2?(pol.canonBias??1):i===1?.99:1)};return available.sort((a,b)=>cost(a)-cost(b)||a-b)}

const FAMILY=['Équilibre','Rush alliages','Rush T3','Rush extensions','Multiplicateurs','Euphorie','Production marchandises','Production pièces'];
function policy(i,parent=null){let r=rng(i+73),f=i%8;let z={i,f,c:.7+r()*1.1,s:.8+r()*1.8,a:.7+r()*2.2,space:.3+r()*1.2,cost:.45+r()*.9,noise:r()*.16,expand:.4+r()*1.1,limit:10+Math.floor(r()*12),shards:i%4,look:5+r()*21,initial:r(),target:1+r()*1.05,qBias:.4+r()*5.6,group:12+Math.floor(r()*18),startR:1+Math.floor(r()*3),canonBias:.35+r()*1.8};if(f===1)z.a*=2.5;if(f===2){z.a*=1.6;z.look=26;z.cost*=.7}if(f===3){z.expand*=2;z.startR=1}if(f===4)z.look=26;if(f===5)z.target=2;if(f===6)z.s*=1.9;if(f===7)z.c*=1.9;if(parent){z={...parent,i};for(let k of ['c','s','a','space','cost','expand','look','target','qBias'])z[k]=Math.max(.05,parent[k]*(.72+r()*.56));z.target=Math.min(2.1,z.target);z.qBias=Math.min(12,z.qBias);z.look=Math.min(26,z.look);z.group=Math.max(8,Math.min(45,parent.group+Math.floor(r()*9)-4));z.startR=Math.max(1,Math.min(4,parent.startR+Math.floor(r()*3)-1));z.shards=i%4;z.limit=Math.max(8,Math.min(26,parent.limit+Math.floor(r()*7)-3));}return z}
const PHASES=['J1–J3 — Développement','J4–J6 — Expansion','J7–J9 — Production intensive','J10–J11 — Exploitation'];
const modeName=m=>({fixed:'IQ poids fixes',dynamic:'IQ poids évolutifs',evolve:'V10 adaptative IQ'}[m]||m);
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function phaseIndex(t,p=def,pol={}){if(p.mode==='evolve'&&pol.cuts)return pol.cuts.filter(c=>t>=c*p.hours).length;return Math.min(3,Math.max(0,Math.floor(t/72)))}
function phaseWeights(p,k,pol={}){return p.mode==='fixed'?[1,1,1]:(p.mode==='evolve'&&pol.pw?pol.pw:p.phaseWeights||def.phaseWeights)[phaseIndex(k*p.interval,p,pol)]}
function evolutionary(i,p,parent=null,other=null){let r=rng(128903+i*17),z=policy(i,parent),base=p.phaseWeights||def.phaseWeights;let seed={pw:base.map(w=>[...w]),cuts:[72,144,216].map(x=>clamp(x/p.hours,.08,.94)),expandEnd:1,buildEnd:1};
 if(i===0&&!parent)return {...z,...seed};
 let choose=(key)=>other&&other[key]!=null&&r()<.32?other[key]:parent&&parent[key]!=null?parent[key]:seed[key];
 let old=choose('pw'),cuts=[...choose('cuts')];let pw=old.map((w,j)=>w.map((x,k)=>{if(!parent&&i%4===0)return +(r()*4).toFixed(2);if(r()<.24)return +(r()*4).toFixed(2);return +clamp(x*Math.exp((r()-.5)*1.25),0,8).toFixed(2)}));pw=pw.map(w=>w.every(x=>x===0)?[1,1,0]:w);cuts=cuts.map(x=>clamp(x+(r()-.5)*.24,.08,.94)).sort((a,b)=>a-b);for(let j=1;j<3;j++)cuts[j]=Math.max(cuts[j],cuts[j-1]+.06);if(cuts[2]>.96){let d=cuts[2]-.96;cuts=cuts.map(x=>x-d)};
 let expandEnd=clamp(choose('expandEnd')+(r()-.55)*.32,.2,1),buildEnd=clamp(choose('buildEnd')+(r()-.55)*.22,.4,1);if(i%9===0){expandEnd=.4+r()*.6;buildEnd=.7+r()*.3}return {...z,pw,cuts,expandEnd,buildEnd,seed:parent&&r()<.65?(parent.seed??parent.i):i,anchorHall:p.mobileHall&&(parent&&r()<.85?!!parent.anchorHall:r()<.25)};}
function nextPolicy(i,p,pool){if(p.mode!=='evolve')return policy(i,i>=32&&i%3!==0?pool[i%Math.min(pool.length,8)].pol:null);let r=rng(92187+i*71),parent=i>=16&&i%5!==0&&pool.length?pool[Math.floor(r()*Math.min(10,pool.length))].pol:null,other=parent&&i%3===0?pool[Math.floor(r()*Math.min(15,pool.length))].pol:null;return evolutionary(i,p,parent,other)}
// V11 : valeur des AQ différée, recherche du calendrier par simulation intégrale.
function growthFactor(t,pol){if(!pol.growth)return 1;let g=pol.growth,z=clamp((t-g.until)/Math.max(1,g.ramp),0,1);return g.early+(g.late-g.early)*z;}
function growthPolicy(i,p,pool,base){let r=rng(73119+i*137),parent=i>=12&&i%3!==0&&pool.length?pool[Math.floor(r()*Math.min(8,pool.length))].pol:null;let z=parent?evolutionary(i,p,parent,base):{...base};let old=parent?.growth;let g=old?{until:clamp(old.until+(r()-.5)*48,12,120),ramp:clamp(old.ramp+(r()-.5)*36,12,96),early:clamp(old.early*Math.exp((r()-.5)*1.5),0.015,.75),late:clamp(old.late*Math.exp((r()-.5)*.8),.75,4),target:r()<.25?[.81,1.21,1.41,2][Math.floor(r()*4)]:old.target}:{until:[24,48,72,96][i%4],ramp:[24,48,72][Math.floor(i/4)%3],early:[.04,.15,.35][Math.floor(i/12)%3],late:[1,1.6,2.4][Math.floor(i/4)%3],target:[.81,1.21,1.41,2][Math.floor(i/4)%4]};return {...z,growth:g};}
// Provisional equal weights in normalized units; no decoration costs assumed.
function endScore(st,p){return Math.exp((Math.log1p(Math.max(0,st[0])/1000000)+Math.log1p(Math.max(0,st[1])/1000000)+Math.log1p(Math.max(0,st[2])/1000))/3)}
function objectiveScore(points,stock,p,remaining=null){let e=endScore(stock,p);if(remaining===null||!p.shardBudget)return points+0.49*(e/(1+e));return points+.49*(Math.max(0,remaining)+.5*e/(1+e))/Math.max(1,p.shardBudget+1);}
function betterOutcome(a,b,p){if(a.quantum.points!==b.quantum.points)return a.quantum.points>b.quantum.points;let d=(a.shardSpend?.remaining??0)-(b.shardSpend?.remaining??0);if(d!==0)return d>0;return endScore(a.stock,p)>endScore(b.stock,p)+1e-10;}


function harvestYield(b,s){return [Math.floor(b.pc*s.multC+1e-7),Math.floor(b.ps*s.multS+1e-7),Math.round(b.pa*s.f)]}


function iqSessionTradeGroups(r,start=0){
 const groups=[];let session=null;
 for(const [i,h] of r.history.entries()){
  if(h.main||!session){session={t:h.t,events:[]};groups.push(session);}
  if(h.t<start-1e-7)continue;
  const raw=h.rawTrace||[],tx=h.transactions||raw.map(e=>({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k}));
  const used=new Set();
  for(const [j,e] of tx.entries()){
   if(!B[e.id]||!['buy','sell'].includes(e.verb))continue;
   const ri=raw.findIndex((x,k)=>!used.has(k)&&x.verb===e.verb&&x.o.id===e.id&&x.o.uid===e.uid);if(ri>=0)used.add(ri);
   const v=ri>=0?raw[ri]:null;
   session.events.push({i,t:h.t,j,index:v?.index??j,k:v?.k??e.k,verb:e.verb,id:e.id,uid:e.uid,reserve:v?.o.reserve,raw:v});
  }
 }
 return groups.flatMap(g=>{
  const out=[];
  for(const id of new Set(g.events.map(e=>e.id))){
   const es=g.events.filter(e=>e.id===id),sales=es.filter(e=>e.verb==='sell'),buys=es.filter(e=>e.verb==='buy');
   if(!sales.length||!buys.length)continue;
   const used=new Set(),pairs=[],earlier=(a,b)=>a.i<b.i||a.i===b.i&&a.j<b.j;
   function link(buy,sale,mode){used.add(buy);used.add(sale);pairs.push({buy,sale,mode,from:Math.min(buy.t,sale.t),to:Math.max(buy.t,sale.t)});}
   // A real temporary building is matched by its own identity first.
   for(const b of buys){const a=sales.find(a=>!used.has(a)&&a.uid===b.uid&&earlier(b,a));if(a)link(b,a,'temporary');}
   // A replacement may occur in either order, but both operations must belong to this session.
   for(const a of sales){if(used.has(a))continue;const b=buys.find(b=>!used.has(b)&&b.uid!==a.uid&&earlier(a,b));if(b)link(b,a,'retain');}
   for(const b of buys){if(used.has(b))continue;const a=sales.find(a=>!used.has(a)&&a.uid!==b.uid&&earlier(b,a));if(a)link(b,a,'retain');}
   if(pairs.length)out.push({session:g.t,id,sales,buys,pairs,count:pairs.length,from:Math.min(...pairs.map(x=>x.from)),to:Math.max(...pairs.map(x=>x.to))});
  }return out;
 });
}

function iqProtectedSale(p,o,k){const t=k*p.interval;return (p._conserveRules||[]).some(z=>z.verb==='sell'&&z.uid===o.uid&&z.id===o.id&&t>=z.from-1e-7&&t<=z.to+.02);}
function iqProtectedBuy(p,o,k){const t=k*p.interval;return (p._conserveRules||[]).some(z=>z.verb==='buy'&&z.uid===o.uid&&z.id===o.id&&t>=z.from-1e-7&&t<=z.to+.02);}

function iqSessionTradeTrials(r,start){
 const out=[],seen=new Set(),lastManual=Math.max(start,...(r.branch||[]).map(e=>e.t));
 function add(g,from,rules,harvest){
  if(from<lastManual-1e-7)return;const key=JSON.stringify([from,g.session,g.id,rules,harvest]);if(seen.has(key))return;seen.add(key);out.push({from,group:g,rules,harvest});
 }
 for(const g of iqSessionTradeGroups(r,start)){
  const opts=[];
  for(const q of g.pairs){
   const b=q.buy,a=q.sale;
   // Unknown or reserved workshop transactions are not blindly suppressed; the replay must certify them.
   const br={verb:'buy',id:g.id,uid:b.uid,from:b.t,to:b.t};
   if(q.mode==='temporary'){if(!b.reserve)opts.push({from:q.from,rules:[br]});continue;}
   const sr={verb:'sell',id:g.id,uid:a.uid,from:a.t,to:Math.max(a.t,b.t)};
   if(!a.reserve)opts.push({from:q.from,rules:[sr]});
   if(!b.reserve)opts.push({from:q.from,rules:[br]});
   if(!a.reserve&&!b.reserve)opts.push({from:q.from,rules:[sr,br]});
  }
  const combined=opts.flatMap(x=>x.rules).filter((x,i,a)=>a.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))===i);
  if(combined.length)add(g,g.from,combined);
  for(const q of opts)add(g,q.from,q.rules);
  for(const q of g.pairs){if(q.sale.i===q.buy.i){const h=r.history[q.sale.i],at=h.rawOps?.findIndex(x=>x.startsWith('Satisfaction juste avant la récolte générale'));if(at>=0&&q.sale.index<at&&q.buy.index<at)add(g,q.from,[],[q.from]);}}
 }
 return out;
}

function iqStrictHarvestTrade(p,r,t,id,start=0){
 const eps=1e-7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),add=(a,b)=>a.map((v,j)=>v+b[j]),neg=a=>a.map(v=>-v),zero=()=>[0,0,0],near=(a,b)=>a===b||Math.abs(a-b)<eps;
 const ix=r.history.findIndex(h=>h.t===t),h0=r.history[ix],D=B[id];if(ix<0||t<start-eps||!D||D.tier!==1||!['H','P'].includes(D.type)||D.qa||D.cap||D.red||D.blue||(r.branch||[]).some(e=>e.t>t+eps))throw Error('Passage non admissible');
 const general=h0.rawOps.findIndex(o=>o.startsWith('Satisfaction juste avant la récolte générale'));
 const sales=h0.rawTrace.filter(e=>e.verb==='sell'&&e.o.id===id&&!e.o.reserve&&e.index<general&&h0.rawOps[e.index-1]?.startsWith('Récolter 1 × '+D.name+' (')&&h0.beforePlan.layout.some(o=>o.uid===e.o.uid));
 const buys=h0.rawTrace.filter(e=>e.verb==='buy'&&e.o.id===id&&!e.o.reserve&&e.index<general&&h0.layout.some(o=>o.uid===e.o.uid));
 if(!sales.length||!buys.length||general<0||sales.at(-1).index>=buys[0].index)throw Error('Pas de paire de récolte admissible');
 const pairs=sales.slice(0,Math.min(sales.length,buys.length)).map((a,i)=>({a,b:buys[i]})),newIds=new Set(pairs.map(z=>z.b.o.uid));
 const refund=D.cost.map((x,j)=>j===2&&!p.refundAlloy?0:Math.floor(x*.25)),tradeGain=D.cost.map((x,j)=>(x-refund[j])*pairs.length);
 function mapO(o){const z=pairs.find(z=>z.b.o.uid===o.uid);if(!z)return o;const a=z.a.o,b=z.b.o;return {...o,uid:a.uid,active:a.active,readyAt:a.readyAt,next:near(o.next,b.next)?a.next:o.next,checked:a.checked};}
 function mapList(ls,gap=false){let out=ls.map(mapO);if(gap)for(const z of pairs)if(!out.some(o=>o.uid===z.a.o.uid))out.push({...z.a.o});if(ls.hall)out.hall=ls.hall;return out;}
 function pp(h){return {...iqTileProfile(h,p),hc:p.hc+(p.bonusCFlat||0),hs:p.hs+(p.bonusSFlat||0),bonusMode:'add',_alloyRound:p.alloyRoundFrom!=null&&h.t>=p.alloyRoundFrom-eps};}
 const statKeys=['qa','cap','red','blue'],ready=(ls,k)=>ls.filter(o=>o.active<=k+eps&&o.next<=k+eps&&(B[o.id].pc||B[o.id].ps||B[o.id].pa)).map(o=>[mapO(o).uid,o.id]).sort((a,b)=>a[0]-b[0]);
 const counts=ls=>ls.reduce((a,o)=>(a[o.id]++,a),Array(B.length).fill(0));
 const subset=(ls,ref)=>{let a=counts(ls),b=counts(ref);return a.every((x,j)=>x<=b[j]);};
 function fmtStock(x){return 'Stock après récolte : '+x.map(v=>Math.round(v).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}
 let productionDelta=zero(),delta=zero(),history=r.history.slice(0,ix),checks=0,tradeDelta=zero(),metaDelta=null;
 for(let i=ix;i<r.history.length;i++){
  const h=r.history[i],first=i===ix,prof=pp(h),incoming=delta.slice(),rawOps=[],trace=[],tx=[],eventBy=new Map(h.rawTrace.map(e=>[e.index,e])),newChecks=[];
  if(h.rawTrace.length!==h.transactions.length||h.rawTrace.some((e,j)=>e.o.uid!==h.transactions[j].uid||e.verb!==h.transactions[j].verb||e.o.id!==h.transactions[j].id))throw Error('Journal non aligné à H+'+h.t);
  if(h.rawOps.some(o=>/(accélér|terminer la (construction|production))/i.test(o)&&o.includes(D.name))&&(first||h.beforePlan.layout.some(o=>newIds.has(o.uid))||h.layout.some(o=>newIds.has(o.uid))))throw Error('Accélération liée au type');
  let staged=new Map(),afterHarvest=h.afterHarvest?add(h.afterHarvest,delta):null,harvestChange=zero(),lastCp=-1;
  if(first){
   const stagedSales=h.rawTrace.filter(e=>e.verb==='sell'&&e.index<general&&h.rawOps[e.index-1]?.startsWith('Récolter 1 × '));
   if(stagedSales.length===0||h.harvestChecks.length<=stagedSales.length||h.rawOps.slice(0,general).filter(o=>o.startsWith('Satisfaction avant récolte de ')).length!==stagedSales.length)throw Error('Récolte non journalisée');
   for(let j=0;j<stagedSales.length;j++){
    const e=stagedSales[j],cp=h.harvestChecks[j],old=cp.list.find(o=>o.uid===e.o.uid);if(!old||old.next>cp.k+eps||old.active>cp.k+eps)throw Error('Récolte progressive non certifiée');
    const before=stat(cp.list,prof,cp.k,true),ls=mapList(cp.list,true),after=stat(ls,prof,cp.k,true),a=harvestYield(B[e.o.id],before),b=harvestYield(B[e.o.id],after),d=add(b,neg(a));
    if(statKeys.some(k=>!near(before[k],after[k]))||after.free<0)throw Error('Bonus AQ/militaire changé');
    if(!h.rawOps[e.index-2]?.startsWith('Satisfaction avant récolte de '))throw Error('Instruction de récolte inattendue');
    staged.set(e.index-2,{line:'Satisfaction avant récolte de '+B[e.o.id].name+' : '+(100*after.ratio).toFixed(1)+' %'});
    staged.set(e.index-1,{line:'Récolter 1 × '+B[e.o.id].name+' (+'+b.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+') ',d});
    harvestChange=add(harvestChange,d);newChecks.push({...cp,list:ls});checks++;
   }
   lastCp=stagedSales.length-1;productionDelta=add(productionDelta,harvestChange);
  }
  for(let j=lastCp+1;j<h.harvestChecks.length;j++){
   const cp=h.harvestChecks[j],ls=mapList(cp.list),a=stat(cp.list,prof,cp.k,true),b=stat(ls,prof,cp.k,true);
   if(statKeys.some(k=>!near(a[k],b[k]))||!eq(ready(cp.list,cp.k),ready(ls,cp.k))||ls.some(o=>o.active<=cp.k+eps&&o.next<=cp.k+eps&&!eq(harvestYield(B[o.id],a),harvestYield(B[o.id],b))))throw Error('Récolte future modifiée à H+'+h.t);
   newChecks.push({...cp,list:ls});checks++;
  }
  function validate(ls,cash,res,k,ext,ref){if(new Set(ls.map(o=>o.uid)).size!==ls.length)throw Error('Identité dupliquée H+'+h.t);if(cash.some((x,j)=>!Number.isFinite(x)||x<(res?.[j]||0)-eps))throw Error('Stock impossible H+'+h.t);if(stat(ls,prof,k,true).free<0&&stat(ls,prof,k,true).free<stat(ref,prof,k,true).free)throw Error('Population impossible H+'+h.t);if(!subset(ls,ref)&&!(ext===h.beforePlan.ext&&subset(ls,h.beforePlan.layout))&&!pack(ls,ext,{...prof,hallX:h.hall[0],hallY:h.hall[1],_deepPack:true},true))throw Error('Placement impossible H+'+h.t);}
  for(let j=0;j<h.rawOps.length;j++){
   const e=eventBy.get(j),stagedLine=staged.get(j);let line=stagedLine?.line??h.rawOps[j];if(stagedLine?.d)delta=add(delta,stagedLine.d);
   if(e){
    const remove=first&&pairs.some(z=>z.a.index===j||z.b.index===j),gap=first&&j<=buys.at(-1).index&&j>=sales[0].index,before=mapList(e.before,gap),cash=add(e.stock,delta);
    if(remove){validate(before,cash,e.reserved,e.k,e.ext,e.before);const d=e.verb==='sell'?neg(refund):D.cost;delta=add(delta,d);tradeDelta=add(tradeDelta,d);continue;}
    const o=mapO(e.o),n={...e,index:rawOps.length,o,before,stock:cash};
    if(first||e.before.some(o=>newIds.has(o.uid))||newIds.has(e.o.uid)){
     validate(before,cash,e.reserved,e.k,e.ext,e.before);const d=B[o.id],exists=before.some(x=>x.uid===o.uid);if((e.verb==='buy'&&exists)||(e.verb==='sell'&&!exists))throw Error('Identité de transaction modifiée');
     const next=e.verb==='buy'?[...before,o]:before.filter(x=>x.uid!==o.uid),ref=e.verb==='buy'?[...e.before,e.o]:e.before.filter(x=>x.uid!==e.o.uid),cost=d.cost.map((x,z)=>z===2&&!p.refundAlloy?0:Math.floor(x*.25)),res=o.reserve?e.reserved.map((x,z)=>x+(e.verb==='buy'?1:-1)*o.reserve[z]):e.reserved;
     validate(next,add(cash,e.verb==='buy'?neg(d.cost):cost),res,e.k,e.ext,ref);
    }
    trace.push(n);const ot=h.transactions[h.rawTrace.indexOf(e)];tx.push(newIds.has(ot.uid)?{...ot,uid:o.uid,readyAt:o.readyAt}:ot);
   }
   if(line.startsWith('Stock après récolte : ')&&h.afterHarvest){afterHarvest=add(h.afterHarvest,delta);line=fmtStock(afterHarvest);}rawOps.push(line);
  }
  const layout=mapList(h.layout),beforePlan={...h.beforePlan,layout:mapList(h.beforePlan.layout)},stock=add(h.stock,delta),active=stat(layout,prof,h.clock,true),st=stat(layout,prof);
  if(!hallGeometryValid({...h,layout},p)||!hallGeometryValid(beforePlan,p)||active.free<0||statKeys.some(k=>!near(active[k],h.active[k]))||!eq(layout.map(o=>o.id).sort(),h.layout.map(o=>o.id).sort()))throw Error('Colonie finale différente H+'+h.t);
  const hm=first?{...h.harvestMeta,delta:add(h.harvestMeta.delta,harvestChange),net:add(h.harvestMeta.net,add(harvestChange,tradeGain)),sales:h.harvestMeta.sales-pairs.length,builds:h.harvestMeta.builds-pairs.length}:h.harvestMeta;
  if(first)metaDelta={delta:harvestChange,net:add(harvestChange,tradeGain),sales:-pairs.length,builds:-pairs.length};
  const shiftMeta=m=>({...m,delta:add(m.delta,metaDelta.delta),net:add(m.net,metaDelta.net),sales:m.sales+metaDelta.sales,builds:m.builds+metaDelta.builds});
  const resumeState=h.resumeState?{...h.resumeState,gross:add(h.resumeState.gross,productionDelta),harvestTotals:shiftMeta(h.resumeState.harvestTotals)}:h.resumeState;
  history.push({...h,rawOps,rawTrace:trace,transactions:tx,ops:arrangeGuideOps(rawOps,trace,prof),harvestChecks:newChecks,layout,beforePlan,stock,arrival:first?h.arrival:{...h.arrival,stock:add(h.arrival.stock,incoming)},afterHarvest,active,st,harvestMeta:hm,gain:first?add(h.gain,harvestChange):h.gain,resumeState});
 }
 if(!eq(tradeDelta,tradeGain)||delta.some(v=>v<0)||!delta.some(v=>v>0))throw Error('Économie nette non certifiée');
 const stock=add(r.stock,delta),last=history.at(-1),v={...r,history,stock,layout:last.layout,st:last.st,gross:add(r.gross,productionDelta),harvestTotals:{...r.harvestTotals,delta:add(r.harvestTotals.delta,metaDelta.delta),net:add(r.harvestTotals.net,metaDelta.net),sales:r.harvestTotals.sales+metaDelta.sales,builds:r.harvestTotals.builds+metaDelta.builds},score:objectiveScore(r.quantum.points,stock,p,r.shardSpend?.remaining??null),econScore:endScore(stock,p),searchTrace:(r.searchTrace||[]).map(x=>{const h=history.find(y=>near(x.t,y.t));return h&&x.t>=t-eps?{...x,stock:h.stock}:x;})};
 if(!lockedSessionAccept(p,r,v,start)||!v.history.every((h,i)=>h.t<(v.historyLockFrom??0)-eps||iqCityBoundary(v,i))||v.history.reduce((n,h)=>n+h.transactions.length,0)!==r.history.reduce((n,h)=>n+h.transactions.length,0)-2*pairs.length)throw Error('Validation globale refusée');
 iqValidateSavedResult(p,iqImportSavedResult(iqExportSavedResult(v)),{base:v.basePol,branch:v.branch,step:t});
 return {candidate:v,t,id,saving:delta,productionDelta,quantity:pairs.length,checks};
}

function iqStrictQuietPair(p,r,pair,start=0){
 const eps=1e-7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),near=(a,b)=>a===b||Math.abs(a-b)<eps,add=(a,b)=>a.map((v,j)=>v+b[j]),neg=a=>a.map(v=>-v);
 const a=pair.sale,b=pair.buy,old=a.raw?.o,fresh=b.raw?.o,D=B[a.id],temp=pair.mode==='temporary';
 const ix=Math.min(a.i,b.i),end=Math.max(a.i,b.i),t=r.history[ix].t,cmp=(i,j,e)=>i-e.i||j-e.index,saleFirst=cmp(a.i,a.index,b)<0;
 if(!old||!fresh||!D||old.reserve||fresh.reserve||t<start-eps||(r.branch||[]).some(e=>e.t>t+eps))throw Error('Paire non certifiée');
 // Exact replay is conservative for workshops, combat bonuses and AQ generators; those are evaluated by the complete simulator.
 if(!['H','P'].includes(D.type)||D.qa||D.cap||D.red||D.blue)throw Error('Effet militaire, AQ ou atelier à simuler');
 if(!temp&&(old.active>a.k+eps||D.tier>1&&!old.checked))throw Error('Ancien bâtiment en chantier');
 const refund=D.cost.map((x,j)=>j===2&&!p.refundAlloy?0:Math.floor(x*.25)),saving=add(D.cost,neg(refund));
 const uid=o=>!temp&&o.uid===fresh.uid?old.uid:o.uid,related=o=>o.uid===old.uid||o.uid===fresh.uid;
 const mapO=o=>!temp&&o.uid===fresh.uid?{...o,uid:old.uid,active:old.active,readyAt:old.readyAt,next:near(o.next,fresh.next)?old.next:o.next,checked:old.checked}:o;
 const gap=(i,j)=>!temp&&saleFirst&&cmp(i,j,a)>0&&cmp(i,j,b)<=0;
 function mapList(ls,g=false){let out=temp?ls.filter(o=>o.uid!==fresh.uid):ls.filter(o=>!(o.uid===fresh.uid&&ls.some(x=>x.uid===old.uid))).map(mapO);if(g&&!out.some(o=>o.uid===old.uid))out.push({...old});if(ls.hall)out.hall=ls.hall;return out;}
 function pp(h){return {...iqTileProfile(h,p),hc:p.hc+(p.bonusCFlat||0),hs:p.hs+(p.bonusSFlat||0),bonusMode:'add',_alloyRound:p.alloyRoundFrom!=null&&h.t>=p.alloyRoundFrom-eps};}
 const counts=ls=>ls.reduce((v,o)=>(v[o.id]++,v),Array(B.length).fill(0)),subset=(ls,ref)=>{const a=counts(ls),b=counts(ref);return a.every((x,j)=>x<=b[j]);};
 const statKeys=['qa','cap','red','blue'];
 const ready=(ls,k)=>ls.filter(o=>o.active<=k+eps&&o.next<=k+eps&&(B[o.id].pc||B[o.id].ps||B[o.id].pa)).map(o=>[uid(o),o.id]).sort((a,b)=>a[0]-b[0]);
 let delta=[0,0,0],history=r.history.slice(0,ix),checks=0;
 for(let i=ix;i<r.history.length;i++){
  const h=r.history[i],prof=pp(h),incoming=delta.slice(),ops=[],trace=[],tx=[],eventBy=new Map(h.rawTrace.map(e=>[e.index,e]));
  if(h.rawTrace.length!==h.transactions.length||h.rawTrace.some((e,j)=>e.o.uid!==h.transactions[j].uid||e.verb!==h.transactions[j].verb||e.o.id!==h.transactions[j].id))throw Error('Journal non aligné H+'+h.t);
  const affected=i<=end||h.beforePlan.layout.some(related)||h.layout.some(related)||h.rawTrace.some(e=>related(e.o));
  if(affected&&h.rawOps.some(o=>/(accélér|terminer la (construction|production))/i.test(o)&&o.includes(D.name)))throw Error('Accélération liée au bâtiment');
  const beforePlan={...h.beforePlan,layout:mapList(h.beforePlan.layout,gap(i,-Infinity))},layout=mapList(h.layout,gap(i,Infinity));
  let afterHarvest=h.afterHarvest?add(h.afterHarvest,incoming):null,stockLine=false;
  const cps=h.harvestChecks.map(cp=>{
   const g=!temp&&saleFirst&&!cp.list.some(related)&&(i>a.i||i===a.i&&cp.k>=a.k-eps)&&(i<b.i||i===b.i&&cp.k<=b.k+eps);
   const ls=mapList(cp.list,g),x=stat(cp.list,prof,cp.k,true),y=stat(ls,prof,cp.k,true);
   if(statKeys.some(k=>!near(x[k],y[k]))||!near(x.ratio,y.ratio)||!eq(ready(cp.list,cp.k),ready(ls,cp.k))||ls.some(o=>o.active<=cp.k+eps&&o.next<=cp.k+eps&&!eq(harvestYield(B[o.id],x),harvestYield(B[o.id],y))))throw Error('Récolte, satisfaction ou horloge différente H+'+h.t);
   if(y.free<0&&y.free<x.free)throw Error('Population insuffisante avant récolte H+'+h.t);checks++;return {...cp,list:ls};
  });
  function validate(ls,cash,res,k,ext,ref){
   if(new Set(ls.map(o=>o.uid)).size!==ls.length||cash.some((x,j)=>!Number.isFinite(x)||x<(res?.[j]||0)-eps))throw Error('Identité ou stock impossible H+'+h.t);
   if(stat(ls,prof,k,true).free<0&&stat(ls,prof,k,true).free<stat(ref,prof,k,true).free)throw Error('Population insuffisante H+'+h.t);
   if(!subset(ls,ref)&&!(ext===h.beforePlan.ext&&subset(ls,h.beforePlan.layout))&&!pack(ls,ext,{...prof,hallX:h.hall[0],hallY:h.hall[1],_deepPack:true},true))throw Error('Placement intermédiaire impossible H+'+h.t);
  }
  // Construction completion messages are removed only if the removed identity is actually certified as completed.
  const states=[h.beforePlan.layout,...h.rawTrace.map(e=>e.before),h.layout].flatMap(ls=>ls.filter(o=>o.uid===fresh.uid)),completion=D.tier>1&&states.some(o=>!o.checked)&&states.some(o=>o.checked);
  let completionFound=false;
  for(let j=0;j<h.rawOps.length;j++){
   const e=eventBy.get(j);let line=h.rawOps[j];
   if(e){
    const before=mapList(e.before,gap(i,j)),cash=add(e.stock,delta),remove=(i===a.i&&j===a.index)||(i===b.i&&j===b.index);
    if(remove){validate(before,cash,e.reserved,e.k,e.ext,e.before);delta=add(delta,e.verb==='buy'?D.cost:neg(refund));continue;}
    const o=mapO(e.o),n={...e,index:ops.length,before,o,stock:cash};
    if(affected){
     validate(before,cash,e.reserved,e.k,e.ext,e.before);
     const d=B[o.id],exists=before.some(x=>x.uid===o.uid);
     if((e.verb==='buy'&&exists)||(e.verb==='sell'&&!exists))throw Error('Identité de transaction modifiée');
     const next=e.verb==='buy'?[...before,o]:before.filter(x=>x.uid!==o.uid),ref=e.verb==='buy'?[...e.before,e.o]:e.before.filter(x=>x.uid!==e.o.uid),cost=d.cost.map((x,z)=>z===2&&!p.refundAlloy?0:Math.floor(x*.25)),res=o.reserve?e.reserved.map((x,z)=>x+(e.verb==='buy'?1:-1)*o.reserve[z]):e.reserved;
     validate(next,add(cash,e.verb==='buy'?neg(d.cost):cost),res,e.k,e.ext,ref);
    }
    trace.push(n);const ot=h.transactions[h.rawTrace.indexOf(e)];tx.push(uid(ot)===ot.uid?ot:{...ot,uid:o.uid,readyAt:o.readyAt});
   }else if(delta.some(x=>x<0)&&!/^(?:Se reconnecter|Satisfaction|Récolter|Récolte :|Stock après récolte|Attendre|Actualiser la colonie|Chantiers terminés|Prévision militaire)/.test(line))throw Error('Dépense intermédiaire non certifiée H+'+h.t);
   if(completion&&line.startsWith('Chantiers terminés : ')&&line.includes(D.name)){
    let parts=line.slice('Chantiers terminés : '.length).replace(/\.$/,'').split(/,\s*|;\s*/);const n=parts.findIndex(x=>x.match(/^(\d+) × (.+)$/)?.[2]===D.name);
    if(n>=0){const count=+parts[n].match(/^(\d+)/)[1];if(count>1)parts[n]=(count-1)+' × '+D.name;else parts.splice(n,1);completionFound=true;line=parts.length?'Chantiers terminés : '+parts.join(', ')+'.':null;}
   }
   if(line?.startsWith('Stock après récolte : ')&&h.afterHarvest){afterHarvest=add(h.afterHarvest,delta);stockLine=true;line='Stock après récolte : '+afterHarvest.map(v=>Math.round(v).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}
   if(line!=null)ops.push(line);
  }
  if(completion&&!completionFound)throw Error('Fin de chantier non certifiée H+'+h.t);
  if(h.afterHarvest&&!stockLine&&!eq(incoming,delta))throw Error('Stock de récolte non localisé');
  const stock=add(h.stock,delta),active=stat(layout,prof,h.clock,true),st=stat(layout,prof);
  if(!hallGeometryValid({...h,layout},p)||!hallGeometryValid(beforePlan,p)||active.free<0||statKeys.some(k=>!near(active[k],h.active[k])))throw Error('Plan intermédiaire ou bonus différent H+'+h.t);
  history.push({...h,rawOps:ops,rawTrace:trace,transactions:tx,ops:arrangeGuideOps(ops,trace,prof),harvestChecks:cps,layout,beforePlan,stock,arrival:i===ix?h.arrival:{...h.arrival,stock:add(h.arrival.stock,incoming)},afterHarvest,active,st});
 }
 if(!eq(delta,saving)||!saving.some(x=>x>0))throw Error('Économie non certifiée');
 const stock=add(r.stock,saving),last=history.at(-1),v={...r,history,stock,layout:last.layout,st:last.st,score:objectiveScore(r.quantum.points,stock,p,r.shardSpend?.remaining??null),econScore:endScore(stock,p),searchTrace:(r.searchTrace||[]).map(x=>{const h=history.find(y=>near(x.t,y.t));return h&&x.t>=t-eps?{...x,stock:h.stock}:x;})};
 if(!lockedSessionAccept(p,r,v,start)||v.history.reduce((n,h)=>n+h.transactions.length,0)!==r.history.reduce((n,h)=>n+h.transactions.length,0)-2)throw Error('Validation globale refusée');
 iqValidateSavedResult(p,iqImportSavedResult(iqExportSavedResult(v)),{base:v.basePol||v.pol,branch:v.branch,step:t});
 return {candidate:v,t,id:D.id,saving,quantity:1,checks};
}

async function iqConserveSessionTrades(p,original,start=0,limit=48,progress=()=>{},stop=()=>false){
 let best=original,attempts=0,freeAttempts=0,rows=[],used=new Set(),strictUsed=new Set();
 const count=(r,g)=>iqSessionTradeGroups(r,start).find(x=>x.session===g.session&&x.id===g.id)?.count||0;
 const savings=(a,b)=>({delta:b.stock.map((v,j)=>v-a.stock[j]),shards:(b.shardSpend?.remaining??0)-(a.shardSpend?.remaining??0)});
 const equalGain=(a,b)=>{const x=savings(a,b);return x.delta.every(v=>v>=-1e-7)&&x.shards>=0&&(x.delta.some(v=>v>1e-7)||x.shards>0);};
 const preserve=(before,after)=>iqSessionTradeGroups(before,start).every(g=>count(after,g)<=g.count);
 const remember=(v,row,old)=>{row.accepted=true;row.after=v.quantum.points;row.stockDelta=savings(old,v).delta;row.shardDelta=savings(old,v).shards;best=v;};
 async function strictScan(){
  // Check every session, including all short reconnections; successful candidates are committed before further trials.
  for(let pass=0;pass<1+original.history.reduce((n,h)=>n+(h.transactions||[]).length,0)/2&&!stop();pass++){
   const groups=iqSessionTradeGroups(best,start);let changed=false;
   for(const g of groups){
    if(stop())break;
    const sameVisits=[...new Set(g.pairs.filter(q=>q.mode==='retain'&&q.sale.i===q.buy.i).map(q=>q.sale.t))];
    for(const t of sameVisits){
     const key=JSON.stringify(['harvest',t,g.id,g.sales.map(x=>x.uid),g.buys.map(x=>x.uid)]);if(strictUsed.has(key))continue;strictUsed.add(key);
     const h=best.history.find(x=>x.t===t),at=h?.rawOps?.findIndex(x=>x.startsWith('Satisfaction juste avant la récolte générale'))??-1;
     if(at<0||!g.pairs.some(q=>q.sale.t===t&&q.buy.t===t&&q.sale.index<at&&q.buy.index<at))continue;
     const row={t,session:g.session,id:g.id,mode:'strict-harvest',before:best.quantum.points,accepted:false};rows.push(row);attempts++;
     try{const x=iqStrictHarvestTrade(p,best,t,g.id,start),v=x.candidate;if(v.quantum.points!==best.quantum.points||!equalGain(best,v)||count(v,g)>=g.count||!preserve(best,v))throw Error('Aucune économie certifiée');row.quantity=x.quantity;row.checks=x.checks;row.removedPairs=g.count-count(v,g);remember(v,row,best);changed=true;}catch(e){row.reason=e.message;}
     await progress(attempts,attempts+limit,best.quantum.points);if(changed||stop())break;
    }
    if(changed||stop())break;
    for(const q of g.pairs){
     const key=JSON.stringify(['quiet',g.session,g.id,q.buy.uid,q.sale.uid,q.buy.t,q.sale.t]);if(strictUsed.has(key))continue;strictUsed.add(key);
     const row={t:q.from,session:g.session,id:g.id,mode:'strict-'+q.mode,before:best.quantum.points,accepted:false};rows.push(row);attempts++;
     try{const x=iqStrictQuietPair(p,best,q,start),v=x.candidate;if(v.quantum.points!==best.quantum.points||!equalGain(best,v)||count(v,g)>=g.count||!preserve(best,v))throw Error('Aucune économie certifiée');row.quantity=x.quantity;row.checks=x.checks;row.removedPairs=g.count-count(v,g);remember(v,row,best);changed=true;}catch(e){row.reason=e.message;}
     await progress(attempts,attempts+limit,best.quantum.points);if(changed||stop())break;
    }
    if(changed)break;
   }
   if(!changed)break;
  }
 }
 await strictScan();
 // Full economic replay is only a second chance. It cannot discard a certified, equal-score saving.
 while(freeAttempts<limit&&!stop()){
  const trials=iqSessionTradeTrials(best,start).sort((a,b)=>a.from-b.from||b.rules.length-a.rules.length);
  const z=trials.find(x=>!used.has(JSON.stringify([x.from,x.group.id,x.rules,x.harvest])));
  if(!z)break;
  const t=z.from,key=JSON.stringify([t,z.group.id,z.rules,z.harvest]);used.add(key);attempts++;freeAttempts++;
  const row={t,session:z.group.session,id:z.group.id,mode:z.harvest?'simulation-harvest':'simulation-trade',quantity:z.rules.length,before:best.quantum.points,accepted:false};rows.push(row);
  try{
   const root=best.basePol||best.pol,edit=best.branch.find(e=>e.t===t),resume=iqResumeProfile(p,best,t,edit,true);
   const pol={...root,conservationRules:[...(root.conservationRules||[]),...z.rules],conservationHarvest:[...new Set([...(root.conservationHarvest||[]),...(z.harvest||[])])]};
   let v=lockRecalcHistory(best,sim(resume,pol,true,best.branch),t);
   const a=count(best,z.group),b=count(v,z.group);row.oldPairs=a;row.newPairs=b;row.after=v.quantum.points;
   if(!validOutcome(v)||b>=a||v.quantum.points<best.quantum.points||JSON.stringify(v.branch)!==JSON.stringify(best.branch))throw Error('Pas de suppression certifiée ou score inférieur');
   if(v.quantum.points===best.quantum.points&&(!equalGain(best,v)||!preserve(best,v)))throw Error('Économie non certifiée ou conservation précédente perdue');
   if(!v.history.every(h=>hallGeometryValid(h,p)&&hallGeometryValid(h.beforePlan,p))||finalAuditPrefix(original,start)!==finalAuditPrefix(v,start))throw Error('Géométrie ou passé modifié');
   iqValidateSavedResult(p,iqImportSavedResult(iqExportSavedResult(v)),{base:v.basePol||v.pol,branch:v.branch,step:t});
   const journal=(best.identicalAudit?.journal||[]).filter(e=>e.t<t-1e-7);
   v={...v,cityCheckRevision:best.cityCheckRevision,stableRevision:best.stableRevision,guideRevision:best.guideRevision,optimizationRevision:best.optimizationRevision,historyLockRevision:2,historyLockFrom:start,identicalAudit:journal.length?{...best.identicalAudit,journal}:undefined};
   row.removedPairs=a-b;remember(v,row,best);await strictScan();
  }catch(e){row.reason=e.message;}
  await progress(attempts,attempts+limit-freeAttempts,best.quantum.points);
 }
 return {...best,sessionTradeAudit:{version:1,strictRevision:2,start,attempts,freeAttempts,accepted:rows.filter(r=>r.accepted).length,rows}};
}

function planHarvest(list,p,k,stock,ext,final,allowBuild,pol,refund){
  const ready=list.filter(o=>o.next<=k+1e-8&&o.active<=k+1e-8&&(B[o.id].pc||B[o.id].ps||B[o.id].pa));
  if(ready.length<2)return null;
  const zero=()=>[0,0,0], add=(a,b,m=1)=>a.map((v,i)=>v+m*b[i]), initial=stat(list,p,k,true), freq=Array(27).fill(0);
  for(let o of ready)freq[o.id]++;
  const total=(counts,s)=>{let v=zero();for(let i=0;i<27;i++)if(counts[i])v=add(v,harvestYield(B[i],s),counts[i]);return v;};
  const baseline=total(freq,initial), phase=phaseWeights(p,k,pol), weights=[0,1,2].map(i=>Math.max(i===2?.06:.25,phase[i]) / Math.max(i===2?100:50000,initial.prod[i]+stock[i]/5));
  const dot=v=>v.reduce((z,x,i)=>z+x*weights[i],0), byType=Array.from({length:9},(_,i)=>ready.filter(o=>o.id===i&&!iqProtectedSale(p,o,k))), space=150+16*ext;
  // In a sale sequence, harvest each house using the current multipliers, then remove it.
  const root={sales:[],s:initial,counts:freq,harvest:zero(),back:zero(),replace:zero(),lost:zero(),cash:[...stock]};
  // Largeur de recherche bornée, jamais le nombre de ventes : un niveau par vente.
  const nodes=[root];let frontier=[root];
  const saleRank=n=>dot(add(add(add(n.harvest,total(n.counts,n.s)),baseline,-1),n.back))-.20*dot(n.replace)+.03*Math.min(2,n.s.ratio);
  while(frontier.length){let next=new Map();for(let node of frontier)for(let id=0;id<9;id++){
    const n=node.sales.filter(o=>o.id===id).length,o=byType[id][n],b=B[id];if(!o||node.s.free<b.pop)continue;
    const h=harvestYield(b,node.s),back=refund(b),state=adjusted(node.s,[o],[],p),c=[...node.counts];c[id]--;
    const v={sales:[...node.sales,o],s:state,counts:c,harvest:add(node.harvest,h),back:add(node.back,back),replace:add(node.replace,b.cost),lost:add(node.lost,harvestYield(b,initial),b.tier===1?0:b.tier===2?.15:1),cash:add(add(node.cash,h),back)};
    v.rank=saleRank(v);let key=c.slice(0,9).join(',');if(!next.has(key)||next.get(key).rank<v.rank)next.set(key,v);
  }frontier=[...next.values()].sort((a,b)=>b.rank-a.rank).slice(0,12);nodes.push(...frontier);}
  function evaluate(node,ids){let state=node.s,cost=zero();const adds=ids.map(id=>({id}));for(let o of adds)cost=add(cost,B[o.id].cost);
    if(cost.some((v,i)=>v>node.cash[i]+1e-8))return null;
    if(ids.length){state=adjusted(state,[],adds,p);if(state.area>space||state.free<0)return null;}
    const newGross=add(node.harvest,total(node.counts,state)),delta=add(newGross,baseline,-1);
    // Reject actions that do not actually improve the current harvest.
    if(dot(delta)<=1e-10)return null;
    const net=add(add(delta,node.back),cost,-1);
    const replacementWeight=pol.f%2===0?.35:1;
    const score=dot(final?net:add(add(net,node.replace,-replacementWeight),node.lost,-1));
    if(score<=1e-8)return null;
    return {sales:node.sales,ids,state,delta,net,score};
  }
  let candidates=[];
  for(let node of nodes){let v=evaluate(node,[]);if(v)candidates.push(v);}
  if(allowBuild&&!final){
    // Explore at least the best sales node at each depth, not just small sequences.
    let byDepth=new Map();for(let node of nodes.slice(1)){let n=node.sales.length;if(!byDepth.has(n)||node.rank>byDepth.get(n).rank)byDepth.set(n,node);}
    let shortlist=[...new Set([...byDepth.values(),...nodes.slice(1).sort((a,b)=>b.rank-a.rank).slice(0,6)])];
    const buildIds=B.filter(b=>b.tier===1&&['H','P','C'].includes(b.type)&&(b.bc||b.bs||b.e||b.pop>0)).map(b=>b.id);
    for(let node of [root,...shortlist]){let frontier=[{ids:[],s:node.s,cost:zero()}];let seen=new Set();while(frontier.length){let next=[];for(let z of frontier)for(let id of buildIds){let ids=[...z.ids,id].sort((a,b)=>a-b),key=ids.join(',');if(seen.has(key))continue;seen.add(key);let cost=add(z.cost,B[id].cost);if(cost.some((v,i)=>v>node.cash[i]+1e-8)||z.s.area+B[id].area>space)continue;let st=addStat(z.s,B[id],p);let v=evaluate(node,ids);if(v)candidates.push(v);next.push({ids,s:st,cost,rank:dot(total(node.counts,st))-dot(cost)+.025*Math.min(2,st.ratio)});}frontier=next.sort((a,b)=>b.rank-a.rank).slice(0,6);}}

  }
  if((p._conserveHarvest||[]).some(z=>Math.abs(k*p.interval-z)<.02))candidates=candidates.filter(v=>!v.sales.some(o=>v.ids.includes(o.id)));candidates.sort((a,b)=>b.score-a.score);
  for(let v of candidates){if(!v.ids.length)return v;let remaining=list.filter(o=>!v.sales.includes(o));let additions=v.ids.map((id,i)=>({id,uid:-100-i}));let placed=[...remaining], ok=true; for(let o of additions.sort((a,b)=>B[b.id].pop-B[a.id].pop)){placed.push(o);if(!pack(placed,ext,p,true)){ok=false;break;}}if(ok){v.ids=additions.map(o=>o.id);return v;}}
  return null;
}

// Deux rendez-vous fixes par journée ; le dernier passage précède la clôture d’une minute.
function exactLots(tier,qty){let a=ART[tier],dp=Array(qty+1).fill(null);dp[0]={c:0,s:0,n:[0,0,0,0]};for(let i=1;i<=qty;i++)for(let j=0;j<a.lots.length;j++){let [n,c,s]=a.lots[j],old=dp[i-n];if(!old)continue;let v={c:old.c+c,s:old.s+s,n:old.n.slice()};v.n[j]++;if(!dp[i]||v.c+v.s<dp[i].c+dp[i].s||v.c+v.s===dp[i].c+dp[i].s&&v.n.reduce((a,b)=>a+b,0)<dp[i].n.reduce((a,b)=>a+b,0))dp[i]=v;}return dp[qty];}
function mainSchedule(p){let a=[];for(let d=0;24*d<p.hours-1e-8;d++){for(let t of [24*d,24*d+p.eveningGap])if(t<p.hours-1e-8)a.push(t);}a.push(p.hours);return a;}
// V13 — deterministic suffix policies, evaluated by replaying the complete legal trajectory.
function plainPolicy(x){let {stages,...z}=x;return JSON.parse(JSON.stringify(z));}
function stageAt(root,t){let stages=root.stages||[];for(let i=stages.length-1;i>=0;i--)if(t>=stages[i].t-1e-7)return stages[i].pol;return root;}
function stageName(root,t){let s=(root.stages||[]).filter(x=>x.t<=t+1e-7).at(-1);return s?s.label:'Départ / politique initiale';}
function ceilingIQ(p){let maxExt=Math.min((p.tiles||tiles).length,p.maxGoods+affordableShards(p));let perCell=Math.max(...B.map(b=>b.qa/b.area));let rate=p.qaRate+p.bonusAQ+(150+16*maxExt)*perCell;return {rate,points:Math.floor((p.qaInitial+rate*p.hours)/p.combatCost)*p.pointsWin};}
function arrangeGuideOps(ops,trace,p){
  const byIndex=new Map(trace.map(x=>[x.index,x]));
  const silent=o=>/^Libérer les cases du bâtiment|^Atelier militaire libéré|^Prévoir .* à produire après|^Atelier en chantier :|^Atelier demandé en chantier :/.test(o);
  function ordered(a){
    const group=(arr,rank)=>{const first=new Map();arr.forEach((v,i)=>{if(!first.has(v.o.id))first.set(v.o.id,i)});return [...arr].sort((x,y)=>rank(x)-rank(y)||first.get(x.o.id)-first.get(y.o.id));};
    return [...group(a.filter(x=>x.verb==='sell'),x=>B[x.o.id].pop>0?1:0),...group(a.filter(x=>x.verb==='buy'),x=>B[x.o.id].pop>0?0:1)];
  }
  function legal(original,sorted){
    const initial=original[0];let list=initial.before.map(o=>({...o})),stock=[...initial.stock],reserved=[...initial.reserved];
    for(const v of sorted){const b=B[v.o.id];if(v.verb==='sell'){
      const pos=list.findIndex(o=>o.uid===v.o.uid);if(pos<0)return false;const o=list[pos];if(o.reserve)reserved=reserved.map((x,i)=>x-o.reserve[i]);list.splice(pos,1);stock=stock.map((x,i)=>x+(i===2&&!p.refundAlloy?0:Math.floor(b.cost[i]*.25)));
    }else{if(list.some(o=>o.uid===v.o.uid))return false;if(b.cost.some((x,i)=>x>stock[i]-reserved[i]+1e-8))return false;stock=stock.map((x,i)=>x-b.cost[i]);if(v.o.reserve)reserved=reserved.map((x,i)=>x+v.o.reserve[i]);list.push({...v.o});}
    if(stat(list,p,initial.k,true).free<0||stock.some((x,i)=>x<reserved[i]-1e-8))return false;
    if(!pack(list,initial.ext,p,true))return false;
    }
    return true;
  }
  let out=[],run=[];function flush(){if(!run.length)return;let j=0;while(j<run.length){let end=run.length,chosen=null;while(end>j){let a=run.slice(j,end),b=ordered(a);if(legal(a,b)){chosen=b;break;}end--;}if(!chosen){chosen=[run[j]];end=j+1;}for(let v of chosen)out.push(ops[v.index]);j=end;}run=[];}
  for(let i=0;i<ops.length;i++){let e=byIndex.get(i);if(e){run.push(e);continue;}if(silent(ops[i]))continue;flush();out.push(ops[i]);}flush();return out;
}
// Les politiques militaires sont internes au moteur : pas de nouveau champ joueur.
const armyPlans=['legacy','demand','lean','balanced','safe','stock'];
function armyPlan(pol){return armyPlans.includes(pol.armyPlan)?pol.armyPlan:'legacy';}
function armySafety(mode){return ({demand:1,lean:0.75,balanced:1,safe:1.25,stock:1.5})[mode]??1.25;}
// BETA 1.7: eliminate redundant economic transactions by replaying the complete
// post-harvest building block. Keep old building identity and its production clock.
function simplifyEconomicBlock(initial,events,p,k,ext,refund){
  const eligible=o=>['H','P','C'].includes(B[o.id].type)&&!o.reserve;
  const startIds=new Set(initial.list.map(o=>o.uid));
  const replay=skip=>{let list=initial.list.map(o=>({...o})),stock=[...initial.stock];
    for(let i=0;i<events.length;i++){if(skip.has(i))continue;let {verb,o}=events[i],b=B[o.id];
      if(verb==='sell'){let pos=list.findIndex(x=>x.uid===o.uid);if(pos<0)return null;list.splice(pos,1);stock=stock.map((x,j)=>x+refund(b)[j]);}
      else{if(list.some(x=>x.uid===o.uid)||b.cost.some((x,j)=>x>stock[j]-initial.reserved[j]+1e-8))return null;list.push({...o});stock=stock.map((x,j)=>x-b.cost[j]);}
      if(stat(list,p,k,true).free<0||stock.some((x,j)=>x<initial.reserved[j]-1e-8)||!pack(list,ext,p,true))return null;
    }return {list,stock};};
  const count=ls=>{let c=Array(B.length).fill(0);for(let o of ls)c[o.id]++;return c.join(',')};
  let original=[...initial.list];for(let {verb,o} of events){if(verb==='sell')original=original.filter(x=>x.uid!==o.uid);else original.push(o);}
  const target=count(original),endIds=new Set(original.map(o=>o.uid));let skip=new Set(),pairs=[];
  // First cancel a construction and its own later sale, then a sale and later replacement.
  for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){let a=events[i];if(skip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy'))continue;
    if(mode&&!startIds.has(a.o.uid))continue;
    for(let j=i+1;j<events.length;j++){let b=events[j];if(skip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode?(a.o.id!==b.o.id||!endIds.has(b.o.uid)||a.o.active>b.o.active+1e-8||a.o.next>b.o.next+1e-8):a.o.uid!==b.o.uid)continue;
      let trial=new Set([...skip,i,j]),r=replay(trial);if(!r||count(r.list)!==target)continue;
      skip=trial;pairs.push({id:a.o.id,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
    }
  }
  return pairs.length?{skip,pairs}:null;
}
const IQ_MASS_AQ_MODEL='global-planner-v6.2-late-combat';

const IQ_DON_CURRENCY=Object.freeze([8200,8200,16400,16400,24600,24600,32800,41000,49200,114800,114800,114800]);
const IQ_DON_GOODS=Object.freeze([2,2,4,4,6,6,8,10,12,14,14,14]);

const IQ_DONATION_MODEL='simple-10-v6-scaled-estimate';
const IQ_DONATION_V4=[4100,4100,8200,8200,12300,12300,16400,20500,24600,57400,57400,57400];
const IQ_DONATION_V5=[8200,...IQ_DONATION_V4.slice(1)];
function validTariff(a){return Array.isArray(a)&&a.length===12&&a.every(v=>Number.isSafeInteger(v)&&v>0&&v<=10000000);}
function donationTariffOf(p){return validTariff(p?.donationCurrencyCosts)?[...p.donationCurrencyCosts]:[...IQ_DONATION_V4];}
function donationModelOf(p){const a=donationTariffOf(p).join(',');return a===IQ_DON_CURRENCY.join(',')?IQ_DONATION_MODEL:a===IQ_DONATION_V5.join(',')?'simple-10-v5-level1':a===IQ_DONATION_V4.join(',')?'simple-10-v4-hourly':'legacy-donation-costs';}
function validTariffHistory(h){return Array.isArray(h)&&h.length<=30&&h.every((z,i)=>z&&Number.isFinite(z.until)&&z.until>=0&&z.until<=10000&&validTariff(z.costs)&&(i===0||z.until>h[i-1].until));}
function donationMigrationProfile(p,t){
 const old=donationTariffOf(p),history=[];
 if(validTariffHistory(p.donationTariffHistory)){
  for(const z of p.donationTariffHistory){const end=Math.min(t,z.until);if(end>(history.at(-1)?.until??0)+1e-8)history.push({until:end,costs:[...z.costs]});if(z.until>=t-1e-8)break;}
 }
 if(t>(history.at(-1)?.until??0)+1e-8)history.push({until:t,costs:old});
 return {...p,donationCurrencyCosts:[...IQ_DON_CURRENCY],donationTariffHistory:history};
}
function donationMigrationPending(p){return Number(p?.strategyMode)===1&&donationModelOf(p)!==IQ_DONATION_MODEL;}
function iqDonationCost(p,t,goods=false){
 const level=iqDifficulty(t);
 if(goods)return (p.donationGoodsCosts||IQ_DON_GOODS)[level];
 const history=p.donationTariffHistory;
 const prior=history?.find(z=>(p._donationVisit??t)<z.until-1e-8);
 return (prior?.costs||IQ_DON_CURRENCY)[level];
}
function sameDonationCity(a,b){
 if(!a||!b||a.ext!==b.ext||JSON.stringify(a.hall)!==JSON.stringify(b.hall))return false;if((a.tileOrder||b.tileOrder)&&iqPlanTileKey(a)!==iqPlanTileKey(b))return false;
 const sig=x=>(x.layout||[]).map(o=>[o.uid,o.id,o.x,o.y,o.active,o.readyAt,o.next,o.checked]).sort((a,b)=>a[0]-b[0]);
 return JSON.stringify(sig(a))===JSON.stringify(sig(b));
}

function iqCopyState(x){if(!x||typeof x!=='object')return x;let z=Array.isArray(x)?[]:{};for(const k of Object.keys(x))if(!['__proto__','constructor','prototype'].includes(k))z[k]=iqCopyState(x[k]);return z;}

function iqTileListKey(list){return list.map(x=>x.join(',')).sort().join(';');}
function iqCityTileOrder(city,p){const base=city.mapRevision===2?IQ_REAL_TILES:(p.tiles||tiles);if(city.extensionTiles==null)return base;const selected=city.extensionTiles;if(!Array.isArray(selected)||selected.length>base.length||selected.some(v=>!Array.isArray(v)||v.length!==2||!v.every(Number.isInteger)))throw Error('Parcelles invalides.');const keys=new Set(base.map(v=>v.join(','))),chosen=new Set(selected.map(v=>v.join(',')));if(chosen.size!==selected.length||[...chosen].some(k=>!keys.has(k)))throw Error('Parcelle inconnue ou en double.');return [...selected.map(v=>[...v]),...base.filter(v=>!chosen.has(v.join(',')))];}
function iqTileProfile(plan,p){if(!plan?.tileOrder)return p;const base=plan.mapRevision===2?IQ_REAL_TILES:(p.mapRevision===2?tiles:(p.tiles||tiles));const order=plan.tileOrder;if(!Array.isArray(order)||order.length!==base.length||order.some(v=>!Array.isArray(v)||v.length!==2||!v.every(Number.isInteger))||iqTileListKey(order)!==iqTileListKey(base))throw Error('Ordre des parcelles invalide.');return {...p,tiles:order,mapRevision:plan.mapRevision===2?2:undefined};}
function iqPlanTileKey(plan){return (plan.mapRevision===2?'real2:':'legacy:')+iqTileListKey((plan.tileOrder||tiles).slice(0,plan.ext));}
function iqCitySelected(city,p){return city.extensionTiles||iqCopyState((city.tileOrder||p.tiles||tiles).slice(0,city.ext));}
function iqCitySelectedProfile(city,p){return {...p,tiles:iqCityTileOrder(city,p),mapRevision:city.mapRevision===2?2:undefined};}
function iqCityPlan(city,p,t){
 if(!city||!Array.isArray(city.layout)||!Array.isArray(city.hall)||city.layout.length>W*H||city.hall.length!==2)throw Error('Colonie manuelle invalide.');
 const {ext,goods,shardExtensions,construction,production,hallDue}=city;
 if(![ext,goods,shardExtensions,construction,production].every(Number.isSafeInteger)||Math.min(ext,goods,shardExtensions,construction,production)<0||ext!==goods+shardExtensions||ext>(p.tiles||tiles).length||goods>Math.min(p.maxGoods,MAX_RESOURCE_EXTENSIONS)||shardExtensions>affordableShards(p)||SHARD_TOTAL[shardExtensions]+construction+production+p.obstacleReserve>p.shardBudget)throw Error('Extensions ou budget d’éclats incohérents.');
 if(!Number.isFinite(hallDue)||hallDue<0||hallDue>t/p.interval+10/p.interval+1e-7)throw Error('Délai de récolte HDV invalide.');
 const ids=city.resourceIds;
 if(!Array.isArray(ids)||ids.length!==3||new Set(ids).size!==3||ids.some(id=>!RESOURCE_IDS.includes(id)))throw Error('Choisir trois ressources distinctes.');
 const k=t/p.interval;
 const layout=city.layout.map(o=>{const b=B[o.id];if(!b||!Number.isSafeInteger(o.uid)||o.uid<1||![o.x,o.y].every(Number.isInteger)||!Number.isFinite(o.readyAt)||o.readyAt<0||o.readyAt>k+buildHours(o.id,p)/p.interval+1e-7)throw Error('Bâtiment ou délai de construction invalide.');
 if(Number(p.strategyMode)===1&&['M','D'].includes(b.type))throw Error('Une colonie de dons ne peut pas contenir de bâtiment militaire dans ce moteur.');
 if(b.type==='R'&&!ids.includes(o.id))throw Error('Atelier de ressource non sélectionné.');
 const active=o.active===null?Infinity:o.active,next=o.next===null?Infinity:o.next;
 if(!(Number.isFinite(active)||active===Infinity)||active<0||!(Number.isFinite(next)||next===Infinity)||next<0||typeof o.checked!=='boolean'||(o.reserve!=null&&(!Array.isArray(o.reserve)||o.reserve.length!==3||o.reserve.some(n=>!Number.isFinite(n)||n<0))))throw Error('État du bâtiment invalide.');
 return {...iqCopyState(o),active,next};});
 if(city.extensionTiles!=null&&city.extensionTiles.length!==ext)throw Error('Sélectionnez exactement '+ext+' parcelle(s) débloquée(s).');const order=iqCityTileOrder(city,p);if(city.mapRevision===2&&(!Array.isArray(city.extensionTiles)||!iqRealConnected(city.extensionTiles)))throw Error('Les parcelles débloquées doivent être reliées au terrain initial.');const plan={ext,hall:[...city.hall],layout,...(city.extensionTiles!=null?{tileOrder:order}:{}) ,...(city.mapRevision===2?{mapRevision:2}:{})};
 if(!hallGeometryValid(plan,p))throw Error('Bâtiments superposés ou hors du terrain.');
 return plan;
}
function iqCityExpected(r,k,branch=r.branch||[],p=null){const t=r.history[k].t,c=branch.find(e=>Math.abs(e.t-t)<1e-7)?.city;if(c){if(!p) return {ext:c.ext,hall:c.hall,...(c.extensionTiles?{tileOrder:c.extensionTiles}:{}),...(c.mapRevision===2?{mapRevision:2}:{}),layout:c.layout.map(o=>({...o,active:o.active===null?Infinity:o.active,next:o.next===null?Infinity:o.next}))};return iqCityPlan(c,p,t);}return iqResumeAnchor(r,k);}
function iqCityBoundary(r,i){const v=r.history[i],e=(r.branch||[]).find(e=>Math.abs(e.t-v.t)<1e-7&&e.city);return e?sameDonationCity(iqCityExpected(r,i),v.beforePlan):!i||sameDonationCity(r.history[i-1],v.beforePlan);}
function iqCityDraft(r,k,p){const t=r.history[k].t,old=(r.branch||[]).find(e=>Math.abs(e.t-t)<1e-7&&e.city);if(old){const c=iqCopyState(old.city);c.extensionTiles=iqCopyState(c.extensionTiles||(r.history[k].beforePlan?.tileOrder||p.tiles||tiles).slice(0,c.ext));return c;}const a=iqResumeAnchor(r,k),ss=a.shardSpend||{extensions:0,construction:0,production:0},n=SHARD_TOTAL.indexOf(ss.extensions),clock=t/p.interval;
 const hd=(k?r.history[k-1].resumeState?.hallDue:undefined)??((r.history.slice(0,k).filter(v=>v.ops.some(o=>o.startsWith('Récolter l’hôtel de ville'))).at(-1)?.clock??0)+10/p.interval);
 return {ext:a.ext,...(a.mapRevision===2?{mapRevision:2}:{}),extensionTiles:iqCopyState((a.tileOrder||p.tiles||tiles).slice(0,a.ext)),hall:[...a.hall],goods:a.goods??Math.max(0,a.ext-Math.max(0,n)),shardExtensions:Math.max(0,n),construction:ss.construction||0,production:ss.production||0,hallDue:Math.max(0,Math.min(hd,clock+10/p.interval)),resourceIds:[...(r.chosenResourceIds||p.fixedResourceIds||RESOURCE_IDS.slice(0,3))],resourceStocks:[...(r.history[k].arrival.resources||r.history[k].resources||[0,0,0,0,0])],layout:a.layout.map(o=>({...iqCopyState(o),active:Number.isFinite(o.active)?o.active:null,next:Number.isFinite(o.next)?o.next:null}))};
}
function iqCityRealDraft(c,p){if(c.mapRevision===2)return c;const old=iqCitySelected(c,p),allowed=new Set(IQ_REAL_TILES.map(x=>x.join(',')));const shifted=old.map(([x,y])=>[x+4,y+4]).filter(v=>allowed.has(v.join(',')));return {...c,mapRevision:2,extensionTiles:shifted,hall:c.hall.map(n=>n+4),layout:c.layout.map(o=>({...o,x:o.x+4,y:o.y+4}))};}
function iqCityNewBuilding(id,uid,x,y,t,p,build=0,prod=0){const k=t/p.interval,b=B[id],readyAt=build>0?k+build/p.interval:k;return {id,uid,x,y,readyAt,active:build>0&&['M','R'].includes(b.type)?null:readyAt,next:['M','R'].includes(b.type)?null:build>0&&(b.pc||b.ps||b.pa)?readyAt+10/p.interval:Math.max(readyAt,k+prod/p.interval),checked:build===0,reserve:null};}

function iqResumeAnchor(r,k){return k>0?r.history[k-1]:r.history[k].beforePlan;}
function iqAllReal(edit,p){const v=edit?.real;if(!v)return false;const a=[...(v.stock||[]),...(Number(p.strategyMode)===1?v.resources||[]:v.troops||[]),v.aq,v.points];return a.length===(Number(p.strategyMode)===1?10:12)&&a.every(x=>Number.isFinite(x)&&x>=0);}
function iqResumeProfile(p,r,t,edit,confirmed=false){
 if(edit?.city){iqCityPlan(edit.city,p,t);if(!iqAllReal(edit,p)||!Array.isArray(edit.real.resources)||edit.real.resources.length!==5||edit.real.resources.some(n=>!Number.isSafeInteger(n)||n<0))throw Error('Renseignez tous les stocks, les cinq ressources, les AQ, les IQ et les unités réels avant récolte.');p={...p,fixedResourceIds:[...edit.city.resourceIds],migrationRepairFrom:t};}
 if(t<=1e-8)return p;const k=r.history.findIndex(v=>Math.abs(v.t-t)<1e-7);if(k<=0)throw Error('Connexion de reprise introuvable.');const prev=r.history[k-1],v=r.history[k];if(!hallGeometryValid(prev,p))throw Error('Le plan enregistré est invalide.');
 if(!edit?.city&&!sameDonationCity(prev,v.beforePlan)){if(!iqAllReal(edit,p))throw Error('Plans précédents différents : renseignez toutes les valeurs réelles avant récolte.');if(!confirmed&&!confirm('Confirmez que votre colonie est identique au plan FINAL du passage précédent.'))throw Error('Recalcul annulé.');}
 if(!edit?.city&&!prev.resumeState&&(r.branch||[]).some(e=>e.t<t-1e-7&&e.orders?.some(o=>o.mode!=='auto'||o.qty!=null||o.keep)))throw Error('Un recrutement manuel antérieur ne peut pas être restauré avec certitude. Conservez votre ancien guide.');return {...p,_savedResume:{guide:r,t,k}};}
function iqCleanResumeProfile(p){const {_savedResume,...rest}=p;return rest;}
function iqSavedCombatCounters(history){let nodeStats={},nodeDayStats={};for(const h of history)for(const e of h.quantum.events||[]){const day=iqDifficulty(e.t);for(const [cat,n] of Object.entries(e.nodes||{})){const x=nodeStats[cat]||=( {attempts:0,wins:0,losses:0} );x.attempts+=n.attempts||0;x.wins+=n.wins||0;x.losses+=n.losses||0;const dayCounts=nodeDayStats[day]||={};dayCounts[cat]=(dayCounts[cat]||0)+(n.attempts||0);}}return {nodeStats,nodeDayStats};}
function iqGuideSnapshotCodec(){
  const encode=v=>JSON.stringify(v,(_k,x)=>{
   if(typeof x==="number"&&!Number.isFinite(x))return {$iqNumber:String(x)};
   if(Array.isArray(x)){const props=Object.keys(x).filter(k=>!/^(0|[1-9]\d*)$/.test(k));if(props.length)return {$iqArray:Array.from(x),$iqProps:Object.fromEntries(props.filter(k=>!["__proto__","constructor","prototype"].includes(k)).map(k=>[k,x[k]]))};}
   return x;
  });
  const decode=s=>JSON.parse(s,(k,x)=>{
   if(["__proto__","constructor","prototype"].includes(k))return undefined;
   if(x&&typeof x==="object"&&!Array.isArray(x)){
    if(Object.keys(x).length===1&&typeof x.$iqNumber==="string")return x.$iqNumber==="Infinity"?Infinity:x.$iqNumber==="-Infinity"?-Infinity:NaN;
    if(Array.isArray(x.$iqArray)&&x.$iqProps&&Object.keys(x).length===2){for(const [k,v] of Object.entries(x.$iqProps))if(!["__proto__","constructor","prototype","length"].includes(k)&&!/^\d+$/.test(k))x.$iqArray[k]=v;return x.$iqArray;}
   }return x;
  });
  const utf8=s=>typeof TextEncoder!=="undefined"?new TextEncoder().encode(s):Uint8Array.from(unescape(encodeURIComponent(s)),c=>c.charCodeAt(0));
  const fromUtf8=a=>{if(typeof TextDecoder!=="undefined")return new TextDecoder("utf-8",{fatal:true}).decode(a);let s="";for(let i=0;i<a.length;i+=16384)s+=String.fromCharCode(...a.subarray(i,i+16384));return decodeURIComponent(escape(s));};
  const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function base64(a){let s="";for(let i=0;i<a.length;i+=3){let x=a[i],y=a[i+1]||0,z=a[i+2]||0;s+=alphabet[x>>2]+alphabet[((x&3)<<4)|(y>>4)]+(i+1<a.length?alphabet[((y&15)<<2)|(z>>6)]:"=")+(i+2<a.length?alphabet[z&63]:"=");}return s;}
  function unbase64(s){if(s.length%4||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error("Sauvegarde illisible.");let out=new Uint8Array(s.length/4*3-(s.endsWith("==")?2:s.endsWith("=")?1:0)),n=0;for(let i=0;i<s.length;i+=4){let a=alphabet.indexOf(s[i]),b=alphabet.indexOf(s[i+1]),c=Math.max(0,alphabet.indexOf(s[i+2])),d=Math.max(0,alphabet.indexOf(s[i+3]));out[n++]=a<<2|b>>4;if(n<out.length)out[n++]=(b&15)<<4|c>>2;if(n<out.length)out[n++]=(c&3)<<6|d;}return out;}
  function pack(v){
   const a=utf8(encode(v)),n=a.length;if(n>40*1024*1024)throw Error("Guide trop volumineux.");
   const out=[n>>>24,n>>>16&255,n>>>8&255,n&255],table=new Int32Array(65536);table.fill(-1);
   const hash=i=>((a[i]*251+a[i+1])*251+a[i+2])&65535;
   for(let i=0;i<n;){const mark=out.length;out.push(0);let flags=0;
    for(let bit=0;bit<8&&i<n;bit++){
     let len=0,dist=0;
     if(i+2<n){let k=hash(i),j=table[k];table[k]=i;if(j>=0&&i-j<=65535){dist=i-j;const limit=Math.min(258,n-i);while(len<limit&&a[j+len]===a[i+len])len++;}}
     if(len>=4){flags|=1<<bit;out.push(dist>>8,dist&255,len-3);for(let z=1;z<len&&i+z+2<n;z++)table[hash(i+z)]=i+z;i+=len;}else out.push(a[i++]);
    }out[mark]=flags;
   }
   const data="l1:"+base64(out);if(data.length>4194304)throw Error("Guide trop volumineux pour la sauvegarde en ligne. Exportez le JSON.");return data;
  }
  function unpack(s){if(typeof s!=="string"||!s.startsWith("l1:")||s.length>4194304)throw Error("Sauvegarde incompatible.");let a=unbase64(s.slice(3));if(a.length<4)throw Error("Sauvegarde tronquée.");let n=(a[0]*16777216)+(a[1]<<16)+(a[2]<<8)+a[3];if(n<2||n>40*1024*1024)throw Error("Taille de sauvegarde invalide.");let out=new Uint8Array(n),i=4,p=0;while(p<n){if(i>=a.length)throw Error("Sauvegarde tronquée.");let flags=a[i++];for(let bit=0;bit<8&&p<n;bit++){if(flags&(1<<bit)){if(i+2>=a.length)throw Error("Sauvegarde tronquée.");let dist=a[i++]*256+a[i++],len=a[i++]+3;if(!dist||dist>p||p+len>n)throw Error("Sauvegarde corrompue.");for(let j=0;j<len;j++){out[p]=out[p-dist];p++;}}else{if(i>=a.length)throw Error("Sauvegarde tronquée.");out[p++]=a[i++];}}}if(i!==a.length)throw Error("Sauvegarde corrompue.");return decode(fromUtf8(out));}
  return {encode,decode,pack,unpack};
}
function iqExportSavedResult(r){const codec=iqGuideSnapshotCodec();try{return codec.pack(r);}catch(e){return JSON.parse(codec.encode(r));}}
function iqImportSavedResult(v){const codec=iqGuideSnapshotCodec();return typeof v==='string'?codec.unpack(v):codec.decode(JSON.stringify(v));}
function iqValidateSavedResult(p,r,data){if(!r||!Array.isArray(r.history)||!r.history.length||r.history.length>2001||!r.quantum||!Number.isFinite(r.quantum.points)||!Array.isArray(r.branch)||JSON.stringify(r.branch)!==JSON.stringify(data.branch)||JSON.stringify(r.basePol||r.pol)!==JSON.stringify(data.base)||!validOutcome(r))throw Error('Sauvegarde complète incohérente. Ancien guide conservé.');for(let i=0;i<r.history.length;i++){const v=r.history[i];if(!Number.isFinite(v.t)||i&&v.t<=r.history[i-1].t||!hallGeometryValid(v,p)||!v.beforePlan||!hallGeometryValid(v.beforePlan,p)||v.t>=(r.historyLockFrom??0)-1e-7&&!iqCityBoundary(r,i))throw Error('Continuité du guide sauvegardé invalide. Ancien guide conservé.');}if(!r.history.some(v=>Math.abs(v.t-data.step)<1e-7))throw Error('Connexion sauvegardée introuvable.');return r;}

function lockRecalcHistory(old,next,t){
 const k=old.history.findIndex(v=>Math.abs(v.t-t)<1e-7),n=next.history.findIndex(v=>Math.abs(v.t-t)<1e-7);
 if(k<0||n!==k)throw Error('Historique différent : ancien guide conservé.');
 const sig=v=>{const {nodeStats,nodeDayStats,...q}=v.quantum;return JSON.stringify([v.t,v.stock,v.arrival,v.ops,v.transactions,q,v.resources,v.ext,v.hall,v.layout,v.beforePlan,v.gain,v.goods,v.shardSpend,v.afterHarvest,v.harvestMeta]);};
 for(let z=0;z<k;z++)if(sig(old.history[z])!==sig(next.history[z]))throw Error('Historique différent : ancien guide conservé.');
 const city=v=>JSON.stringify([v.ext,v.hall,(v.layout||[]).map(o=>[o.uid,o.id,o.x,o.y,o.active,o.readyAt]).sort((a,b)=>a[0]-b[0])]);
 if(!sameDonationCity(iqCityExpected(old,k,next.branch),next.history[k].beforePlan))throw Error('Plan initial différent : ancien guide conservé.');
 if(k&&!next.branch?.some(e=>e.t===t&&e.city)&&city(old.history[k-1])!==city(next.history[k].beforePlan))throw Error('Rupture entre les plans : ancien guide conservé.');
 for(let i=k;i<next.history.length;i++)if(!iqCityBoundary(next,i))throw Error('Rupture entre les plans : ancien guide conservé.');
 return {...next,historyLockRevision:2,historyLockFrom:t,history:[...old.history.slice(0,k),...next.history.slice(k)]};
}
function verifyDonationMigration(old,next,k,step){
 if(k!==step||!sameDonationCity(iqCityExpected(old,step,next.branch),next.history[k]?.beforePlan))throw Error('Colonie ou connexion différente : mise à jour annulée, ancien guide conservé.');
 for(let j=0;j<k;j++){
  const a=old.history[j],b=next.history[j];
  if(!a||!b||!sameDonationCity(a,b)||JSON.stringify([a.t,a.stock,a.resources,a.ops,a.quantum.points,a.quantum.balance,a.ext])!==JSON.stringify([b.t,b.stock,b.resources,b.ops,b.quantum.points,b.quantum.balance,b.ext]))throw Error('Historique différent : ancien guide conservé. Ne recommencez pas les actions déjà réalisées.');
 }
 next.history=[...old.history.slice(0,k),...next.history.slice(k)];
 return next;
}

function sim(p,pol,detail=false,branch=[]){p={...p,manualVictory:0};if(p.fixedResourceIds){if(!Array.isArray(p.fixedResourceIds)||p.fixedResourceIds.length!==3||new Set(p.fixedResourceIds).size!==3||p.fixedResourceIds.some(id=>!RESOURCE_IDS.includes(id)))throw Error('Choix des ressources invalide');pol={...pol,fixedResourceIds:[...p.fixedResourceIds]};}return Number(p.strategyMode)===1?simDonations(p,pol,detail,branch):simMilitary(p,pol,detail,branch);}
function simDonations(p,pol,detail=false,branch=[]){p={...p,_conserveRules:pol.conservationRules||[],_conserveHarvest:pol.conservationHarvest||[]};const basePol=pol,donationMode=Number(p.strategyMode)===1,manualMode=!donationMode&&Number(p.manualVictory)===3;let massPhase=false,lateBought=0;const selectedResources=new Set();const late=basePol.lateCombat,lateOn=t=>!donationMode&&!!late&&t>=late.start-1e-8;let postRules=basePol.postRules||[];const blocked=(id,k)=>postRules.some(r=>r.id===id&&Math.abs(r.k-k)<1e-7);let manualPolicy=null;let pending=[null,null,null],manualBlock=new Set(),noWorkshop=new Set(),keepWorkshop=new Set(),applied=[];p={...p,hc:p.hc+p.bonusCFlat,hs:p.hs+p.bonusSFlat,intermediate:1,shards:Math.min(p.shards,affordableShards(p)),maxGoods:Math.min(p.maxGoods,MAX_RESOURCE_EXTENSIONS)};if(pol.anchorHall)p={...p,mobileHall:false};let rr=rng((pol.seed??pol.i)+100),stock=[p.coins,p.supplies,p.alloy],list=[],uid=1,ext=basePol.shardPlan?Math.min(p.shards,Math.max(0,basePol.shardPlan.ext)):p.fixed?p.shards:Math.min(p.shards,pol.shards),goods=0,resources=[p.stockR0,p.stockR1,p.stockR2,p.stockR3,p.stockR4].map(v=>v+p.resourceLots),history=[],gross=[0,0,0],steps=Math.floor(p.hours/p.interval),ops=[],hallNext=1,layout=[];let q={balance:aqMultiple(p.qaInitial),generated:0,wasted:0,spent:0,fights:0,points:0,wins:0,losses:0,recruited:0,recruitC:0,recruitS:0,troops:[p.army0,p.army1,p.army2,p.army3,p.army4,p.army5,p.army6].map((v,i)=>v+(i<5?p.armyLots:0)),travelSpent:0,travelDue:0,travelAccrued:0,carry:[0,0,0,0,0,0,0],winCarry:0,blocked:0,minBalance:p.qaInitial};if(donationMode)Object.assign(q,{donations:0,donationsCoins:0,donationsSupplies:0,donationsResources:0,donatedC:0,donatedS:0,donatedGoods:0,donationBlocked:0});const shardPlan=basePol.shardPlan||{ext,mode:0};let initialShardExt=ext;let shardBuild=0,shardProd=0,jointSpent=0,jointPlain=0,jointUsed=new Set(),shardBuildLog=[];const shardLeft=()=>p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]-shardBuild-shardProd;
let accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);
let currentVisitT=0;
const accelerationAllowed=()=>!shardPlan.visitOnly||shardPlan.visitOnly.some(t=>Math.abs(t-currentVisitT)<1e-6);
const allowanceAt=k=>{let hour=k*p.interval;if(!accelerationAllowed()||hour<(shardPlan.start??0)-1e-8)return 0;let fraction=hour<24-1e-8?(shardPlan.day1??1):hour<72-1e-8?Math.max(shardPlan.day1??1,shardPlan.day3??1):1;return Math.max(0,Math.min(shardLeft(),Math.floor(accelerationBudget*Math.min(fraction,shardPlan.totalFraction??1))-shardBuild-shardProd));};let hallCurrent=[p.hallX,p.hallY],displayPrior=null;let searchTrace=[],firstT3=null,combatLog=[],lastCombat=0,clock=0,hallDue=10/p.interval,mainIndex=0,visits=0,harvestTotals={optimized:0,delta:[0,0,0],net:[0,0,0],sales:0,builds:0};
let schedule=mainSchedule(p);let nextMain=t=>schedule.find(x=>x>t+1e-7)??p.hours;let priorMain=t=>schedule.filter(x=>x<=t+1e-7).at(-1)??0;let gap=t=>Math.max(0,nextMain(t)-t);let canShort=(t,ready)=>ready>t+1e-7&&ready<nextMain(t)-1e-7&&ready-t<=1+10/3600+1e-7;let oneHourEconomic=o=>['H','P'].includes(B[o.id].type)&&B[o.id].tier===2;
let needsVisit=o=>o.active===Infinity||(oneHourEconomic(o)&&!o.checked);
// Every one-hour project gets its own completion visit, even after an earlier short visit.
let plannedNext=(t,k)=>Math.min(nextMain(t),...list.filter(o=>needsVisit(o)&&canShort(t,o.readyAt*p.interval)).map(o=>o.readyAt*p.interval));let area=()=>150+16*ext;let sum=(v,w,k=1)=>v.map((x,i)=>x+k*w[i]);let refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25));let reserved=[0,0,0],savingReserve=[0,0,0],opTrace=[],harvestChecks=[],guideClock=0;let trace=(verb,o)=>{if(!detail)return;opTrace.push({index:ops.length,verb,o:{...o,reserve:o.reserve?[...o.reserve]:null},before:list.map(x=>({...x,reserve:x.reserve?[...x.reserve]:null})),stock:[...stock],reserved:[...reserved],k:guideClock,ext});};let release=o=>{if(o.reserve){reserved=sum(reserved,o.reserve,-1);o.reserve=null;}};let affords=c=>c.every((x,i)=>x<=stock[i]-reserved[i]+1e-8);let counts=()=>{let a=Array(B.length).fill(0);for(let o of list)a[o.id]++;return a};let econLog=null;let sell=o=>{if(iqProtectedSale(p,o,guideClock))throw Error('Conservation : vente protégée');if(donationMode&&B[o.id].cap>0&&o.active<=guideClock+1e-8){const cap=p.qaCap+p.bonusCap+stat(list,p,guideClock,true).cap-B[o.id].cap;if(q.balance>cap+1e-6)throw Error('Dons : la vente de ce bâtiment ferait dépasser la capacité AQ.');}if(econLog)econLog.push({verb:"sell",o:{...o}});trace("sell",o);release(o);stock=sum(stock,refund(B[o.id]));list=list.filter(x=>x.uid!==o.uid);ops.push('Vendre '+B[o.id].name+' (+'+refund(B[o.id]).join(' / ')+')')};let make=(id,k)=>{let b=B[id],readyAt=k+buildHours(id,p)/p.interval;let manual=['M','R'].includes(b.type);return {id,uid,readyAt,checked:false,active:manual?Infinity:b.tier===1&&b.qa===0?k:readyAt,next:manual?Infinity:readyAt+10/p.interval}};let buy=(o)=>{if(iqProtectedBuy(p,o,guideClock))throw Error('Conservation : achat protégé');if(basePol.fixedResourceIds&&RESOURCE_IDS.includes(o.id)&&!basePol.fixedResourceIds.includes(o.id))throw Error('Ressource non sélectionnée');if(donationMode&&['M','D'].includes(B[o.id].type))throw Error('Construction militaire interdite en mode dons');if(econLog)econLog.push({verb:"buy",o:{...o}});trace("buy",o);uid++;stock=sum(stock,B[o.id].cost,-1);list.push(o);if(o.reserve)reserved=sum(reserved,o.reserve);ops.push('Construire '+B[o.id].name+' (−'+B[o.id].cost.join(' / ')+')')};
let militaryMode=armyPlan(basePol);
function combatProfile(t){let red=0,blue=0;for(let o of list){let b=B[o.id];if(b.type==='D'&&o.active<=t/p.interval+1e-8){red+=b.red||0;blue+=b.blue||0;}}return {...p,iqDecorRed:red,iqDecorBlue:blue};}
function ml(t,ix){if(donationMode||manualMode)return 0;let m=iqBestEncounter(t,combatProfile(t),ix);return m.win>0?m.loss:8;}
function mt(t){return tierOrder(t,combatProfile(t),pol);}

function combatCoverage(t,end,except=-1,safety=1){if(manualMode)return Infinity;let capacity=0;for(let ix=0;ix<q.troops.length;ix++){if(ix===except||q.troops[ix]<8)continue;let m0=iqBestEncounter(t,combatProfile(t),ix),m1=iqBestEncounter(end,combatProfile(end),ix);if(m0.win<=0||m1.win<=0)continue;let loss=Math.max(m0.loss,m1.loss)*safety;if(loss<=1e-9)return Infinity;capacity+=Math.max(1,Math.floor((q.troops[ix]-7-q.carry[ix])/loss));}return capacity;}
function nextBattleDemand(t,k){let st=stat(list,p,k,true),dt=gap(t),rate=p.qaRate+p.bonusAQ+st.qa,cap=p.qaCap+p.bonusCap+st.cap;return Math.max(0,Math.floor(((manualMode?q.balance+rate*dt:Math.min(cap,q.balance+rate*dt))-q.travelDue-p.travelDaily*dt/24-p.qaReserve)/p.combatCost));}
function reserveTarget(t,k,ix){if(manualMode||militaryMode==='demand')return 0;let safety=armySafety(militaryMode),end=nextMain(t),expected=nextBattleDemand(t,k);let deficit=Math.max(0,expected-combatCoverage(t,end,ix,safety));if(!deficit)return 0;let loss=Math.max(ml(t,ix),ml(end,ix));return 8+Math.ceil(Math.max(0,deficit-1)*loss*safety+q.carry[ix]);}
function currentDemand(t,k){return Math.max(0,Math.floor((q.balance-q.travelDue-p.qaReserve)/p.combatCost));}
// Optional, adaptive military forecast. Forecasts are not hard reservations and never consume actual stock.
const forecastOn=t=>!donationMode&&!manualMode&&!!basePol.milForecast&&t>=basePol.milForecast.start-1e-8&&t<p.hours-1e-8;
let forecastCache=new Map();
function forecastRows(t){
 const pp=combatProfile(t),key=[t,pp.iqDecorRed,pp.iqDecorBlue].join('|');
 if(forecastCache.has(key))return forecastCache.get(key);
 let rows=[],previous=t;
 for(const when of schedule.filter(x=>x>t+1e-7)){
  let candidates=ART.map((art,tier)=>{
   let m=iqBestEncounter(when,pp,art.ix),lot=art.lots.at(-1),c=m.loss*lot[1]/lot[0],s=m.loss*lot[2]/lot[0];
   return {tier,win:m.win,loss:m.loss,c,s,score:m.win>0?(c+s+3500)/m.win+(1-m.win)*20000:1e12};
  }).sort((a,b)=>a.score-b.score);
  let best=candidates[0];
  rows.push({...best,when,dt:when-previous});previous=when;
 }
 if(forecastCache.size>100)forecastCache.clear();forecastCache.set(key,rows);return rows;
}
function militaryForecast(t,st,cash=stock,rows=forecastRows(t)){
 let balance=q.balance,need=[0,0],deficit=[0,0],produced=[0,0],worstWin=1,attempts=0,wins=0;
 const factor=basePol.milForecast?.reserve??1;
 for(const row of rows){
  const recharge=(p.qaRate+p.bonusAQ+st.qa)*row.dt;
  balance=Math.min(p.qaCap+p.bonusCap+st.cap,balance+recharge);
  const travel=p.travelDaily*row.dt/24;balance=Math.max(0,balance-travel);
  const n=Math.max(0,Math.floor((balance-p.qaReserve)/p.combatCost));balance-=n*p.combatCost;
  attempts+=n;wins+=n*row.win;worstWin=Math.min(worstWin,row.win);
  // One projected main harvest, subject to the actual detailed replay.
  produced[0]+=st.prod[0];produced[1]+=st.prod[1];
  need[0]+=n*row.c*factor;need[1]+=n*row.s*factor;
  for(let j=0;j<2;j++)deficit[j]=Math.max(deficit[j],need[j]-Math.max(0,cash[j]-reserved[j])-produced[j]);
 }
 return {need,deficit,produced,worstWin,attempts,wins};
}
function forecastDeficit(f){return f.deficit.reduce((sum,x,j)=>sum+Math.max(0,x)/Math.max(250000,f.need[j]),0);}

function lateDecor(t,k,max,log){
 if(!lateOn(t)||!late.decor||max<1)return null;
 const pp=combatProfile(t),side=iqPreferredSide(pp,2).side,art=UNIT_STATS.map((_,ix)=>ix).filter(ix=>q.troops[ix]>=8||ART.some((a,i)=>a.ix===ix&&!manualBlock.has(i)&&!pending[i]&&list.some(o=>o.id===a.id&&o.active<=k)));
 if(!art.length)return null;
 const metric=profile=>art.map(ix=>iqBestEncounter(t,profile,ix,max)).sort((a,b)=>b.win-a.win||a.loss-b.loss)[0];
 const base=metric(pp);if(base.win>=1-1e-9&&base.loss<=.01)return null;
 const candidates=[],used=stat(list,p).area,free=Math.max(0,area()-used),groups=[[]];
 if((t>=p.hours-1e-7||basePol.milSurplus&&t>=p.hours-12&&stock[0]>3000000&&stock[1]>2000000)&&late.liquidate){
   let pool=list.filter(o=>B[o.id].type==='P'&&o.active<=k&&!o.reserve).sort((a,b)=>B[b.id].area-B[a.id].area);for(let n of [1,2,4,8,16])if(pool.length)groups.push(pool.slice(0,n));
 }
 for(let rem of groups){
   let rest=list.filter(o=>!rem.includes(o)),space=free+rem.reduce((a,o)=>a+B[o.id].area,0),back=rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),money=sum(sum(stock,reserved,-1),back);
   const cashNeed=late.reserve*max*Math.max(1,base.loss)*7000,supNeed=late.reserve*max*Math.max(1,base.loss)*6000;
   for(let id of IQ_DECOR_IDS.filter(id=>B[id][side]>0)){
     let b=B[id],limit=Math.min(48,Math.floor(space/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,money[i]-[cashNeed,supNeed,0][i])/c):Infinity));
     for(let n of [...new Set([Math.min(limit,4),Math.min(limit,12),limit])]){
       if(n<1)continue;let proposed={...pp,iqDecorRed:pp.iqDecorRed+b.red*n,iqDecorBlue:pp.iqDecorBlue+b.blue*n},m=metric(proposed),winGain=m.win-base.win,lossGain=base.loss-m.loss;
       if(winGain< -1e-9||winGain<1e-9&&lossGain<=.01)continue;
       candidates.push({id,n,rem,rest,score:winGain*10000+lossGain*10-n*.001,win:m.win,loss:m.loss});
     }
   }
 }
 candidates.sort((a,b)=>b.score-a.score);
 for(let c of candidates.slice(0,20)){
   let adds=Array.from({length:c.n},(_,i)=>({...make(c.id,k),uid:uid+i}));
   if(!pack([...c.rest,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1],mobileHall:false},true))continue;
   for(let o of c.rem)sell(o);for(let o of adds)buy(o);
   if(log)log.push('Fin d’incursion : attendre 5 s avant combat ; '+c.n+' × '+B[c.id].name+' ; victoire estimée '+Math.round(base.win*100)+' → '+Math.round(c.win*100)+' %.');
   return adds;
 }
 return null;
}

function persistentCombatDecor(t,k,max,log){
 const plan=basePol.persistentDecor;if(!plan||manualMode||donationMode||t+1e-8<plan.start)return [];
 const dt=p.hours-t,base=stat(list,p,k,true),pp=combatProfile(t),side=iqPreferredSide(pp,2).side;
 const free=area()-base.area,ids=IQ_DECOR_IDS.filter(id=>B[id][side]>0).sort((a,b)=>{let x=B[a],y=B[b];return y[side]/(y.cost[0]+y.cost[1]+y.cost[2]*150)-x[side]/(x.cost[0]+x.cost[1]+x.cost[2]*150);}).slice(0,3);
 const art=ART.filter((a,i)=>q.troops[a.ix]>=8||(!manualBlock.has(i)&&!pending[i]&&list.some(o=>o.id===a.id&&o.active<=k)));
 if(!art.length)return [];
 // Evaluate current combat capacity and future difficulty with the same tactical model as fights.
 const dates=[{t,n:max}];let prev=t;
 for(const when of schedule.filter(x=>x>t+1e-7&&x<=Math.min(p.hours,t+plan.horizon)+1e-7)){
   dates.push({t:when,n:Math.max(0,Math.floor(Math.min(p.qaCap+p.bonusCap+base.cap,(p.qaRate+p.bonusAQ+base.qa)*(when-prev))/p.combatCost))});prev=when;
 }
 const estimate=(red,blue)=>{
  const profile={...pp,iqDecorRed:red,iqDecorBlue:blue};
  let wins=0,c=0,s=0,firstC=0,firstS=0;
  for(let i=0;i<dates.length;i++){let d=dates[i];if(d.n<1)continue;
    let available=i===0?art:ART;
    let opts=available.map(a=>{let m=iqBestEncounter(d.t,profile,a.ix,d.n),lot=a.lots.at(-1),c=m.loss*lot[1]/lot[0],s=m.loss*lot[2]/lot[0];return {win:m.win,c,s,rank:(1-m.win)*80000+c+s};}).sort((a,b)=>a.rank-b.rank);
    const m=opts[0];wins+=d.n*m.win;c+=d.n*m.c;s+=d.n*m.s;if(i===0){firstC=d.n*m.c;firstS=d.n*m.s;}
  }
  return {wins,c,s,firstC,firstS};
 };
 const old=estimate(base.red,base.blue),nTotal=dates.reduce((s,d)=>s+d.n,0);if(nTotal===0||old.wins>=nTotal-1e-8&&old.c+old.s<1000)return [];
 const groups=[[]],pool=list.filter(o=>o.active<=k&&!o.reserve&&B[o.id].type==='P').sort((a,b)=>{let A=B[a.id],C=B[b.id];return (A.ps+A.bs*1000)/A.area-(C.ps+C.bs*1000)/C.area;});
 if(t>=p.hours-plan.sellHours||old.wins<nTotal*.8&&dt<=96){
   for(let n of [1,2,4,8,12,20])if(pool.length)groups.push(pool.slice(0,n));
   // In the closing session only, culture no longer produces future actions.
   if(dt<.01){let cul=list.filter(o=>o.active<=k&&B[o.id].type==='C').sort((a,b)=>B[b.id].area-B[a.id].area);for(let n of [1,2,4,8,16,24])if(cul.length)groups.push(cul.slice(0,n));}
 }
 const cache=new Map(),candidates=[];
 for(const rem of groups){
   const rest=list.filter(o=>!rem.includes(o)),st=stat(rest,p,k,true),space=free+rem.reduce((a,o)=>a+B[o.id].area,0),money=sum(sum(stock,reserved,-1),rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]));
   if(st.free<0)continue;
   for(const id of ids){const b=B[id],limit=Math.min(plan.max,Math.floor(space/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,money[i])/c):Infinity));if(limit<1)continue;
     for(let n of new Set([1,Math.min(3,limit),Math.min(8,limit),Math.min(16,limit),limit])){
      let red=base.red+b.red*n,blue=base.blue+b.blue*n,key=red+'|'+blue,m=cache.get(key);if(!m){m=estimate(red,blue);cache.set(key,m);}
      const cost=b.cost.map(c=>c*n);
      // Preserve enough money for the immediately upcoming recruitment, not the pre-decoration loss rate.
      if(money[0]-cost[0]<Math.min(m.firstC*plan.reserve,Math.max(0,money[0]*.85))||money[1]-cost[1]<Math.min(m.firstS*plan.reserve,Math.max(0,money[1]*.85)))continue;
      const back=rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1),futureHarvests=Math.floor(dt/12),lostProduction=Math.max(0,base.prod[0]-st.prod[0])+Math.max(0,base.prod[1]-st.prod[1]),lostAlloy=Math.max(0,base.prod[2]-st.prod[2]);
      let savings=old.c+old.s-m.c-m.s,winGain=m.wins-old.wins;
      const opportunity=rem.reduce((a,o)=>a+B[o.id].qa*dt/p.combatCost,0);
      const score=(winGain-opportunity)*plan.winValue+savings-net[0]-net[1]-net[2]*150-(lostProduction+lostAlloy*150)*futureHarvests*plan.economy;
      if(score>0&&winGain>=-1e-8)candidates.push({id,n,rem,rest,score,winGain});
     }
   }
 }
 candidates.sort((a,b)=>b.score-a.score);
 for(const c of candidates.slice(0,12)){
   const adds=Array.from({length:c.n},(_,i)=>({...make(c.id,k),uid:uid+i,persistentMilitary:true}));
   if(!pack([...c.rest,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))continue;
   for(const o of c.rem)sell(o);for(const o of adds)buy(o);
   if(log)log.push('Attendre 5 s que les décorations soient actives.');
   return adds;
 }
 return [];
}

function iqCombatDecor(t,k,max,log){if(manualMode)return [];if(basePol.persistentDecor)return persistentCombatDecor(t,k,max,log);
 let extra=lateDecor(t,k,max,log);if(extra)return extra;
 const mode=basePol.milDecor??0;
 if(!mode||max<8)return [];
 let existing=stat(list,p,k,true),free=Math.max(0,area()-existing.area);
 if(!free)return [];
 const side=iqPreferredSide(p,2),order=tierOrder(t,p,pol);
 let art=order.map(i=>ART[i]).find(a=>q.troops[a.ix]>=8||list.some(o=>o.id===a.id&&o.active<=k));
 if(!art)return [];
 const ref=iqBestEncounter(t,p,art.ix,max),lot=art.lots.at(-1),unitCost=(lot[1]+lot[2])/lot[0];
 if(ref.loss<=.05)return [];
 // Try bounded bundles, using the preferred colour. No building can replace an occupied case.
 const ids=IQ_DECOR_IDS.filter(id=>B[id][side.side]>0).sort((a,b)=>{let x=B[a],y=B[b];return y[side.side]/(y.cost[0]+y.cost[1]+y.cost[2]*50)-x[side.side]/(x.cost[0]+x.cost[1]+x.cost[2]*50);});
 const testIds=mode===1?ids.slice(0,1):mode===2?ids.filter(id=>B[id].area===1).slice(0,1):ids.slice(0,3);
 let best=null,originalRed=p.iqDecorRed||0,originalBlue=p.iqDecorBlue||0;
 for(let id of testIds){let b=B[id],limit=Math.min(Math.floor(free/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,stock[i]-reserved[i])/c):Infinity),mode===1?8:mode===2?16:24);
  if(limit<1)continue;
  for(let n of [...new Set([Math.min(limit,mode===1?4:8),limit])]){
   if(n<1)continue;let cost=b.cost.map(c=>c*n);
   if(!affords(cost))continue;
   let proposed=[...list,...Array.from({length:n},(_,i)=>({...make(id,k),uid:uid+i}))];
   if(!pack(proposed,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1],mobileHall:false},true))continue;
   p.iqDecorRed=originalRed+b.red*n;p.iqDecorBlue=originalBlue+b.blue*n;
   let improved=iqBestEncounter(t,p,art.ix,max);
   p.iqDecorRed=originalRed;p.iqDecorBlue=originalBlue;
   let back=refund(b),net=cost.map((c,i)=>c-n*back[i]);
   let gain=((ref.loss-improved.loss)*unitCost+Math.max(0,improved.win-ref.win)*unitCost*8)*max-net[0]-net[1]-net[2]*50;
   if(gain>0&&(!best||gain>best.gain))best={id,n,gain,b,loss:improved.loss};
  }
 }
 if(!best)return [];
 let added=[];for(let i=0;i<best.n;i++){let o=make(best.id,k);buy(o);added.push(o);}
 p.iqDecorRed=originalRed+best.b.red*best.n;p.iqDecorBlue=originalBlue+best.b.blue*best.n;
 if(log)log.push('Attendre 5 s : décorations militaires actives. Bonus rouge +'+(best.b.red*best.n)+' % / bleu +'+(best.b.blue*best.n)+' %.');
 return added;
}

function donationSafeBalance(t,k,until){
 let balance=Infinity,generated=0;
 const ticks=hourlyTicks(t,until),tickSet=new Set(ticks);
 const times=[...new Set([t,...ticks,...list.filter(o=>Number.isFinite(o.active)&&o.active*p.interval>t+1e-8&&o.active*p.interval<until-1e-8).map(o=>o.active*p.interval),until])].sort((a,b)=>a-b);
 for(const end of times){const st=stat(list,p,end/p.interval+1e-9,true),cap=aqMultiple(p.qaCap+p.bonusCap+st.cap);if(tickSet.has(end))generated+=aqMultiple(p.qaRate+p.bonusAQ+st.qa);balance=Math.min(balance,cap-generated);}
 return balance;
}
function donate(t,k,log,final=false,main=false,safetyOnly=false,opening=false){
 const st=stat(list,p,k,true),cap=p.qaCap+p.bonusCap+st.cap;
 if(q.balance>cap+1e-6)throw Error('Plafond AQ dépassé pendant la connexion (dons).');
 const travel=aqMultiple(Math.min(q.travelDue,Math.max(0,q.balance-p.qaReserve)));q.travelDue-=travel;q.travelSpent+=travel;q.balance-=travel;q.spent+=travel;
 const before=q.balance,cost=p.combatCost,price=iqDonationCost(p,t),goodsPrice=iqDonationCost(p,t,true),dt=gap(t),rate=p.qaRate+p.bonusAQ+st.qa;
 const max=Math.max(0,Math.floor((q.balance-p.qaReserve)/cost+1e-9)),until=final?t:plannedNext(t,k),safe=final?0:donationSafeBalance(t,k,until),urgent=final?max:Math.min(max,Math.max(0,Math.ceil((q.balance-safe-1e-6)/cost)));
 const factor=pol.donationReserveFactor??basePol.donationReserveFactor??clamp(.65+(pol.cost||1)*.5,.4,2),early=Math.max(0,1-t/156);
 const floor=opening?[0,Math.min(50000,Math.max(0,stock[1]-reserved[1]))]:final||safetyOnly?[0,0]:[Math.round((180000*early+25000)*factor),Math.round((85000*early+20000)*factor)];
 const target=final||opening?max:safetyOnly||!main?urgent:Math.min(max,Math.max(urgent,Math.floor(max*(t<48?(pol.donationSpendEarly??basePol.donationSpendEarly??(.35+.55*(pol.initial??.5))):1))));
 const priority=pol.donationPriority??basePol.donationPriority??(pol.benchmarkFamily==='coins'?'coins':pol.benchmarkFamily==='supplies'?'supplies':(['auto','coins','supplies'][Math.abs(pol.i||0)%3]));
 const rows=[];let n=0,points=0;
 const available=j=>Math.max(0,stock[j]-reserved[j]-floor[j]);
 const goodsReserve=final||goods>=p.maxGoods||t>=p.hours-24?0:PRICE[goods]||0;
 function record(resource,count,amount){if(count<=0)return;n+=count;let gain=count*p.pointsWin;points+=gain;q.balance-=count*cost;q.spent+=count*cost;q.points+=gain;let row=rows.find(d=>d.resource===resource);if(row){row.count+=count;row.amount+=amount;row.points+=gain;}else rows.push({resource,count,amount,mult:1,points:gain});}
 function pay(j,count){count=Math.min(count,Math.floor(available(j)/price),target-n);if(count<=0)return;const amount=count*price;stock[j]-=amount;if(j===0){q.donatedC+=amount;q.donationsCoins+=count;}else{q.donatedS+=amount;q.donationsSupplies+=count;}record(j===0?'pièces quantiques':'marchandises quantiques',count,amount);}
 // Auto: use the currency with the larger usable surplus relative to economic investment needs.
 // Specialised strategies prefer a currency but may fall back on the other to avoid losing AQ.
 const weight=phaseWeights(p,k,pol),need=[Math.max(50000,st.prod[0]*.5)*Math.max(.25,weight[0]*pol.c),Math.max(50000,st.prod[1]*.5)*Math.max(.25,weight[1]*pol.s)];
 if(priority==='coins'||priority==='supplies'){let j=priority==='coins'?0:1;pay(j,target-n);pay(1-j,target-n);}
 else while(n<target){let j=available(0)/need[0]>=available(1)/need[1]?0:1;if(available(j)<price)j=1-j;if(available(j)<price)break;pay(j,1);}
 // Do not build donation-only workshops: preserve goods for expansion, use surplus already owned only.
 if(p.donationGoodsEnabled!==0&&n<target)for(let j of [0,1,2,3,4].sort((a,b)=>Number(!!basePol.fixedResourceIds?.includes(RESOURCE_IDS[a]))-Number(!!basePol.fixedResourceIds?.includes(RESOURCE_IDS[b]))||resources[b]-resources[a])){let count=Math.min(target-n,Math.floor(Math.max(0,resources[j]-goodsReserve)/goodsPrice));if(count<=0)continue;let amount=count*goodsPrice;resources[j]-=amount;q.donatedGoods+=amount;q.donationsResources+=count;record(RESOURCE_NAMES[j],count,amount);}
 q.donationBlocked+=Math.max(0,urgent-n);q.donations+=n;q.minBalance=Math.min(q.minBalance,q.balance);
 if(log)for(const d of rows)log.push('Dons : '+d.count+' × '+d.resource+' — '+d.amount.toLocaleString('fr-FR')+' au total ; '+d.points+' points IQ.');
 const ev={t,before,after:q.balance,n,win:0,lost:0,recr:[0,0,0],spend:[0,0],used:n*cost,points,nodes:{},defeats:0,troops:[...q.troops],modelWin:1,modelWounded:0,donation:true,donationRows:rows,donationPriority:priority};
 if(detail)combatLog.push(ev);
 return ev;
}

function fight(t,k,log,final=false,recruitOnly=false){let capNow=p.qaCap+p.bonusCap+stat(list,p,k,true).cap;if(!manualMode&&q.balance>capNow){q.wasted+=q.balance-capNow;q.balance=aqMultiple(capNow);}let travel=recruitOnly?0:aqMultiple(Math.min(q.travelDue,Math.max(0,q.balance-p.qaReserve)));q.travelDue-=travel;q.travelSpent+=travel;q.balance-=travel;q.spent+=travel;if(log&&travel>0)log.push(`H+${t.toFixed(2)} : prévoir ${Math.round(travel)} AQ pour les déplacements (estimation)`);let before=q.balance,used=0,n=0,win=0,lost=0,referenceWins=0,referenceWounded=0,recr=[0,0,0],spend=[0,0],cost=p.combatCost,active=id=>list.some(o=>o.id===id&&o.active<=k);let max=recruitOnly?0:Math.max(0,Math.floor((q.balance-p.qaReserve)/cost));if(manualMode){const n=max,expected=n;q.balance-=n*cost;q.spent+=n*cost;q.fights+=n;q.winCarry+=expected;const win=Math.floor(q.winCarry+1e-9);q.winCarry-=win;q.wins+=win;q.points+=win*p.pointsWin;q.minBalance=Math.min(q.minBalance,q.balance);const ev={t,before,after:q.balance,n,win,lost:0,recr:[0,0,0],spend:[0,0],used:n*cost,points:win*p.pointsWin,nodes:{},defeats:n-win,troops:[...q.troops],modelWin:1,modelWounded:0,conditional:true};if(detail)combatLog.push(ev);if(log&&n)log.push('Combats à réaliser : '+n+' (potentiel maximal : '+win+' victoires, zéro perte ; recrutement uniquement à la demande).');return ev;}let events=[];let mark=(type,tier,lot)=>{if(!log)return;let prev=events.at(-1);if(type==='recruit'){if(prev?.type===type&&prev.tier===tier&&prev.lot[0]===lot[0])prev.count++;else events.push({type,tier,lot,count:1});}else if(prev?.type==='fight'&&prev.tier===tier)prev.count++;else events.push({type:'fight',tier,count:1});};let buyUnits=(tier,need)=>{let {ix,id,lots:price}=ART[tier];if(!active(id)||manualBlock.has(tier)||pending[tier])return;while(q.troops[ix]<need){let left=need-q.troops[ix];let lot;if(militaryMode==='legacy'||militaryMode==='stock'){lot=[...price].reverse().find(x=>x[0]<=(tier===2?left:left+9)&&affords([x[1],x[2],0]));}else{let feasible=price.filter(x=>affords([x[1],x[2],0]));lot=basePol.milLean?feasible.filter(x=>x[0]>=left).sort((a,b)=>(a[1]+a[2])-(b[1]+b[2]))[0]||feasible.at(-1):feasible.find(x=>x[0]>=left)||feasible.at(-1);}if(!lot)break;stock[0]-=lot[1];stock[1]-=lot[2];q.troops[ix]+=lot[0];q.recruited+=lot[0];q.recruitC+=lot[1];q.recruitS+=lot[2];recr[tier]+=lot[0];spend[0]+=lot[1];spend[1]+=lot[2];mark("recruit",tier,lot);}};
let activeDecor=combatProfile(t);p.iqDecorRed=activeDecor.iqDecorRed;p.iqDecorBlue=activeDecor.iqDecorBlue;
let decor=iqCombatDecor(t,k,max,log),early=false,lossFor=ix=>ml(t,ix),order=mt(t),nodeEvents={};
q.nodeStats=q.nodeStats||{};q.nodeDayStats=q.nodeDayStats||{};
const day=iqDifficulty(t),dayCounts=q.nodeDayStats[day]||(q.nodeDayStats[day]={}),pp=combatProfile(t),duration=day===0?16:day===11?8:24,
 demand=Math.max(max,Math.ceil((q.balance+(p.qaRate+p.bonusAQ+stat(list,p,k,true).qa)*duration)/cost)),
 options=UNIT_STATS.map((_,ix)=>iqEncounterOptions(t,pp,ix,demand));
for(let i=0;i<max;i++){
 let get=ix=>iqChooseEncounter(options[ix],dayCounts),rank=ix=>forecastOn(t)?(()=>{const m=get(ix),a=ART.find(a=>a.ix===ix),lot=a?.lots.at(-1),c=lot?lot[1]/lot[0]:5000,s=lot?lot[2]/lot[0]:4000,pressure=clamp((stock[0]+100000)/(stock[1]+100000)/1.2,.3,5);return (1-m.win)*50000+(m.loss*(c+s*pressure)+3500)/Math.max(.001,m.win);})():lateOn(t)?(1-get(ix).win)*1e9+get(ix).loss*1000+get(ix).rank/1e6:basePol.milReliable?(1-get(ix).win)*basePol.milReliable+get(ix).rank:get(ix).rank;
 let ix=q.troops.map((n,j)=>j).filter(j=>q.troops[j]>=8&&get(j).win>0).sort((a,b)=>rank(a)-rank(b))[0];
 if(lateOn(t)&&late.canon||basePol.milReliable){for(let tier of [...order].sort((a,b)=>rank(ART[a].ix)-rank(ART[b].ix))){let a=ART[tier];if(!active(a.id)||get(a.ix).win<=0||ix!==undefined&&rank(a.ix)>=rank(ix)-1e-8)continue;buyUnits(tier,8);if(q.troops[a.ix]>=8){ix=a.ix;break;}}}if(ix===undefined){for(let tier of [...order].sort((a,b)=>rank(ART[a].ix)-rank(ART[b].ix))){let art=ART[tier];if(get(art.ix).win<=0)continue;buyUnits(tier,8);if(q.troops[art.ix]>=8){ix=art.ix;break;}}}
 if(ix===undefined){q.blocked+=max-i;break;}
 let estimate=get(ix);let category=estimate.category;mark('fight',category+'|'+ix);q.balance-=cost;q.spent+=cost;used+=cost;n++;q.fights++;referenceWins+=estimate.win;referenceWounded+=estimate.wounded||0;q.winCarry+=estimate.win;let won=q.winCarry>=1-1e-9;
 if(won){q.winCarry=Math.max(0,q.winCarry-1);q.wins++;win++;q.points+=p.pointsWin;}
 let loss;if(won){q.carry[ix]+=estimate.winLoss;loss=Math.min(8,Math.floor(q.carry[ix]+1e-9));q.carry[ix]-=loss;}else{loss=8;}
 q.troops[ix]-=loss;q.losses+=loss;lost+=loss;
 for(let x of [q.nodeStats[category]||(q.nodeStats[category]={attempts:0,wins:0,losses:0}),nodeEvents[category]||(nodeEvents[category]={attempts:0,wins:0,losses:0})]){x.attempts++;x.wins+=Number(won);x.losses+=loss;}
 dayCounts[category]=(dayCounts[category]||0)+1;
}
if(!final&&!early){if(basePol.milLean){const chosen=[...order].filter(tier=>active(ART[tier].id)&&!manualBlock.has(tier)&&!pending[tier]&&getReady(tier)).sort((a,b)=>{const x=iqBestEncounter(t,pp,ART[a].ix),y=iqBestEncounter(t,pp,ART[b].ix);return (1-x.win)*50000+x.rank-((1-y.win)*50000+y.rank);})[0];function getReady(tier){return iqBestEncounter(t,pp,ART[tier].ix).win>0;}if(chosen!==undefined){const a=ART[chosen];buyUnits(chosen,reserveTarget(t,k,a.ix));}}else if(militaryMode==='legacy'){let rate=p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,expected=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost);for(let tier of order)if(active(ART[tier].id))buyUnits(tier,Math.max(8,p.armyReserve)+Math.ceil(expected*lossFor(ART[tier].ix)*p.reserveSafety));}else if(militaryMode!=='demand'){for(let tier of order){let a=ART[tier];if(active(a.id)&&!manualBlock.has(tier)&&!pending[tier]){buyUnits(tier,reserveTarget(t,k,a.ix));break;}}}}q.minBalance=Math.min(q.minBalance,q.balance);let ev={t,before,after:q.balance,n,win,lost,recr,spend,used,points:win*p.pointsWin,nodes:nodeEvents,defeats:n-win,troops:[...q.troops],modelWin:n?referenceWins/n:1,modelWounded:n?referenceWounded/n:0};if(detail)combatLog.push(ev);if(log){for(let e of events){if(e.type==='recruit')log.push(`Produire ${e.count*e.lot[0]} ${ART[e.tier].name} (${e.count} lot(s) de ${e.lot[0]} ; −${e.count*e.lot[1]} pièces / ${e.count*e.lot[2]} marchandises) : lancer, attendre 1 s et récupérer chaque lot.`);else {const [node,ix]=String(e.tier).split('|'),names=['mercenaires','cavaliers lourds','archers montés','catapultes','infanteries en armure','trébuchets','canons'];log.push(`Effectuer ${e.count} combat(s) — 8 ${names[Number(ix)]||'unités'} — ${iqNodeLabel(node)} ou nœud militaire équivalent — ${e.count*cost} AQ.`);}}if(n)log.push(`Bilan des combats : ${win} victoires estimées, ${n-win} défaites estimées, ${lost} unités perdues, ${win*p.pointsWin} points IQ.`);if(n&&referenceWins<n-1e-8)log.push('Modèle militaire : '+Math.round(100*referenceWins/n)+' % de victoires estimées (modèle tactique hexagonal simplifié, compositions estimées).');if(n<max)log.push(`H+${t.toFixed(2)} : armée insuffisante : ${max-n} combats reportés`);}
 if(decor.length&&!basePol.persistentDecor){for(let o of decor)sell(o);}p.iqDecorRed=0;p.iqDecorBlue=0;
 return ev;}
let lastHourlyCredit=0;
function advance(from,to,k,log){
 const ticks=hourlyTicks(from,to);
 let travel=Math.max(0,Math.floor((to*p.travelDaily/24+1e-7)/10)*10-q.travelAccrued);
 q.travelDue+=travel;q.travelAccrued+=travel;
 for(const hour of ticks){
  if(hour<=lastHourlyCredit)continue;
  if(hour!==lastHourlyCredit+1)throw Error("Heure de recharge manquante");
  lastHourlyCredit=hour;
  let st=stat(list,p,hourlyAQReady(p,hour),true),generated=aqMultiple(p.qaRate+p.bonusAQ+st.qa),cap=aqMultiple(p.qaCap+p.bonusCap+st.cap);
  q.generated+=generated;
  if(manualMode){q.balance+=generated;fight(hour,hour/p.interval,log,false,false);continue;}
  {let overflow=Math.max(0,q.balance+generated-cap);if(donationMode&&overflow>1e-6)throw Error('Dons : saturation AQ entre deux connexions.');q.wasted+=donationMode?0:overflow;q.balance=Math.min(cap,q.balance+generated);}
 }
}

function workshop(id,k,extra=[0,0,0]){const ap=iqAnticipationConfig(basePol,k*p.interval);if(ap&&B[id].type==='R'&&extra.some(x=>x>0)){if(k*p.interval<ap.delayUntil-1e-7)return false;if(ap.reserve)extra=sum(extra,[ap.reserve,Math.floor(ap.reserve/2),0]);}if(RESOURCE_IDS.includes(id)&&(basePol.fixedResourceIds?!basePol.fixedResourceIds.includes(id):!selectedResources.has(id)&&selectedResources.size>=3))return false;let b=B[id],now=stat(list,p,k,true),o=make(id,k);if(b.type==='R')o.reserve=[...extra];let ok=(rem)=>{let rest=list.filter(x=>!rem.includes(x)),back=rem.reduce((v,x)=>sum(v,refund(B[x.id])),[0,0,0]),net=sum(sum(b.cost,extra),back,-1);return affords(net)&&stat(rest,p,k,true).free>=-b.pop&&pack([...rest,o],ext,p,true);};let options=[[]];let pool=list.filter(o=>o.active<=k&&['P','C'].includes(B[o.id].type)).sort((a,b)=>{let A=B[a.id],B0=B[b.id];return (A.tier*1000+A.qa+A.pc/1000+A.ps/1000)-(B0.tier*1000+B0.qa+B0.pc/1000+B0.ps/1000)}).slice(0,12);for(let i=0;i<pool.length;i++){options.push([pool[i]]);for(let j=i+1;j<pool.length;j++){options.push([pool[i],pool[j]]);for(let l=j+1;l<pool.length&&l<j+4;l++)options.push([pool[i],pool[j],pool[l]])}}let tested=new Set();for(let rem of options.sort((a,b)=>a.length-b.length)){let key=rem.map(x=>x.id).sort((a,b)=>a-b).join(',');if(tested.has(key))continue;tested.add(key);if(ok(rem)){for(let x of rem)sell(x);buy(o);if(RESOURCE_IDS.includes(id))selectedResources.add(id);return true}}return false;}
function activate(k){let opened=[],economic=[];for(let o of list){if(o.active===Infinity&&o.readyAt<=k+1e-8){o.active=k;o.next=Infinity;opened.push(B[o.id].name);}if(oneHourEconomic(o)&&!o.checked&&o.readyAt<=k+1e-8){o.checked=true;economic.push(B[o.id].name);}}if(opened.length){let counts={};for(let n of opened)counts[n]=(counts[n]||0)+1;ops.push('Actualiser la colonie : '+Object.entries(counts).map(([n,c])=>c+' × '+n).join(', ')+' prêt(s) à être utilisé(s).');}if(economic.length){let counts={};for(let n of economic)counts[n]=(counts[n]||0)+1;ops.push('Chantiers terminés : '+Object.entries(counts).map(([n,c])=>c+' × '+n).join(', ')+'.');}return economic.length>0;}
// Five seconds of waiting in the same visit, not an hour or an overnight delay.
function finishFast(k){let due=list.filter(o=>o.id===30&&o.active===Infinity&&o.readyAt>k+1e-8&&o.readyAt<=k+5/3600/p.interval+1e-8);if(!due.length)return k;let end=Math.max(...due.map(o=>o.readyAt));if(end*p.interval>=nextMain(k*p.interval)-1e-8)return k;ops.push('Attendre 5 s et actualiser la colonie avant de recruter.');advance(k*p.interval,end*p.interval,k,ops);activate(end);return end;}
function canRushBuild(o,k,paired=false){
 const b=B[o.id];if(b.tier===1||b.tier===2&&(!paired||shardPlan.noT2)||shardPlan.noBuild||o.readyAt<=k+1e-8)return false;
 return !(shardPlan.blockBuild||[]).some(x=>x.uid===o.uid&&x.id===o.id&&Math.abs(x.k-k)<1e-7);
}
function logRush(o,k){shardBuildLog.push({uid:o.uid,id:o.id,k,tier:B[o.id].tier});}
function shardActions(k,kind){
 const mode=shardPlan.mode||0, hour=k*p.interval;
 if(!mode||hour>Math.min(p.hours-10,shardPlan.until||48)||allowanceAt(k)<10)return [0,0,0];
 if(kind==='build'&&!(mode&1)||kind==='prod'&&!(mode&2))return [0,0,0];
 const st=stat(list,p,k,true),pw=phaseWeights(p,k,pol), w=pw.map((x,i)=>Math.max(.05,x)/Math.max(i===2?100:50000,stock[i]+st.prod[i]/2));
 const value=b=>harvestYield(b,st).reduce((a,x,i)=>a+x*w[i],0);
 let count=0,g=[0,0,0], options=list.filter(o=>{const b=B[o.id];return ['H','P','C'].includes(b.type)&&(kind==='build'?canRushBuild(o,k,false)&&(shardPlan.tier===0||shardPlan.tier===b.tier):['H','P'].includes(b.type)&&o.active<=k+1e-8&&o.next>=k+9.99/p.interval);}).map(o=>{let b=B[o.id],fee=(kind==='build'?[0,10,25,50]:[0,50,75,95])[b.tier],rank=kind==='prod'?value(b)/fee:(value(b)+b.qa*p.qaWeight/1000+b.e/Math.max(100,st.pop)*.1)*(o.readyAt-k)*p.interval/fee;return {o,b,fee,rank};}).sort((a,b)=>b.rank-a.rank||a.o.uid-b.o.uid);
 for(const {o,b,fee,rank} of options){if(fee>allowanceAt(k)||rank<=0)continue;
 if(kind==='build'){logRush(o,k);shardBuild+=fee;o.readyAt=k;o.active=k;o.checked=true;o.next=k+10/p.interval;ops.push('Accélérer la construction : '+b.name+' ('+fee+' éclats)');}
 else {shardProd+=fee;let h=harvestYield(b,stat(list,p,k,true));stock=sum(stock,h);gross=sum(gross,h);g=sum(g,h);o.next=k+10/p.interval;ops.push('Terminer la production : '+b.name+' ('+fee+' éclats ; +'+h.join(' / ')+')');}count++;}
 return g;
}
function jointShardInvest(k,stage=16){
 const g=[0,0,0],mode=shardPlan.mode||0,mask=shardPlan.order??31,until=shardPlan.until??p.hours;
 if(!shardPlan.joint||!mode||!(mask&stage)||!accelerationAllowed()||k*p.interval>Math.min(p.hours,until)+1e-8)return {k,g};
 const lastVisit=currentVisitT>=p.hours-1e-8;
 const canWait=when=>lastVisit?when<=k+1e-8:when*p.interval<nextMain(k*p.interval)-1e-8;
 const prodFee=b=>[0,50,75,95][b.tier],buildFee=b=>[0,10,25,50][b.tier],econ=b=>['H','P','C'].includes(b.type),productive=b=>['H','P'].includes(b.type);
 const finish=o=>{if(o.readyAt>k+1e-8){const end=o.readyAt;ops.push('Attendre 5 secondes : fin de construction avant production.');advance(k*p.interval,end*p.interval,k,ops);k=end;guideClock=k;activate(k);}};
 const accelerate=o=>{let b=B[o.id],fee=buildFee(b);if(!canRushBuild(o,k,true))throw Error('Accélération construction non autorisée');logRush(o,k);shardBuild+=fee;jointSpent++;o.readyAt=k;o.active=k;o.checked=true;o.next=k+10/p.interval;ops.push('Accélérer la construction : '+b.name+' ('+fee+' éclats)');};
 const produce=o=>{finish(o);let b=B[o.id],fee=prodFee(b),ss=stat(list,p,k,true);if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let h=harvestYield(b,ss);stock=sum(stock,h);gross=sum(gross,h);for(let i=0;i<3;i++)g[i]+=h[i];o.next=k+10/p.interval;shardProd+=fee;jointSpent++;jointUsed.add(o.uid);ops.push('Terminer la production : '+b.name+' ('+fee+' éclats ; +'+h.join(' / ')+' ; satisfaction '+(100*ss.ratio).toFixed(1)+' % ; bonus pièces '+(ss.bc+p.bonusC)+' % ; bonus marchandises '+(ss.bs+p.bonusS)+' %)');};
 const done=(o,at)=>({...o,readyAt:at,active:at,checked:true,next:at+10/p.interval});
 while(true){
  let st=stat(list,p,k,true),full=stat(list,p),pw=phaseWeights(p,k,pol),w=pw.map((x,i)=>Math.max(.05,x)*[pol.c,pol.s,pol.a][i]/Math.max(i===2?100:50000,stock[i]+st.prod[i]/2)*(i===2?(shardPlan.alloyWeight??1):1));
  const dot=v=>v.reduce((a,x,i)=>a+x*w[i],0),next=nextMain(k*p.interval)/p.interval;
  const future=(ls,at)=>{let ss=stat(ls,p,at,true);return ls.reduce((v,o)=>o.active<=at+1e-8&&o.next<=at+1e-8?sum(v,harvestYield(B[o.id],ss)):v,[0,0,0]);};
  const baseFuture=future(list,next),candidates=[],horizon=shardPlan.future??.75,price=shardPlan.price??.001;
  const aqUntil=Math.min(p.hours,k*p.interval+12),aqIntegral=ls=>ls.reduce((v,o)=>v+B[o.id].qa*Math.max(0,aqUntil-Math.max(k*p.interval,o.active*p.interval)),0),aqBefore=aqIntegral(list);
  const smart=basePol.v2Shard,dt=Math.max(0,p.hours-k*p.interval),discount=smart?.discount??.75;
  // Marginal value of an immediate harvest: bottlenecks, newly affordable investment
  // and actual time left to turn it into actions, not the nominal size of the harvest.
  const cash0=sum(stock,reserved,-1),stNext=stat(list,p,next,true),slots=Math.max(0,area()-full.area);
  const targetIds=dt>96?[3,6,12,15,21,24,25,26]:[18,19,20,21,23,24,25,26];
  const deficits=[Math.max(80000,st.prod[0],B[26].cost[0]*2),Math.max(70000,st.prod[1],B[26].cost[1]*2),Math.max(300,B[26].cost[2]*2)];
  const shadow=deficits.map((n,j)=>w[j]*clamp(n/Math.max(n*.35,cash0[j]+.5*st.prod[j]),.08,3));
  const purchasing=(cash,free)=>targetIds.reduce((v,id)=>{let b=B[id],n=Math.min(3,Math.floor(Math.max(0,free)/b.area),...b.cost.map((c,j)=>c?Math.max(0,cash[j])/c:Infinity));return Math.max(v,n*(b.qa?b.qa/180:dt>72?1:0));},0);
  const rank=(h,c,ls,fee)=>{
   const legacy=dot(sum(h,c,-1))+horizon*dot(sum(future(ls,next),baseFuture,-1))+.15*horizon*dot(sum(stat(ls,p,next,true).prod,stNext.prod,-1))+.00004*(aqIntegral(ls)-aqBefore)-price*fee;
   if(!smart||!fee)return legacy;
   // Late production has value only if it can fund actual actions; don't spend for residual stocks.
   if(dt<=10&&!donationMode&&h[0]+h[1]+h[2]>0&&ls.length===list.length){
    const fights=Math.floor(Math.max(0,q.balance-(p.qaReserve||0))/p.combatCost);
    if(!fights||cash0[0]>=fights*7000&&cash0[1]>=fights*6000)return -Infinity;
   }
   const after=sum(cash0,sum(h,c,-1)),nowDelta=sum(h,c,-1),futureDelta=sum(future(ls,next),baseFuture,-1);
   const dotS=a=>a.reduce((v,x,j)=>v+x*shadow[j],0);
   const futureSt=stat(ls,p,next,true),free=Math.max(0,area()-stat(ls,p).area);
   const unlocked=Math.max(0,purchasing(after,free)-purchasing(cash0,slots));
   const harvestCount=Math.min(smart.horizon??4,Math.max(0,Math.floor(dt/12)-1));
   const recur=harvestCount*discount*dotS(sum(futureSt.prod,stNext.prod,-1));
   const aqGain=ls.reduce((v,o)=>v+B[o.id].qa*Math.max(0,p.hours-Math.max(k*p.interval,o.active*p.interval)),0)-list.reduce((v,o)=>v+B[o.id].qa*Math.max(0,p.hours-Math.max(k*p.interval,o.active*p.interval)),0);
   const reinvest=(smart.reinvest??.8)*unlocked*Math.min(1,dt/72);
   const lateFights=dt<=10?Math.floor(Math.max(0,q.balance-(p.qaReserve||0))/p.combatCost):0;
   const immediate=lateFights?nowDelta.slice(0,2).reduce((v,x,j)=>v+Math.min(Math.max(0,x),Math.max(0,lateFights*[7000,6000][j]-cash0[j]))*shadow[j],0):0;
   return dotS(nowDelta)*Math.min(1,dt/36)+discount*dotS(futureDelta)+recur+reinvest+aqGain*.000025+immediate-price*fee;
  };
  const canPay=(fee,n=1)=>fee<=allowanceAt(k);
  const eligible=(o,at)=>productive(B[o.id])&&o.active<=at+1e-8&&o.readyAt<=at+1e-8&&o.next>at+1e-8&&canWait(at);
  const withNext=(ls,o,at)=>ls.map(x=>x.uid===o.uid?{...x,next:at+10/p.interval}:x);
  const tierOK=b=>!shardPlan.tier||shardPlan.tier===b.tier;
  const prodOptions=(ls,at)=>ls.filter(o=>eligible(o,at)&&canPay(prodFee(B[o.id])));
  // Existing projects and existing production, including the instant just before a sale.
  for(const o of list){let b=B[o.id],at=Math.max(k,o.readyAt);
   if((mode&2)&&productive(b)&&at<=k+5/3600/p.interval+1e-8&&(stage!==2||at<=k+1e-8)&&eligible(o,at)&&canPay(prodFee(b)))candidates.push({type:'prod',o,rank:rank(harvestYield(b,stat(list,p,at,true)),[0,0,0],withNext(list,o,at),prodFee(b))});
   if(lastVisit||stage===2||!(mode&1)||!econ(b)||!tierOK(b)||!canRushBuild(o,k,true)||!canPay(buildFee(b)))continue;
   let ready=done(o,k),ls=list.map(x=>x.uid===o.uid?ready:x),fee=buildFee(b);
   if(b.tier>=2)candidates.push({type:'accel',o,rank:rank([0,0,0],[0,0,0],ls,fee)});
   if((mode&2)&&productive(b)&&canPay(fee+prodFee(b),2))candidates.push({type:'accelProd',o,rank:rank(harvestYield(b,stat(ls,p,k,true)),[0,0,0],ls,fee+prodFee(b))});
  }
  // New construction, optionally expedited, followed by its own production or a boosted production of another building.
  if(!lastVisit&&stage!==2)for(let id=0;id<27;id++){const b=B[id];if(!econ(b)||blocked(id,k)||!affords(b.cost)||full.area+b.area>area()||st.free+Math.min(0,b.pop)<0)continue;const o=make(id,k),ls=[...list,o];if(!pack(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))continue;
   candidates.push({type:'build',o,rank:rank([0,0,0],b.cost,ls,0)});
   for(const expedited of [false,true]){let fee=expedited?buildFee(b):0,n=expedited?1:0,at=expedited?k:o.readyAt;
    if(expedited&&(!(mode&1)||!tierOK(b)||!canRushBuild(o,k,true)||!canPay(fee)))continue;
    if(!expedited&&(b.tier!==1||!canWait(at)))continue;
    let active=expedited?done(o,k):o,world=[...list,active];
    if(expedited&&b.tier>=2)candidates.push({type:'newAccel',o,rank:rank([0,0,0],b.cost,world,fee)});
    if(!(mode&2))continue;
    if(productive(b)&&canPay(fee+prodFee(b),n+1))candidates.push({type:'newProd',o,expedited,rank:rank(harvestYield(b,stat(world,p,at,true)),b.cost,withNext(world,active,at),fee+prodFee(b))});
    // A bonus building can be a better purchase than directly rushing another house.
    if(b.e||b.bc||b.bs){let best=null;for(const target of prodOptions(world,at)){if(target.uid===o.uid||!canPay(fee+prodFee(B[target.id]),n+1))continue;let score=rank(harvestYield(B[target.id],stat(world,p,at,true)),b.cost,withNext(world,target,at),fee+prodFee(B[target.id]));if(!best||score>best.rank)best={type:'boostProd',o,target,expedited,rank:score};}if(best)candidates.push(best);}
   }
  }
  // Complete repeated production + a specific affordable, placeable reinvestment.
  if(!lastVisit&&stage!==2&&(mode&2)&&allowanceAt(k)>=50&&shardPlan.chain!==false){
   let producers=new Map();for(let o of list){if(eligible(o,k)&&!producers.has(o.id))producers.set(o.id,o);}
   let bundles=[];
   for(let target of producers.values()){let b=B[target.id],h=harvestYield(b,st),fee=prodFee(b),max=Math.floor(allowanceAt(k)/fee);
    for(let id=0;id<27;id++){let dst=B[id];if(!econ(dst)||blocked(id,k)||full.area+dst.area>area()||st.free+Math.min(0,dst.pop)<0||affords(dst.cost))continue;
     let n=1;for(let i=0;i<3;i++){let lack=dst.cost[i]-stock[i]+reserved[i];if(lack>1e-8)n=Math.max(n,h[i]>0?Math.ceil(lack/h[i]):Infinity);}
     if(n>max)continue;
     let o=make(id,k),world=[...withNext(list,target,k),o],gain=h.map(x=>n*x),score=rank(gain,dst.cost,world,n*fee);
     if(score>1e-8)bundles.push({type:'bundle',o,target,n,rank:score});
    }
   }
   bundles.sort((a,b)=>b.rank-a.rank);
   for(let x of bundles){if(pack([...list,x.o],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){candidates.push(x);break;}}
  }
  candidates.sort((a,b)=>b.rank-a.rank||a.o.id-b.o.id);let chosen=candidates[0];if(!chosen||chosen.rank<=1e-8)break;let o=chosen.o;
  if(chosen.type==='bundle'){for(let j=0;j<chosen.n;j++)produce(chosen.target);if(!affords(B[o.id].cost))throw Error('Réinvestissement non finançable');buy(o);jointPlain++;continue;}
  if(['build','newAccel','newProd','boostProd'].includes(chosen.type)){buy(o);jointPlain++;}
  if(['accel','accelProd','newAccel'].includes(chosen.type)||chosen.expedited)accelerate(o);
  if(['prod','accelProd','newProd'].includes(chosen.type))produce(o);
  if(chosen.type==='boostProd'){finish(o);produce(chosen.target);}
 }
 return {k,g};
}
function collect(k,final,allowBuild){
  let gain=[0,0,0],meta={optimized:0,delta:[0,0,0],net:[0,0,0],sales:0,builds:0},initial=stat(list,p,k,true);
  const addGain=h=>{gain=sum(gain,h);stock=sum(stock,h);gross=sum(gross,h);};
  if(hallDue<=k+1e-8){let h=[p.hc,p.hs,p.ha];addGain(h);hallDue=k+10/p.interval;ops.push('Récolter l’hôtel de ville (+'+h.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+')');}
  const take=o=>{if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let h=harvestYield(B[o.id],stat(list,p,k,true));addGain(h);o.next=k+10/p.interval;return h;};
  if(shardPlan.joint){let j=jointShardInvest(k,1);k=j.k;guideClock=k;gain=sum(gain,j.g);}
  // One unrestricted-depth harvest search per visit, with bounded beam width.
  let chosen=planHarvest(list,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},k,stock.map((x,i)=>x-reserved[i]),ext,final,allowBuild,pol,refund);
  if(chosen){
    meta={optimized:1,delta:chosen.delta,net:chosen.net,sales:chosen.sales.length,builds:chosen.ids.length};
    for(let o of chosen.sales){if(!final&&shardPlan.joint){let j=jointShardInvest(k,2);gain=sum(gain,j.g);}let st=stat(list,p,k,true);ops.push('Satisfaction avant récolte de '+B[o.id].name+' : '+(100*st.ratio).toFixed(1)+' %');let h=take(o);ops.push('Récolter 1 × '+B[o.id].name+' (+'+h.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+') ');sell(o);}
    if(chosen.ids.length){for(let id of chosen.ids){let o=make(id,k);o.active=o.readyAt;buy(o);}ops.push('Attendre 5 secondes, le temps de terminer les constructions T1.');let end=k+5/3600/p.interval;advance(k*p.interval,end*p.interval,k,ops);k=end;}

    harvestTotals.optimized++;harvestTotals.delta=sum(harvestTotals.delta,meta.delta);harvestTotals.net=sum(harvestTotals.net,meta.net);harvestTotals.sales+=meta.sales;harvestTotals.builds+=meta.builds;
  }
  if(shardPlan.joint){let j=jointShardInvest(k,4);k=j.k;guideClock=k;gain=sum(gain,j.g);}
  if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let now=stat(list,p,k,true);let batches=new Map();for(let o of list)if(o.next<=k+1e-8&&o.active<=k+1e-8){let b=B[o.id];if(b.pc||b.ps||b.pa){let h=take(o),v=batches.get(o.id)||{n:0,g:[0,0,0]};v.n++;v.g=sum(v.g,h);batches.set(o.id,v);}else o.next=k+10/p.interval;}
  if(batches.size){ops.push('Satisfaction juste avant la récolte générale : '+(100*now.ratio).toFixed(1)+' % — '+(now.ratio>=2?'objectif 200 % atteint':'objectif 200 % non atteint'));if(chosen)ops.push('Récolter maintenant toutes les autres productions prêtes');else ops.push('Récolter toutes les productions économiques prêtes');if(chosen)for(let [id,v] of batches)ops.push('Récolte : '+v.n+' × '+B[id].name+' (+'+v.g.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+')');}
  return {gain,k,meta};
}
// Buy plots directly with owned quantum resources, without building any resource workshop.
// Consume the smallest sufficient stock first, preserving larger stocks for later prices.
function buyOwnedResourceExtensions(){let bought=0;while(goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length){let price=PRICE[goods],j=-1;const priority=i=>basePol.fixedResourceIds?.includes(RESOURCE_IDS[i])?1:0;for(let i=0;i<resources.length;i++)if(resources[i]>=price&&(j<0||priority(i)<priority(j)||(priority(i)===priority(j)&&resources[i]<resources[j])))j=i;if(j<0)break;resources[j]-=price;goods++;ext++;bought++;ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+RESOURCE_NAMES[j]+' (stock disponible, sans atelier).');}return bought;}
let t=0,previousT=0;

if(p._savedResume){
 const R=p._savedResume,old=R.guide,pre=old.history.slice(0,R.k),prev=pre.at(-1),saved=prev.resumeState||{},plan=prev.layout,ss=prev.shardSpend;
 if(!ss||!Array.isArray(plan)||!hallGeometryValid(prev,p)||SHARD_TOTAL.indexOf(ss.extensions)<0)throw Error('Le dernier état sauvegardé ne peut pas être restauré.');
 t=R.t;previousT=prev.clock*p.interval;visits=R.k;mainIndex=schedule.filter(x=>x<t-1e-7).length;
 if(previousT>t+1e-8)throw Error('Chronologie du guide sauvegardé invalide.');
 stock=[...prev.stock];resources=[...prev.resources];ext=prev.ext;goods=prev.goods;if(prev.tileOrder){const prof=iqTileProfile(prev,p);p.tiles=prof.tiles;p.mapRevision=prof.mapRevision;p._manualTileOrder=true;}
 list=plan.map(o=>iqCopyState(o)).sort((a,b)=>a.uid-b.uid);displayPrior=iqCopyState(plan);displayPrior.hall=[...prev.hall];layout=displayPrior;hallCurrent=[...prev.hall];if(pol.anchorHall){p.hallX=hallCurrent[0];p.hallY=hallCurrent[1];}
 uid=Math.max(saved.uid||1,1+Math.max(0,...pre.flatMap(v=>[...v.layout.map(o=>o.uid),...(v.transactions||[]).map(o=>o.uid)])));
 const counters=iqSavedCombatCounters(pre);q={...q,...iqCopyState(prev.quantum),...counters};delete q.events;delete q.rate;delete q.cap;
 q.troops=[...prev.quantum.troops];q.carry=[...prev.quantum.carry];
 for(const id of old.chosenResourceIds||basePol.fixedResourceIds||[])selectedResources.add(id);
 initialShardExt=SHARD_TOTAL.indexOf(ss.extensions);accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);shardBuild=ss.construction;shardProd=ss.production;shardBuildLog=iqCopyState((old.shardBuildLog||[]).filter(o=>o.k*p.interval<=previousT+1e-7));
 pending=iqCopyState(saved.pending||[null,null,null]);savingReserve=iqCopyState(saved.savingReserve||[0,0,0]);reserved=list.reduce((a,o)=>o.reserve?sum(a,o.reserve):a,[...savingReserve]);
 lastHourlyCredit=saved.lastHourlyCredit??Math.floor(previousT+1e-8);
 hallDue=saved.hallDue??((pre.filter(v=>v.ops.some(o=>o.startsWith('Récolter l’hôtel de ville'))).at(-1)?.clock??0)+10/p.interval);
 massPhase=saved.massPhase??false;lateBought=saved.lateBought??0;lastCombat=saved.lastCombat??(pre.filter(v=>v.quantum.events?.length).at(-1)?.t??0);firstT3=saved.firstT3??(old.firstT3!=null&&old.firstT3<t?old.firstT3:null);
 gross=saved.gross?iqCopyState(saved.gross):pre.reduce((a,v)=>sum(a,v.gain||[0,0,0]),[0,0,0]);harvestTotals=iqCopyState(saved.harvestTotals||harvestTotals);
 rr=rng(saved.rngState??(((basePol.seed??basePol.i)+100+Math.round(t*65537))>>>0));
 applied=branch.filter(e=>e.t<t-1e-7).map(e=>e.t);manualPolicy=branch.filter(e=>e.t<t-1e-7&&e.pol).at(-1)?.pol||null;
 searchTrace=iqCopyState((old.searchTrace||[]).filter(v=>v.t<t-1e-7));combatLog=iqCopyState(pre.flatMap(v=>v.quantum.events||[]));
 if(detail)history=pre.slice();
}

while(true){p._donationVisit=t;currentVisitT=t;if(iqV2Deep&&iqV2Window(basePol,t)){iqV2BeginVisit(t,p);}p._deepPack=Number.isFinite(basePol.placementSearchFrom)&&t>=basePol.placementSearchFrom-1e-8&&(p.stablePlacementFrom==null||t<p.stablePlacementFrom-1e-8);p._alloyRound=true;let k=t/p.interval,main=Math.abs(t-schedule[mainIndex])<1e-7,final=t>=p.hours-1e-8;ops=[];opTrace=[];harvestChecks=[];guideClock=k;jointSpent=0;jointPlain=0;jointUsed=new Set();let combatStart=detail?combatLog.length:0;if(visits>0){advance(previousT,t,previousT/p.interval,ops);ops.push('Se reconnecter à H+'+t.toFixed(3)+(main?' — collecte principale': ' — suite de la session'));}let gain=[0,0,0],beforePlan=null,arrivalT=t,harvestMeta=null,afterHarvest=null;const cityEdit=branch.find(e=>Math.abs(e.t-t)<1e-7)?.city;
 if(cityEdit){const actual=iqCityPlan(cityEdit,p,t);if(actual.tileOrder){p.tiles=actual.tileOrder;p.mapRevision=actual.mapRevision;p._manualTileOrder=true;}ext=actual.ext;goods=cityEdit.goods;initialShardExt=cityEdit.shardExtensions;shardBuild=cityEdit.construction;shardProd=cityEdit.production;accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);list=actual.layout.map(iqCopyState).sort((a,b)=>a.uid-b.uid);displayPrior=iqCopyState(actual.layout);displayPrior.hall=[...actual.hall];layout=displayPrior;hallCurrent=[...actual.hall];if(basePol.anchorHall){p.hallX=hallCurrent[0];p.hallY=hallCurrent[1];}uid=Math.max(uid,1+Math.max(0,...list.map(o=>o.uid)));hallDue=cityEdit.hallDue;pending=[null,null,null];savingReserve=[0,0,0];reserved=list.reduce((a,o)=>o.reserve?sum(a,o.reserve):a,[0,0,0]);selectedResources.clear();for(const id of cityEdit.resourceIds)selectedResources.add(id);ops.push('Colonie réelle validée manuellement avant cette connexion. Les actions précédentes ne sont pas modifiées.');}
 if(detail){let bx=visits===0&&!cityEdit?0:ext,bl=displayPrior?displayPrior.map(o=>({...list.find(z=>z.uid===o.uid),x:o.x,y:o.y})):pack(list,bx,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]});bl.hall=displayPrior?.hall||bl.hall;beforePlan={layout:bl,hall:bl.hall,ext:bx,...(p._manualTileOrder?{tileOrder:p.tiles,...(p.mapRevision===2?{mapRevision:2}:{})}:{})};}pol=manualPolicy||stageAt(basePol,arrivalT);const v2Window=iqV2Window(basePol,arrivalT);if(v2Window)pol={...pol,...v2Window.delta};let directive=branch.find(e=>Math.abs(e.t-arrivalT)<1e-7);manualBlock=new Set();noWorkshop=new Set();keepWorkshop=new Set();let arrival={stock:[...stock],troops:[...q.troops],aq:q.balance,points:q.points,resources:[...resources]};if(directive){reserved=sum(reserved,savingReserve,-1);savingReserve=[0,0,0];applied.push(directive.t);if(directive.pol)pol=manualPolicy=directive.pol;let real=directive.real||{};if(real.stock)real.stock.forEach((v,i)=>{if(v!==null)stock[i]=v});if(real.troops)real.troops.forEach((v,i)=>{if(v!==null){q.troops[i]=v;q.carry[i]=0;}});if(real.aq!==null&&real.aq!==undefined){let max=p.qaCap+p.bonusCap+stat(list,p,k,true).cap;if(real.aq>max)throw Error('AQ réelles supérieures à la capacité actuelle.');q.balance=aqMultiple(real.aq);q.minBalance=Math.min(q.minBalance,q.balance);}if(real.points!==null&&real.points!==undefined)q.points=real.points;if(cityEdit&&real.resources)resources=[...real.resources];if(cityEdit||real.stock?.some(x=>x!=null))arrival={stock:[...stock],troops:[...q.troops],aq:q.balance,points:q.points,resources:[...resources]};if(donationMode){
 if(real.resources)real.resources.forEach((v,i)=>{if(v!==null&&v!==undefined)resources[i]=v});
 q.confirmedPoints=q.points;q.confirmedAt=arrivalT;q.confirmedStock=[...stock];q.confirmedResources=[...resources];q.confirmedAQ=q.balance;
 arrival={...arrival,forecast:{stock:[...arrival.stock],resources:[...arrival.resources],aq:arrival.aq,points:arrival.points},stock:[...stock],resources:[...resources],aq:q.balance,points:q.points};
 if(stock.some((v,i)=>v<reserved[i]-1e-8))throw Error('Stocks réels inférieurs aux ressources engagées dans un chantier en cours. Vérifier les valeurs.');
 ops.push('Situation réelle avant récolte : '+stock.map(Math.round).join(' / ')+' ; '+Math.round(q.balance)+' AQ ; '+q.points+' IQ.');
 }else ops.push('Ajustement manuel du guide : nouvelles décisions militaires à cette connexion.');for(let i=0;i<3;i++){let d=directive.orders[i];if(d.mode==='skip'){pending[i]=null;manualBlock.add(i);noWorkshop.add(i);}else if(d.mode==='force'||d.qty!==null){pending[i]={qty:d.qty,keep:d.keep,force:d.mode==='force'};manualBlock.add(i);if(d.qty===0&&d.mode!=='force'){pending[i]=null;noWorkshop.add(i);}}}}if(visits===0&&!cityEdit&&p.obstacleReserve>0)ops.push(p.obstacleCount!=null?'Réserver '+p.obstacleReserve+' éclats pour le retrait de '+p.obstacleCount+' obstacle(s).':'Réserver '+p.obstacleReserve+' éclats pour les obstacles (ancien profil).');if(visits===0&&!cityEdit&&ext)ops.push('Acheter '+ext+' extension(s) en éclats ('+SHARD_TOTAL[ext]+')');if(!final)buyOwnedResourceExtensions();if(donationMode&&visits===0){const initial=q.balance;donate(t,k,ops,false,true,false,true);if(initial>=p.combatCost+p.qaReserve&&q.balance>=p.combatCost+p.qaReserve-1e-6&&detail)ops.push('Dons de départ limités par les stocks disponibles.');}let economyReady=activate(k);if((visits>0||cityEdit)&&(main||final)){let nextBoundary=plannedNext(t,k);let c=collect(k,final,nextBoundary-t>5/3600+1e-7);gain=c.gain;k=c.k;t=k*p.interval;guideClock=k;harvestMeta=c.meta;if(shardPlan.joint){let j=jointShardInvest(k,8);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}else if(!final)gain=sum(gain,shardActions(k,'prod'));afterHarvest=[...stock];if(detail)ops.push('Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).');}else if(visits>0&&shardPlan.joint){let j=jointShardInvest(k,1);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}let remaining=(p.hours-t)/p.interval,expandOK=p.mode!=='evolve'||t<=p.hours*(pol.expandEnd??1),buildOK=p.mode!=='evolve'||t<=p.hours*(pol.buildEnd??1),freed=false;
// J1 : sélectionner la colonie sur son stock NET prévu après la première récolte,
// pas sur un objectif permanent de satisfaction. Même moteur de récolte sans plafond.
let openingLocked=false;
if(k===0&&!cityEdit&&basePol.openingLegacy){let seeds=[];for(let attempt=0;attempt<360;attempt++){let hs=3+(attempt%18),ps=3+(Math.floor(attempt/18)%18), ids=[],pop=0,used=0,eu=0;for(let i=0;i<hs;i++){let id=rr()<.48?0:rr()<.5?1:2;ids.push(id);pop+=B[id].pop}for(let i=0;i<ps;i++){let id=rr()<.57?9:10;if(used+30>pop)break;ids.push(id);used+=30}let target=pol.growth?(attempt%6===0?2:attempt%6===1?1.41:pol.growth.target):(attempt%5===0?1.42:attempt%5===1?1.02:attempt%5===2?pol.target:2);while(eu<target*pop){let id=rr()<.15?18:rr()<.88?19:20;ids.push(id);eu+=B[id].e}let candidate=ids.map((id,i)=>({...make(id,k),uid:uid+i})),st=stat(candidate,p),cost=candidate.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]);if(st.area>area()||st.free<0||!affords(cost))continue;let pw=phaseWeights(p,k,pol);let v=pw[0]*pol.c*Math.log(st.prod[0]/100000)+pw[1]*pol.s*Math.log(st.prod[1]/100000)+pw[2]*pol.a*Math.log(st.prod[2]/100)+p.qaWeight*(pol.qBias||1)*growthFactor(0,pol)*Math.log1p(st.qa/1000)+.1*(area()-st.area)/area()+rr()*.12;seeds.push({candidate,v})}seeds.sort((a,b)=>b.v-a.v);for(let z of seeds){if(pack(z.candidate,ext,p,true)){for(let o of z.candidate.sort((a,b)=>a.id-b.id))buy(o);break}}}
if(k===0&&!cityEdit&&!basePol.openingLegacy){let seeds=[],seen=new Set(),first=(schedule.find(t=>t>=10+5/3600-1e-8)??p.hours)/p.interval,pw=phaseWeights(p,k,pol);
 const ratios=[.81,1.02,1.21,1.28,1.41,1.65,2];
 const norm=[100000,100000,100],ow=[Math.max(.5,pw[0]*pol.c),Math.max(.5,pw[1]*pol.s),Math.max(.5,pw[2]*pol.a)];
 const utility=v=>v.reduce((z,x,i)=>z+ow[i]*Math.log1p(Math.max(0,x)/norm[i]),0);
 const addSeed=ids=>{let key=ids.slice().sort((a,b)=>a-b).join(',');if(seen.has(key))return;seen.add(key);let candidate=ids.map((id,i)=>({...make(id,k),uid:uid+i})),st=stat(candidate,p),cost=candidate.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]);if(st.area>area()||st.free<0||!affords(cost))return;let cash=sum(stock,cost,-1);let f=Math.max(st.f,fac(st.e/Math.max(1,st.pop-Math.min(st.free,st.pop*.3))));let mc=f+(st.bc+p.bonusC)/100,ms=f+(st.bs+p.bonusS)/100;let optimistic=sum(cash,[st.pc*mc+p.hc,st.ps*ms+p.hs,st.pa*f+p.ha]);let v=utility(optimistic)+.12*utility(st.prod);seeds.push({candidate,st,cash,v,key});};
 for(let attempt=0;attempt<360;attempt++){let hs=3+(attempt%18),ps=3+(Math.floor(attempt/18)%18),ids=[],pop=0,used=0,eu=0;for(let i=0;i<hs;i++){let id=rr()<.48?0:rr()<.5?1:2;ids.push(id);pop+=B[id].pop}for(let i=0;i<ps;i++){let id=rr()<.57?9:10;if(used+30>pop)break;ids.push(id);used+=30}let target=ratios[(attempt+Math.floor(attempt/18))%ratios.length];while(eu<target*pop){let id=rr()<.15?18:rr()<.88?19:20;ids.push(id);eu+=B[id].e}addSeed(ids);}
 // Plan productif observé en BETA précédente : candidat, jamais imposé à un autre terrain.
 if(basePol.freeSearch){addSeed([...Array(3).fill(0),...Array(7).fill(2),...Array(5).fill(9),...Array(5).fill(10),...Array(7).fill(19)]);addSeed([...Array(6).fill(0),...Array(7).fill(2),...Array(5).fill(9),...Array(5).fill(10),...Array(8).fill(19)]);}let ref=[...Array(7).fill(0),...Array(4).fill(1),...Array(3).fill(2),...Array(6).fill(9),...Array(2).fill(10),...Array(7).fill(19)];addSeed(ref);let refKey=ref.sort((a,b)=>a-b).join(',');
 let ranked=seeds.sort((a,b)=>b.v-a.v),short=[];for(let z of ranked){if(pack(z.candidate,ext,p,true)){short.push(z);if(short.length>=5)break;}}
 let reference=ranked.find(z=>z.key===refKey);if(reference&&!short.includes(reference)&&pack(reference.candidate,ext,p,true))short.push(reference);
 let best=null,openingMode=basePol.openingMode??((basePol.i||0)%4);
 for(let z of short){let funds=sum(z.cash,[p.hc,p.hs,p.ha]),st=stat(z.candidate,p,first,true),harvest=z.candidate.filter(o=>o.next<=first+1e-8&&o.active<=first+1e-8).reduce((v,o)=>sum(v,harvestYield(B[o.id],st)),[0,0,0]);let chosen=planHarvest(z.candidate,p,first,funds,ext,false,true,pol,refund);let projected=sum(sum(funds,harvest),chosen?chosen.net:[0,0,0]);let after=chosen?chosen.state:st;let score=utility(projected)+[.08,.22,.38,.12][openingMode%4]*utility(after.prod)+.05*Math.log1p(after.qa/1000);if(!best||score>best.score)best={...z,score,projected};}
 if(best){for(let o of best.candidate.sort((a,b)=>a.id-b.id))buy(o);openingLocked=true;}
}


// Ordres manuels : une quantité exacte est recrutée à la première connexion où l’atelier est utilisable.
for(let tier=0;tier<3;tier++){let order=pending[tier];if(!order)continue;let a=ART[tier],o=list.find(x=>x.id===a.id);manualBlock.add(tier);if(!o){if(final)throw Error('Plus de temps pour construire '+B[a.id].name);let price=order.qty===null?{c:0,s:0}:exactLots(tier,order.qty);if(!price)throw Error('Quantité non réalisable en lots de recrutement.');if(!workshop(a.id,k,[price.c,price.s,0]))throw Error('Ordre impossible : '+B[a.id].name+' (ressources, population ou place insuffisantes).');o=list.find(x=>x.id===a.id);ops.push('Atelier demandé en chantier : '+B[a.id].name+' ; recrutement au premier passage possible.');}
k=finishFast(k);t=k*p.interval;guideClock=k;if(o.active>k)continue;
if(order.qty!==null){let price=exactLots(tier,order.qty);if(!price)throw Error('Quantité non réalisable en lots de recrutement.');if(!affords([price.c,price.s,0]))throw Error('Recrutement demandé non finançable : '+a.name);stock[0]-=price.c;stock[1]-=price.s;q.troops[a.ix]+=order.qty;q.recruited+=order.qty;q.recruitC+=price.c;q.recruitS+=price.s;if(order.qty)ops.push('Produire '+order.qty+' '+a.name+' (lots : '+price.n.map((n,j)=>n?n+' × '+a.lots[j][0]:null).filter(Boolean).join(' + ')+' ; −'+price.c+' pièces / '+price.s+' marchandises) : lancer, attendre 1 s et récupérer chaque lot.');if(!order.keep&&order.qty>0){sell(o);freed=true;noWorkshop.add(tier);}else keepWorkshop.add(tier);
}else{manualBlock.delete(tier);if(order.keep)keepWorkshop.add(tier);}
pending[tier]=null;
}
// Ateliers : ne construire que si le stock militaire risque de manquer. Les pertes sont calculées dès le premier niveau.
if(!manualMode&&!final&&main&&lateOn(t)&&late.canon&&!list.some(o=>o.id===32)&&!manualBlock.has(2)&&!noWorkshop.has(2)&&p.hours-t>=buildHours(32,p)+.01){let future=Math.min(p.hours,t+Math.max(12,buildHours(32,p))),pp=combatProfile(future),c=iqBestEncounter(future,pp,6),other=Math.max(...[3,5].map(ix=>iqBestEncounter(future,pp,ix).win));if(c.win>0&&(forecastOn(t)?forecastRows(t).some(r=>r.tier===2):late.forceCanon||c.win>=other)&&affords(sum(B[32].cost,[350000,300000,0]))&&workshop(32,k)){ops.push('Fin d’incursion : anticiper les canons pour maximiser les victoires.');}}
if(!donationMode&&!manualMode&&!final&&!iqEarlyNoLoss(t,p)&&!list.some(o=>B[o.id].type==='M')){let now=stat(list,p,k,true),rate=p.qaRate+p.bonusAQ+now.qa,expected=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost),full=q.troops.reduce((a,x)=>a+Math.max(0,x-7),0),needed=Math.ceil(expected*ml(t,3)*p.reserveSafety);let cover=q.troops.reduce((acc,count,ix)=>{if(count<8)return acc;let m0=iqBestEncounter(t,combatProfile(t),ix),m1=iqBestEncounter(nextMain(t),combatProfile(nextMain(t)),ix);if(m0.win<=0||m1.win<=0)return acc;let loss=Math.max(m0.loss,m1.loss)*p.reserveSafety;return acc+(loss<=1e-9?Infinity:Math.max(0,Math.floor((count-7-q.carry[ix])/loss)));},0);let needWorkshop=militaryMode==='legacy'?((full<needed&&cover<expected)||!q.troops.some(x=>x>=8)):combatCoverage(t,militaryMode==='demand'?t:nextMain(t),-1,armySafety(militaryMode))<(militaryMode==='demand'?(main?currentDemand(t,k):0):nextBattleDemand(t,k));if(needWorkshop){let order=mt(t);for(let tier of order){if(noWorkshop.has(tier)||manualBlock.has(tier))continue;let a=ART[tier],b=B[a.id],duration=buildHours(a.id,p);let ready=t+duration, usable=canShort(t,ready)?ready:(schedule.find(x=>x>=ready-1e-8)??p.hours);let fightsDuring=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*Math.max(0,usable-t))/p.combatCost);if(tier!==0&&(usable>=p.hours-1e-8||full<Math.ceil(fightsDuring*ml(t,3))||(militaryMode==='demand'&&main&&combatCoverage(t,t)<currentDemand(t,k))))continue;if(workshop(a.id,k)){ops.push('Atelier en chantier : '+b.name+' (durée '+duration+' h).');break}}if(!list.some(o=>B[o.id].type==='M')&&!noWorkshop.has(0)&&!manualBlock.has(0)&&workshop(30,k))ops.push('Atelier en chantier : Atelier de catapultes (durée 5 s).');}}
k=finishFast(k);t=k*p.interval;guideClock=k;let cur=stat(list,p,k,true),curCap=p.qaCap+p.bonusCap+cur.cap,curRate=p.qaRate+p.bonusAQ+cur.qa,following=nextMain(t);let threshold=.72+.23*((pol.initial??.5));if(donationMode){if(visits!==0||q.balance>=p.combatCost+p.qaReserve)donate(t,k,ops,final,main);}else if(main&&(final||q.balance-q.travelDue>=p.combatCost+p.qaReserve)){fight(t,k,ops,final);lastCombat=t;}else if(!donationMode&&q.balance-q.travelDue>=p.combatCost+p.qaReserve&&(q.balance>curCap*.85||q.balance+curRate*Math.max(0,following-t)>curCap||list.some(o=>B[o.id].type==='M'&&o.active<=k))){fight(t,k,ops,final);lastCombat=t;}else if(list.some(o=>B[o.id].type==='M'&&o.active<=k)){fight(t,k,ops,final,true);}
if(p.temporary){for(let o of [...list])if(B[o.id].type==='M'&&o.active<=k&&!keepWorkshop.has(o.id-30)&&!pending[o.id-30]){let art=ART[o.id-30],ix=art.ix,rate=p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,loss=ml(t,ix),target=8+Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost*loss*p.reserveSafety);if(militaryMode!=='legacy')target=reserveTarget(t,k,ix);if(!final&&lateOn(t)&&late.canon&&o.id===32)continue;if(!final&&((basePol.keepLastWorkshop||basePol.massAQ?.keepLast)&&nextMain(t)>=p.hours-1e-7||basePol.massAQ?.keepLast&&t>=basePol.massAQ.start))continue;if(!final&&q.troops[ix]<target&&remaining>0.1)continue;sell(o);freed=true;ops.push('Atelier militaire libéré après recrutement : les unités restent disponibles ; réutiliser les cases.');}}
// Produire et récupérer les ressources à une connexion réelle après la fin des travaux.
for(let o of [...list])if(B[o.id].type==='R'&&o.active<=k){if(donationMode&&o.donationOnly){sell(o);freed=true;continue;}let j=RESOURCE_IDS.indexOf(o.id),committed=!!o.reserve;release(o);if(o.jointProject){const x=o.jointProject,price=PRICE[goods],lot=lots(Math.max(0,price-resources[j]));if(goods!==x.goods||!lot||!affords([lot.c,lot.s,0])||ext>=(p.tiles||tiles).length)throw Error('Projet extension non finançable');stock=sum(stock,[lot.c,lot.s,0],-1);resources[j]+=lot.qty-price;goods++;ext++;ops.push('Produire '+lot.qty+' '+RESOURCE_NAMES[j]+' ('+lot.n.map((n,i)=>n?n+' lot(s) de '+LOTS[i][0]:null).filter(Boolean).join(' + ')+' ; −'+lot.c+' pièces / '+lot.s+' marchandises). Attendre 1 s et récupérer chaque lot.');ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+RESOURCE_NAMES[j]+'.');sell(o);freed=true;const adds=x.ids.map((id,i)=>({...make(id,k),uid:uid+i})),cost=x.ids.reduce((a,id)=>sum(a,B[id].cost),[0,0,0]);if(!affords(cost)||!pack([...list,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))throw Error('Projet culturel non réalisable');for(let z of adds)buy({...z,uid});ops.push('Projet anticipé : extension et '+adds.length+' bâtiments culturels réalisés ensemble.');continue;}if((expandOK||committed)&&(remaining>=1||o.lateExtension)){while(goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length){let price=PRICE[goods],lot=lots(Math.max(0,price-resources[j])),s=stat(list,p);if(!lot||!affords([lot.c,lot.s,0])||(!committed&&(stock[1]-lot.s<Math.min(80000,s.prod[1]*.15)||price>remaining*(s.prod[1]/Math.max(1,area()))*16/2800*pol.expand)))break;committed=false;stock=sum(stock,[lot.c,lot.s,0],-1);resources[j]+=lot.qty-price;goods++;ext++;if(o.lateExtension)lateBought++;let nom=RESOURCE_NAMES[j];if(lot.qty)ops.push('Produire '+lot.qty+' '+nom+' — '+B[o.id].name+' ('+lot.n.map((n,i)=>n?n+' lot(s) de '+LOTS[i][0]:null).filter(Boolean).join(' + ')+' ; −'+lot.c+' pièces / '+lot.s+' marchandises). Attendre 1 s et récupérer chaque lot.');ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+nom+'.');buyOwnedResourceExtensions();if(o.lateExtension)break;}}if(p.temporary||!expandOK||remaining<4||goods>=p.maxGoods){sell(o);freed=true;ops.push('Libérer les cases du bâtiment de ressources après la dernière collecte.');}}
// Late extensions are an investment in military bonus, even without economic amortization.
if(!final&&main&&lateOn(t)&&late.extensions>lateBought&&p.hours-t>1.01&&goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length&&!list.some(o=>B[o.id].type==='R')){
 for(let id of [...(basePol.fixedResourceIds||RESOURCE_IDS)].sort((a,b)=>resources[RESOURCE_IDS.indexOf(b)]-resources[RESOURCE_IDS.indexOf(a)]||B[a].area-B[b].area)){
   let lot=lots(Math.max(0,PRICE[goods]-resources[RESOURCE_IDS.indexOf(id)]));
   if(!lot||!lot.qty||!affords(sum(sum(B[id].cost,[lot.c,lot.s,0]),[400000,400000,400])))continue;
   if(workshop(id,k,[lot.c,lot.s,0])){list.find(o=>o.id===id).lateExtension=true;ops.push('Fin d’incursion : extension militaire anticipée, produire '+lot.qty+' ressources après 1 h.');break;}
 }
}
// Prévoir un nouvel atelier de ressources pendant la session, y compris après un chantier ou une vente.
if((main||freed||economyReady)&&!final&&expandOK&&buildOK&&remaining>=4&&goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length&&!list.some(o=>B[o.id].type==='R')&&k>=pol.startR){let jp=basePol.massAQ?.jointPlan,choices=[...(basePol.fixedResourceIds||RESOURCE_IDS)].sort((a,b)=>resources[RESOURCE_IDS.indexOf(b)]-resources[RESOURCE_IDS.indexOf(a)]||B[a].area-B[b].area);for(let id of choices){let b=B[id],o=make(id,k),j=RESOURCE_IDS.indexOf(id),lot=lots(Math.max(0,PRICE[goods]-resources[j])),s=stat(list,p,k,true);if(jp&&t>=jp.early&&t<jp.deadline&&goods<jp.goal&&lot&&lot.qty>0){const bundles=jp.bundle===0?[[24,24,24,24],[25,25,24],[26,25]]:jp.bundle===1?[[25,25,24],[26,25],[24,24,24,24]]:[[26,25],[25,25,24],[24,24,24,24]];let done=false;for(let ids of bundles){const cost=ids.reduce((a,id)=>sum(a,B[id].cost),[0,0,0]),need=sum([lot.c,lot.s,0],cost),reserveCash=jp.buffer||0;if(p.hours-t<1+Math.max(...ids.map(id=>buildHours(id,p)))||!affords(sum(sum(need,b.cost),[reserveCash,reserveCash,0])))continue;if(workshop(id,k,need)){let o=list.find(x=>x.id===id);o.jointProject={goods,ids};ops.push('Prévoir '+lot.qty+' '+RESOURCE_NAMES[j]+' après 1 h ; budget réservé pour l’extension et '+ids.length+' bâtiments culturels.');done=true;break;}}if(done)break;}if(lot&&lot.qty>0&&PRICE[goods]<=remaining*(s.prod[1]/Math.max(1,area()))*16/2800*pol.expand&&workshop(id,k,[lot.c,lot.s,0])){ops.push('Prévoir '+lot.qty+' '+RESOURCE_NAMES[j]+' à produire après 1 h de chantier.');break}}}
for(const rule of (basePol.targetInvest||[])){if(Math.abs(rule.t-arrivalT)>1e-7||final)continue;let b=B[rule.id],o=make(rule.id,k);if(!b||!affords(b.cost)||stat(list,p,k,true).free+Math.min(0,b.pop)<0||!pack([...list,o],ext,p,true))throw Error('Investissement ciblé impossible');buy(o);ops.push('Post-optimisation : investissement ciblé '+b.name);}
let econStart=null;
 const massPlan=basePol.massAQ, massHours=p.hours-t;
 if(massPlan&&t>=massPlan.start&&stock[0]-reserved[0]>=1000000&&stock[1]-reserved[1]>=750000)massPhase=true;
 const massReady=!!massPlan&&!final&&(main||massPlan.jointPlan?.short&&freed)&&massPhase&&massHours>0.01;
if((!basePol.keepRedundant||(basePol.simplifyVisits||[]).some(x=>Math.abs(x-arrivalT)<1e-7))&&!openingLocked&&(main||freed||economyReady)&&!final&&remaining>0&&buildOK){econStart={list:list.map(o=>({...o})),stock:[...stock],reserved:[...reserved],ops:ops.length,trace:opTrace.length};econLog=[];}
if(!(massPhase&&massPlan?.skipNormal)&&!openingLocked&&(main||freed||economyReady))for(let iter=0;iter<pol.limit&&remaining>0&&buildOK&&!final;iter++){let base=stat(list,p),now=stat(list,p,k,true),n=counts(),freeArea=area()-base.area, horizon=Math.min(remaining,pol.look), pw=phaseWeights(p,k,pol),wc=pw[0]*pol.c/(Math.max(100000,base.prod[0]+stock[0]/horizon)),ws=pw[1]*pol.s/(Math.max(70000,base.prod[1]+stock[1]/horizon)),wa=pw[2]*pol.a/(Math.max(100,base.prod[2]+stock[2]/horizon));if(!donationMode&&!manualMode&&basePol.milBalance&&t>=24){
 let strength=basePol.milBalance;
 // Recruitment costs in the three current artilleries have P/M ratios near 1.2.
 let futureC=Math.max(50000,stock[0]-reserved[0]+now.prod[0]*2),futureS=Math.max(50000,stock[1]-reserved[1]+now.prod[1]*2);
 let imbalance=clamp(futureC/(1.2*futureS),.125,8),adj=Math.pow(imbalance,strength);
 wc/=adj;ws*=adj;
}if(forecastOn(t)){
 const f=militaryForecast(t,now);
 // Only a predicted shortfall increases economic priority: strong armies naturally need very little.
 for(let j=0;j<2;j++){
  const pressure=Math.min(3,Math.max(0,f.deficit[j])/Math.max(150000,now.prod[j],f.need[j]*.12));
  if(j===0)wc*=1+basePol.milForecast.weight*pressure;else ws*=1+basePol.milForecast.weight*pressure;
 }
}if(p.mode==='fixed'&&remaining<4)wa*=.6;if(massPlan?.adaptive&&t<massPlan.start&&stock[0]>2000000&&stock[1]>1000000){wc*=Math.max(.05,Math.min(1,3000000/stock[0]));ws*=Math.max(.05,Math.min(1,1800000/stock[1]));wa*=massPlan.alloy||1;}const v2Balance=iqV2Window(basePol,arrivalT)?.balance;if(v2Balance){const h=Math.max(1,Math.min(4,Math.floor((p.hours-t)/12))),future=stock.map((x,j)=>Math.max(0,x-reserved[j]+now.prod[j]*h)),needs=[B[26].cost[0]*2,B[26].cost[1]*2,B[26].cost[2]*2];if(forecastOn(t)){const f=militaryForecast(t,now);for(let j=0;j<2;j++)needs[j]+=Math.max(0,f.need[j]-now.prod[j]*Math.max(0,Math.floor((p.hours-t)/12)-h));}const c=future.map((x,j)=>Math.max(.15,x/Math.max(1,needs[j]))),mid=Math.exp(c.reduce((a,x)=>a+Math.log(x),0)/3),factor=j=>clamp(Math.pow(mid/c[j],v2Balance),.5,2);wc*=factor(0);ws*=factor(1);wa*=factor(2);}let weights=[wc,ws,wa],dot=v=>v.reduce((z,x,i)=>z+x*weights[i],0),value=s=>dot(s.prod)+(p.mode!=='fixed'&&phaseIndex(k*p.interval,p,pol)===3?0:1)*((t<72&&!basePol.openingLegacy?.08:.35)*Math.min(1.8,s.ratio)+.13*Math.min(4,Math.max(0,s.free)/100));let econValue=value;value=s=> (pol.multBias||0)*Math.max(0,1-t/p.hours)*(s.bc+s.bs)/200 + (remaining<=6?.12:remaining<=12?.55:1)*econValue(s)+p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*(s.qa/Math.max(5000,base.qa+p.qaRate+p.bonusAQ))+ (manualMode?0:.15*p.qaWeight*Math.min(1,(p.qaCap+p.bonusCap+s.cap)/Math.max(1,(p.qaRate+p.bonusAQ+s.qa)*Math.max(p.eveningGap,24-p.eveningGap)+p.qaReserve)));if(pol.directAQ){let normal=value,dt=Math.max(0,p.hours-t),gapHours=Math.max(p.eveningGap,24-p.eveningGap),effective=s=>manualMode?p.qaRate+p.bonusAQ+s.qa:Math.min(p.qaRate+p.bonusAQ+s.qa,(p.qaCap+p.bonusCap+s.cap)/Math.max(1,gapHours));let reserveNeed=Math.ceil(dt*Math.max(1,p.qaRate+p.bonusAQ+base.qa)/p.combatCost)*(donationMode?.55:Math.max(0.1,ml(t,6))),unitCost=donationMode?iqDonationCost(p,t):7000,stockNeed=reserveNeed*unitCost;let cashCover=manualMode?1:(donationMode?stock[0]+stock[1]:Math.min(stock[0],stock[1]*7/6))/Math.max(1,stockNeed);let stageWeight=clamp(pol.directAQ*(.35+.65*Math.min(1,cashCover)),.05,16);value=s=>normal(s)+stageWeight*(effective(s)-(p.qaRate+p.bonusAQ))/Math.max(5000,base.qa+p.qaRate+p.bonusAQ);}
if(forecastOn(t)){
 const prior=value,rows=forecastRows(t),weight=basePol.milForecast.weight;
 // Penalize only unfunded future recruitment; don't penalize large stocks or efficient armies.
 value=st=>prior(st)-weight*forecastDeficit(militaryForecast(t,st,stock,rows));
}
let normalValue=value,decorCache=new Map(),decorIds=!donationMode&&basePol.milDecor?[...Array.from({length:27},(_,i)=>i),...IQ_DECOR_IDS]:Array.from({length:27},(_,i)=>i);
function milValue(st){let key=st.red+'|'+st.blue;if(decorCache.has(key))return decorCache.get(key);let pp={...p,iqDecorRed:st.red,iqDecorBlue:st.blue},v=Infinity;if(manualMode){v=(1-iqManualAdvice(t,pp)[0].win)*8*7000*(wc+ws);decorCache.set(key,v);return v;}
 for(let art of ART){if(buildHours(art.id,p)>=Math.max(1,p.hours-t))continue;let lot=art.lots.at(-1),m=military(t,pp,art.ix,'unlimited',2);v=Math.min(v,(m.loss)*(lot[1]*wc+lot[2]*ws)/lot[0]);}
 if(!Number.isFinite(v))v=0;decorCache.set(key,v);return v;}
 if(!donationMode&&basePol.milDecor){let baselineMilitary=milValue(base),fightsPerSession=Math.max(0,(Math.min(p.qaCap+p.bonusCap+base.cap,(p.qaRate+p.bonusAQ+base.qa)*p.interval)-p.travelDaily*p.interval/24)/p.combatCost);value=st=>normalValue(st)+(baselineMilitary-milValue(st))*fightsPerSession;}
 let baseVal=value(base),cand=[];let tierExtra=(rem,adds)=>{let gain=tier=>adds.reduce((v,o)=>v+(B[o.id].tier===tier?B[o.id].area:0),0)-rem.reduce((v,o)=>v+(B[o.id].tier===tier?B[o.id].area:0),0);return ((pol.rushTier||0)*gain(3)+(pol.rushT2||0)*gain(2)*Math.max(0,1-t/120))/area()*Math.max(0,1-t/p.hours);};let removals=[null];if(k>0){for(let id of [...Array.from({length:27},(_,i)=>i),...IQ_DECOR_IDS])if(n[id]){let o=list.find(x=>x.id===id&&x.active<=k&&!x.persistentMilitary);if(o)removals.push(o)}}
for(let rem of removals){let rb=rem?B[rem.id]:null,back=rb?refund(rb):[0,0,0],rest=rem?list.filter(x=>x.uid!==rem.uid):list,available=now.free-(rb?rb.pop:0);if(available<0)continue;let remStat=rem?adjusted(base,[rem],[],p):base,remArea=rb?rb.area:0,capArea=freeArea+remArea,remT3=rb&&rb.tier===3?rb.area:0,remT2=rb&&rb.tier===2?rb.area:0;if(rb?.type==='D'){let sc=(value(remStat)-baseVal)*horizon+dot(back)*pol.cost+rb.area*.015;if(sc>.015)cand.push({sc,rem,o:null,rest});}for(let id of decorIds){if(blocked(id,k)||rb&&id===rb.id)continue;let b=B[id],nc=b.cost[0]-back[0],nsu=b.cost[1]-back[1],na=b.cost[2]-back[2];if(nc>stock[0]-reserved[0]+1e-8||nsu>stock[1]-reserved[1]+1e-8||na>stock[2]-reserved[2]+1e-8||b.area>capArea)continue;if(remaining<(b.tier===1?1:2)||available+Math.min(0,b.pop)<0)continue;let ns=addStat(remStat,b,p);if(ns.free<0)continue;let extra=((pol.rushTier||0)*((b.tier===3?b.area:0)-remT3)+(pol.rushT2||0)*((b.tier===2?b.area:0)-remT2)*Math.max(0,1-t/120))/area()*Math.max(0,1-t/p.hours);let density=b.type==='C'&&b.qa>0?(basePol.aqDensity||0)*p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*(b.qa/b.area-(rb?.qa||0)/Math.max(1,rb?.area||1))/30:0;let delta=value(ns)-baseVal+extra+density,loss=b.tier===1?0:(b.pc*ns.multC*wc+b.ps*ns.multS*ws+b.pa*ns.f*wa);let space=b.area-remArea,sc=(delta*horizon-loss-(nc*wc+nsu*ws+na*wa)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;sc*=1+pol.noise*(rr()-.5);if(sc>0.015)cand.push({sc,rem,o:make(id,k),rest})}}
// Explore compound transactions; assess the whole combination, not individual profitability.
if(k>0&&iter<5&&remaining>=2){let eligible=list.filter(o=>o.active<=k&&B[o.id].type!=='R'&&B[o.id].type!=='M'&&!o.persistentMilitary);let pool=decorIds.filter(id=>remaining>=(B[id].tier===1?1:2));for(let g=0;g<pol.group;g++){let rem=[],adds=[],ids=new Set(),nr=1+Math.floor(rr()*3),na=1+Math.floor(rr()*3);for(let j=0;j<nr&&eligible.length;j++){let o=eligible[Math.floor(rr()*eligible.length)];if(!ids.has(o.uid)){ids.add(o.uid);rem.push(o)}}for(let j=0;j<na;j++){let id=pool[Math.floor(rr()*pool.length)];if(blocked(id,k))continue;adds.push({...make(id,k),uid:uid+j})}if(!adds.length)continue;let back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;let ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;let interim=now.free-rem.reduce((v,o)=>v+B[o.id].pop,0)+adds.reduce((v,o)=>v+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0);if(interim<0)continue; // all sales must also be legal before purchases
if(now.free-rem.reduce((v,o)=>v+B[o.id].pop,0)<0)continue;
let loss=adds.reduce((v,o)=>{let b=B[o.id];return v+(b.tier===1?0:dot([b.pc*ns.multC,b.ps*ns.multS,b.pa*ns.f]))},0),space=ns.area-base.area;let sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-loss-dot(net)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;if(sc>.015)cand.push({sc,rem:rem[0],o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!ids.has(o.uid))})}}
// Deterministic equal-area cultural mixes, in addition to the random group search.
if(k>0&&iter<5&&remaining>=2){
 for(const [from,to,nr,na] of [[26,25,2,3],[26,25,4,6],[25,26,3,2],[25,26,6,4]]){
  let rem=list.filter(o=>o.id===from&&o.active<=k+1e-8).slice(0,nr);if(rem.length!==nr||blocked(to,k))continue;
  let adds=Array.from({length:na},(_,j)=>({...make(to,k),uid:uid+j})),back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;
  let ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;
  let space=ns.area-base.area,lossAQ=na*B[to].qa*Math.min(remaining,buildHours(to,p)/p.interval);
  let costAQ=p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*lossAQ/Math.max(5000,base.qa+p.qaRate+p.bonusAQ);
  let sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-dot(net)*pol.cost-costAQ)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;
  if(sc>.015)cand.push({sc,rem:rem[0],o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!rem.includes(o))});
 }
}
// V2: deterministic combinations of distinct feasible transaction types.
// Evaluate the combined resources, population, construction delays and area before geometry.
if(iqV2Window(basePol,arrivalT)&&iter<3&&remaining>=2){
 const ranked=[...cand].filter(v=>!v.remGroup&&!v.addGroup&&v.o).sort((a,b)=>b.sc-a.sc),seen=new Set(),top=[];
 for(const v of ranked){const key=(v.rem?.id??-1)+":"+v.o.id;if(seen.has(key))continue;seen.add(key);top.push(v);if(top.length>=14)break;}
 for(let j=0;j<top.length;j++)for(let l=j;l<top.length;l++){
  const a=top[j],z=top[l],rem=[a.rem,z.rem].filter(Boolean).map(o=>o),adds=[{...a.o,uid},{...z.o,uid:uid+1}];
  if(rem.length===2&&rem[0].uid===rem[1].uid){const alt=list.find(o=>o.id===rem[1].id&&o.uid!==rem[0].uid&&o.active<=k&&!o.persistentMilitary);if(!alt)continue;rem[1]=alt;}
  if(rem.some(o=>adds.some(a=>a.id===o.id)))continue;
  const back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;
  const ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;
  const pop=now.free-rem.reduce((v,o)=>v+B[o.id].pop,0);
  if(pop<0||pop+adds.reduce((v,o)=>v+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0)<0)continue;
  const loss=adds.reduce((v,o)=>{const b=B[o.id];return v+(b.tier===1?0:dot([b.pc*ns.multC,b.ps*ns.multS,b.pa*ns.f]))},0),space=ns.area-base.area;
  const sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-loss-dot(net)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;
  if(sc>.015)cand.push({sc,rem:rem[0]||null,o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!rem.includes(o))});
 }
}
if(p._conserveRules.length)for(let i=cand.length-1;i>=0;i--){const v=cand[i],rs=v.remGroup||(v.rem?[v.rem]:[]),as=v.addGroup||(v.o?[v.o]:[]);if(rs.some(o=>iqProtectedSale(p,o,k))||as.some((o,j)=>iqProtectedBuy(p,{...o,uid:uid+j},k)))cand.splice(i,1);}cand.sort((a,b)=>b.sc-a.sc);let chosen=null;const joint=iqV2Window(basePol,arrivalT);let seenShapes=new Map(),seenActions=new Set(),feasibleRank=0;for(let v of (joint?cand:cand.slice(0,30))){const ls=[...v.rest,...(v.addGroup||(v.o?[v.o]:[]))];if(joint){const rs=v.remGroup||(v.rem?[v.rem]:[]),as=v.addGroup||(v.o?[v.o]:[]),action=rs.map(o=>o.uid).sort((a,b)=>a-b).join(',')+'>'+as.map(o=>o.id).sort((a,b)=>a-b).join(',');if(seenActions.has(action))continue;seenActions.add(action);}if(joint?iqV2Fit(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seenShapes):pack(ls,ext,p,true)){if(!chosen)chosen=v;if(!joint||feasibleRank++>=(iter===0?joint.rank:0)){chosen=v;break;}}}if(!chosen)break;const waiting=(basePol.voluntaryWait||[]).find(r=>Math.abs(r.k-k)<1e-7&&(chosen.addGroup||[chosen.o].filter(Boolean)).some(o=>o.id===r.id)&&uid<=r.uid&&r.uid<uid+(chosen.addGroup||[chosen.o].filter(Boolean)).length);if(waiting){ops.push('Attente volontaire : conserver le terrain libre jusqu’à la prochaine connexion.');break;}if(chosen.remGroup){for(let o of chosen.remGroup.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of chosen.addGroup.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid})}else{if(chosen.rem)sell(chosen.rem);if(chosen.o)buy(chosen.o)}}
if(econLog){let events=econLog;econLog=null;let simplified=simplifyEconomicBlock(econStart,events,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},k,ext,refund);
  if(simplified){let endUid=uid;list=econStart.list;stock=econStart.stock;reserved=econStart.reserved;ops.length=econStart.ops;opTrace.length=econStart.trace;
    for(let i=0;i<events.length;i++){if(simplified.skip.has(i))continue;let e=events[i];if(e.verb==='sell')sell(list.find(o=>o.uid===e.o.uid));else buy({...e.o});}uid=endUid;
    let saved=simplified.pairs.reduce((v,x)=>sum(v,x.save),[0,0,0]);if(basePol.reserveSavings){savingReserve=sum(savingReserve,saved);reserved=sum(reserved,saved);ops.push('Économies conservées pour la fin de l’incursion : '+savingReserve.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / '));}ops.push('Optimisation : '+simplified.pairs.length+' vente(s)/construction(s) redondante(s) évitée(s) ; économie '+saved.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).');
  }
}
if(massReady){

 // Compare real AQ gain of whole transactions, with construction delay, capacity and future reserves.
 const timeLeft=p.hours-t, gapHours=Math.max(p.eveningGap,24-p.eveningGap), rate0=p.qaRate+p.bonusAQ, cap0=p.qaCap+p.bonusCap;
 const effective=s=>manualMode?rate0+s.qa:Math.min(rate0+s.qa,(cap0+s.cap)/Math.max(1,gapHours));
 const profile=combatProfile(t),future=Math.max(t,p.hours-1),costPerFight=manualMode?0:donationMode?iqDonationCost(p,future)*.6:Math.min(...ART.map(a=>{
   let m=iqBestEncounter(future,profile,a.ix),lot=a.lots.at(-1);return m.win>0?Math.min(8,m.loss/m.win)*lot[1]/lot[0]:56000;
 }));
 const maxFights=Math.ceil((q.balance+(manualMode?rate0+area()*30:Math.min((cap0+area()*160)/gapHours,rate0+area()*30))*timeLeft)/p.combatCost);
 const militaryCash=maxFights*costPerFight*(massPlan.reserve||1), extensionCash=goods<p.maxGoods&&timeLeft>36?(basePol.freeSearch?(massPlan.extensionCash??600000):600000):0;
 const cashFloor=[Math.max(basePol.freeSearch?(massPlan.cashMin??150000):150000,militaryCash+extensionCash),Math.max(basePol.freeSearch?(massPlan.cashMin??100000):100000,militaryCash*.85+extensionCash)];
 const forecast=forecastOn(t)?militaryForecast(t,stat(list,p,k,true)):null;
 if(forecast)for(let j=0;j<2;j++)cashFloor[j]=Math.max(100000,forecast.need[j]+extensionCash);
 const targets=massPlan.t3Only?[24,25,26,18,19,20,23]:[18,19,20,21,22,23,24,25,26];
 let converted=0;
 for(let pass=0;pass<Math.min(12,massPlan.batch||12);pass++){
   const base=stat(list,p), now=stat(list,p,k,true),freeArea=area()-base.area;
   const harvests=Math.max(0,Math.floor(timeLeft/gapHours)-1);
   const futureAlloy=stock[2]-reserved[2]+now.prod[2]*harvests;
   const alloyNeed=Math.max(500,(area()-list.filter(o=>B[o.id].type==='C'&&B[o.id].tier===3).reduce((s,o)=>s+B[o.id].area,0))*75);
   const alloyPressure=Math.max(0,Math.min(3,alloyNeed/Math.max(500,futureAlloy)-.5));
   const candidates=[];
   function consider(rem,id,n){
     if(n<1||blocked(id,k))return;
     const b=B[id],build=buildHours(id,p);if(build>=timeLeft)return;
     const removeArea=rem.reduce((s,o)=>s+B[o.id].area,0);
     if(n*b.area>freeArea+removeArea)return;
     const rest=list.filter(o=>!rem.includes(o)),restStat=adjusted(base,rem,[],p),readyRest=stat(rest,p,k,true);
     const militaryPop=donationMode||manualMode||list.some(o=>B[o.id].type==='M')?0:100;if(restStat.free<militaryPop||readyRest.free<militaryPop)return;
     const back=rem.reduce((s,o)=>sum(s,refund(B[o.id])),[0,0,0]),net=sum(b.cost.map(v=>v*n),back,-1);
     if(!affords(net))return;
     const adds=Array.from({length:n},(_,i)=>({...make(id,k),uid:uid+i}));
     const ns=adjusted(base,rem,adds,p);
     // Keep enough cash for projected military needs, taking future production into account.
     for(let j=0;j<2;j++){const left=stock[j]-reserved[j]-net[j];if(forecast){const beforeDef=forecastDeficit(militaryForecast(t,base,stock)),afterDef=forecastDeficit(militaryForecast(t,ns,sum(stock,net,-1)));if(afterDef>beforeDef+.025)return;}else if(left<Math.min(cashFloor[j],Math.max(150000,cashFloor[j]-ns.prod[j]*harvests)))return;}
     // Do not liquidate alloy production before it can finance the remaining conversion.
     if(restStat.pa<base.pa&&timeLeft>48&&futureAlloy<alloyNeed&&ns.prod[2]*harvests+stock[2]-reserved[2]-net[2]<Math.min(alloyNeed, futureAlloy*.9))return;
     const gain=(effective(ns)-effective(base))*(timeLeft-build)+(effective(restStat)-effective(base))*build;
     if(gain<=p.combatCost*.05)return;
     const plan=massPlan.lookAhead;let penalty=1;
if(plan){const horizon=Math.min(harvests,plan.horizon||4);const need=[cashFloor[0]+Math.max(0,alloyNeed-futureAlloy)*0.1+plan.buffer,cashFloor[1]+plan.buffer,alloyNeed];for(let j=0;j<3;j++){const before=stock[j]-reserved[j]+base.prod[j]*horizon,after=stock[j]-reserved[j]-net[j]+ns.prod[j]*horizon;const deficit=Math.max(0,need[j]-after)-Math.max(0,need[j]-before);const productionLost=Math.max(0,base.prod[j]-ns.prod[j])*horizon;penalty+=plan.strength*(Math.max(0,deficit)+productionLost*Math.min(1,need[j]/Math.max(1,before)))/Math.max(1,need[j]);}}
const merit=gain/(1+alloyPressure*Math.max(0,net[2])/Math.max(500,stock[2]-reserved[2]))/penalty ;
     candidates.push({rem,adds,rest,merit,gain});
   }
   for(let id of targets){
     const b=B[id],max=Math.min(massPlan.batch||12,Math.floor(freeArea/b.area));
     for(let n of new Set([1,Math.floor(max/2),max]))if(n<=max)consider([],id,n);
   }
   // Whole groups: 1..24 identical low-density or economic buildings; no fixed three-building limit.
   for(let from=0;from<27;from++){
     const group=list.filter(o=>o.id===from&&o.active<=k+1e-8),src=B[from];if(!group.length)continue;
     const max=Math.min(group.length,massPlan.batch||12);
     for(let nr of new Set([1,2,4,8,Math.floor(max/2),max])){if(nr<1||nr>max)continue;const rem=group.slice(0,nr);
       for(let id of targets){if(id===from)continue;const b=B[id],upper=Math.min(massPlan.batch||12,Math.floor((freeArea+nr*src.area)/b.area));
         if(upper<1)continue;const lower=Math.max(1,Math.ceil(nr*src.area/b.area));for(let n of new Set([upper,Math.min(upper,lower),Math.max(1,Math.floor(upper/2))]))consider(rem,id,n);
       }
     }
   }
   candidates.sort((a,b)=>b.merit-a.merit||b.gain-a.gain);
   const jointMass=iqV2Window(basePol,arrivalT);let seenMass=new Map(),seenMassActions=new Set(),chosen=null,massRank=0;for(const x of (jointMass?candidates:candidates.slice(0,40))){const ls=[...x.rest,...x.adds];if(jointMass){const action=x.rem.map(o=>o.uid).sort((a,b)=>a-b).join(',')+'>'+x.adds.map(o=>o.id).sort((a,b)=>a-b).join(',');if(seenMassActions.has(action))continue;seenMassActions.add(action);}if(jointMass?iqV2Fit(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seenMass):pack(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(!chosen)chosen=x;if(!jointMass||massRank++>=(pass===0?jointMass.rank:0)){chosen=x;break;}}}
   if(!chosen)break;
   for(let o of chosen.rem.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);
   for(let o of chosen.adds)buy({...o,uid});
   converted+=chosen.adds.length;
 }
 if(converted)ops.push('Conversion massive AQ : '+converted+' bâtiments culturels construits selon le gain net de recharge et de capacité.');
}
if(!final&&main)for(const rule of (basePol.endSwaps||[])){if(Math.abs(arrivalT-rule.t)>1e-7)continue;for(let j=0;j<rule.n;j++){let rem=list.find(o=>o.id===rule.from&&o.active<=k+1e-8);if(!rem)throw Error('Conversion : bâtiment absent');let o=make(rule.to,k),b=B[o.id],net=sum(b.cost,refund(B[rem.id]),-1),rest=list.filter(x=>x.uid!==rem.uid);if(!affords(net)||stat(rest,p,k,true).free<0||!pack([...rest,o],ext,p,true))throw Error('Conversion impossible');sell(rem);buy(o);ops.push('Conversion ciblée AQ : '+B[rem.id].name+' vers '+b.name);}}
// Explicit multi-building decisions from the global search; validate full transactions.
 if(!final&&main)for(const project of (basePol.projects||[])){
   if(project.deferred||Math.abs(project.t-arrivalT)>1e-7||(p.stablePlacementFrom!=null&&arrivalT>=p.stablePlacementFrom-1e-8))continue;
   const allowedProject=id=>['H','P','C'].includes(B[id]?.type)||(!donationMode&&B[id]?.type==='D');const remove=[];let missing=false;for(const [id,n] of project.remove||[]){const group=list.filter(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!remove.includes(o)&&allowedProject(id)).slice(0,n);if(group.length!==n){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7){missing=true;break;}throw Error('Projet : bâtiment à vendre absent');}remove.push(...group);}if(missing)continue;
   const rest=list.filter(o=>!remove.includes(o));const adds=[];for(const [id,n] of project.add||[]){if(!allowedProject(id)||!Number.isInteger(n)||n<1||n>40||blocked(id,k)||buildHours(id,p)>=p.hours-t)throw Error('Projet : construction invalide');for(let j=0;j<n;j++)adds.push({...make(id,k),uid:uid+adds.length});}
   const cost=adds.reduce((a,o)=>sum(a,B[o.id].cost),[0,0,0]),back=remove.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1);
   const future=[...rest,...adds];const pop=stat(rest,p,k,true).free;
   if(!affords(net)||pop<0||stat(future,p).free<0||stat(rest,p,k,true).free+adds.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0||!pack(future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7)continue;throw Error('Projet global non réalisable');}
   for(let o of remove.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});ops.push('Projet global : '+remove.length+' vente(s), '+adds.length+' construction(s), planifié pour le score final.');
 }


if(!final&&basePol.v2Opening&&arrivalT>=basePol.v2Opening.from-1e-7&&arrivalT<basePol.v2Opening.until-1e-7){
const rule=basePol.v2Opening;let count=0;
for(let pass=0;pass<12;pass++){
 const now=stat(list,p),ready=stat(list,p,k,true),free=area()-now.area,cash=sum(stock,reserved,-1),horizon=Math.min(rule.horizon,schedule.filter(x=>x>t+1e-7).length);
 if(horizon<1||free<4&&pass>1)break;
 const harvest=ls=>iqAnticipationHarvest(ls,p,t,schedule,horizon),prior=harvest(list);
 const weights=[1/Math.max(80000,cash[0]+ready.prod[0]*2),1/Math.max(70000,cash[1]+ready.prod[1]*2),rule.alloy/Math.max(100,cash[2]+ready.prod[2]*2)];
 const candidates=[],ids=[0,3,6,9,10,12,13,15,18,19,21,22,24,25,26];
 function evaluate(rem,ids){const adds=ids.map((id,j)=>({...make(id,k),uid:uid+j})),back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net)||adds.some(o=>blocked(o.id,k)||iqProtectedBuy(p,o,k)||buildHours(o.id,p)>=p.hours-t)||rem.some(o=>iqProtectedSale(p,o,k)))return;const rest=list.filter(o=>!rem.includes(o)),future=[...rest,...adds],a=stat(rest,p,k,true),s=stat(future,p);if(s.area>area()||s.free<0||a.free<0||a.free+adds.reduce((n,o)=>n+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0)<0)return;const gain=sum(harvest(future),prior,-1),value=gain.reduce((n,x,j)=>n+(x-net[j])*weights[j],0);if(value<=.02||s.qa<now.qa)return;candidates.push({rem,adds,future,score:(value-.02*rem.length)/(1+.015*Math.max(0,s.area-now.area))});}
 for(const id of ids)evaluate([], [id]);for(const id of [0,3,6])for(const other of [0,3,9,10,12,13,18,19,21,22,24,25,26])evaluate([], [id,other]);
 if(rule.swap&&pass<4)for(const id of new Set(list.filter(o=>o.active<=k+1e-8&&!o.reserve&&['H','P'].includes(B[o.id].type)).map(o=>o.id))){const rem=list.find(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!iqProtectedSale(p,o,k));if(rem)for(const to of ids)if(to!==id)evaluate([rem],[to]);}
 candidates.sort((a,b)=>b.score-a.score);const seen=new Map(),best=candidates.find(x=>iqV2Fit(x.future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seen));if(!best)break;for(const o of best.rem)sell(o);for(const o of best.adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});count+=best.adds.length;
}
if(count&&detail)ops.push('Développement économique anticipé : '+count+' construction(s).');
}
 if(!final&&(basePol.fillMode||iqAnticipationConfig(basePol,t))&&!pending.some(Boolean)){
   const ap=iqAnticipationConfig(basePol,t),mode=ap?2:basePol.fillMode,dt=p.hours-t,nextK=nextMain(t)/p.interval;
   let filled=0;
   for(let iteration=0;iteration<40;iteration++){
     const now=stat(list,p),free=area()-now.area;if(free<4)break;
     const ready=ls=>{if(ap)return iqAnticipationHarvest(ls,p,t,schedule,ap.horizon);const s=stat(ls,p,nextK,true);return ls.reduce((v,o)=>o.active<=nextK+1e-8&&o.next<=nextK+1e-8?sum(v,harvestYield(B[o.id],s)):v,[0,0,0]);};
     const baseline=ready(list), weights=[1/Math.max(80000,stock[0]+now.prod[0]),1/Math.max(70000,stock[1]+now.prod[1]),(mode===2?3:1.6)/Math.max(100,stock[2]+now.prod[2])];
     const candidates=[];
     for(let id of [0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26]){
       const b=B[id],duration=buildHours(id,p);if(b.area>free||blocked(id,k)||!affords(b.cost)||duration>=dt||b.pop<0&&stat(list,p,k,true).free< -b.pop)continue;
       if(mode===1&&b.tier>1&&b.type!=='C')continue;
       const o=make(id,k),future=[...list,o],st=stat(future,p);if(st.free<0)continue;
       const harvest=ready(future),net=sum(sum(harvest,baseline,-1),b.cost,-1),back=refund(b);
       const produces=b.pc||b.ps||b.pa,econ=net.reduce((z,x,i)=>z+(x+back[i])*weights[i],0),aq=b.qa*Math.max(0,dt-duration)/p.combatCost*p.pointsWin;
       if(!aq&&(!produces||(!ap&&o.next>nextK+1e-8)||econ<=0))continue;
       if(mode===3&&dt<36&&!aq)continue;
       if(mode===1&&b.type==='C'&&dt<24&&b.qa<50)continue;
       const cost=b.cost.reduce((z,x,i)=>z+x*weights[i],0),value=aq*(dt<48?.08:.025)+(produces?econ:Math.max(-2,econ)*.20)-(b.type==='C'?cost*(mode===2?.06:.12):0);
       if(value>0)candidates.push({o,value:value/b.area,aq});
     }
     candidates.sort((a,b)=>b.value-a.value||b.aq-a.aq||a.o.id-b.o.id);
     const chosen=candidates.find(x=>pack([...list,x.o],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true));
     if(!chosen)break;buy(chosen.o);filled++;
   }
   if(filled&&detail)ops.push('Optimisation des cases libres : '+filled+' bâtiment(s) supplémentaire(s), '+(ap?'rentabilité projetée sur '+ap.horizon+' récoltes, ':'')+'gains intégrés au parcours.');
 }
 if(!final){if(shardPlan.joint){let j=jointShardInvest(k,16);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}else shardActions(k,'build');}if(shardPlan.mode&&detail)ops.push('Éclats : '+(p.shardBudget-shardLeft())+' dépensés / '+p.shardBudget+' prévus — '+shardLeft()+' restants');if(final&&p.liquidate){ops.push('Liquidation finale : vendre tous les bâtiments après la collecte');for(let o of [...list].sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o)}if(!donationMode&&!manualMode&&!final&&basePol.milRescue&&q.balance-q.travelDue>=p.combatCost+p.qaReserve){
 const until=plannedNext(t,k),safe=donationSafeBalance(t,k,until);
 if(q.balance>safe+1e-6&&combatCoverage(t,t)>0){fight(t,k,ops,false);lastCombat=t;}
}
if(!final&&main)for(const project of (basePol.projects||[])){
   if(!project.deferred||Math.abs(project.t-arrivalT)>1e-7)continue;
   const allowedProject=id=>['H','P','C'].includes(B[id]?.type)||(!donationMode&&B[id]?.type==='D');const remove=[];let missing=false;for(const [id,n] of project.remove||[]){const group=list.filter(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!remove.includes(o)&&allowedProject(id)).slice(0,n);if(group.length!==n){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7){missing=true;break;}throw Error('Projet : bâtiment à vendre absent');}remove.push(...group);}if(missing)continue;
   const rest=list.filter(o=>!remove.includes(o));const adds=[];for(const [id,n] of project.add||[]){if(!allowedProject(id)||!Number.isInteger(n)||n<1||n>40||blocked(id,k)||buildHours(id,p)>=p.hours-t)throw Error('Projet : construction invalide');for(let j=0;j<n;j++)adds.push({...make(id,k),uid:uid+adds.length});}
   const cost=adds.reduce((a,o)=>sum(a,B[o.id].cost),[0,0,0]),back=remove.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1);
   const future=[...rest,...adds];const pop=stat(rest,p,k,true).free;
   if(!affords(net)||pop<0||stat(future,p).free<0||stat(rest,p,k,true).free+adds.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0||!pack(future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7)continue;throw Error('Projet global non réalisable');}
   for(let o of remove.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});ops.push('Projet global : '+remove.length+' vente(s), '+adds.length+' construction(s), planifié pour le score final.');
 }
layout=pack(list,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},detail?false:2);if(!layout)throw Error('Placement impossible');hallCurrent=layout.hall||hallCurrent;let st=stat(list,p);if(firstT3===null&&list.some(o=>B[o.id].tier===3&&o.active<=k))firstT3=arrivalT;
if(donationMode&&!final){const until=plannedNext(t,k);let safe=donationSafeBalance(t,k,until);if(q.balance>safe+1e-6){donate(t,k,ops,false,main,true);safe=donationSafeBalance(t,k,until);}if(q.balance>safe+1e-6)throw Error('Dons : impossible d’éviter le plafond AQ avant la prochaine connexion avec les stocks et la capacité disponibles.');if(detail)ops.push('AQ : '+Math.floor(q.balance).toLocaleString('fr-FR')+' restantes ; marge avant saturation jusqu’à la prochaine connexion : '+Math.max(0,Math.floor(safe-q.balance)).toLocaleString('fr-FR')+' AQ.');}
if(stock.some((x,i)=>x<reserved[i]-1e-7))throw Error('Ressources réservées non disponibles');
if(main){let live=stat(list,p,k,true);searchTrace.push({t:arrivalT,prod:[...live.prod],stock:[...stock],ext,rate:p.qaRate+p.bonusAQ+live.qa,points:q.points,recruit:q.recruitC+q.recruitS,initial:searchTrace.length===0?counts().join(','):undefined});}
if(detail&&forecastOn(t)&&main){const f=militaryForecast(t,stat(list,p,k,true));ops.push('Prévision militaire : '+Math.round(f.attempts)+' combats restants estimés ; victoire minimale '+Math.round(f.worstWin*100)+' % ; recrutement prévu '+f.need.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' pièces / marchandises ; déficit projeté '+f.deficit.map(x=>Math.round(Math.max(0,x)).toLocaleString('fr-FR')).join(' / ')+'.');}
if(detail){layout=stablePlan(list,ext,p,layout,displayPrior);displayPrior=layout;let previous=history.at(-1)?.hall||[p.hallX,p.hallY];if(layout.hall.some((x,i)=>x!==previous[i]))ops.push(`Déplacer le HDV vers x=${layout.hall[0]+1}, y=${layout.hall[1]+1} (gratuit ; réorganiser selon le plan)`);history.push({... (p._manualTileOrder?{tileOrder:p.tiles,...(p.mapRevision===2?{mapRevision:2}:{})}:{}),resumeState:{uid,rngState:rr.state(),pending:iqCopyState(pending),savingReserve:[...savingReserve],lastHourlyCredit,hallDue,massPhase,lateBought,lastCombat,firstT3,gross:[...gross],harvestTotals:iqCopyState(harvestTotals)},shardSpend:{obstacles:p.obstacleReserve,extensions:SHARD_TOTAL[initialShardExt],construction:shardBuild,production:shardProd,remaining:shardLeft()},rawOps:[...ops],rawTrace:[...opTrace],harvestChecks,policyStage:stageName(basePol,arrivalT),k:visits,clock:k,t:arrivalT,main,harvestMeta,afterHarvest,beforePlan,arrival,manual:!!directive,stock:[...stock],gain,transactions:opTrace.map(x=>({verb:x.verb,id:x.o.id,uid:x.o.uid,k:x.k,readyAt:x.o.readyAt})),ops:arrangeGuideOps(ops,opTrace,p),ext,goods,resources:[...resources],layout,hall:layout.hall,st,active:stat(list,p,k,true),phase:phaseIndex(t,p,pol),weights:phaseWeights(p,k,pol),quantum:{...q,carry:[...q.carry],troops:[...q.troops],rate:p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,cap:p.qaCap+p.bonusCap+stat(list,p,k,true).cap,events:combatLog.slice(combatStart)}});}visits++;if(final)break;if(visits>2000)throw Error('Trop de connexions');if(main)mainIndex++;let next=plannedNext(t,k);if(next<=t+1e-8)throw Error('Chronologie invalide');previousT=t;t=next;}
if(lastHourlyCredit!==Math.floor(p.hours+1e-8))throw Error("Nombre de recharges horaires incorrect");if(pending.some(Boolean))throw Error('Un recrutement demandé n’a pas pu être terminé avant la fin.');if(applied.length!==branch.length)throw Error('Une connexion modifiée n’existe plus dans ce planning.');const chosenResourceIds=basePol.fixedResourceIds||[...selectedResources,...RESOURCE_IDS.filter(id=>!selectedResources.has(id)).sort((a,b)=>B[a].area-B[b].area||a-b)].slice(0,3);if(detail&&history.length&&!p._savedResume){history[0].ops.unshift((p.fixedResourceIds?'Les 3 bâtiments de ressources sélectionnés : ':'Choisir les 3 bâtiments de ressources : ')+chosenResourceIds.map(id=>B[id].name).join(' / ')+'.');}return {chosenResourceIds,basePol,branch,harvestTotals,searchTrace,firstT3,score:objectiveScore(q.points,stock,p,shardLeft()),econScore:endScore(stock,p),quantum:q,combatLog,stock,gross,history,pol:basePol,lastPolicy:pol,ext,goods,layout,st:stat(list,p),shards:SHARD_TOTAL[initialShardExt],shardSpend:{obstacles:p.obstacleReserve,extensions:SHARD_TOTAL[initialShardExt],construction:shardBuild,production:shardProd,remaining:shardLeft()},shardBuildLog,mode:p.mode}}
function fixedDecorIds(p){return [IQ_DECOR_IDS[iqPreferredSide({...p,iqDecorRed:0,iqDecorBlue:0},2).side==='red'?6:7]];}
function simMilitary(p,pol,detail=false,branch=[]){p={...p,noSaturation:true,expRatio:1,expRecruit:1};const IQ_DECOR_IDS=fixedDecorIds(p);p={...p,_conserveRules:pol.conservationRules||[],_conserveHarvest:pol.conservationHarvest||[]};const basePol=pol,donationMode=Number(p.strategyMode)===1,manualMode=!donationMode&&Number(p.manualVictory)===3;let massPhase=false,lateBought=0;const selectedResources=new Set();const late=basePol.lateCombat,lateOn=t=>!donationMode&&!!late&&t>=late.start-1e-8;let postRules=basePol.postRules||[];const blocked=(id,k)=>postRules.some(r=>r.id===id&&Math.abs(r.k-k)<1e-7);let manualPolicy=null;let pending=[null,null,null],manualBlock=new Set(),noWorkshop=new Set(),keepWorkshop=new Set(),applied=[];p={...p,hc:p.hc+p.bonusCFlat,hs:p.hs+p.bonusSFlat,intermediate:1,shards:Math.min(p.shards,affordableShards(p)),maxGoods:Math.min(p.maxGoods,MAX_RESOURCE_EXTENSIONS,pol.aqTransition?.resourceCap??MAX_RESOURCE_EXTENSIONS)};if(pol.anchorHall)p={...p,mobileHall:false};let rr=rng((pol.seed??pol.i)+100),stock=[p.coins,p.supplies,p.alloy],list=[],uid=1,ext=basePol.shardPlan?Math.min(p.shards,Math.max(0,basePol.shardPlan.ext)):p.fixed?p.shards:Math.min(p.shards,pol.shards),goods=0,resources=[p.stockR0,p.stockR1,p.stockR2,p.stockR3,p.stockR4].map(v=>v+p.resourceLots),history=[],gross=[0,0,0],steps=Math.floor(p.hours/p.interval),ops=[],hallNext=1,layout=[];let q={balance:aqMultiple(p.qaInitial),generated:0,wasted:0,spent:0,fights:0,points:0,wins:0,losses:0,recruited:0,recruitC:0,recruitS:0,troops:[p.army0,p.army1,p.army2,p.army3,p.army4,p.army5,p.army6].map((v,i)=>v+(i<5?p.armyLots:0)),travelSpent:0,travelDue:0,travelAccrued:0,carry:[0,0,0,0,0,0,0],winCarry:0,blocked:0,minBalance:p.qaInitial};if(donationMode)Object.assign(q,{donations:0,donationsCoins:0,donationsSupplies:0,donationsResources:0,donatedC:0,donatedS:0,donatedGoods:0,donationBlocked:0});const shardPlan=basePol.shardPlan||{ext,mode:0};let initialShardExt=ext;let shardBuild=0,shardProd=0,jointSpent=0,jointPlain=0,jointUsed=new Set(),shardBuildLog=[];const shardLeft=()=>p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]-shardBuild-shardProd;
let accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);
let currentVisitT=0;
const accelerationAllowed=()=>!shardPlan.visitOnly||shardPlan.visitOnly.some(t=>Math.abs(t-currentVisitT)<1e-6);
const allowanceAt=k=>{let hour=k*p.interval;if(!accelerationAllowed()||hour<(shardPlan.start??0)-1e-8)return 0;let fraction=hour<24-1e-8?(shardPlan.day1??1):hour<72-1e-8?Math.max(shardPlan.day1??1,shardPlan.day3??1):1;return Math.max(0,Math.min(shardLeft(),Math.floor(accelerationBudget*Math.min(fraction,shardPlan.totalFraction??1))-shardBuild-shardProd));};let hallCurrent=[p.hallX,p.hallY],displayPrior=null;let searchTrace=[],firstT3=null,combatLog=[],lastCombat=0,clock=0,hallDue=10/p.interval,mainIndex=0,visits=0,harvestTotals={optimized:0,delta:[0,0,0],net:[0,0,0],sales:0,builds:0};
let schedule=mainSchedule(p);let nextMain=t=>schedule.find(x=>x>t+1e-7)??p.hours;let priorMain=t=>schedule.filter(x=>x<=t+1e-7).at(-1)??0;let gap=t=>Math.max(0,nextMain(t)-t);let canShort=(t,ready)=>ready>t+1e-7&&ready<nextMain(t)-1e-7&&ready-t<=1+10/3600+1e-7;let oneHourEconomic=o=>['H','P'].includes(B[o.id].type)&&B[o.id].tier===2;
let needsVisit=o=>o.active===Infinity||(oneHourEconomic(o)&&!o.checked);
// Every one-hour project gets its own completion visit, even after an earlier short visit.
let plannedNext=(t,k)=>Math.min(nextMain(t),...list.filter(o=>needsVisit(o)&&canShort(t,o.readyAt*p.interval)&&!(basePol.skipShortVisits||[]).some(v=>Math.abs(v-o.readyAt*p.interval)<1e-6)).map(o=>o.readyAt*p.interval));let area=()=>150+16*ext;let sum=(v,w,k=1)=>v.map((x,i)=>x+k*w[i]);let refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25));let reserved=[0,0,0],savingReserve=[0,0,0],opTrace=[],harvestChecks=[],guideClock=0;let trace=(verb,o)=>{if(!detail)return;opTrace.push({index:ops.length,verb,o:{...o,reserve:o.reserve?[...o.reserve]:null},before:list.map(x=>({...x,reserve:x.reserve?[...x.reserve]:null})),stock:[...stock],reserved:[...reserved],k:guideClock,ext});};let release=o=>{if(o.reserve){reserved=sum(reserved,o.reserve,-1);o.reserve=null;}};let affords=c=>c.every((x,i)=>x<=stock[i]-reserved[i]+1e-8);let counts=()=>{let a=Array(B.length).fill(0);for(let o of list)a[o.id]++;return a};let econLog=null;let sell=o=>{if(iqProtectedSale(p,o,guideClock))throw Error('Conservation : vente protégée');if(!p.noSaturation&&donationMode&&B[o.id].cap>0&&o.active<=guideClock+1e-8){const cap=p.qaCap+p.bonusCap+stat(list,p,guideClock,true).cap-B[o.id].cap;if(q.balance>cap+1e-6)throw Error('Dons : la vente de ce bâtiment ferait dépasser la capacité AQ.');}if(econLog)econLog.push({verb:"sell",o:{...o}});trace("sell",o);release(o);stock=sum(stock,refund(B[o.id]));list=list.filter(x=>x.uid!==o.uid);ops.push('Vendre '+B[o.id].name+' (+'+refund(B[o.id]).join(' / ')+')')};let make=(id,k)=>{let b=B[id],readyAt=k+buildHours(id,p)/p.interval;let manual=['M','R'].includes(b.type);return {id,uid,readyAt,checked:false,active:manual?Infinity:b.tier===1&&b.qa===0?k:readyAt,next:manual?Infinity:readyAt+10/p.interval}};let buy=(o)=>{if(iqProtectedBuy(p,o,guideClock))throw Error('Conservation : achat protégé');if(basePol.fixedResourceIds&&RESOURCE_IDS.includes(o.id)&&!basePol.fixedResourceIds.includes(o.id))throw Error('Ressource non sélectionnée');if(donationMode&&['M','D'].includes(B[o.id].type))throw Error('Construction militaire interdite en mode dons');if(econLog)econLog.push({verb:"buy",o:{...o}});trace("buy",o);uid++;stock=sum(stock,B[o.id].cost,-1);list.push(o);if(o.reserve)reserved=sum(reserved,o.reserve);ops.push('Construire '+B[o.id].name+' (−'+B[o.id].cost.join(' / ')+')')};
let militaryMode=armyPlan(basePol);
function combatProfile(t){let red=0,blue=0;for(let o of list){let b=B[o.id];if(b.type==='D'&&o.active<=t/p.interval+1e-8){red+=b.red||0;blue+=b.blue||0;}}return {...p,iqDecorRed:red,iqDecorBlue:blue};}
function ml(t,ix){if(donationMode||manualMode)return 0;let m=iqBestEncounter(t,combatProfile(t),ix);return m.win>0?m.loss:8;}
function mt(t){return tierOrder(t,combatProfile(t),pol);}

function combatCoverage(t,end,except=-1,safety=1){if(manualMode)return Infinity;let capacity=0;for(let ix=0;ix<q.troops.length;ix++){if(ix===except||q.troops[ix]<8)continue;let m0=iqBestEncounter(t,combatProfile(t),ix),m1=iqBestEncounter(end,combatProfile(end),ix);if(m0.win<=0||m1.win<=0)continue;let loss=Math.max(m0.loss,m1.loss)*safety;if(loss<=1e-9)return Infinity;capacity+=Math.max(1,Math.floor((q.troops[ix]-7-q.carry[ix])/loss));}return capacity;}
function nextBattleDemand(t,k){let st=stat(list,p,k,true),dt=gap(t),rate=p.qaRate+p.bonusAQ+st.qa,cap=p.qaCap+p.bonusCap+st.cap;return Math.max(0,Math.floor((((manualMode||p.noSaturation)?q.balance+rate*dt:Math.min(cap,q.balance+rate*dt))-q.travelDue-p.travelDaily*dt/24-p.qaReserve)/p.combatCost));}
function reserveTarget(t,k,ix){if(manualMode||militaryMode==='demand')return 0;let safety=armySafety(militaryMode),end=nextMain(t),expected=nextBattleDemand(t,k);let deficit=Math.max(0,expected-combatCoverage(t,end,ix,safety));if(!deficit)return 0;let loss=Math.max(ml(t,ix),ml(end,ix));return 8+Math.ceil(Math.max(0,deficit-1)*loss*safety+q.carry[ix]);}
function currentDemand(t,k){return Math.max(0,Math.floor((q.balance-q.travelDue-p.qaReserve)/p.combatCost));}
// Optional, adaptive military forecast. Forecasts are not hard reservations and never consume actual stock.
const forecastOn=t=>!donationMode&&!manualMode&&!!basePol.milForecast&&t>=basePol.milForecast.start-1e-8&&t<p.hours-1e-8;
let forecastCache=new Map();
function forecastRows(t,projected=null){
 const pp=basePol.v2Military&&projected?{...p,iqDecorRed:projected.red,iqDecorBlue:projected.blue}:combatProfile(t),key=[t,pp.iqDecorRed,pp.iqDecorBlue].join('|');
 if(forecastCache.has(key))return forecastCache.get(key);
 let rows=[],previous=t;
 for(const when of schedule.filter(x=>x>t+1e-7)){
  let candidates=ART.map((art,tier)=>{
   let m=iqBestEncounter(when,pp,art.ix),lot=art.lots.at(-1),c=m.loss*lot[1]/lot[0],s=m.loss*lot[2]/lot[0];
   return {tier,win:m.win,loss:m.loss,c,s,score:m.win>0?(c+s+3500)/m.win+(1-m.win)*20000:1e12};
  }).sort((a,b)=>a.score-b.score);
  let best=candidates[0];
  rows.push({...best,when,dt:when-previous});previous=when;
 }
 if(forecastCache.size>100)forecastCache.clear();forecastCache.set(key,rows);return rows;
}
function militaryForecast(t,st,cash=stock,rows=forecastRows(t),openingBalance=null){
 const smart=basePol.v2Military;if(smart)rows=forecastRows(t,st);
 let balance=openingBalance??q.balance,need=[0,0],deficit=[0,0],produced=[0,0],worstWin=1,attempts=0,wins=0;
 let fundedBalance=balance,fundedWins=0,fundedAttempts=0,available=cash.slice(0,2).map((x,j)=>Math.max(0,x-reserved[j]));
 const factor=basePol.milForecast?.reserve??1;
 for(const row of rows){
  const recharge=(p.qaRate+p.bonusAQ+st.qa)*row.dt;
  balance=p.noSaturation?balance+recharge:Math.min(p.qaCap+p.bonusCap+st.cap,balance+recharge);
  const travel=p.travelDaily*row.dt/24;balance=Math.max(0,balance-travel);
  const n=Math.max(0,Math.floor((balance-p.qaReserve)/p.combatCost));balance-=n*p.combatCost;
  attempts+=n;wins+=n*row.win;worstWin=Math.min(worstWin,row.win);
  // One projected main harvest, subject to the actual detailed replay.
  produced[0]+=st.prod[0];produced[1]+=st.prod[1];
  need[0]+=n*row.c*factor;need[1]+=n*row.s*factor;
  for(let j=0;j<2;j++)deficit[j]=Math.max(deficit[j],need[j]-Math.max(0,cash[j]-reserved[j])-produced[j]);
  if(smart){
   fundedBalance=Math.max(0,(p.noSaturation?fundedBalance+recharge:Math.min(p.qaCap+p.bonusCap+st.cap,fundedBalance+recharge))-travel);
   for(let j=0;j<2;j++)available[j]+=st.prod[j];
   const rates=[row.c*factor,row.s*factor],lot=ART[row.tier].lots[0],max=Math.max(0,Math.floor((fundedBalance-p.qaReserve)/p.combatCost));
   const buffer=(smart.bufferLots??1);
   const funded=Math.max(0,Math.min(max,...rates.map((c,j)=>c>1e-8?Math.floor(Math.max(0,available[j]-lot[j+1]*buffer)/c):Infinity)));
   fundedBalance-=funded*p.combatCost;fundedAttempts+=funded;fundedWins+=funded*row.win;
   for(let j=0;j<2;j++)available[j]-=funded*rates[j];
  }
 }
 return {need,deficit,produced,worstWin,attempts,wins,fundedWins:smart?fundedWins:wins,fundedAttempts:smart?fundedAttempts:attempts};
}
function forecastDeficit(f){return f.deficit.reduce((sum,x,j)=>sum+Math.max(0,x)/Math.max(250000,f.need[j]),0);}

function lateDecor(t,k,max,log){
 if(!lateOn(t)||!late.decor||max<1)return null;
 const pp=combatProfile(t),side=iqPreferredSide(pp,2).side,art=UNIT_STATS.map((_,ix)=>ix).filter(ix=>q.troops[ix]>=8||ART.some((a,i)=>a.ix===ix&&!manualBlock.has(i)&&!pending[i]&&list.some(o=>o.id===a.id&&o.active<=k)));
 if(!art.length)return null;
 const metric=profile=>art.map(ix=>iqBestEncounter(t,profile,ix,max)).sort((a,b)=>b.win-a.win||a.loss-b.loss)[0];
 const base=metric(pp);if(base.win>=1-1e-9&&base.loss<=.01)return null;
 const candidates=[],used=stat(list,p).area,free=Math.max(0,area()-used),groups=[[]];
 if((t>=p.hours-1e-7||basePol.milSurplus&&t>=p.hours-12&&stock[0]>3000000&&stock[1]>2000000)&&late.liquidate){
   let pool=list.filter(o=>B[o.id].type==='P'&&o.active<=k&&!o.reserve).sort((a,b)=>B[b.id].area-B[a.id].area);for(let n of [1,2,4,8,16])if(pool.length)groups.push(pool.slice(0,n));
 }
 for(let rem of groups){
   let rest=list.filter(o=>!rem.includes(o)),space=free+rem.reduce((a,o)=>a+B[o.id].area,0),back=rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),money=sum(sum(stock,reserved,-1),back);
   const cashNeed=late.reserve*max*Math.max(1,base.loss)*7000,supNeed=late.reserve*max*Math.max(1,base.loss)*6000;
   for(let id of IQ_DECOR_IDS.filter(id=>B[id][side]>0)){
     let b=B[id],limit=Math.min(48,Math.floor(space/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,money[i]-[cashNeed,supNeed,0][i])/c):Infinity));
     for(let n of [...new Set([Math.min(limit,4),Math.min(limit,12),limit])]){
       if(n<1)continue;let proposed={...pp,iqDecorRed:pp.iqDecorRed+b.red*n,iqDecorBlue:pp.iqDecorBlue+b.blue*n},m=metric(proposed),winGain=m.win-base.win,lossGain=base.loss-m.loss;
       if(winGain< -1e-9||winGain<1e-9&&lossGain<=.01)continue;
       candidates.push({id,n,rem,rest,score:winGain*10000+lossGain*10-n*.001,win:m.win,loss:m.loss});
     }
   }
 }
 candidates.sort((a,b)=>b.score-a.score);
 for(let c of candidates.slice(0,20)){
   let adds=Array.from({length:c.n},(_,i)=>({...make(c.id,k),uid:uid+i}));
   if(!pack([...c.rest,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1],mobileHall:false},true))continue;
   for(let o of c.rem)sell(o);for(let o of adds)buy(o);
   if(log)log.push('Fin d’incursion : attendre 5 s avant combat ; '+c.n+' × '+B[c.id].name+' ; victoire estimée '+Math.round(base.win*100)+' → '+Math.round(c.win*100)+' %.');
   return adds;
 }
 return null;
}

function persistentCombatDecor(t,k,max,log){
 const plan=basePol.persistentDecor;if(!plan||manualMode||donationMode||t+1e-8<plan.start)return [];
 const dt=p.hours-t,base=stat(list,p,k,true),pp=combatProfile(t),side=iqPreferredSide(pp,2).side;
 const free=area()-base.area,ids=IQ_DECOR_IDS.filter(id=>B[id][side]>0).sort((a,b)=>{let x=B[a],y=B[b];return y[side]/(y.cost[0]+y.cost[1]+y.cost[2]*150)-x[side]/(x.cost[0]+x.cost[1]+x.cost[2]*150);}).slice(0,3);
 const art=ART.filter((a,i)=>q.troops[a.ix]>=8||(!manualBlock.has(i)&&!pending[i]&&list.some(o=>o.id===a.id&&o.active<=k)));
 if(!art.length)return [];
 // Evaluate current combat capacity and future difficulty with the same tactical model as fights.
 const dates=[{t,n:max}];let prev=t;
 for(const when of schedule.filter(x=>x>t+1e-7&&x<=Math.min(p.hours,t+plan.horizon)+1e-7)){
   dates.push({t:when,n:Math.max(0,Math.floor(Math.min(p.noSaturation?Infinity:p.qaCap+p.bonusCap+base.cap,(p.qaRate+p.bonusAQ+base.qa)*(when-prev))/p.combatCost))});prev=when;
 }
 const estimate=(red,blue)=>{
  const profile={...pp,iqDecorRed:red,iqDecorBlue:blue};
  let wins=0,c=0,s=0,firstC=0,firstS=0,firstWins=0;
  for(let i=0;i<dates.length;i++){let d=dates[i];if(d.n<1)continue;
    let available=i===0?art:ART;
    let opts=available.map(a=>{let m=iqBestEncounter(d.t,profile,a.ix,d.n),lot=a.lots.at(-1),c=m.loss*lot[1]/lot[0],s=m.loss*lot[2]/lot[0];return {win:m.win,c,s,rank:(1-m.win)*80000+c+s};}).sort((a,b)=>a.rank-b.rank);
    const m=opts[0];wins+=d.n*m.win;c+=d.n*m.c;s+=d.n*m.s;if(i===0){firstC=d.n*m.c;firstS=d.n*m.s;firstWins=d.n*m.win;}
  }
  return {wins,c,s,firstC,firstS,firstWins};
 };
 const old=estimate(base.red,base.blue),nTotal=dates.reduce((s,d)=>s+d.n,0);if(nTotal===0||old.wins>=nTotal-1e-8&&old.c+old.s<1000)return [];
 const smart=basePol.v2Military,afterCurrent=Math.max(0,q.balance-max*p.combatCost);
 const beforeFunding=smart?militaryForecast(t,base,[stock[0]-old.firstC,stock[1]-old.firstS,stock[2]],undefined,afterCurrent):null;
 const groups=[[]],pool=list.filter(o=>o.active<=k&&!o.reserve&&B[o.id].type==='P').sort((a,b)=>{let A=B[a.id],C=B[b.id];return (A.ps+A.bs*1000)/A.area-(C.ps+C.bs*1000)/C.area;});
 if(t>=plan.start+24){const eco=list.filter(o=>o.active<=k&&!o.reserve&&['P','H'].includes(B[o.id].type)).sort((a,b)=>{let A=B[a.id],C=B[b.id];return (A.pc+A.ps+(A.bc+A.bs)*1000)/A.area-(C.pc+C.ps+(C.bc+C.bs)*1000)/C.area;});for(let n of [1,3,6,12])if(eco.length&&((old.wins<nTotal*.92&&dt<=plan.sellHours+48)||t>=p.hours-plan.sellHours))groups.push(eco.slice(0,n));}if(t>=p.hours-plan.sellHours||old.wins<nTotal*.8&&dt<=96){
   for(let n of [1,2,4,8,12,20])if(pool.length)groups.push(pool.slice(0,n));
   // In the closing session only, culture no longer produces future actions.
   if(dt<.01){let cul=list.filter(o=>o.active<=k&&B[o.id].type==='C').sort((a,b)=>B[b.id].area-B[a.id].area);for(let n of [1,2,4,8,16,24])if(cul.length)groups.push(cul.slice(0,n));}
 }
 if(smart){
  // Free space before the last day, but protect scarce supply production and protected buildings.
  const costs=[Math.max(100000,stock[0]+base.prod[0]*2),Math.max(100000,stock[1]+base.prod[1]*2)];
  const eco=list.filter(o=>o.active<=k&&!o.reserve&&!o.persistentMilitary&&!iqProtectedSale(p,o,k)&&['H','P','C'].includes(B[o.id].type)).sort((a,b)=>{
   const v=o=>{const x=B[o.id];return (x.pc/costs[0]+x.ps/costs[1]+x.pa/Math.max(500,stock[2]+base.prod[2]*2)+x.qa*dt/Math.max(1,p.combatCost)*.12)/x.area;};return v(a)-v(b);
  });
  for(const n of [1,2,4,8,12,20])if(eco.length)groups.push(eco.slice(0,n));
 }
 const cache=new Map(),candidates=[];
 for(const rem of groups){
   if(smart&&rem.some(o=>o.reserve||o.persistentMilitary||iqProtectedSale(p,o,k)))continue;
   const rest=list.filter(o=>!rem.includes(o)),st=stat(rest,p,k,true),space=free+rem.reduce((a,o)=>a+B[o.id].area,0),money=sum(sum(stock,reserved,-1),rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]));
   if(st.free<0)continue;
   for(const id of ids){const b=B[id],limit=Math.min(plan.max,Math.floor(space/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,money[i])/c):Infinity));if(limit<1)continue;
     for(let n of new Set([1,Math.min(3,limit),Math.min(8,limit),Math.min(16,limit),limit])){
      let red=base.red+b.red*n,blue=base.blue+b.blue*n,key=red+'|'+blue,m=cache.get(key);if(!m){m=estimate(red,blue);cache.set(key,m);}
      const cost=b.cost.map(c=>c*n);
      // Preserve enough money for the immediately upcoming recruitment, not the pre-decoration loss rate.
      if(money[0]-cost[0]<Math.min(m.firstC*plan.reserve,Math.max(0,money[0]*.85))||money[1]-cost[1]<Math.min(m.firstS*plan.reserve,Math.max(0,money[1]*.85)))continue;
      const back=rem.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1),futureHarvests=Math.floor(dt/12),lostProduction=Math.max(0,base.prod[0]-st.prod[0])+Math.max(0,base.prod[1]-st.prod[1]),lostAlloy=Math.max(0,base.prod[2]-st.prod[2]);
      let savings=old.c+old.s-m.c-m.s,winGain=m.wins-old.wins;
      const opportunity=rem.reduce((a,o)=>a+B[o.id].qa*dt/p.combatCost,0);let satisfactionCost=0;let projected=adjusted(st,[],Array.from({length:n},()=>({id})),p);if(projected.free<0)continue;satisfactionCost=(Math.max(0,st.prod[0]-projected.prod[0])+Math.max(0,st.prod[1]-projected.prod[1])+Math.max(0,st.prod[2]-projected.prod[2])*150)*futureHarvests*plan.economy;
      let score=(winGain-opportunity)*plan.winValue+savings-net[0]-net[1]-net[2]*150-(lostProduction+lostAlloy*150)*futureHarvests*plan.economy-satisfactionCost;
      if(smart){
       const left=sum(stock,net,-1),funding=militaryForecast(t,projected,[left[0]-m.firstC,left[1]-m.firstS,left[2]],undefined,afterCurrent);
       const fundedGain=m.firstWins-old.firstWins+funding.fundedWins-beforeFunding.fundedWins;
       const scarcity=clamp((stock[0]+base.prod[0]*2+100000)/(1.2*(stock[1]+base.prod[1]*2+100000)),.4,6);
       const fundingGain=(beforeFunding.deficit[0]-funding.deficit[0])+(beforeFunding.deficit[1]-funding.deficit[1])*scarcity;
       const weightedSavings=(old.c-m.c)+(old.s-m.s)*scarcity;
       score=fundedGain*plan.winValue*(smart.winPriority??2)+weightedSavings+fundingGain*.35-net[0]-net[1]*scarcity-net[2]*150-(lostProduction+lostAlloy*150)*futureHarvests*plan.economy-satisfactionCost;
      }
      if(score>0&&winGain>=-1e-8)candidates.push({id,n,rem,rest,score,winGain});
     }
   }
 }
 candidates.sort((a,b)=>b.score-a.score);
 for(const c of candidates.slice(0,12)){
   const adds=Array.from({length:c.n},(_,i)=>({...make(c.id,k),uid:uid+i,persistentMilitary:true}));
   if(!pack([...c.rest,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))continue;
   for(const o of c.rem)sell(o);for(const o of adds)buy(o);
   if(log)log.push('Attendre 5 s que les décorations soient actives.');
   return adds;
 }
 return [];
}

function iqCombatDecor(t,k,max,log){if(manualMode)return [];if(basePol.persistentDecor)return persistentCombatDecor(t,k,max,log);
 let extra=lateDecor(t,k,max,log);if(extra)return extra;
 const mode=basePol.milDecor??0;
 if(!mode||max<8)return [];
 let existing=stat(list,p,k,true),free=Math.max(0,area()-existing.area);
 if(!free)return [];
 const side=iqPreferredSide(p,2),order=tierOrder(t,p,pol);
 let art=order.map(i=>ART[i]).find(a=>q.troops[a.ix]>=8||list.some(o=>o.id===a.id&&o.active<=k));
 if(!art)return [];
 const ref=iqBestEncounter(t,p,art.ix,max),lot=art.lots.at(-1),unitCost=(lot[1]+lot[2])/lot[0];
 if(ref.loss<=.05)return [];
 // Try bounded bundles, using the preferred colour. No building can replace an occupied case.
 const ids=IQ_DECOR_IDS.filter(id=>B[id][side.side]>0).sort((a,b)=>{let x=B[a],y=B[b];return y[side.side]/(y.cost[0]+y.cost[1]+y.cost[2]*50)-x[side.side]/(x.cost[0]+x.cost[1]+x.cost[2]*50);});
 const testIds=mode===1?ids.slice(0,1):mode===2?ids.filter(id=>B[id].area===1).slice(0,1):ids.slice(0,3);
 let best=null,originalRed=p.iqDecorRed||0,originalBlue=p.iqDecorBlue||0;
 for(let id of testIds){let b=B[id],limit=Math.min(Math.floor(free/b.area),...b.cost.map((c,i)=>c>0?Math.floor(Math.max(0,stock[i]-reserved[i])/c):Infinity),mode===1?8:mode===2?16:24);
  if(limit<1)continue;
  for(let n of [...new Set([Math.min(limit,mode===1?4:8),limit])]){
   if(n<1)continue;let cost=b.cost.map(c=>c*n);
   if(!affords(cost))continue;
   let proposed=[...list,...Array.from({length:n},(_,i)=>({...make(id,k),uid:uid+i}))];
   if(!pack(proposed,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1],mobileHall:false},true))continue;
   p.iqDecorRed=originalRed+b.red*n;p.iqDecorBlue=originalBlue+b.blue*n;
   let improved=iqBestEncounter(t,p,art.ix,max);
   p.iqDecorRed=originalRed;p.iqDecorBlue=originalBlue;
   let back=refund(b),net=cost.map((c,i)=>c-n*back[i]);
   let gain=((ref.loss-improved.loss)*unitCost+Math.max(0,improved.win-ref.win)*unitCost*8)*max-net[0]-net[1]-net[2]*50;
   if(gain>0&&(!best||gain>best.gain))best={id,n,gain,b,loss:improved.loss};
  }
 }
 if(!best)return [];
 let added=[];for(let i=0;i<best.n;i++){let o=make(best.id,k);buy(o);added.push(o);}
 p.iqDecorRed=originalRed+best.b.red*best.n;p.iqDecorBlue=originalBlue+best.b.blue*best.n;
 if(log)log.push('Attendre 5 s : décorations militaires actives. Bonus rouge +'+(best.b.red*best.n)+' % / bleu +'+(best.b.blue*best.n)+' %.');
 return added;
}

function donationSafeBalance(t,k,until){
 let balance=Infinity,generated=0;
 const ticks=hourlyTicks(t,until),tickSet=new Set(ticks);
 const times=[...new Set([t,...ticks,...list.filter(o=>Number.isFinite(o.active)&&o.active*p.interval>t+1e-8&&o.active*p.interval<until-1e-8).map(o=>o.active*p.interval),until])].sort((a,b)=>a-b);
 for(const end of times){const st=stat(list,p,end/p.interval+1e-9,true),cap=aqMultiple(p.qaCap+p.bonusCap+st.cap);if(tickSet.has(end))generated+=aqMultiple(p.qaRate+p.bonusAQ+st.qa);balance=Math.min(balance,cap-generated);}
 return balance;
}
function donate(t,k,log,final=false,main=false,safetyOnly=false,opening=false){
 const st=stat(list,p,k,true),cap=p.qaCap+p.bonusCap+st.cap;
 if(!p.noSaturation&&q.balance>cap+1e-6)throw Error('Plafond AQ dépassé pendant la connexion (dons).');
 const travel=aqMultiple(Math.min(q.travelDue,Math.max(0,q.balance-p.qaReserve)));q.travelDue-=travel;q.travelSpent+=travel;q.balance-=travel;q.spent+=travel;
 const before=q.balance,cost=p.combatCost,price=iqDonationCost(p,t),goodsPrice=iqDonationCost(p,t,true),dt=gap(t),rate=p.qaRate+p.bonusAQ+st.qa;
 const max=Math.max(0,Math.floor((q.balance-p.qaReserve)/cost+1e-9)),until=final?t:plannedNext(t,k),safe=final?0:donationSafeBalance(t,k,until),urgent=final?max:Math.min(max,Math.max(0,Math.ceil((q.balance-safe-1e-6)/cost)));
 const factor=pol.donationReserveFactor??basePol.donationReserveFactor??clamp(.65+(pol.cost||1)*.5,.4,2),early=Math.max(0,1-t/156);
 const floor=opening?[0,Math.min(50000,Math.max(0,stock[1]-reserved[1]))]:final||safetyOnly?[0,0]:[Math.round((180000*early+25000)*factor),Math.round((85000*early+20000)*factor)];
 const target=final||opening?max:safetyOnly||!main?urgent:Math.min(max,Math.max(urgent,Math.floor(max*(t<48?(pol.donationSpendEarly??basePol.donationSpendEarly??(.35+.55*(pol.initial??.5))):1))));
 const priority=pol.donationPriority??basePol.donationPriority??(pol.benchmarkFamily==='coins'?'coins':pol.benchmarkFamily==='supplies'?'supplies':(['auto','coins','supplies'][Math.abs(pol.i||0)%3]));
 const rows=[];let n=0,points=0;
 const available=j=>Math.max(0,stock[j]-reserved[j]-floor[j]);
 const goodsReserve=final||goods>=p.maxGoods||t>=p.hours-24?0:PRICE[goods]||0;
 function record(resource,count,amount){if(count<=0)return;n+=count;let gain=count*p.pointsWin;points+=gain;q.balance-=count*cost;q.spent+=count*cost;q.points+=gain;let row=rows.find(d=>d.resource===resource);if(row){row.count+=count;row.amount+=amount;row.points+=gain;}else rows.push({resource,count,amount,mult:1,points:gain});}
 function pay(j,count){count=Math.min(count,Math.floor(available(j)/price),target-n);if(count<=0)return;const amount=count*price;stock[j]-=amount;if(j===0){q.donatedC+=amount;q.donationsCoins+=count;}else{q.donatedS+=amount;q.donationsSupplies+=count;}record(j===0?'pièces quantiques':'marchandises quantiques',count,amount);}
 // Auto: use the currency with the larger usable surplus relative to economic investment needs.
 // Specialised strategies prefer a currency but may fall back on the other to avoid losing AQ.
 const weight=phaseWeights(p,k,pol),need=[Math.max(50000,st.prod[0]*.5)*Math.max(.25,weight[0]*pol.c),Math.max(50000,st.prod[1]*.5)*Math.max(.25,weight[1]*pol.s)];
 if(priority==='coins'||priority==='supplies'){let j=priority==='coins'?0:1;pay(j,target-n);pay(1-j,target-n);}
 else while(n<target){let j=available(0)/need[0]>=available(1)/need[1]?0:1;if(available(j)<price)j=1-j;if(available(j)<price)break;pay(j,1);}
 // Do not build donation-only workshops: preserve goods for expansion, use surplus already owned only.
 if(p.donationGoodsEnabled!==0&&n<target)for(let j of [0,1,2,3,4].sort((a,b)=>Number(!!basePol.fixedResourceIds?.includes(RESOURCE_IDS[a]))-Number(!!basePol.fixedResourceIds?.includes(RESOURCE_IDS[b]))||resources[b]-resources[a])){let count=Math.min(target-n,Math.floor(Math.max(0,resources[j]-goodsReserve)/goodsPrice));if(count<=0)continue;let amount=count*goodsPrice;resources[j]-=amount;q.donatedGoods+=amount;q.donationsResources+=count;record(RESOURCE_NAMES[j],count,amount);}
 q.donationBlocked+=Math.max(0,urgent-n);q.donations+=n;q.minBalance=Math.min(q.minBalance,q.balance);
 if(log)for(const d of rows)log.push('Dons : '+d.count+' × '+d.resource+' — '+d.amount.toLocaleString('fr-FR')+' au total ; '+d.points+' points IQ.');
 const ev={t,before,after:q.balance,n,win:0,lost:0,recr:[0,0,0],spend:[0,0],used:n*cost,points,nodes:{},defeats:0,troops:[...q.troops],modelWin:1,modelWounded:0,donation:true,donationRows:rows,donationPriority:priority};
 if(detail)combatLog.push(ev);
 return ev;
}

function fight(t,k,log,final=false,recruitOnly=false){let capNow=p.qaCap+p.bonusCap+stat(list,p,k,true).cap;if(!p.noSaturation&&!manualMode&&q.balance>capNow){q.wasted+=q.balance-capNow;q.balance=aqMultiple(capNow);}let travel=recruitOnly?0:aqMultiple(Math.min(q.travelDue,Math.max(0,q.balance-p.qaReserve)));q.travelDue-=travel;q.travelSpent+=travel;q.balance-=travel;q.spent+=travel;if(log&&travel>0)log.push(`H+${t.toFixed(2)} : prévoir ${Math.round(travel)} AQ pour les déplacements (estimation)`);let before=q.balance,used=0,n=0,win=0,lost=0,referenceWins=0,referenceWounded=0,recr=[0,0,0],spend=[0,0],cost=p.combatCost,active=id=>list.some(o=>o.id===id&&o.active<=k);let max=recruitOnly?0:Math.max(0,Math.floor((q.balance-p.qaReserve)/cost));if(manualMode){const n=max,expected=n;q.balance-=n*cost;q.spent+=n*cost;q.fights+=n;q.winCarry+=expected;const win=Math.floor(q.winCarry+1e-9);q.winCarry-=win;q.wins+=win;q.points+=win*p.pointsWin;q.minBalance=Math.min(q.minBalance,q.balance);const ev={t,before,after:q.balance,n,win,lost:0,recr:[0,0,0],spend:[0,0],used:n*cost,points:win*p.pointsWin,nodes:{},defeats:n-win,troops:[...q.troops],modelWin:1,modelWounded:0,conditional:true};if(detail)combatLog.push(ev);if(log&&n)log.push('Combats à réaliser : '+n+' (potentiel maximal : '+win+' victoires, zéro perte ; recrutement uniquement à la demande).');return ev;}let events=[];let mark=(type,tier,lot)=>{if(!log)return;let prev=events.at(-1);if(type==='recruit'){if(prev?.type===type&&prev.tier===tier&&prev.lot[0]===lot[0])prev.count++;else events.push({type,tier,lot,count:1});}else if(prev?.type==='fight'&&prev.tier===tier)prev.count++;else events.push({type:'fight',tier,count:1});};let buyUnits=(tier,need)=>{let {ix,id,lots:price}=ART[tier];if(!active(id)||manualBlock.has(tier)||pending[tier])return;while(q.troops[ix]<need){let left=need-q.troops[ix];let lot;if(militaryMode==='legacy'||militaryMode==='stock'){lot=[...price].reverse().find(x=>x[0]<=(tier===2?left:left+9)&&affords([x[1],x[2],0]));}else{let feasible=price.filter(x=>affords([x[1],x[2],0]));lot=basePol.milLean?feasible.filter(x=>x[0]>=left).sort((a,b)=>(a[1]+a[2])-(b[1]+b[2]))[0]||feasible.at(-1):feasible.find(x=>x[0]>=left)||feasible.at(-1);}if(!lot&&p.expRecruit)lot=price.filter(x=>affords([x[1],x[2],0])).sort((a,b)=>a[1]+a[2]-b[1]-b[2])[0];if(!lot)break;stock[0]-=lot[1];stock[1]-=lot[2];q.troops[ix]+=lot[0];q.recruited+=lot[0];q.recruitC+=lot[1];q.recruitS+=lot[2];recr[tier]+=lot[0];spend[0]+=lot[1];spend[1]+=lot[2];mark("recruit",tier,lot);}};
let activeDecor=combatProfile(t);p.iqDecorRed=activeDecor.iqDecorRed;p.iqDecorBlue=activeDecor.iqDecorBlue;
let decor=iqCombatDecor(t,k,max,log),early=false,lossFor=ix=>ml(t,ix),order=mt(t),nodeEvents={};
q.nodeStats=q.nodeStats||{};q.nodeDayStats=q.nodeDayStats||{};
const day=iqDifficulty(t),dayCounts=q.nodeDayStats[day]||(q.nodeDayStats[day]={}),pp=combatProfile(t),duration=day===0?16:day===11?8:24,
 demand=Math.max(max,Math.ceil((q.balance+(p.qaRate+p.bonusAQ+stat(list,p,k,true).qa)*duration)/cost)),
 options=UNIT_STATS.map((_,ix)=>iqEncounterOptions(t,pp,ix,demand));
for(let i=0;i<max;i++){
 let get=ix=>iqChooseEncounter(options[ix],dayCounts),rank=ix=>forecastOn(t)?(()=>{const m=get(ix),a=ART.find(a=>a.ix===ix),lot=a?.lots.at(-1),c=lot?lot[1]/lot[0]:5000,s=lot?lot[2]/lot[0]:4000,pressure=clamp((stock[0]+100000)/(stock[1]+100000)/1.2,.3,5);return (1-m.win)*50000+(m.loss*(c+s*pressure)+3500)/Math.max(.001,m.win);})():lateOn(t)?(1-get(ix).win)*1e9+get(ix).loss*1000+get(ix).rank/1e6:basePol.milReliable?(1-get(ix).win)*basePol.milReliable+get(ix).rank:get(ix).rank;
 let ix=q.troops.map((n,j)=>j).filter(j=>q.troops[j]>=8&&get(j).win>0).sort((a,b)=>rank(a)-rank(b))[0];
 if(lateOn(t)&&late.canon||basePol.milReliable){for(let tier of [...order].sort((a,b)=>rank(ART[a].ix)-rank(ART[b].ix))){let a=ART[tier];if(!active(a.id)||get(a.ix).win<=0||ix!==undefined&&rank(a.ix)>=rank(ix)-1e-8)continue;buyUnits(tier,8);if(q.troops[a.ix]>=8){ix=a.ix;break;}}}if(ix===undefined){for(let tier of [...order].sort((a,b)=>rank(ART[a].ix)-rank(ART[b].ix))){let art=ART[tier];if(get(art.ix).win<=0)continue;buyUnits(tier,8);if(q.troops[art.ix]>=8){ix=art.ix;break;}}}
 if(ix===undefined){q.blocked+=max-i;break;}
 let estimate=get(ix);let category=estimate.category;mark('fight',category+'|'+ix);q.balance-=cost;q.spent+=cost;used+=cost;n++;q.fights++;referenceWins+=estimate.win;referenceWounded+=estimate.wounded||0;q.winCarry+=estimate.win;let won=q.winCarry>=1-1e-9;
 if(won){q.winCarry=Math.max(0,q.winCarry-1);q.wins++;win++;q.points+=p.pointsWin;}
 let loss;if(won){q.carry[ix]+=estimate.winLoss;loss=Math.min(8,Math.floor(q.carry[ix]+1e-9));q.carry[ix]-=loss;}else{loss=8;}
 q.troops[ix]-=loss;q.losses+=loss;lost+=loss;
 for(let x of [q.nodeStats[category]||(q.nodeStats[category]={attempts:0,wins:0,losses:0}),nodeEvents[category]||(nodeEvents[category]={attempts:0,wins:0,losses:0})]){x.attempts++;x.wins+=Number(won);x.losses+=loss;}
 dayCounts[category]=(dayCounts[category]||0)+1;
}
if(!final&&!early){if(basePol.milLean){const chosen=[...order].filter(tier=>active(ART[tier].id)&&!manualBlock.has(tier)&&!pending[tier]&&getReady(tier)).sort((a,b)=>{const x=iqBestEncounter(t,pp,ART[a].ix),y=iqBestEncounter(t,pp,ART[b].ix);return (1-x.win)*50000+x.rank-((1-y.win)*50000+y.rank);})[0];function getReady(tier){return iqBestEncounter(t,pp,ART[tier].ix).win>0;}if(chosen!==undefined){const a=ART[chosen];buyUnits(chosen,reserveTarget(t,k,a.ix));}}else if(militaryMode==='legacy'){let rate=p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,expected=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost);for(let tier of order)if(active(ART[tier].id))buyUnits(tier,Math.max(8,p.armyReserve)+Math.ceil(expected*lossFor(ART[tier].ix)*p.reserveSafety));}else if(militaryMode!=='demand'){for(let tier of order){let a=ART[tier];if(active(a.id)&&!manualBlock.has(tier)&&!pending[tier]){buyUnits(tier,reserveTarget(t,k,a.ix));break;}}}}q.minBalance=Math.min(q.minBalance,q.balance);let ev={t,before,after:q.balance,n,win,lost,recr,spend,used,points:win*p.pointsWin,nodes:nodeEvents,defeats:n-win,troops:[...q.troops],modelWin:n?referenceWins/n:1,modelWounded:n?referenceWounded/n:0};if(detail)combatLog.push(ev);if(log){for(let e of events){if(e.type==='recruit')log.push(`Produire ${e.count*e.lot[0]} ${ART[e.tier].name} (${e.count} lot(s) de ${e.lot[0]} ; −${e.count*e.lot[1]} pièces / ${e.count*e.lot[2]} marchandises) : lancer, attendre 1 s et récupérer chaque lot.`);else {const [node,ix]=String(e.tier).split('|'),names=['mercenaires','cavaliers lourds','archers montés','catapultes','infanteries en armure','trébuchets','canons'];log.push(`Effectuer ${e.count} combat(s) — 8 ${names[Number(ix)]||'unités'} — ${iqNodeLabel(node)} ou nœud militaire équivalent — ${e.count*cost} AQ.`);}}if(n)log.push(`Bilan des combats : ${win} victoires estimées, ${n-win} défaites estimées, ${lost} unités perdues, ${win*p.pointsWin} points IQ.`);if(n&&referenceWins<n-1e-8)log.push('Modèle militaire : '+Math.round(100*referenceWins/n)+' % de victoires estimées (modèle tactique hexagonal simplifié, compositions estimées).');if(n<max)log.push(`H+${t.toFixed(2)} : armée insuffisante : ${max-n} combats reportés`);}
 if(decor.length&&!basePol.persistentDecor){for(let o of decor)sell(o);}p.iqDecorRed=0;p.iqDecorBlue=0;
 return ev;}
let lastHourlyCredit=0;
function advance(from,to,k,log){
 const ticks=hourlyTicks(from,to);
 let travel=Math.max(0,Math.floor((to*p.travelDaily/24+1e-7)/10)*10-q.travelAccrued);
 q.travelDue+=travel;q.travelAccrued+=travel;
 for(const hour of ticks){
  if(hour<=lastHourlyCredit)continue;
  if(hour!==lastHourlyCredit+1)throw Error("Heure de recharge manquante");
  lastHourlyCredit=hour;
  let st=stat(list,p,hourlyAQReady(p,hour),true),generated=aqMultiple(p.qaRate+p.bonusAQ+st.qa),cap=aqMultiple(p.qaCap+p.bonusCap+st.cap);
  q.generated+=generated;
  if(manualMode){q.balance+=generated;fight(hour,hour/p.interval,log,false,false);continue;}
  if(p.noSaturation){q.balance+=generated;}else{let overflow=Math.max(0,q.balance+generated-cap);if(donationMode&&overflow>1e-6)throw Error('Dons : saturation AQ entre deux connexions.');q.wasted+=donationMode?0:overflow;q.balance=Math.min(cap,q.balance+generated);}
 }
}

function workshop(id,k,extra=[0,0,0]){const ap=iqAnticipationConfig(basePol,k*p.interval);if(ap&&B[id].type==='R'&&extra.some(x=>x>0)){if(k*p.interval<ap.delayUntil-1e-7)return false;if(ap.reserve)extra=sum(extra,[ap.reserve,Math.floor(ap.reserve/2),0]);}if(RESOURCE_IDS.includes(id)&&(basePol.fixedResourceIds?!basePol.fixedResourceIds.includes(id):!selectedResources.has(id)&&selectedResources.size>=3))return false;let b=B[id],now=stat(list,p,k,true),o=make(id,k);if(b.type==='R')o.reserve=[...extra];let ok=(rem)=>{let rest=list.filter(x=>!rem.includes(x)),back=rem.reduce((v,x)=>sum(v,refund(B[x.id])),[0,0,0]),net=sum(sum(b.cost,extra),back,-1);return affords(net)&&stat(rest,p,k,true).free>=-b.pop&&pack([...rest,o],ext,p,true);};let options=[[]];let pool=list.filter(o=>o.active<=k&&['P','C'].includes(B[o.id].type)).sort((a,b)=>{let A=B[a.id],B0=B[b.id];return (A.tier*1000+A.qa+A.pc/1000+A.ps/1000)-(B0.tier*1000+B0.qa+B0.pc/1000+B0.ps/1000)}).slice(0,12);for(let i=0;i<pool.length;i++){options.push([pool[i]]);for(let j=i+1;j<pool.length;j++){options.push([pool[i],pool[j]]);for(let l=j+1;l<pool.length&&l<j+4;l++)options.push([pool[i],pool[j],pool[l]])}}let tested=new Set();for(let rem of options.sort((a,b)=>a.length-b.length)){let key=rem.map(x=>x.id).sort((a,b)=>a-b).join(',');if(tested.has(key))continue;tested.add(key);if(ok(rem)){for(let x of rem)sell(x);buy(o);if(RESOURCE_IDS.includes(id))selectedResources.add(id);return true}}return false;}
function activate(k){let opened=[],economic=[];for(let o of list){if(o.active===Infinity&&o.readyAt<=k+1e-8){o.active=k;o.next=Infinity;opened.push(B[o.id].name);}if(oneHourEconomic(o)&&!o.checked&&o.readyAt<=k+1e-8){o.checked=true;economic.push(B[o.id].name);}}if(opened.length){let counts={};for(let n of opened)counts[n]=(counts[n]||0)+1;ops.push('Actualiser la colonie : '+Object.entries(counts).map(([n,c])=>c+' × '+n).join(', ')+' prêt(s) à être utilisé(s).');}if(economic.length){let counts={};for(let n of economic)counts[n]=(counts[n]||0)+1;ops.push('Chantiers terminés : '+Object.entries(counts).map(([n,c])=>c+' × '+n).join(', ')+'.');}return economic.length>0;}
// Five seconds of waiting in the same visit, not an hour or an overnight delay.
function finishFast(k){let due=list.filter(o=>o.id===30&&o.active===Infinity&&o.readyAt>k+1e-8&&o.readyAt<=k+5/3600/p.interval+1e-8);if(!due.length)return k;let end=Math.max(...due.map(o=>o.readyAt));if(end*p.interval>=nextMain(k*p.interval)-1e-8)return k;ops.push('Attendre 5 s et actualiser la colonie avant de recruter.');advance(k*p.interval,end*p.interval,k,ops);activate(end);return end;}
function canRushBuild(o,k,paired=false){
 const b=B[o.id];if(b.tier===1||b.tier===2&&(!paired||shardPlan.noT2)||shardPlan.noBuild||o.readyAt<=k+1e-8)return false;
 return !(shardPlan.blockBuild||[]).some(x=>x.uid===o.uid&&x.id===o.id&&Math.abs(x.k-k)<1e-7);
}
function logRush(o,k){shardBuildLog.push({uid:o.uid,id:o.id,k,tier:B[o.id].tier});}
function shardActions(k,kind){
 const mode=shardPlan.mode||0, hour=k*p.interval;
 if(!mode||hour>Math.min(p.hours-10,shardPlan.until||48)||allowanceAt(k)<10)return [0,0,0];
 if(kind==='build'&&!(mode&1)||kind==='prod'&&!(mode&2))return [0,0,0];
 const st=stat(list,p,k,true),pw=phaseWeights(p,k,pol), w=pw.map((x,i)=>Math.max(.05,x)/Math.max(i===2?100:50000,stock[i]+st.prod[i]/2));
 const value=b=>harvestYield(b,st).reduce((a,x,i)=>a+x*w[i],0);
 let count=0,g=[0,0,0], options=list.filter(o=>{const b=B[o.id];return ['H','P','C'].includes(b.type)&&(kind==='build'?canRushBuild(o,k,false)&&(shardPlan.tier===0||shardPlan.tier===b.tier):['H','P'].includes(b.type)&&o.active<=k+1e-8&&o.next>=k+9.99/p.interval);}).map(o=>{let b=B[o.id],fee=(kind==='build'?[0,10,25,50]:[0,50,75,95])[b.tier],rank=kind==='prod'?value(b)/fee:(value(b)+b.qa*p.qaWeight/1000+b.e/Math.max(100,st.pop)*.1)*(o.readyAt-k)*p.interval/fee;return {o,b,fee,rank};}).sort((a,b)=>b.rank-a.rank||a.o.uid-b.o.uid);
 for(const {o,b,fee,rank} of options){if(fee>allowanceAt(k)||rank<=0)continue;
 if(kind==='build'){logRush(o,k);shardBuild+=fee;o.readyAt=k;o.active=k;o.checked=true;o.next=k+10/p.interval;ops.push('Accélérer la construction : '+b.name+' ('+fee+' éclats)');}
 else {shardProd+=fee;let h=harvestYield(b,stat(list,p,k,true));stock=sum(stock,h);gross=sum(gross,h);g=sum(g,h);o.next=k+10/p.interval;ops.push('Terminer la production : '+b.name+' ('+fee+' éclats ; +'+h.join(' / ')+')');}count++;}
 return g;
}
function jointShardInvest(k,stage=16){
 const g=[0,0,0],mode=shardPlan.mode||0,mask=shardPlan.order??31,until=shardPlan.until??p.hours;
 if(!shardPlan.joint||!mode||!(mask&stage)||!accelerationAllowed()||k*p.interval>Math.min(p.hours,until)+1e-8)return {k,g};
 const lastVisit=currentVisitT>=p.hours-1e-8;
 const canWait=when=>lastVisit?when<=k+1e-8:when*p.interval<nextMain(k*p.interval)-1e-8;
 const prodFee=b=>[0,50,75,95][b.tier],buildFee=b=>[0,10,25,50][b.tier],econ=b=>['H','P','C'].includes(b.type),productive=b=>['H','P'].includes(b.type);
 const finish=o=>{if(o.readyAt>k+1e-8){const end=o.readyAt;ops.push('Attendre 5 secondes : fin de construction avant production.');advance(k*p.interval,end*p.interval,k,ops);k=end;guideClock=k;activate(k);}};
 const accelerate=o=>{let b=B[o.id],fee=buildFee(b);if(!canRushBuild(o,k,true))throw Error('Accélération construction non autorisée');logRush(o,k);shardBuild+=fee;jointSpent++;o.readyAt=k;o.active=k;o.checked=true;o.next=k+10/p.interval;ops.push('Accélérer la construction : '+b.name+' ('+fee+' éclats)');};
 const produce=o=>{finish(o);let b=B[o.id],fee=prodFee(b),ss=stat(list,p,k,true);if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let h=harvestYield(b,ss);stock=sum(stock,h);gross=sum(gross,h);for(let i=0;i<3;i++)g[i]+=h[i];o.next=k+10/p.interval;shardProd+=fee;jointSpent++;jointUsed.add(o.uid);ops.push('Terminer la production : '+b.name+' ('+fee+' éclats ; +'+h.join(' / ')+' ; satisfaction '+(100*ss.ratio).toFixed(1)+' % ; bonus pièces '+(ss.bc+p.bonusC)+' % ; bonus marchandises '+(ss.bs+p.bonusS)+' %)');};
 const done=(o,at)=>({...o,readyAt:at,active:at,checked:true,next:at+10/p.interval});
 while(true){
  let st=stat(list,p,k,true),full=stat(list,p),pw=phaseWeights(p,k,pol),w=pw.map((x,i)=>Math.max(.05,x)*[pol.c,pol.s,pol.a][i]/Math.max(i===2?100:50000,stock[i]+st.prod[i]/2)*(i===2?(shardPlan.alloyWeight??1):1));
  const dot=v=>v.reduce((a,x,i)=>a+x*w[i],0),next=nextMain(k*p.interval)/p.interval;
  const future=(ls,at)=>{let ss=stat(ls,p,at,true);return ls.reduce((v,o)=>o.active<=at+1e-8&&o.next<=at+1e-8?sum(v,harvestYield(B[o.id],ss)):v,[0,0,0]);};
  const baseFuture=future(list,next),candidates=[],horizon=shardPlan.future??.75,price=shardPlan.price??.001;
  const aqUntil=Math.min(p.hours,k*p.interval+12),aqIntegral=ls=>ls.reduce((v,o)=>v+B[o.id].qa*Math.max(0,aqUntil-Math.max(k*p.interval,o.active*p.interval)),0),aqBefore=aqIntegral(list);
  const smart=basePol.v2Shard,dt=Math.max(0,p.hours-k*p.interval),discount=smart?.discount??.75;
  // Marginal value of an immediate harvest: bottlenecks, newly affordable investment
  // and actual time left to turn it into actions, not the nominal size of the harvest.
  const cash0=sum(stock,reserved,-1),stNext=stat(list,p,next,true),slots=Math.max(0,area()-full.area);
  const targetIds=dt>96?[3,6,12,15,21,24,25,26]:[18,19,20,21,23,24,25,26];
  const deficits=[Math.max(80000,st.prod[0],B[26].cost[0]*2),Math.max(70000,st.prod[1],B[26].cost[1]*2),Math.max(300,B[26].cost[2]*2)];
  const shadow=deficits.map((n,j)=>w[j]*clamp(n/Math.max(n*.35,cash0[j]+.5*st.prod[j]),.08,3));
  const purchasing=(cash,free)=>targetIds.reduce((v,id)=>{let b=B[id],n=Math.min(3,Math.floor(Math.max(0,free)/b.area),...b.cost.map((c,j)=>c?Math.max(0,cash[j])/c:Infinity));return Math.max(v,n*(b.qa?b.qa/180:dt>72?1:0));},0);
  const rank=(h,c,ls,fee)=>{
   const legacy=dot(sum(h,c,-1))+horizon*dot(sum(future(ls,next),baseFuture,-1))+.15*horizon*dot(sum(stat(ls,p,next,true).prod,stNext.prod,-1))+.00004*(aqIntegral(ls)-aqBefore)-price*fee;
   if(!smart||!fee)return legacy;
   // Late production has value only if it can fund actual actions; don't spend for residual stocks.
   if(dt<=10&&!donationMode&&h[0]+h[1]+h[2]>0&&ls.length===list.length){
    const fights=Math.floor(Math.max(0,q.balance-(p.qaReserve||0))/p.combatCost);
    if(!fights||cash0[0]>=fights*7000&&cash0[1]>=fights*6000)return -Infinity;
   }
   const after=sum(cash0,sum(h,c,-1)),nowDelta=sum(h,c,-1),futureDelta=sum(future(ls,next),baseFuture,-1);
   const dotS=a=>a.reduce((v,x,j)=>v+x*shadow[j],0);
   const futureSt=stat(ls,p,next,true),free=Math.max(0,area()-stat(ls,p).area);
   const unlocked=Math.max(0,purchasing(after,free)-purchasing(cash0,slots));
   const harvestCount=Math.min(smart.horizon??4,Math.max(0,Math.floor(dt/12)-1));
   const recur=harvestCount*discount*dotS(sum(futureSt.prod,stNext.prod,-1));
   const aqGain=ls.reduce((v,o)=>v+B[o.id].qa*Math.max(0,p.hours-Math.max(k*p.interval,o.active*p.interval)),0)-list.reduce((v,o)=>v+B[o.id].qa*Math.max(0,p.hours-Math.max(k*p.interval,o.active*p.interval)),0);
   const reinvest=(smart.reinvest??.8)*unlocked*Math.min(1,dt/72);
   const lateFights=dt<=10?Math.floor(Math.max(0,q.balance-(p.qaReserve||0))/p.combatCost):0;
   const immediate=lateFights?nowDelta.slice(0,2).reduce((v,x,j)=>v+Math.min(Math.max(0,x),Math.max(0,lateFights*[7000,6000][j]-cash0[j]))*shadow[j],0):0;
   return dotS(nowDelta)*Math.min(1,dt/36)+discount*dotS(futureDelta)+recur+reinvest+aqGain*.000025+immediate-price*fee;
  };
  const canPay=(fee,n=1)=>fee<=allowanceAt(k);
  const eligible=(o,at)=>productive(B[o.id])&&o.active<=at+1e-8&&o.readyAt<=at+1e-8&&o.next>at+1e-8&&canWait(at);
  const withNext=(ls,o,at)=>ls.map(x=>x.uid===o.uid?{...x,next:at+10/p.interval}:x);
  const tierOK=b=>!shardPlan.tier||shardPlan.tier===b.tier;
  const prodOptions=(ls,at)=>ls.filter(o=>eligible(o,at)&&canPay(prodFee(B[o.id])));
  // Existing projects and existing production, including the instant just before a sale.
  for(const o of list){let b=B[o.id],at=Math.max(k,o.readyAt);
   if((mode&2)&&productive(b)&&at<=k+5/3600/p.interval+1e-8&&(stage!==2||at<=k+1e-8)&&eligible(o,at)&&canPay(prodFee(b)))candidates.push({type:'prod',o,rank:rank(harvestYield(b,stat(list,p,at,true)),[0,0,0],withNext(list,o,at),prodFee(b))});
   if(lastVisit||stage===2||!(mode&1)||!econ(b)||!tierOK(b)||!canRushBuild(o,k,true)||!canPay(buildFee(b)))continue;
   let ready=done(o,k),ls=list.map(x=>x.uid===o.uid?ready:x),fee=buildFee(b);
   if(b.tier>=2)candidates.push({type:'accel',o,rank:rank([0,0,0],[0,0,0],ls,fee)});
   if((mode&2)&&productive(b)&&canPay(fee+prodFee(b),2))candidates.push({type:'accelProd',o,rank:rank(harvestYield(b,stat(ls,p,k,true)),[0,0,0],ls,fee+prodFee(b))});
  }
  // New construction, optionally expedited, followed by its own production or a boosted production of another building.
  if(!lastVisit&&stage!==2)for(let id=0;id<27;id++){const b=B[id];if(!econ(b)||blocked(id,k)||!affords(b.cost)||full.area+b.area>area()||st.free+Math.min(0,b.pop)<0)continue;const o=make(id,k),ls=[...list,o];if(!pack(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))continue;
   candidates.push({type:'build',o,rank:rank([0,0,0],b.cost,ls,0)});
   for(const expedited of [false,true]){let fee=expedited?buildFee(b):0,n=expedited?1:0,at=expedited?k:o.readyAt;
    if(expedited&&(!(mode&1)||!tierOK(b)||!canRushBuild(o,k,true)||!canPay(fee)))continue;
    if(!expedited&&(b.tier!==1||!canWait(at)))continue;
    let active=expedited?done(o,k):o,world=[...list,active];
    if(expedited&&b.tier>=2)candidates.push({type:'newAccel',o,rank:rank([0,0,0],b.cost,world,fee)});
    if(!(mode&2))continue;
    if(productive(b)&&canPay(fee+prodFee(b),n+1))candidates.push({type:'newProd',o,expedited,rank:rank(harvestYield(b,stat(world,p,at,true)),b.cost,withNext(world,active,at),fee+prodFee(b))});
    // A bonus building can be a better purchase than directly rushing another house.
    if(b.e||b.bc||b.bs){let best=null;for(const target of prodOptions(world,at)){if(target.uid===o.uid||!canPay(fee+prodFee(B[target.id]),n+1))continue;let score=rank(harvestYield(B[target.id],stat(world,p,at,true)),b.cost,withNext(world,target,at),fee+prodFee(B[target.id]));if(!best||score>best.rank)best={type:'boostProd',o,target,expedited,rank:score};}if(best)candidates.push(best);}
   }
  }
  // Complete repeated production + a specific affordable, placeable reinvestment.
  if(!lastVisit&&stage!==2&&(mode&2)&&allowanceAt(k)>=50&&shardPlan.chain!==false){
   let producers=new Map();for(let o of list){if(eligible(o,k)&&!producers.has(o.id))producers.set(o.id,o);}
   let bundles=[];
   for(let target of producers.values()){let b=B[target.id],h=harvestYield(b,st),fee=prodFee(b),max=Math.floor(allowanceAt(k)/fee);
    for(let id=0;id<27;id++){let dst=B[id];if(!econ(dst)||blocked(id,k)||full.area+dst.area>area()||st.free+Math.min(0,dst.pop)<0||affords(dst.cost))continue;
     let n=1;for(let i=0;i<3;i++){let lack=dst.cost[i]-stock[i]+reserved[i];if(lack>1e-8)n=Math.max(n,h[i]>0?Math.ceil(lack/h[i]):Infinity);}
     if(n>max)continue;
     let o=make(id,k),world=[...withNext(list,target,k),o],gain=h.map(x=>n*x),score=rank(gain,dst.cost,world,n*fee);
     if(score>1e-8)bundles.push({type:'bundle',o,target,n,rank:score});
    }
   }
   bundles.sort((a,b)=>b.rank-a.rank);
   for(let x of bundles){if(pack([...list,x.o],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){candidates.push(x);break;}}
  }
  candidates.sort((a,b)=>b.rank-a.rank||a.o.id-b.o.id);let chosen=candidates[0];if(!chosen||chosen.rank<=1e-8)break;let o=chosen.o;
  if(chosen.type==='bundle'){for(let j=0;j<chosen.n;j++)produce(chosen.target);if(!affords(B[o.id].cost))throw Error('Réinvestissement non finançable');buy(o);jointPlain++;continue;}
  if(['build','newAccel','newProd','boostProd'].includes(chosen.type)){buy(o);jointPlain++;}
  if(['accel','accelProd','newAccel'].includes(chosen.type)||chosen.expedited)accelerate(o);
  if(['prod','accelProd','newProd'].includes(chosen.type))produce(o);
  if(chosen.type==='boostProd'){finish(o);produce(chosen.target);}
 }
 return {k,g};
}
function collect(k,final,allowBuild){
  let gain=[0,0,0],meta={optimized:0,delta:[0,0,0],net:[0,0,0],sales:0,builds:0},initial=stat(list,p,k,true);
  const addGain=h=>{gain=sum(gain,h);stock=sum(stock,h);gross=sum(gross,h);};
  if(hallDue<=k+1e-8){let h=[p.hc,p.hs,p.ha];addGain(h);hallDue=k+10/p.interval;ops.push('Récolter l’hôtel de ville (+'+h.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+')');}
  const take=o=>{if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let h=harvestYield(B[o.id],stat(list,p,k,true));addGain(h);o.next=k+10/p.interval;return h;};
  if(shardPlan.joint){let j=jointShardInvest(k,1);k=j.k;guideClock=k;gain=sum(gain,j.g);}
  // One unrestricted-depth harvest search per visit, with bounded beam width.
  let chosen=planHarvest(list,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},k,stock.map((x,i)=>x-reserved[i]),ext,final,allowBuild,pol,refund);
  if(chosen){
    meta={optimized:1,delta:chosen.delta,net:chosen.net,sales:chosen.sales.length,builds:chosen.ids.length};
    for(let o of chosen.sales){if(!final&&shardPlan.joint){let j=jointShardInvest(k,2);gain=sum(gain,j.g);}let st=stat(list,p,k,true);ops.push('Satisfaction avant récolte de '+B[o.id].name+' : '+(100*st.ratio).toFixed(1)+' %');let h=take(o);ops.push('Récolter 1 × '+B[o.id].name+' (+'+h.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+') ');sell(o);}
    if(chosen.ids.length){for(let id of chosen.ids){let o=make(id,k);o.active=o.readyAt;buy(o);}ops.push('Attendre 5 secondes, le temps de terminer les constructions T1.');let end=k+5/3600/p.interval;advance(k*p.interval,end*p.interval,k,ops);k=end;}

    harvestTotals.optimized++;harvestTotals.delta=sum(harvestTotals.delta,meta.delta);harvestTotals.net=sum(harvestTotals.net,meta.net);harvestTotals.sales+=meta.sales;harvestTotals.builds+=meta.builds;
  }
  if(shardPlan.joint){let j=jointShardInvest(k,4);k=j.k;guideClock=k;gain=sum(gain,j.g);}
  if(detail)harvestChecks.push({k,list:list.map(x=>({...x}))});let now=stat(list,p,k,true);let batches=new Map();for(let o of list)if(o.next<=k+1e-8&&o.active<=k+1e-8){let b=B[o.id];if(b.pc||b.ps||b.pa){let h=take(o),v=batches.get(o.id)||{n:0,g:[0,0,0]};v.n++;v.g=sum(v.g,h);batches.set(o.id,v);}else o.next=k+10/p.interval;}
  if(batches.size){ops.push('Satisfaction juste avant la récolte générale : '+(100*now.ratio).toFixed(1)+' % — '+(now.ratio>=2?'objectif 200 % atteint':'objectif 200 % non atteint'));if(chosen)ops.push('Récolter maintenant toutes les autres productions prêtes');else ops.push('Récolter toutes les productions économiques prêtes');if(chosen)for(let [id,v] of batches)ops.push('Récolte : '+v.n+' × '+B[id].name+' (+'+v.g.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+')');}
  return {gain,k,meta};
}
// Buy plots directly with owned quantum resources, without building any resource workshop.
// Consume the smallest sufficient stock first, preserving larger stocks for later prices.
function buyOwnedResourceExtensions(){let bought=0;while(goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length){let price=PRICE[goods],j=-1;const priority=i=>basePol.fixedResourceIds?.includes(RESOURCE_IDS[i])?1:0;for(let i=0;i<resources.length;i++)if(resources[i]>=price&&(j<0||priority(i)<priority(j)||(priority(i)===priority(j)&&resources[i]<resources[j])))j=i;if(j<0)break;resources[j]-=price;goods++;ext++;bought++;ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+RESOURCE_NAMES[j]+' (stock disponible, sans atelier).');}return bought;}
let t=0,previousT=0;

if(p._savedResume){
 const R=p._savedResume,old=R.guide,pre=old.history.slice(0,R.k),prev=pre.at(-1),saved=prev.resumeState||{},plan=prev.layout,ss=prev.shardSpend;
 if(!ss||!Array.isArray(plan)||!hallGeometryValid(prev,p)||SHARD_TOTAL.indexOf(ss.extensions)<0)throw Error('Le dernier état sauvegardé ne peut pas être restauré.');
 t=R.t;previousT=prev.clock*p.interval;visits=R.k;mainIndex=schedule.filter(x=>x<t-1e-7).length;
 if(previousT>t+1e-8)throw Error('Chronologie du guide sauvegardé invalide.');
 stock=[...prev.stock];resources=[...prev.resources];ext=prev.ext;goods=prev.goods;if(prev.tileOrder){const prof=iqTileProfile(prev,p);p.tiles=prof.tiles;p.mapRevision=prof.mapRevision;p._manualTileOrder=true;}
 list=plan.map(o=>iqCopyState(o)).sort((a,b)=>a.uid-b.uid);displayPrior=iqCopyState(plan);displayPrior.hall=[...prev.hall];layout=displayPrior;hallCurrent=[...prev.hall];if(pol.anchorHall){p.hallX=hallCurrent[0];p.hallY=hallCurrent[1];}
 uid=Math.max(saved.uid||1,1+Math.max(0,...pre.flatMap(v=>[...v.layout.map(o=>o.uid),...(v.transactions||[]).map(o=>o.uid)])));
 const counters=iqSavedCombatCounters(pre);q={...q,...iqCopyState(prev.quantum),...counters};delete q.events;delete q.rate;delete q.cap;
 q.troops=[...prev.quantum.troops];q.carry=[...prev.quantum.carry];
 for(const id of old.chosenResourceIds||basePol.fixedResourceIds||[])selectedResources.add(id);
 initialShardExt=SHARD_TOTAL.indexOf(ss.extensions);accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);shardBuild=ss.construction;shardProd=ss.production;shardBuildLog=iqCopyState((old.shardBuildLog||[]).filter(o=>o.k*p.interval<=previousT+1e-7));
 pending=iqCopyState(saved.pending||[null,null,null]);savingReserve=iqCopyState(saved.savingReserve||[0,0,0]);reserved=list.reduce((a,o)=>o.reserve?sum(a,o.reserve):a,[...savingReserve]);
 lastHourlyCredit=saved.lastHourlyCredit??Math.floor(previousT+1e-8);
 hallDue=saved.hallDue??((pre.filter(v=>v.ops.some(o=>o.startsWith('Récolter l’hôtel de ville'))).at(-1)?.clock??0)+10/p.interval);
 massPhase=saved.massPhase??false;lateBought=saved.lateBought??0;lastCombat=saved.lastCombat??(pre.filter(v=>v.quantum.events?.length).at(-1)?.t??0);firstT3=saved.firstT3??(old.firstT3!=null&&old.firstT3<t?old.firstT3:null);
 gross=saved.gross?iqCopyState(saved.gross):pre.reduce((a,v)=>sum(a,v.gain||[0,0,0]),[0,0,0]);harvestTotals=iqCopyState(saved.harvestTotals||harvestTotals);
 rr=rng(saved.rngState??(((basePol.seed??basePol.i)+100+Math.round(t*65537))>>>0));
 applied=branch.filter(e=>e.t<t-1e-7).map(e=>e.t);manualPolicy=branch.filter(e=>e.t<t-1e-7&&e.pol).at(-1)?.pol||null;
 searchTrace=iqCopyState((old.searchTrace||[]).filter(v=>v.t<t-1e-7));combatLog=iqCopyState(pre.flatMap(v=>v.quantum.events||[]));
 if(detail)history=pre.slice();
}

while(true){currentVisitT=t;if(iqV2Deep&&iqV2Window(basePol,t)){iqV2BeginVisit(t,p);}p._deepPack=Number.isFinite(basePol.placementSearchFrom)&&t>=basePol.placementSearchFrom-1e-8&&(p.stablePlacementFrom==null||t<p.stablePlacementFrom-1e-8);p._alloyRound=true;let k=t/p.interval,main=Math.abs(t-schedule[mainIndex])<1e-7,final=t>=p.hours-1e-8;ops=[];opTrace=[];harvestChecks=[];guideClock=k;jointSpent=0;jointPlain=0;jointUsed=new Set();let combatStart=detail?combatLog.length:0;if(visits>0){advance(previousT,t,previousT/p.interval,ops);ops.push('Se reconnecter à H+'+t.toFixed(3)+(main?' — collecte principale': ' — suite de la session'));}let gain=[0,0,0],beforePlan=null,arrivalT=t,harvestMeta=null,afterHarvest=null;const cityEdit=branch.find(e=>Math.abs(e.t-t)<1e-7)?.city;
 if(cityEdit){const actual=iqCityPlan(cityEdit,p,t);if(actual.tileOrder){p.tiles=actual.tileOrder;p.mapRevision=actual.mapRevision;p._manualTileOrder=true;}ext=actual.ext;goods=cityEdit.goods;initialShardExt=cityEdit.shardExtensions;shardBuild=cityEdit.construction;shardProd=cityEdit.production;accelerationBudget=Math.max(0,p.shardBudget-p.obstacleReserve-SHARD_TOTAL[initialShardExt]);list=actual.layout.map(iqCopyState).sort((a,b)=>a.uid-b.uid);displayPrior=iqCopyState(actual.layout);displayPrior.hall=[...actual.hall];layout=displayPrior;hallCurrent=[...actual.hall];if(basePol.anchorHall){p.hallX=hallCurrent[0];p.hallY=hallCurrent[1];}uid=Math.max(uid,1+Math.max(0,...list.map(o=>o.uid)));hallDue=cityEdit.hallDue;pending=[null,null,null];savingReserve=[0,0,0];reserved=list.reduce((a,o)=>o.reserve?sum(a,o.reserve):a,[0,0,0]);selectedResources.clear();for(const id of cityEdit.resourceIds)selectedResources.add(id);ops.push('Colonie réelle validée manuellement avant cette connexion. Les actions précédentes ne sont pas modifiées.');}
 if(detail){let bx=visits===0&&!cityEdit?0:ext,bl=displayPrior?displayPrior.map(o=>({...list.find(z=>z.uid===o.uid),x:o.x,y:o.y})):pack(list,bx,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]});bl.hall=displayPrior?.hall||bl.hall;beforePlan={layout:bl,hall:bl.hall,ext:bx,...(p._manualTileOrder?{tileOrder:p.tiles,...(p.mapRevision===2?{mapRevision:2}:{})}:{})};}pol=manualPolicy||stageAt(basePol,arrivalT);const v2Window=iqV2Window(basePol,arrivalT);if(v2Window)pol={...pol,...v2Window.delta};let directive=branch.find(e=>Math.abs(e.t-arrivalT)<1e-7);manualBlock=new Set();noWorkshop=new Set();keepWorkshop=new Set();let arrival={stock:[...stock],troops:[...q.troops],aq:q.balance,points:q.points,resources:[...resources]};if(directive){reserved=sum(reserved,savingReserve,-1);savingReserve=[0,0,0];applied.push(directive.t);if(directive.pol)pol=manualPolicy=directive.pol;let real=directive.real||{};if(real.stock)real.stock.forEach((v,i)=>{if(v!==null)stock[i]=v});if(real.troops)real.troops.forEach((v,i)=>{if(v!==null){q.troops[i]=v;q.carry[i]=0;}});if(real.aq!==null&&real.aq!==undefined){let max=p.qaCap+p.bonusCap+stat(list,p,k,true).cap;if(real.aq>max)throw Error('AQ réelles supérieures à la capacité actuelle.');q.balance=aqMultiple(real.aq);q.minBalance=Math.min(q.minBalance,q.balance);}if(real.points!==null&&real.points!==undefined)q.points=real.points;if(cityEdit&&real.resources)resources=[...real.resources];if(cityEdit||real.stock?.some(x=>x!=null))arrival={stock:[...stock],troops:[...q.troops],aq:q.balance,points:q.points,resources:[...resources]};if(donationMode){
 if(real.resources)real.resources.forEach((v,i)=>{if(v!==null&&v!==undefined)resources[i]=v});
 q.confirmedPoints=q.points;q.confirmedAt=arrivalT;q.confirmedStock=[...stock];q.confirmedResources=[...resources];q.confirmedAQ=q.balance;
 arrival={...arrival,forecast:{stock:[...arrival.stock],resources:[...arrival.resources],aq:arrival.aq,points:arrival.points},stock:[...stock],resources:[...resources],aq:q.balance,points:q.points};
 if(stock.some((v,i)=>v<reserved[i]-1e-8))throw Error('Stocks réels inférieurs aux ressources engagées dans un chantier en cours. Vérifier les valeurs.');
 ops.push('Situation réelle avant récolte : '+stock.map(Math.round).join(' / ')+' ; '+Math.round(q.balance)+' AQ ; '+q.points+' IQ.');
 }else ops.push('Ajustement manuel du guide : nouvelles décisions militaires à cette connexion.');for(let i=0;i<3;i++){let d=directive.orders[i];if(d.mode==='skip'){pending[i]=null;manualBlock.add(i);noWorkshop.add(i);}else if(d.mode==='force'||d.qty!==null){pending[i]={qty:d.qty,keep:d.keep,force:d.mode==='force'};manualBlock.add(i);if(d.qty===0&&d.mode!=='force'){pending[i]=null;noWorkshop.add(i);}}}}if(visits===0&&!cityEdit&&p.obstacleReserve>0)ops.push(p.obstacleCount!=null?'Réserver '+p.obstacleReserve+' éclats pour le retrait de '+p.obstacleCount+' obstacle(s).':'Réserver '+p.obstacleReserve+' éclats pour les obstacles (ancien profil).');if(visits===0&&!cityEdit&&ext)ops.push('Acheter '+ext+' extension(s) en éclats ('+SHARD_TOTAL[ext]+')');if(!final)buyOwnedResourceExtensions();if(donationMode&&visits===0){const initial=q.balance;donate(t,k,ops,false,true,false,true);if(initial>=p.combatCost+p.qaReserve&&q.balance>=p.combatCost+p.qaReserve-1e-6&&detail)ops.push('Dons de départ limités par les stocks disponibles.');}let economyReady=activate(k);if((visits>0||cityEdit)&&(main||final)){let nextBoundary=plannedNext(t,k);let c=collect(k,final,nextBoundary-t>5/3600+1e-7);gain=c.gain;k=c.k;t=k*p.interval;guideClock=k;harvestMeta=c.meta;if(shardPlan.joint){let j=jointShardInvest(k,8);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}else if(!final)gain=sum(gain,shardActions(k,'prod'));afterHarvest=[...stock];if(detail)ops.push('Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).');}else if(visits>0&&shardPlan.joint){let j=jointShardInvest(k,1);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}let remaining=(p.hours-t)/p.interval,expandOK=p.mode!=='evolve'||t<=p.hours*(pol.expandEnd??1),buildOK=p.mode!=='evolve'||t<=p.hours*(pol.buildEnd??1),freed=false;
// J1 : sélectionner la colonie sur son stock NET prévu après la première récolte,
// pas sur un objectif permanent de satisfaction. Même moteur de récolte sans plafond.
let openingLocked=false;
if(k===0&&!cityEdit&&basePol.openingLegacy){let seeds=[];for(let attempt=0;attempt<360;attempt++){let hs=3+(attempt%18),ps=3+(Math.floor(attempt/18)%18), ids=[],pop=0,used=0,eu=0;for(let i=0;i<hs;i++){let id=rr()<.48?0:rr()<.5?1:2;ids.push(id);pop+=B[id].pop}for(let i=0;i<ps;i++){let id=rr()<.57?9:10;if(used+30>pop)break;ids.push(id);used+=30}let target=pol.growth?(attempt%6===0?2:attempt%6===1?1.41:pol.growth.target):(attempt%5===0?1.42:attempt%5===1?1.02:attempt%5===2?pol.target:2);while(eu<target*pop){let id=rr()<.15?18:rr()<.88?19:20;ids.push(id);eu+=B[id].e}let candidate=ids.map((id,i)=>({...make(id,k),uid:uid+i})),st=stat(candidate,p),cost=candidate.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]);if(st.area>area()||st.free<0||!affords(cost))continue;let pw=phaseWeights(p,k,pol);let v=pw[0]*pol.c*Math.log(st.prod[0]/100000)+pw[1]*pol.s*Math.log(st.prod[1]/100000)+pw[2]*pol.a*Math.log(st.prod[2]/100)+p.qaWeight*(pol.qBias||1)*growthFactor(0,pol)*Math.log1p(st.qa/1000)+.1*(area()-st.area)/area()+rr()*.12;seeds.push({candidate,v})}seeds.sort((a,b)=>b.v-a.v);for(let z of seeds){if(pack(z.candidate,ext,p,true)){for(let o of z.candidate.sort((a,b)=>a.id-b.id))buy(o);break}}}
if(k===0&&!cityEdit&&!basePol.openingLegacy){let seeds=[],seen=new Set(),first=(schedule.find(t=>t>=10+5/3600-1e-8)??p.hours)/p.interval,pw=phaseWeights(p,k,pol);
 const ratios=[.81,1.02,1.21,1.28,1.41,1.65,2];
 const norm=[100000,100000,100],ow=[Math.max(.5,pw[0]*pol.c),Math.max(.5,pw[1]*pol.s),Math.max(.5,pw[2]*pol.a)];
 const utility=v=>v.reduce((z,x,i)=>z+ow[i]*Math.log1p(Math.max(0,x)/norm[i]),0);
 const addSeed=ids=>{let key=ids.slice().sort((a,b)=>a-b).join(',');if(seen.has(key))return;seen.add(key);let candidate=ids.map((id,i)=>({...make(id,k),uid:uid+i})),st=stat(candidate,p),cost=candidate.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]);if(st.area>area()||st.free<0||!affords(cost))return;let cash=sum(stock,cost,-1);let f=Math.max(st.f,fac(st.e/Math.max(1,st.pop-Math.min(st.free,st.pop*.3))));let mc=f+(st.bc+p.bonusC)/100,ms=f+(st.bs+p.bonusS)/100;let optimistic=sum(cash,[st.pc*mc+p.hc,st.ps*ms+p.hs,st.pa*f+p.ha]);let v=utility(optimistic)+.12*utility(st.prod);seeds.push({candidate,st,cash,v,key});};
 for(let attempt=0;attempt<360;attempt++){let hs=3+(attempt%18),ps=3+(Math.floor(attempt/18)%18),ids=[],pop=0,used=0,eu=0;for(let i=0;i<hs;i++){let id=rr()<.48?0:rr()<.5?1:2;ids.push(id);pop+=B[id].pop}for(let i=0;i<ps;i++){let id=rr()<.57?9:10;if(used+30>pop)break;ids.push(id);used+=30}let target=ratios[(attempt+Math.floor(attempt/18))%ratios.length];while(eu<target*pop){let id=rr()<.15?18:rr()<.88?19:20;ids.push(id);eu+=B[id].e}addSeed(ids);}
 // Plan productif observé en BETA précédente : candidat, jamais imposé à un autre terrain.
 if(basePol.freeSearch){addSeed([...Array(3).fill(0),...Array(7).fill(2),...Array(5).fill(9),...Array(5).fill(10),...Array(7).fill(19)]);addSeed([...Array(6).fill(0),...Array(7).fill(2),...Array(5).fill(9),...Array(5).fill(10),...Array(8).fill(19)]);}let ref=[...Array(7).fill(0),...Array(4).fill(1),...Array(3).fill(2),...Array(6).fill(9),...Array(2).fill(10),...Array(7).fill(19)];addSeed(ref);let refKey=ref.sort((a,b)=>a-b).join(',');
 let ranked=seeds.sort((a,b)=>b.v-a.v),short=[];for(let z of ranked){if(pack(z.candidate,ext,p,true)){short.push(z);if(short.length>=5)break;}}
 let reference=ranked.find(z=>z.key===refKey);if(reference&&!short.includes(reference)&&pack(reference.candidate,ext,p,true))short.push(reference);
 let best=null,openingMode=basePol.openingMode??((basePol.i||0)%4);
 for(let z of short){let funds=sum(z.cash,[p.hc,p.hs,p.ha]),st=stat(z.candidate,p,first,true),harvest=z.candidate.filter(o=>o.next<=first+1e-8&&o.active<=first+1e-8).reduce((v,o)=>sum(v,harvestYield(B[o.id],st)),[0,0,0]);let chosen=planHarvest(z.candidate,p,first,funds,ext,false,true,pol,refund);let projected=sum(sum(funds,harvest),chosen?chosen.net:[0,0,0]);let after=chosen?chosen.state:st;let score=utility(projected)+[.08,.22,.38,.12][openingMode%4]*utility(after.prod)+.05*Math.log1p(after.qa/1000);if(!best||score>best.score)best={...z,score,projected};}
 if(best){for(let o of best.candidate.sort((a,b)=>a.id-b.id))buy(o);openingLocked=true;}
}


// Ordres manuels : une quantité exacte est recrutée à la première connexion où l’atelier est utilisable.
for(let tier=0;tier<3;tier++){let order=pending[tier];if(!order)continue;let a=ART[tier],o=list.find(x=>x.id===a.id);manualBlock.add(tier);if(!o){if(final)throw Error('Plus de temps pour construire '+B[a.id].name);let price=order.qty===null?{c:0,s:0}:exactLots(tier,order.qty);if(!price)throw Error('Quantité non réalisable en lots de recrutement.');if(!workshop(a.id,k,[price.c,price.s,0]))throw Error('Ordre impossible : '+B[a.id].name+' (ressources, population ou place insuffisantes).');o=list.find(x=>x.id===a.id);ops.push('Atelier demandé en chantier : '+B[a.id].name+' ; recrutement au premier passage possible.');}
k=finishFast(k);t=k*p.interval;guideClock=k;if(o.active>k)continue;
if(order.qty!==null){let price=exactLots(tier,order.qty);if(!price)throw Error('Quantité non réalisable en lots de recrutement.');if(!affords([price.c,price.s,0]))throw Error('Recrutement demandé non finançable : '+a.name);stock[0]-=price.c;stock[1]-=price.s;q.troops[a.ix]+=order.qty;q.recruited+=order.qty;q.recruitC+=price.c;q.recruitS+=price.s;if(order.qty)ops.push('Produire '+order.qty+' '+a.name+' (lots : '+price.n.map((n,j)=>n?n+' × '+a.lots[j][0]:null).filter(Boolean).join(' + ')+' ; −'+price.c+' pièces / '+price.s+' marchandises) : lancer, attendre 1 s et récupérer chaque lot.');if(!order.keep&&order.qty>0){sell(o);freed=true;noWorkshop.add(tier);}else keepWorkshop.add(tier);
}else{manualBlock.delete(tier);if(order.keep)keepWorkshop.add(tier);}
pending[tier]=null;
}
// Ateliers : ne construire que si le stock militaire risque de manquer. Les pertes sont calculées dès le premier niveau.
if(!manualMode&&!final&&main&&lateOn(t)&&late.canon&&!list.some(o=>o.id===32)&&!manualBlock.has(2)&&!noWorkshop.has(2)&&p.hours-t>=buildHours(32,p)+.01){let future=Math.min(p.hours,t+Math.max(12,buildHours(32,p))),pp=combatProfile(future),c=iqBestEncounter(future,pp,6),other=Math.max(...[3,5].map(ix=>iqBestEncounter(future,pp,ix).win));if(c.win>0&&(forecastOn(t)?forecastRows(t).some(r=>r.tier===2):late.forceCanon||c.win>=other)&&affords(sum(B[32].cost,[350000,300000,0]))&&workshop(32,k)){ops.push('Fin d’incursion : anticiper les canons pour maximiser les victoires.');}}
if(!donationMode&&!manualMode&&!final&&!iqEarlyNoLoss(t,p)&&!list.some(o=>B[o.id].type==='M')){let now=stat(list,p,k,true),rate=p.qaRate+p.bonusAQ+now.qa,expected=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost),full=q.troops.reduce((a,x)=>a+Math.max(0,x-7),0),needed=Math.ceil(expected*ml(t,3)*p.reserveSafety);let cover=q.troops.reduce((acc,count,ix)=>{if(count<8)return acc;let m0=iqBestEncounter(t,combatProfile(t),ix),m1=iqBestEncounter(nextMain(t),combatProfile(nextMain(t)),ix);if(m0.win<=0||m1.win<=0)return acc;let loss=Math.max(m0.loss,m1.loss)*p.reserveSafety;return acc+(loss<=1e-9?Infinity:Math.max(0,Math.floor((count-7-q.carry[ix])/loss)));},0);let needWorkshop=militaryMode==='legacy'?((full<needed&&cover<expected)||!q.troops.some(x=>x>=8)):combatCoverage(t,militaryMode==='demand'?t:nextMain(t),-1,armySafety(militaryMode))<(militaryMode==='demand'?(main?currentDemand(t,k):0):nextBattleDemand(t,k));if(needWorkshop){let order=mt(t);for(let tier of order){if(noWorkshop.has(tier)||manualBlock.has(tier))continue;let a=ART[tier],b=B[a.id],duration=buildHours(a.id,p);let ready=t+duration, usable=canShort(t,ready)?ready:(schedule.find(x=>x>=ready-1e-8)??p.hours);let fightsDuring=Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*Math.max(0,usable-t))/p.combatCost);if(tier!==0&&(usable>=p.hours-1e-8||full<Math.ceil(fightsDuring*ml(t,3))||(militaryMode==='demand'&&main&&combatCoverage(t,t)<currentDemand(t,k))))continue;if(workshop(a.id,k)){ops.push('Atelier en chantier : '+b.name+' (durée '+duration+' h).');break}}if(!list.some(o=>B[o.id].type==='M')&&!noWorkshop.has(0)&&!manualBlock.has(0)&&workshop(30,k))ops.push('Atelier en chantier : Atelier de catapultes (durée 5 s).');}}
k=finishFast(k);t=k*p.interval;guideClock=k;let cur=stat(list,p,k,true),curCap=p.qaCap+p.bonusCap+cur.cap,curRate=p.qaRate+p.bonusAQ+cur.qa,following=nextMain(t);let threshold=.72+.23*((pol.initial??.5));if(donationMode){if(visits!==0||q.balance>=p.combatCost+p.qaReserve)donate(t,k,ops,final,main);}else if(main&&(final||q.balance-q.travelDue>=p.combatCost+p.qaReserve)){fight(t,k,ops,final);lastCombat=t;}else if(!donationMode&&q.balance-q.travelDue>=p.combatCost+p.qaReserve&&(q.balance>curCap*.85||q.balance+curRate*Math.max(0,following-t)>curCap||list.some(o=>B[o.id].type==='M'&&o.active<=k))){fight(t,k,ops,final);lastCombat=t;}else if(list.some(o=>B[o.id].type==='M'&&o.active<=k)){fight(t,k,ops,final,true);}
if(p.temporary){for(let o of [...list])if(B[o.id].type==='M'&&o.active<=k&&!keepWorkshop.has(o.id-30)&&!pending[o.id-30]){let art=ART[o.id-30],ix=art.ix,rate=p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,loss=ml(t,ix),target=8+Math.ceil((Math.max(0,q.balance-p.qaReserve)+rate*gap(t))/p.combatCost*loss*p.reserveSafety);if(militaryMode!=='legacy')target=reserveTarget(t,k,ix);if(!final&&lateOn(t)&&late.canon&&o.id===32)continue;if(!final&&((basePol.keepLastWorkshop||basePol.massAQ?.keepLast)&&nextMain(t)>=p.hours-1e-7||basePol.massAQ?.keepLast&&t>=basePol.massAQ.start))continue;if(!final&&q.troops[ix]<target&&remaining>0.1)continue;sell(o);freed=true;ops.push('Atelier militaire libéré après recrutement : les unités restent disponibles ; réutiliser les cases.');}}
// Produire et récupérer les ressources à une connexion réelle après la fin des travaux.
for(let o of [...list])if(B[o.id].type==='R'&&o.active<=k){if(donationMode&&o.donationOnly){sell(o);freed=true;continue;}let j=RESOURCE_IDS.indexOf(o.id),committed=!!o.reserve;release(o);if(o.jointProject){const x=o.jointProject,price=PRICE[goods],lot=lots(Math.max(0,price-resources[j]));if(goods!==x.goods||!lot||!affords([lot.c,lot.s,0])||ext>=(p.tiles||tiles).length)throw Error('Projet extension non finançable');stock=sum(stock,[lot.c,lot.s,0],-1);resources[j]+=lot.qty-price;goods++;ext++;ops.push('Produire '+lot.qty+' '+RESOURCE_NAMES[j]+' ('+lot.n.map((n,i)=>n?n+' lot(s) de '+LOTS[i][0]:null).filter(Boolean).join(' + ')+' ; −'+lot.c+' pièces / '+lot.s+' marchandises). Attendre 1 s et récupérer chaque lot.');ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+RESOURCE_NAMES[j]+'.');sell(o);freed=true;const adds=x.ids.map((id,i)=>({...make(id,k),uid:uid+i})),cost=x.ids.reduce((a,id)=>sum(a,B[id].cost),[0,0,0]);if(!affords(cost)||!pack([...list,...adds],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true))throw Error('Projet culturel non réalisable');for(let z of adds)buy({...z,uid});ops.push('Projet anticipé : extension et '+adds.length+' bâtiments culturels réalisés ensemble.');continue;}if((expandOK||committed)&&(remaining>=1||o.lateExtension)){while(goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length){let price=PRICE[goods],lot=lots(Math.max(0,price-resources[j])),s=stat(list,p);if(!lot||!affords([lot.c,lot.s,0])||(!committed&&(stock[1]-lot.s<Math.min(80000,s.prod[1]*.15)||price>remaining*(s.prod[1]/Math.max(1,area()))*16/2800*pol.expand)))break;committed=false;stock=sum(stock,[lot.c,lot.s,0],-1);resources[j]+=lot.qty-price;goods++;ext++;if(o.lateExtension)lateBought++;let nom=RESOURCE_NAMES[j];if(lot.qty)ops.push('Produire '+lot.qty+' '+nom+' — '+B[o.id].name+' ('+lot.n.map((n,i)=>n?n+' lot(s) de '+LOTS[i][0]:null).filter(Boolean).join(' + ')+' ; −'+lot.c+' pièces / '+lot.s+' marchandises). Attendre 1 s et récupérer chaque lot.');ops.push('Acheter l’extension en ressources n°'+goods+' : '+price+' '+nom+'.');buyOwnedResourceExtensions();if(o.lateExtension)break;}}if(p.temporary||!expandOK||remaining<4||goods>=p.maxGoods){sell(o);freed=true;ops.push('Libérer les cases du bâtiment de ressources après la dernière collecte.');}}
// Late extensions are an investment in military bonus, even without economic amortization.
if(!final&&main&&lateOn(t)&&late.extensions>lateBought&&p.hours-t>1.01&&goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length&&!list.some(o=>B[o.id].type==='R')){
 for(let id of [...(basePol.fixedResourceIds||RESOURCE_IDS)].sort((a,b)=>resources[RESOURCE_IDS.indexOf(b)]-resources[RESOURCE_IDS.indexOf(a)]||B[a].area-B[b].area)){
   let lot=lots(Math.max(0,PRICE[goods]-resources[RESOURCE_IDS.indexOf(id)]));
   if(!lot||!lot.qty||!affords(sum(sum(B[id].cost,[lot.c,lot.s,0]),[400000,400000,400])))continue;
   if(workshop(id,k,[lot.c,lot.s,0])){list.find(o=>o.id===id).lateExtension=true;ops.push('Fin d’incursion : extension militaire anticipée, produire '+lot.qty+' ressources après 1 h.');break;}
 }
}
// Prévoir un nouvel atelier de ressources pendant la session, y compris après un chantier ou une vente.
if((main||freed||economyReady)&&!final&&expandOK&&buildOK&&remaining>=4&&goods<p.maxGoods&&goods<PRICE.length&&ext<(p.tiles||tiles).length&&!list.some(o=>B[o.id].type==='R')&&k>=pol.startR){let jp=basePol.massAQ?.jointPlan,choices=[...(basePol.fixedResourceIds||RESOURCE_IDS)].sort((a,b)=>resources[RESOURCE_IDS.indexOf(b)]-resources[RESOURCE_IDS.indexOf(a)]||B[a].area-B[b].area);for(let id of choices){let b=B[id],o=make(id,k),j=RESOURCE_IDS.indexOf(id),lot=lots(Math.max(0,PRICE[goods]-resources[j])),s=stat(list,p,k,true);if(jp&&t>=jp.early&&t<jp.deadline&&goods<jp.goal&&lot&&lot.qty>0){const bundles=jp.bundle===0?[[24,24,24,24],[25,25,24],[26,25]]:jp.bundle===1?[[25,25,24],[26,25],[24,24,24,24]]:[[26,25],[25,25,24],[24,24,24,24]];let done=false;for(let ids of bundles){const cost=ids.reduce((a,id)=>sum(a,B[id].cost),[0,0,0]),need=sum([lot.c,lot.s,0],cost),reserveCash=jp.buffer||0;if(p.hours-t<1+Math.max(...ids.map(id=>buildHours(id,p)))||!affords(sum(sum(need,b.cost),[reserveCash,reserveCash,0])))continue;if(workshop(id,k,need)){let o=list.find(x=>x.id===id);o.jointProject={goods,ids};ops.push('Prévoir '+lot.qty+' '+RESOURCE_NAMES[j]+' après 1 h ; budget réservé pour l’extension et '+ids.length+' bâtiments culturels.');done=true;break;}}if(done)break;}if(lot&&lot.qty>0&&PRICE[goods]<=remaining*(s.prod[1]/Math.max(1,area()))*16/2800*pol.expand&&workshop(id,k,[lot.c,lot.s,0])){ops.push('Prévoir '+lot.qty+' '+RESOURCE_NAMES[j]+' à produire après 1 h de chantier.');break}}}
for(const rule of (basePol.targetInvest||[])){if(Math.abs(rule.t-arrivalT)>1e-7||final)continue;let b=B[rule.id],o=make(rule.id,k);if(!b||!affords(b.cost)||stat(list,p,k,true).free+Math.min(0,b.pop)<0||!pack([...list,o],ext,p,true))throw Error('Investissement ciblé impossible');buy(o);ops.push('Post-optimisation : investissement ciblé '+b.name);}
let econStart=null;
 // V2 AQ transition: replay a policy over actual main visits, not a fixed cash trigger.
 const step=Math.max(0,Math.min(21,Math.floor((arrivalT+1e-6)/12))),trajectory=basePol.trajectory,transition=basePol.aqTransition;
 const transitionIndex=transition?schedule.filter(x=>x>=transition.start-1e-7&&x<=arrivalT+1e-7).length-1:-1;
 const passes=transition?(transitionIndex<0?0:transition.passes[Math.min(transitionIndex,transition.passes.length-1)]):(trajectory?trajectory[step]:null);
 const transitionLocked=!!(transition&&passes>0&&transition.lockAt!=null&&transitionIndex>=transition.lockAt);
 const massPlan=transition&&basePol.massAQ?{...basePol.massAQ,skipNormal:transitionLocked}:basePol.massAQ,massHours=p.hours-t;
 if(transition||trajectory){massPhase=!!massPlan&&passes>0;}else if(massPlan&&t>=massPlan.start&&stock[0]-reserved[0]>=1000000&&stock[1]-reserved[1]>=750000)massPhase=true;
 const massReady=!!massPlan&&!final&&(main||massPlan.jointPlan?.short&&freed)&&massPhase&&massHours>0.01;
if((!basePol.keepRedundant||(basePol.simplifyVisits||[]).some(x=>Math.abs(x-arrivalT)<1e-7))&&!openingLocked&&(main||freed||economyReady)&&!final&&remaining>0&&buildOK){econStart={list:list.map(o=>({...o})),stock:[...stock],reserved:[...reserved],ops:ops.length,trace:opTrace.length};econLog=[];}
if(!(massPhase&&massPlan?.skipNormal)&&!openingLocked&&(main||freed||economyReady))for(let iter=0;iter<pol.limit&&remaining>0&&buildOK&&!final;iter++){let base=stat(list,p),now=stat(list,p,k,true),n=counts(),freeArea=area()-base.area, horizon=Math.min(remaining,pol.look), pw=phaseWeights(p,k,pol),wc=pw[0]*pol.c/(Math.max(100000,base.prod[0]+stock[0]/horizon)),ws=pw[1]*pol.s/(Math.max(70000,base.prod[1]+stock[1]/horizon)),wa=pw[2]*pol.a/(Math.max(100,base.prod[2]+stock[2]/horizon));if(!donationMode&&!manualMode&&basePol.milBalance&&t>=24){
 let strength=basePol.milBalance;
 // Recruitment costs in the three current artilleries have P/M ratios near 1.2.
 let futureC=Math.max(50000,stock[0]-reserved[0]+now.prod[0]*2),futureS=Math.max(50000,stock[1]-reserved[1]+now.prod[1]*2);
 let imbalance=clamp(futureC/(1.2*futureS),.125,8),adj=Math.pow(imbalance,strength);
 wc/=adj;ws*=adj;
}if(forecastOn(t)){
 const f=militaryForecast(t,now);
 // Only a predicted shortfall increases economic priority: strong armies naturally need very little.
 for(let j=0;j<2;j++){
  const pressure=Math.min(3,Math.max(0,f.deficit[j])/Math.max(150000,now.prod[j],f.need[j]*.12));
  if(j===0)wc*=1+basePol.milForecast.weight*pressure;else ws*=1+basePol.milForecast.weight*pressure;
 }
}if(p.mode==='fixed'&&remaining<4)wa*=.6;if(massPlan?.adaptive&&t<massPlan.start&&stock[0]>2000000&&stock[1]>1000000){wc*=Math.max(.05,Math.min(1,3000000/stock[0]));ws*=Math.max(.05,Math.min(1,1800000/stock[1]));wa*=massPlan.alloy||1;}if(basePol.balanceEconomy){const b=basePol.balanceEconomy,dt=p.hours-t,H=Math.min(b.horizon,Math.max(0,Math.floor(dt/12)-1)),free=Math.max(0,area()-base.area),econArea=list.filter(o=>['H','P'].includes(B[o.id].type)&&!o.reserve).reduce((a,o)=>a+B[o.id].area,0),slots=Math.max(1,Math.floor((free+econArea*b.convert)/B[25].area)),phase=clamp((t+24)/Math.max(1,p.hours-24),.12,1),target=B[25].cost.map(v=>v*slots*phase*b.buffer),f=donationMode?null:militaryForecast(t,now),cash=stock.map((x,j)=>Math.max(0,x-reserved[j]+now.prod[j]*H-(f&&j<2?Math.max(0,f.need[j]-now.prod[j]*Math.max(0,Math.floor(dt/12)-H))*b.mil:0)));if(donationMode){let spend=Math.max(0,Math.floor((q.balance+(p.qaRate+p.bonusAQ+now.qa)*Math.min(dt,12*(H+1)))/p.combatCost))*iqDonationCost(p,t);target[0]+=spend*b.don;target[1]+=spend*(1-b.don);}const ratio=clamp((cash[0]+target[0]*.15)/(Math.max(1,cash[1]+target[1]*.15))*(target[1]/Math.max(1,target[0])),.08,12),adj=Math.pow(ratio,b.strength);wc/=adj;ws*=adj;if(b.mode>0){const covers=cash.map((v,j)=>v/Math.max(1,target[j])),med=Math.max(.15,Math.min(3,(covers[0]+covers[1])*.5));wa*=clamp(Math.pow(med/Math.max(.1,covers[2]),b.strength*.65),.15,5);}}const v2Balance=iqV2Window(basePol,arrivalT)?.balance;if(v2Balance){const h=Math.max(1,Math.min(4,Math.floor((p.hours-t)/12))),future=stock.map((x,j)=>Math.max(0,x-reserved[j]+now.prod[j]*h)),needs=[B[26].cost[0]*2,B[26].cost[1]*2,B[26].cost[2]*2];if(forecastOn(t)){const f=militaryForecast(t,now);for(let j=0;j<2;j++)needs[j]+=Math.max(0,f.need[j]-now.prod[j]*Math.max(0,Math.floor((p.hours-t)/12)-h));}const c=future.map((x,j)=>Math.max(.15,x/Math.max(1,needs[j]))),mid=Math.exp(c.reduce((a,x)=>a+Math.log(x),0)/3),factor=j=>clamp(Math.pow(mid/c[j],v2Balance),.5,2);wc*=factor(0);ws*=factor(1);wa*=factor(2);}let weights=[wc,ws,wa],dot=v=>v.reduce((z,x,i)=>z+x*weights[i],0),value=s=>dot(s.prod)+(p.mode!=='fixed'&&phaseIndex(k*p.interval,p,pol)===3?0:1)*((t<72&&!basePol.openingLegacy?.08:.35)*Math.min(1.8,s.ratio)+.13*Math.min(4,Math.max(0,s.free)/100));let econValue=value;value=s=> (pol.multBias||0)*Math.max(0,1-t/p.hours)*(s.bc+s.bs)/200 + (remaining<=6?.12:remaining<=12?.55:1)*econValue(s)+p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*(s.qa/Math.max(5000,base.qa+p.qaRate+p.bonusAQ))+ (manualMode||p.noSaturation?0:.15*p.qaWeight*Math.min(1,(p.qaCap+p.bonusCap+s.cap)/Math.max(1,(p.qaRate+p.bonusAQ+s.qa)*Math.max(p.eveningGap,24-p.eveningGap)+p.qaReserve)));if(pol.directAQ){let normal=value,dt=Math.max(0,p.hours-t),gapHours=Math.max(p.eveningGap,24-p.eveningGap),effective=s=>(manualMode||p.noSaturation)?p.qaRate+p.bonusAQ+s.qa:Math.min(p.qaRate+p.bonusAQ+s.qa,(p.qaCap+p.bonusCap+s.cap)/Math.max(1,gapHours));let reserveNeed=Math.ceil(dt*Math.max(1,p.qaRate+p.bonusAQ+base.qa)/p.combatCost)*(donationMode?.55:Math.max(0.1,ml(t,6))),unitCost=donationMode?iqDonationCost(p,t):7000,stockNeed=reserveNeed*unitCost;let cashCover=manualMode?1:(donationMode?stock[0]+stock[1]:Math.min(stock[0],stock[1]*7/6))/Math.max(1,stockNeed);let stageWeight=clamp(pol.directAQ*(.35+.65*Math.min(1,cashCover)),.05,16);value=s=>normal(s)+stageWeight*(effective(s)-(p.qaRate+p.bonusAQ))/Math.max(5000,base.qa+p.qaRate+p.bonusAQ);}
if(forecastOn(t)){
 const prior=value,rows=forecastRows(t),weight=basePol.milForecast.weight;
 // Penalize only unfunded future recruitment; don't penalize large stocks or efficient armies.
 value=st=>prior(st)-weight*forecastDeficit(militaryForecast(t,st,stock,rows));
}
let normalValue=value,decorCache=new Map(),decorIds=!donationMode&&basePol.milDecor?[...Array.from({length:27},(_,i)=>i),...IQ_DECOR_IDS]:Array.from({length:27},(_,i)=>i);
function milValue(st){let key=st.red+'|'+st.blue;if(decorCache.has(key))return decorCache.get(key);let pp={...p,iqDecorRed:st.red,iqDecorBlue:st.blue},v=Infinity;if(manualMode){v=(1-iqManualAdvice(t,pp)[0].win)*8*7000*(wc+ws);decorCache.set(key,v);return v;}
 for(let art of ART){if(buildHours(art.id,p)>=Math.max(1,p.hours-t))continue;let lot=art.lots.at(-1),m=military(t,pp,art.ix,'unlimited',2);v=Math.min(v,(m.loss)*(lot[1]*wc+lot[2]*ws)/lot[0]);}
 if(!Number.isFinite(v))v=0;decorCache.set(key,v);return v;}
 if(!donationMode&&basePol.milDecor){let baselineMilitary=milValue(base),fightsPerSession=Math.max(0,(Math.min(p.qaCap+p.bonusCap+base.cap,(p.qaRate+p.bonusAQ+base.qa)*p.interval)-p.travelDaily*p.interval/24)/p.combatCost);value=st=>normalValue(st)+(baselineMilitary-milValue(st))*fightsPerSession;}
 let baseVal=value(base),cand=[];let tierExtra=(rem,adds)=>{let gain=tier=>adds.reduce((v,o)=>v+(B[o.id].tier===tier?B[o.id].area:0),0)-rem.reduce((v,o)=>v+(B[o.id].tier===tier?B[o.id].area:0),0);return ((pol.rushTier||0)*gain(3)+(pol.rushT2||0)*gain(2)*Math.max(0,1-t/120))/area()*Math.max(0,1-t/p.hours);};let removals=[null];if(k>0){for(let id of [...Array.from({length:27},(_,i)=>i),...IQ_DECOR_IDS])if(n[id]){let o=list.find(x=>x.id===id&&x.active<=k&&!x.persistentMilitary);if(o)removals.push(o)}}
for(let rem of removals){let rb=rem?B[rem.id]:null,back=rb?refund(rb):[0,0,0],rest=rem?list.filter(x=>x.uid!==rem.uid):list,available=now.free-(rb?rb.pop:0);if(available<0)continue;let remStat=rem?adjusted(base,[rem],[],p):base,remArea=rb?rb.area:0,capArea=freeArea+remArea,remT3=rb&&rb.tier===3?rb.area:0,remT2=rb&&rb.tier===2?rb.area:0;if(rb?.type==='D'){let sc=(value(remStat)-baseVal)*horizon+dot(back)*pol.cost+rb.area*.015;if(sc>.015)cand.push({sc,rem,o:null,rest});}for(let id of decorIds){if(blocked(id,k)||rb&&id===rb.id)continue;let b=B[id],nc=b.cost[0]-back[0],nsu=b.cost[1]-back[1],na=b.cost[2]-back[2];if(nc>stock[0]-reserved[0]+1e-8||nsu>stock[1]-reserved[1]+1e-8||na>stock[2]-reserved[2]+1e-8||b.area>capArea)continue;if(remaining<(b.tier===1?1:2)||available+Math.min(0,b.pop)<0)continue;let ns=addStat(remStat,b,p);if(ns.free<0)continue;let extra=((pol.rushTier||0)*((b.tier===3?b.area:0)-remT3)+(pol.rushT2||0)*((b.tier===2?b.area:0)-remT2)*Math.max(0,1-t/120))/area()*Math.max(0,1-t/p.hours);let density=b.type==='C'&&b.qa>0?(basePol.aqDensity||0)*p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*(b.qa/b.area-(rb?.qa||0)/Math.max(1,rb?.area||1))/30:0;let delta=value(ns)-baseVal+extra+density,loss=b.tier===1?0:(b.pc*ns.multC*wc+b.ps*ns.multS*ws+b.pa*ns.f*wa);let space=b.area-remArea,sc=(delta*horizon-loss-(nc*wc+nsu*ws+na*wa)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;sc*=1+pol.noise*(rr()-.5);if(sc>0.015)cand.push({sc,rem,o:make(id,k),rest})}}
// Explore compound transactions; assess the whole combination, not individual profitability.
if(k>0&&iter<5&&remaining>=2){let eligible=list.filter(o=>o.active<=k&&B[o.id].type!=='R'&&B[o.id].type!=='M'&&!o.persistentMilitary);let pool=decorIds.filter(id=>remaining>=(B[id].tier===1?1:2));for(let g=0;g<pol.group;g++){let rem=[],adds=[],ids=new Set(),nr=1+Math.floor(rr()*3),na=1+Math.floor(rr()*3);for(let j=0;j<nr&&eligible.length;j++){let o=eligible[Math.floor(rr()*eligible.length)];if(!ids.has(o.uid)){ids.add(o.uid);rem.push(o)}}for(let j=0;j<na;j++){let id=pool[Math.floor(rr()*pool.length)];if(blocked(id,k))continue;adds.push({...make(id,k),uid:uid+j})}if(!adds.length)continue;let back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;let ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;let interim=now.free-rem.reduce((v,o)=>v+B[o.id].pop,0)+adds.reduce((v,o)=>v+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0);if(interim<0)continue; // all sales must also be legal before purchases
if(now.free-rem.reduce((v,o)=>v+B[o.id].pop,0)<0)continue;
let loss=adds.reduce((v,o)=>{let b=B[o.id];return v+(b.tier===1?0:dot([b.pc*ns.multC,b.ps*ns.multS,b.pa*ns.f]))},0),space=ns.area-base.area;let sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-loss-dot(net)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;if(sc>.015)cand.push({sc,rem:rem[0],o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!ids.has(o.uid))})}}
// Deterministic equal-area cultural mixes, in addition to the random group search.
if(k>0&&iter<5&&remaining>=2){
 for(const [from,to,nr,na] of [[26,25,2,3],[26,25,4,6],[25,26,3,2],[25,26,6,4]]){
  let rem=list.filter(o=>o.id===from&&o.active<=k+1e-8).slice(0,nr);if(rem.length!==nr||blocked(to,k))continue;
  let adds=Array.from({length:na},(_,j)=>({...make(to,k),uid:uid+j})),back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;
  let ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;
  let space=ns.area-base.area,lossAQ=na*B[to].qa*Math.min(remaining,buildHours(to,p)/p.interval);
  let costAQ=p.qaWeight*(pol.qBias||1)*growthFactor(t,pol)*lossAQ/Math.max(5000,base.qa+p.qaRate+p.bonusAQ);
  let sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-dot(net)*pol.cost-costAQ)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;
  if(sc>.015)cand.push({sc,rem:rem[0],o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!rem.includes(o))});
 }
}
// V2: deterministic combinations of distinct feasible transaction types.
// Evaluate the combined resources, population, construction delays and area before geometry.
if(iqV2Window(basePol,arrivalT)&&iter<3&&remaining>=2){
 const ranked=[...cand].filter(v=>!v.remGroup&&!v.addGroup&&v.o).sort((a,b)=>b.sc-a.sc),seen=new Set(),top=[];
 for(const v of ranked){const key=(v.rem?.id??-1)+":"+v.o.id;if(seen.has(key))continue;seen.add(key);top.push(v);if(top.length>=14)break;}
 for(let j=0;j<top.length;j++)for(let l=j;l<top.length;l++){
  const a=top[j],z=top[l],rem=[a.rem,z.rem].filter(Boolean).map(o=>o),adds=[{...a.o,uid},{...z.o,uid:uid+1}];
  if(rem.length===2&&rem[0].uid===rem[1].uid){const alt=list.find(o=>o.id===rem[1].id&&o.uid!==rem[0].uid&&o.active<=k&&!o.persistentMilitary);if(!alt)continue;rem[1]=alt;}
  if(rem.some(o=>adds.some(a=>a.id===o.id)))continue;
  const back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net))continue;
  const ns=adjusted(base,rem,adds,p);if(ns.area>area()||ns.free<0)continue;
  const pop=now.free-rem.reduce((v,o)=>v+B[o.id].pop,0);
  if(pop<0||pop+adds.reduce((v,o)=>v+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0)<0)continue;
  const loss=adds.reduce((v,o)=>{const b=B[o.id];return v+(b.tier===1?0:dot([b.pc*ns.multC,b.ps*ns.multS,b.pa*ns.f]))},0),space=ns.area-base.area;
  const sc=((value(ns)-baseVal+tierExtra(rem,adds))*horizon-loss-dot(net)*pol.cost)/(1+Math.max(0,space)*pol.space/Math.max(3,freeArea))-Math.max(0,space)*.015;
  if(sc>.015)cand.push({sc,rem:rem[0]||null,o:adds[0],remGroup:rem,addGroup:adds,rest:list.filter(o=>!rem.includes(o))});
 }
}
if(p._conserveRules.length)for(let i=cand.length-1;i>=0;i--){const v=cand[i],rs=v.remGroup||(v.rem?[v.rem]:[]),as=v.addGroup||(v.o?[v.o]:[]);if(rs.some(o=>iqProtectedSale(p,o,k))||as.some((o,j)=>iqProtectedBuy(p,{...o,uid:uid+j},k)))cand.splice(i,1);}cand.sort((a,b)=>b.sc-a.sc);let chosen=null;const joint=iqV2Window(basePol,arrivalT);let seenShapes=new Map(),seenActions=new Set(),feasibleRank=0;for(let v of (joint?cand:cand.slice(0,30))){const ls=[...v.rest,...(v.addGroup||(v.o?[v.o]:[]))];if(joint){const rs=v.remGroup||(v.rem?[v.rem]:[]),as=v.addGroup||(v.o?[v.o]:[]),action=rs.map(o=>o.uid).sort((a,b)=>a-b).join(',')+'>'+as.map(o=>o.id).sort((a,b)=>a-b).join(',');if(seenActions.has(action))continue;seenActions.add(action);}if(joint?iqV2Fit(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seenShapes):pack(ls,ext,p,true)){if(!chosen)chosen=v;if(!joint||feasibleRank++>=(iter===0?joint.rank:0)){chosen=v;break;}}}if(!chosen)break;const waiting=(basePol.voluntaryWait||[]).find(r=>Math.abs(r.k-k)<1e-7&&(chosen.addGroup||[chosen.o].filter(Boolean)).some(o=>o.id===r.id)&&uid<=r.uid&&r.uid<uid+(chosen.addGroup||[chosen.o].filter(Boolean)).length);if(waiting){ops.push('Attente volontaire : conserver le terrain libre jusqu’à la prochaine connexion.');break;}if(chosen.remGroup){for(let o of chosen.remGroup.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of chosen.addGroup.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid})}else{if(chosen.rem)sell(chosen.rem);if(chosen.o)buy(chosen.o)}}
if(econLog){let events=econLog;econLog=null;let simplified=simplifyEconomicBlock(econStart,events,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},k,ext,refund);
  if(simplified){let endUid=uid;list=econStart.list;stock=econStart.stock;reserved=econStart.reserved;ops.length=econStart.ops;opTrace.length=econStart.trace;
    for(let i=0;i<events.length;i++){if(simplified.skip.has(i))continue;let e=events[i];if(e.verb==='sell')sell(list.find(o=>o.uid===e.o.uid));else buy({...e.o});}uid=endUid;
    let saved=simplified.pairs.reduce((v,x)=>sum(v,x.save),[0,0,0]);if(basePol.reserveSavings){savingReserve=sum(savingReserve,saved);reserved=sum(reserved,saved);ops.push('Économies conservées pour la fin de l’incursion : '+savingReserve.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / '));}ops.push('Optimisation : '+simplified.pairs.length+' vente(s)/construction(s) redondante(s) évitée(s) ; économie '+saved.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).');
  }
}
if(massReady){

 // Compare real AQ gain of whole transactions, with construction delay, capacity and future reserves.
 const timeLeft=p.hours-t, gapHours=Math.max(p.eveningGap,24-p.eveningGap), rate0=p.qaRate+p.bonusAQ, cap0=p.qaCap+p.bonusCap;
 const effective=s=>(manualMode||p.noSaturation)?rate0+s.qa:Math.min(rate0+s.qa,(cap0+s.cap)/Math.max(1,gapHours));
 const profile=combatProfile(t),future=Math.max(t,p.hours-1),costPerFight=manualMode?0:donationMode?iqDonationCost(p,future)*.6:Math.min(...ART.map(a=>{
   let m=iqBestEncounter(future,profile,a.ix),lot=a.lots.at(-1);return m.win>0?Math.min(8,m.loss/m.win)*lot[1]/lot[0]:56000;
 }));
 const maxFights=Math.ceil((q.balance+((manualMode||p.noSaturation)?rate0+area()*30:Math.min((cap0+area()*160)/gapHours,rate0+area()*30))*timeLeft)/p.combatCost);
 const militaryCash=maxFights*costPerFight*(massPlan.reserve||1), extensionCash=goods<p.maxGoods&&timeLeft>36?(basePol.freeSearch?(massPlan.extensionCash??600000):600000):0;
 const cashFloor=[Math.max(basePol.freeSearch?(massPlan.cashMin??150000):150000,militaryCash+extensionCash),Math.max(basePol.freeSearch?(massPlan.cashMin??100000):100000,militaryCash*.85+extensionCash)];
 const forecast=forecastOn(t)?militaryForecast(t,stat(list,p,k,true)):null;
 if(forecast)for(let j=0;j<2;j++)cashFloor[j]=Math.max(100000,forecast.need[j]+extensionCash);
 const targets=massPlan.t3Only?[24,25,26,18,19,20,23]:[18,19,20,21,22,23,24,25,26];
 let converted=0;
 for(let pass=0;pass<((transition||trajectory)?passes:Math.min(12,massPlan.batch||12));pass++){
   const base=stat(list,p), now=stat(list,p,k,true),freeArea=area()-base.area;
   const harvests=Math.max(0,Math.floor(timeLeft/gapHours)-1);
   const futureAlloy=stock[2]-reserved[2]+now.prod[2]*harvests;
   const alloyNeed=Math.max(500,(area()-list.filter(o=>B[o.id].type==='C'&&B[o.id].tier===3).reduce((s,o)=>s+B[o.id].area,0))*75);
   const alloyPressure=Math.max(0,Math.min(3,alloyNeed/Math.max(500,futureAlloy)-.5));
   const candidates=[];
   function consider(rem,id,n){
     if(n<1||blocked(id,k))return;
     if(transition&&rem.some(o=>o.reserve||o.persistentMilitary||iqProtectedSale(p,o,k)))return;
     const b=B[id],build=buildHours(id,p);if(build>=timeLeft)return;
     const removeArea=rem.reduce((s,o)=>s+B[o.id].area,0);
     if(n*b.area>freeArea+removeArea)return;
     const rest=list.filter(o=>!rem.includes(o)),restStat=adjusted(base,rem,[],p),readyRest=stat(rest,p,k,true);
     const militaryPop=donationMode||manualMode||list.some(o=>B[o.id].type==='M')?0:100;if(restStat.free<militaryPop||readyRest.free<militaryPop)return;
     const back=rem.reduce((s,o)=>sum(s,refund(B[o.id])),[0,0,0]),net=sum(b.cost.map(v=>v*n),back,-1);
     if(!affords(net))return;
     const adds=Array.from({length:n},(_,i)=>({...make(id,k),uid:uid+i}));
     const ns=adjusted(base,rem,adds,p);
     // Keep enough cash for projected military needs, taking future production into account.
     for(let j=0;j<2;j++){const left=stock[j]-reserved[j]-net[j];if(forecast){const beforeDef=forecastDeficit(militaryForecast(t,base,stock)),afterDef=forecastDeficit(militaryForecast(t,ns,sum(stock,net,-1)));if(afterDef>beforeDef+.025)return;}else if(left<Math.min(cashFloor[j],Math.max(150000,cashFloor[j]-ns.prod[j]*harvests)))return;}
     // Do not liquidate alloy production before it can finance the remaining conversion.
     if(restStat.pa<base.pa&&timeLeft>48&&futureAlloy<alloyNeed&&ns.prod[2]*harvests+stock[2]-reserved[2]-net[2]<Math.min(alloyNeed, futureAlloy*.9))return;
     const gain=(effective(ns)-effective(base))*(timeLeft-build)+(effective(restStat)-effective(base))*build;
     if(gain<=p.combatCost*.05)return;
     const plan=massPlan.lookAhead;let penalty=1;
if(plan){const horizon=Math.min(harvests,plan.horizon||4);const need=[cashFloor[0]+Math.max(0,alloyNeed-futureAlloy)*0.1+plan.buffer,cashFloor[1]+plan.buffer,alloyNeed];for(let j=0;j<3;j++){const before=stock[j]-reserved[j]+base.prod[j]*horizon,after=stock[j]-reserved[j]-net[j]+ns.prod[j]*horizon;const deficit=Math.max(0,need[j]-after)-Math.max(0,need[j]-before);const productionLost=Math.max(0,base.prod[j]-ns.prod[j])*horizon;penalty+=plan.strength*(Math.max(0,deficit)+productionLost*Math.min(1,need[j]/Math.max(1,before)))/Math.max(1,need[j]);}}
const merit=gain/(1+alloyPressure*Math.max(0,net[2])/Math.max(500,stock[2]-reserved[2]))/penalty ;
     candidates.push({rem,adds,rest,merit,gain});
   }
   for(let id of targets){
     const b=B[id],max=Math.min(massPlan.batch||12,Math.floor(freeArea/b.area));
     for(let n of new Set([1,Math.floor(max/2),max]))if(n<=max)consider([],id,n);
   }
   // Whole groups: 1..24 identical low-density or economic buildings; no fixed three-building limit.
   for(let from=0;from<27;from++){
     const group=list.filter(o=>o.id===from&&o.active<=k+1e-8&&(!transition||(!o.reserve&&!o.persistentMilitary&&!iqProtectedSale(p,o,k)))),src=B[from];if(!group.length)continue;
     const max=Math.min(group.length,massPlan.batch||12);
     for(let nr of new Set([1,2,4,8,Math.floor(max/2),max])){if(nr<1||nr>max)continue;const rem=group.slice(0,nr);
       for(let id of targets){if(id===from)continue;const b=B[id],upper=Math.min(massPlan.batch||12,Math.floor((freeArea+nr*src.area)/b.area));
         if(upper<1)continue;const lower=Math.max(1,Math.ceil(nr*src.area/b.area));for(let n of new Set([upper,Math.min(upper,lower),Math.max(1,Math.floor(upper/2))]))consider(rem,id,n);
       }
     }
   }
   candidates.sort((a,b)=>b.merit-a.merit||b.gain-a.gain);
   const jointMass=iqV2Window(basePol,arrivalT);let seenMass=new Map(),seenMassActions=new Set(),chosen=null,massRank=0;for(const x of (jointMass?candidates:candidates.slice(0,40))){const ls=[...x.rest,...x.adds];if(jointMass){const action=x.rem.map(o=>o.uid).sort((a,b)=>a-b).join(',')+'>'+x.adds.map(o=>o.id).sort((a,b)=>a-b).join(',');if(seenMassActions.has(action))continue;seenMassActions.add(action);}if(jointMass?iqV2Fit(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seenMass):pack(ls,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(!chosen)chosen=x;if(!jointMass||massRank++>=(pass===0?jointMass.rank:0)){chosen=x;break;}}}
   if(!chosen)break;
   for(let o of chosen.rem.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);
   for(let o of chosen.adds)buy({...o,uid});
   converted+=chosen.adds.length;
 }
 if(converted)ops.push('Conversion massive AQ : '+converted+' bâtiments culturels construits selon le gain net de recharge et de capacité.');
}
if(!final&&main)for(const rule of (basePol.endSwaps||[])){if(Math.abs(arrivalT-rule.t)>1e-7)continue;for(let j=0;j<rule.n;j++){let rem=list.find(o=>o.id===rule.from&&o.active<=k+1e-8);if(!rem)throw Error('Conversion : bâtiment absent');let o=make(rule.to,k),b=B[o.id],net=sum(b.cost,refund(B[rem.id]),-1),rest=list.filter(x=>x.uid!==rem.uid);if(!affords(net)||stat(rest,p,k,true).free<0||!pack([...rest,o],ext,p,true))throw Error('Conversion impossible');sell(rem);buy(o);ops.push('Conversion ciblée AQ : '+B[rem.id].name+' vers '+b.name);}}
// Explicit multi-building decisions from the global search; validate full transactions.
 if(!final&&main)for(const project of (basePol.projects||[])){
   if(project.deferred||Math.abs(project.t-arrivalT)>1e-7||(p.stablePlacementFrom!=null&&arrivalT>=p.stablePlacementFrom-1e-8))continue;
   const allowedProject=id=>['H','P','C'].includes(B[id]?.type)||(!donationMode&&B[id]?.type==='D');const remove=[];let missing=false;for(const [id,n] of project.remove||[]){const group=list.filter(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!remove.includes(o)&&allowedProject(id)).slice(0,n);if(group.length!==n){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7){missing=true;break;}throw Error('Projet : bâtiment à vendre absent');}remove.push(...group);}if(missing)continue;
   const rest=list.filter(o=>!remove.includes(o));const adds=[];for(const [id,n] of project.add||[]){if(!allowedProject(id)||!Number.isInteger(n)||n<1||n>40||blocked(id,k)||buildHours(id,p)>=p.hours-t)throw Error('Projet : construction invalide');for(let j=0;j<n;j++)adds.push({...make(id,k),uid:uid+adds.length});}
   const cost=adds.reduce((a,o)=>sum(a,B[o.id].cost),[0,0,0]),back=remove.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1);
   const future=[...rest,...adds];const pop=stat(rest,p,k,true).free;
   if(!affords(net)||pop<0||stat(future,p).free<0||stat(rest,p,k,true).free+adds.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0||!pack(future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7)continue;throw Error('Projet global non réalisable');}
   for(let o of remove.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});ops.push('Projet global : '+remove.length+' vente(s), '+adds.length+' construction(s), planifié pour le score final.');
 }


if(!final&&!transitionLocked&&basePol.v2Opening&&arrivalT>=basePol.v2Opening.from-1e-7&&arrivalT<basePol.v2Opening.until-1e-7){
const rule=basePol.v2Opening;let count=0;
for(let pass=0;pass<12;pass++){
 const now=stat(list,p),ready=stat(list,p,k,true),free=area()-now.area,cash=sum(stock,reserved,-1),horizon=Math.min(rule.horizon,schedule.filter(x=>x>t+1e-7).length);
 if(horizon<1||free<4&&pass>1)break;
 const harvest=ls=>iqAnticipationHarvest(ls,p,t,schedule,horizon),prior=harvest(list);
 const weights=[1/Math.max(80000,cash[0]+ready.prod[0]*2),1/Math.max(70000,cash[1]+ready.prod[1]*2),rule.alloy/Math.max(100,cash[2]+ready.prod[2]*2)];
 const candidates=[],ids=[0,3,6,9,10,12,13,15,18,19,21,22,24,25,26];
 function evaluate(rem,ids){const adds=ids.map((id,j)=>({...make(id,k),uid:uid+j})),back=rem.reduce((v,o)=>sum(v,refund(B[o.id])),[0,0,0]),cost=adds.reduce((v,o)=>sum(v,B[o.id].cost),[0,0,0]),net=sum(cost,back,-1);if(!affords(net)||adds.some(o=>blocked(o.id,k)||iqProtectedBuy(p,o,k)||buildHours(o.id,p)>=p.hours-t)||rem.some(o=>iqProtectedSale(p,o,k)))return;const rest=list.filter(o=>!rem.includes(o)),future=[...rest,...adds],a=stat(rest,p,k,true),s=stat(future,p);if(s.area>area()||s.free<0||a.free<0||a.free+adds.reduce((n,o)=>n+Math.min(0,B[o.id].pop)+(B[o.id].tier===1?Math.max(0,B[o.id].pop):0),0)<0)return;const gain=sum(harvest(future),prior,-1),value=gain.reduce((n,x,j)=>n+(x-net[j])*weights[j],0);if(value<=.02||s.qa<now.qa)return;candidates.push({rem,adds,future,score:(value-.02*rem.length)/(1+.015*Math.max(0,s.area-now.area))});}
 for(const id of ids)evaluate([], [id]);for(const id of [0,3,6])for(const other of [0,3,9,10,12,13,18,19,21,22,24,25,26])evaluate([], [id,other]);
 if(rule.swap&&pass<4)for(const id of new Set(list.filter(o=>o.active<=k+1e-8&&!o.reserve&&['H','P'].includes(B[o.id].type)).map(o=>o.id))){const rem=list.find(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!iqProtectedSale(p,o,k));if(rem)for(const to of ids)if(to!==id)evaluate([rem],[to]);}
 candidates.sort((a,b)=>b.score-a.score);const seen=new Map(),best=candidates.find(x=>iqV2Fit(x.future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},seen));if(!best)break;for(const o of best.rem)sell(o);for(const o of best.adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});count+=best.adds.length;
}
if(count&&detail)ops.push('Développement économique anticipé : '+count+' construction(s).');
}
 if(!final&&(basePol.fillMode||iqAnticipationConfig(basePol,t))&&!pending.some(Boolean)){
   const ap=iqAnticipationConfig(basePol,t),mode=ap?2:basePol.fillMode,dt=p.hours-t,nextK=nextMain(t)/p.interval;
   let filled=0;
   for(let iteration=0;iteration<40;iteration++){
     const now=stat(list,p),free=area()-now.area;if(free<4)break;
     const ready=ls=>{if(ap)return iqAnticipationHarvest(ls,p,t,schedule,ap.horizon);const s=stat(ls,p,nextK,true);return ls.reduce((v,o)=>o.active<=nextK+1e-8&&o.next<=nextK+1e-8?sum(v,harvestYield(B[o.id],s)):v,[0,0,0]);};
     const baseline=ready(list), weights=[1/Math.max(80000,stock[0]+now.prod[0]),1/Math.max(70000,stock[1]+now.prod[1]),(mode===2?3:1.6)/Math.max(100,stock[2]+now.prod[2])];
     const candidates=[];
     for(let id of [0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26]){
       const b=B[id],duration=buildHours(id,p);if(transitionLocked&&b.type!=='C')continue;if(b.area>free||blocked(id,k)||!affords(b.cost)||duration>=dt||b.pop<0&&stat(list,p,k,true).free< -b.pop)continue;
       if(mode===1&&b.tier>1&&b.type!=='C')continue;
       const o=make(id,k),future=[...list,o],st=stat(future,p);if(st.free<0)continue;
       const harvest=ready(future),net=sum(sum(harvest,baseline,-1),b.cost,-1),back=refund(b);
       const produces=b.pc||b.ps||b.pa,econ=net.reduce((z,x,i)=>z+(x+back[i])*weights[i],0),aq=b.qa*Math.max(0,dt-duration)/p.combatCost*p.pointsWin;
       if(!aq&&(!produces||(!ap&&o.next>nextK+1e-8)||econ<=0))continue;
       if(mode===3&&dt<36&&!aq)continue;
       if(mode===1&&b.type==='C'&&dt<24&&b.qa<50)continue;
       const cost=b.cost.reduce((z,x,i)=>z+x*weights[i],0),value=aq*(dt<48?.08:.025)+(produces?econ:Math.max(-2,econ)*.20)-(b.type==='C'?cost*(mode===2?.06:.12):0);
       if(value>0)candidates.push({o,value:value/b.area,aq});
     }
     candidates.sort((a,b)=>b.value-a.value||b.aq-a.aq||a.o.id-b.o.id);
     const chosen=candidates.find(x=>pack([...list,x.o],ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true));
     if(!chosen)break;buy(chosen.o);filled++;
   }
   if(filled&&detail)ops.push('Optimisation des cases libres : '+filled+' bâtiment(s) supplémentaire(s), '+(ap?'rentabilité projetée sur '+ap.horizon+' récoltes, ':'')+'gains intégrés au parcours.');
 }
 if(!final){if(shardPlan.joint){let j=jointShardInvest(k,16);k=j.k;t=k*p.interval;guideClock=k;gain=sum(gain,j.g);}else shardActions(k,'build');}if(shardPlan.mode&&detail)ops.push('Éclats : '+(p.shardBudget-shardLeft())+' dépensés / '+p.shardBudget+' prévus — '+shardLeft()+' restants');if(final&&p.liquidate){ops.push('Liquidation finale : vendre tous les bâtiments après la collecte');for(let o of [...list].sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o)}if(!donationMode&&!manualMode&&!final&&basePol.milRescue&&q.balance-q.travelDue>=p.combatCost+p.qaReserve){
 const until=plannedNext(t,k),safe=donationSafeBalance(t,k,until);
 if(q.balance>safe+1e-6&&combatCoverage(t,t)>0){fight(t,k,ops,false);lastCombat=t;}
}
if(!final&&main)for(const project of (basePol.projects||[])){
   if(!project.deferred||Math.abs(project.t-arrivalT)>1e-7)continue;
   const allowedProject=id=>['H','P','C'].includes(B[id]?.type)||(!donationMode&&B[id]?.type==='D');const remove=[];let missing=false;for(const [id,n] of project.remove||[]){const group=list.filter(o=>o.id===id&&o.active<=k+1e-8&&!o.reserve&&!remove.includes(o)&&allowedProject(id)).slice(0,n);if(group.length!==n){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7){missing=true;break;}throw Error('Projet : bâtiment à vendre absent');}remove.push(...group);}if(missing)continue;
   const rest=list.filter(o=>!remove.includes(o));const adds=[];for(const [id,n] of project.add||[]){if(!allowedProject(id)||!Number.isInteger(n)||n<1||n>40||blocked(id,k)||buildHours(id,p)>=p.hours-t)throw Error('Projet : construction invalide');for(let j=0;j<n;j++)adds.push({...make(id,k),uid:uid+adds.length});}
   const cost=adds.reduce((a,o)=>sum(a,B[o.id].cost),[0,0,0]),back=remove.reduce((a,o)=>sum(a,refund(B[o.id])),[0,0,0]),net=sum(cost,back,-1);
   const future=[...rest,...adds];const pop=stat(rest,p,k,true).free;
   if(!affords(net)||pop<0||stat(future,p).free<0||stat(rest,p,k,true).free+adds.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0||!pack(future,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},true)){if(p.migrationRepairFrom!=null&&arrivalT>=p.migrationRepairFrom-1e-7)continue;throw Error('Projet global non réalisable');}
   for(let o of remove.sort((a,b)=>B[a.id].pop-B[b.id].pop))sell(o);for(let o of adds.sort((a,b)=>B[b.id].pop-B[a.id].pop))buy({...o,uid});ops.push('Projet global : '+remove.length+' vente(s), '+adds.length+' construction(s), planifié pour le score final.');
 }
layout=pack(list,ext,{...p,hallX:hallCurrent[0],hallY:hallCurrent[1]},detail?false:2);if(!layout)throw Error('Placement impossible');hallCurrent=layout.hall||hallCurrent;let st=stat(list,p);if(firstT3===null&&list.some(o=>B[o.id].tier===3&&o.active<=k))firstT3=arrivalT;
if(donationMode&&!final){const until=plannedNext(t,k);let safe=donationSafeBalance(t,k,until);if(q.balance>safe+1e-6){donate(t,k,ops,false,main,true);safe=donationSafeBalance(t,k,until);}if(q.balance>safe+1e-6)throw Error('Dons : impossible d’éviter le plafond AQ avant la prochaine connexion avec les stocks et la capacité disponibles.');if(detail)ops.push('AQ : '+Math.floor(q.balance).toLocaleString('fr-FR')+' restantes ; marge avant saturation jusqu’à la prochaine connexion : '+Math.max(0,Math.floor(safe-q.balance)).toLocaleString('fr-FR')+' AQ.');}
if(stock.some((x,i)=>x<reserved[i]-1e-7))throw Error('Ressources réservées non disponibles');
if(main){let live=stat(list,p,k,true);searchTrace.push({t:arrivalT,prod:[...live.prod],stock:[...stock],ext,rate:p.qaRate+p.bonusAQ+live.qa,points:q.points,recruit:q.recruitC+q.recruitS,initial:searchTrace.length===0?counts().join(','):undefined});}
if(detail&&forecastOn(t)&&main){const f=militaryForecast(t,stat(list,p,k,true));ops.push('Prévision militaire : '+Math.round(f.attempts)+' combats restants estimés ; victoire minimale '+Math.round(f.worstWin*100)+' % ; recrutement prévu '+f.need.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' pièces / marchandises ; déficit projeté '+f.deficit.map(x=>Math.round(Math.max(0,x)).toLocaleString('fr-FR')).join(' / ')+'.');}
if(detail){layout=stablePlan(list,ext,p,layout,displayPrior);displayPrior=layout;let previous=history.at(-1)?.hall||[p.hallX,p.hallY];if(layout.hall.some((x,i)=>x!==previous[i]))ops.push(`Déplacer le HDV vers x=${layout.hall[0]+1}, y=${layout.hall[1]+1} (gratuit ; réorganiser selon le plan)`);history.push({... (p._manualTileOrder?{tileOrder:p.tiles,...(p.mapRevision===2?{mapRevision:2}:{})}:{}),resumeState:{uid,rngState:rr.state(),pending:iqCopyState(pending),savingReserve:[...savingReserve],lastHourlyCredit,hallDue,massPhase,lateBought,lastCombat,firstT3,gross:[...gross],harvestTotals:iqCopyState(harvestTotals)},shardSpend:{obstacles:p.obstacleReserve,extensions:SHARD_TOTAL[initialShardExt],construction:shardBuild,production:shardProd,remaining:shardLeft()},rawOps:[...ops],rawTrace:[...opTrace],harvestChecks,policyStage:stageName(basePol,arrivalT),k:visits,clock:k,t:arrivalT,main,harvestMeta,afterHarvest,beforePlan,arrival,manual:!!directive,stock:[...stock],gain,transactions:opTrace.map(x=>({verb:x.verb,id:x.o.id,uid:x.o.uid,k:x.k,readyAt:x.o.readyAt})),ops:arrangeGuideOps(ops,opTrace,p),ext,goods,resources:[...resources],layout,hall:layout.hall,st,active:stat(list,p,k,true),phase:phaseIndex(t,p,pol),weights:phaseWeights(p,k,pol),quantum:{...q,carry:[...q.carry],troops:[...q.troops],rate:p.qaRate+p.bonusAQ+stat(list,p,k,true).qa,cap:p.qaCap+p.bonusCap+stat(list,p,k,true).cap,events:combatLog.slice(combatStart)}});}visits++;if(final)break;if(visits>2000)throw Error('Trop de connexions');if(main)mainIndex++;let next=plannedNext(t,k);if(next<=t+1e-8)throw Error('Chronologie invalide');previousT=t;t=next;}
if(lastHourlyCredit!==Math.floor(p.hours+1e-8))throw Error("Nombre de recharges horaires incorrect");if(pending.some(Boolean))throw Error('Un recrutement demandé n’a pas pu être terminé avant la fin.');if(applied.length!==branch.length)throw Error('Une connexion modifiée n’existe plus dans ce planning.');const chosenResourceIds=basePol.fixedResourceIds||[...selectedResources,...RESOURCE_IDS.filter(id=>!selectedResources.has(id)).sort((a,b)=>B[a].area-B[b].area||a-b)].slice(0,3);if(detail&&history.length&&!p._savedResume){history[0].ops.unshift((p.fixedResourceIds?'Les 3 bâtiments de ressources sélectionnés : ':'Choisir les 3 bâtiments de ressources : ')+chosenResourceIds.map(id=>B[id].name).join(' / ')+'.');}return {chosenResourceIds,basePol,branch,harvestTotals,searchTrace,firstT3,score:objectiveScore(q.points,stock,p,shardLeft()),econScore:endScore(stock,p),quantum:q,combatLog,stock,gross,history,pol:basePol,lastPolicy:pol,ext,goods,layout,st:stat(list,p),shards:SHARD_TOTAL[initialShardExt],shardSpend:{obstacles:p.obstacleReserve,extensions:SHARD_TOTAL[initialShardExt],construction:shardBuild,production:shardProd,remaining:shardLeft()},shardBuildLog,mode:p.mode}}
// Conservative fixed-decision replay: only zero-exploitation cultural projects.
function removeWaste(p,original,limit=8){
 let best=original,attempts=0,accepted=0,journal=[];const buys=new Map(),targets=[];
 for(const [i,v] of original.history.entries())for(const x of v.transactions||[]){if(x.verb==='buy')buys.set(x.uid,{...x,i});else{const b=buys.get(x.uid);if(b&&x.k<=b.readyAt+1e-8)targets.push({b,s:x,j:i});}}
 for(const {b,s,j} of targets){if(attempts>=limit)break;const d=B[b.id];if(d.type!=='C'||d.pop>0||d.pc||d.ps||d.pa||d.bc||d.bs)continue;attempts++;let entry={uid:b.uid,name:d.name,buy:b.k,sell:s.k,accepted:false};journal.push(entry);
 try{if(j!==b.i+1||Math.abs(s.k-b.readyAt)>1e-8)throw Error('Intervalle non certifié');const end=best.history[j],start=best.history[b.i];if(end.main||end.gain.some(x=>x!==0)||end.quantum.events.length||end.clock>s.k+1e-8||end.arrival.points!==end.quantum.points||Math.abs(end.arrival.aq-end.quantum.balance)>1e-6)throw Error('Récolte, combat ou variation AQ');if(!start.layout.some(o=>o.uid===b.uid)||end.layout.some(o=>o.uid===b.uid))throw Error('Identité non vérifiée');
 const activeStart=start.layout.find(o=>o.uid===b.uid);if(activeStart.active<=start.clock+1e-8)throw Error('Bâtiment déjà actif');
 const before=end.beforePlan.layout.filter(o=>o.uid!==b.uid);const cap=p.qaCap+p.bonusCap+stat(before,p,s.k,true).cap;if(end.arrival.aq>cap+1e-8)throw Error('Capacité AQ insuffisante');
 const refund=d.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25)),saving=d.cost.map((x,i)=>x-refund[i]);const add=(x,y)=>x.map((v,i)=>v+y[i]);const strip=l=>{const out=l.filter(o=>o.uid!==b.uid);out.hall=l.hall;return out;};const removeOne=(ops,prefix)=>{let i=ops.findIndex(x=>x.startsWith(prefix));if(i<0)throw Error('Instruction introuvable');return ops.filter((_,j)=>j!==i);};
 let history=best.history.map((v,i)=>{if(i<b.i)return v;let w={...v,stock:add(v.stock,i===b.i?d.cost:saving)};if(i>b.i)w.arrival={...v.arrival,stock:add(v.arrival.stock,i===j?d.cost:saving)};if(i>j&&v.afterHarvest)w.afterHarvest=add(v.afterHarvest,saving);if(i===b.i){w.layout=strip(v.layout);w.st=stat(w.layout,p);w.active=stat(w.layout,p,v.clock,true);w.quantum={...v.quantum,rate:p.qaRate+p.bonusAQ+w.active.qa,cap:p.qaCap+p.bonusCap+w.active.cap};w.ops=removeOne(v.ops,'Construire '+d.name+' (');w.transactions=v.transactions.filter(x=>x.uid!==b.uid);}if(i===j){w.beforePlan={...v.beforePlan,layout:strip(v.beforePlan.layout)};w.ops=removeOne(v.ops,'Vendre '+d.name+' (').map(x=>{if(!x.startsWith('Chantiers terminés : '))return x;let parts=x.slice(21).replace(/\.$/,'').split(', ');let ix=parts.findIndex(y=>y.endsWith(' × '+d.name));if(ix<0)return x;let n=parseInt(parts[ix]);if(n>1)parts[ix]=(n-1)+' × '+d.name;else parts.splice(ix,1);return parts.length?'Chantiers terminés : '+parts.join(', ')+'.':'';}).filter(Boolean);w.transactions=v.transactions.filter(x=>x.uid!==b.uid);}return w;});
 if(history.some(v=>v.active.free<0||v.stock.some(x=>x<0)))throw Error('Population ou stock négatif');best={...best,history,stock:add(best.stock,saving),econScore:endScore(add(best.stock,saving),p),score:objectiveScore(best.quantum.points,add(best.stock,saving),p)};accepted++;entry.accepted=true;entry.saving=saving;
 }catch(e){entry.reason=e.message;}}
 return {...best,postOptimization:{attempts,accepted,originalPoints:original.quantum.points,journal}};
}
// Reinvestment candidates are full simulations, never synthetic stock credits.
function postOptimizeWaste(p,original,limit=8){
 let best=removeWaste(p,original,limit),meta=best.postOptimization;
 const targets=meta.journal.filter(x=>x.accepted),base=original.basePol||original.pol;
 const better=(a,b)=>betterOutcome(a,b,p);
 for(const target of targets){const ix=original.history.findIndex(v=>(v.transactions||[]).some(x=>x.uid===target.uid&&x.verb==='buy'));if(ix<0)continue;const v=original.history[ix],t=v.t,id=v.transactions.find(x=>x.uid===target.uid&&x.verb==='buy').id;
 const next=original.history[ix+1],replacement=(next?.transactions||[]).filter(x=>x.verb==='buy').map(x=>x.id);
 const ids=[...new Set([...replacement,...Array.from({length:27},(_,i)=>i).filter(i=>i!==id)])].filter(i=>i!==id&&B[i]&&['H','P','C'].includes(B[i].type));
 const plans=[{mode:'reserve',invest:[]},...ids.map(i=>({mode:'construction anticipée : '+B[i].name,invest:[{t,id:i}]})),...ids.slice(0,6).map(i=>({mode:'connexion suivante : '+B[i].name,invest:[{t:next?.t,id:i}]}))].filter(x=>x.invest.every(y=>Number.isFinite(y.t)));
 for(const plan of plans){let entry={name:target.name,mode:plan.mode,t,accepted:false};meta.attempts++;meta.journal.push(entry);try{
 let pol={...base,postRules:[...(base.postRules||[]),{id,k:target.buy}],targetInvest:plan.invest};let r=sim(p,pol,true,original.branch||[]);
 if(r.history.some(v=>v.stock.some(x=>x< -1e-7)||v.active.free<0))throw Error('Stock ou population négatif');
 const prefix=r.history.filter(v=>v.t<t-1e-7),ref=original.history.filter(v=>v.t<t-1e-7);if(JSON.stringify(prefix.map(v=>[v.t,v.transactions,v.stock]))!==JSON.stringify(ref.map(v=>[v.t,v.transactions,v.stock])))throw Error('Préfixe modifié');
 if(plan.invest.some(y=>!r.history.some(v=>Math.abs(v.t-y.t)<1e-7&&v.ops.some(o=>o==='Post-optimisation : investissement ciblé '+B[y.id].name))))throw Error('Investissement non exécuté');
 entry.points=r.quantum.points;entry.stock=r.stock;if(better(r,best)){best=r;entry.accepted=true;meta.accepted++;}else entry.reason='Pas de gain IQ ou économique dominant';
 }catch(e){entry.reason=e.message;}}
 }return {...best,postOptimization:meta};
}
// Bounded local search: up to 2 rounds, 12 actual simulations each. Keep original if no gain.
function optimizeRedundancy(p,original){
 let best=original,meta={attempts:0,accepted:0,journal:[]},base=original.basePol||original.pol,branch=original.branch||[];
 // A live guide has a locked past; do not globally change its historical construction choices.
 if(branch.length)return {best,...meta};
 const tryPolicy=(policy,label)=>{let entry={mode:label,accepted:false};meta.attempts++;meta.journal.push(entry);try{let r=sim(p,policy,true,branch);if(!validOutcome(r))throw Error('Parcours non valide');entry.points=r.quantum.points;entry.stock=[...r.stock];if(betterOutcome(r,best,p)){best=r;entry.accepted=true;meta.accepted++;}}catch(e){entry.reason=e.message;}};
 for(const reserveSavings of [false,true])tryPolicy({...base,keepRedundant:false,simplifyVisits:[],reserveSavings},reserveSavings?'Économies conservées':'Économies réinvesties');
 // If globally applying the change is not optimal, also try selected visits individually.
 const visits=original.history.map(v=>{let buy=new Map(),sell=new Map();for(let x of v.transactions||[]){if(!['H','P','C'].includes(B[x.id].type))continue;let map=x.verb==='buy'?buy:sell;map.set(x.id,(map.get(x.id)||0)+1);}let potential=0;for(let [id,n] of buy)potential+=Math.min(n,sell.get(id)||0)*(B[id].cost[0]+B[id].cost[1]+100*B[id].cost[2]);return {t:v.t,potential};}).filter(v=>v.potential>0).sort((a,b)=>b.potential-a.potential).slice(0,4);
 for(const v of visits){let anchor=best.basePol||best.pol;if(!anchor.keepRedundant)anchor=base;let simplifyVisits=[...new Set([...(anchor.simplifyVisits||[]),v.t])];tryPolicy({...anchor,keepRedundant:true,simplifyVisits,reserveSavings:false},'Simplification ciblée H+'+v.t);}
 return {best,...meta};
}
function waitBetter(a,b,p){
  if(a.quantum.points!==b.quantum.points)return a.quantum.points>b.quantum.points;
  const x=a.stock,y=b.stock;
  if(x.every((v,i)=>v>=y[i]-1e-7)&&x.some((v,i)=>v>y[i]+1e-7))return true;
  if(y.every((v,i)=>v>=x[i]-1e-7)&&y.some((v,i)=>v>x[i]+1e-7))return false;
  const e=endScore(x,p)-endScore(y,p);if(Math.abs(e)>1e-10)return e>0;
  return (a.shardSpend?.remaining??0)>(b.shardSpend?.remaining??0);
 }
function fixedWaitOne(p,r,target){
  const uid=target.uid,id=target.id,d=B[id],i=r.history.findIndex(v=>Math.abs(v.t-target.t)<1e-7),z=r.history.findIndex(v=>Math.abs(v.t-target.sell)<1e-7);
  if(!d||d.type!=='C'||d.pop||d.pc||d.ps||d.pa||d.bc||d.bs||d.cap||d.red||d.blue||i<0||z!==i+1)throw Error('Effet économique ou intervalle non certifié');
  const a=r.history[i],b=r.history[z],o=a.layout.find(o=>o.uid===uid&&o.id===id);
  if(!o||o.reserve||o.active<=a.clock+1e-8||b.layout.some(o=>o.uid===uid)||!b.beforePlan?.layout.some(o=>o.uid===uid&&o.id===id)||r.shardBuildLog?.some(x=>x.uid===uid))throw Error('Chantier non certifié');
  if(b.main||b.gain.some(Boolean)||b.quantum.events.length||b.arrival.points!==b.quantum.points||Math.abs(b.arrival.aq-b.quantum.balance)>1e-7)throw Error('Récolte ou combat à la reconnexion');
  // A completed decoration contributes only at integer hourly credits. No credit may use it.
  const credits=hourlyTicks(a.clock*p.interval,b.clock*p.interval).filter(hour=>o.active<=hourlyAQReady(p,hour));
  const aqLoss=credits.reduce((n,hour)=>{let st=stat(a.layout,p,hourlyAQReady(p,hour),true);return n+aqMultiple(p.qaRate+p.bonusAQ+st.qa)-aqMultiple(p.qaRate+p.bonusAQ+st.qa-d.qa);},0);
  if(aqLoss){
   if(!p.noSaturation||p.manualVictory||r.quantum.wasted||credits.length!==1||r.branch?.some(e=>e.t>=b.t-1e-7&&e.real?.aq!=null))throw Error('Recharge AQ non certifiable');
   if(r.history.slice(z).some(v=>v.arrival.aq<aqLoss+p.qaReserve||v.quantum.balance<aqLoss+p.qaReserve||v.quantum.events.some(e=>e.before<e.used+aqLoss+p.qaReserve||e.after<aqLoss+p.qaReserve))||r.quantum.balance<aqLoss+p.qaReserve||(r.combatLog||[]).some(e=>e.t>=b.t-1e-7&&e.after<aqLoss+p.qaReserve))throw Error('AQ nécessaires à un combat prévu');
   // No changed collection, combat, troop, travel, score or capacity: a constant lower AQ balance is sufficient.
   if(b.quantum.generated-a.quantum.generated<aqLoss||Math.abs(b.quantum.balance-a.quantum.balance-(b.quantum.generated-a.quantum.generated))>1e-7)throw Error('Recharge non réconciliée');
  }
  let minAQ=a.quantum.minBalance;
  const adjustEvent=e=>({...e,before:e.before-aqLoss,after:e.after-aqLoss});
  const adjustQuantum=(q,events)=>({...q,balance:q.balance-aqLoss,generated:q.generated-aqLoss,minBalance:minAQ,...(events?{events}: {})});
  if((a.harvestChecks||[]).some(c=>c.list.some(y=>y.uid===uid&&y.active<=c.k+1e-8))||(b.harvestChecks||[]).some(c=>c.list.some(y=>y.uid===uid)))throw Error('Satisfaction utilisée lors d’une récolte');
  if((r.branch||[]).some(e=>e.t>a.t+1e-7&&e.t<=b.t+1e-7&&e.real?.stock?.some(x=>x!=null)))throw Error('Stocks réels saisis pendant ce chantier');
  const buy=a.rawTrace?.find(e=>e.verb==='buy'&&e.o.uid===uid&&e.o.id===id),sell=b.rawTrace?.find(e=>e.verb==='sell'&&e.o.uid===uid&&e.o.id===id);
  if(!buy||!sell||!a.rawOps||!b.rawOps||Math.abs(sell.k-b.clock)>1e-7||Math.abs(o.active-sell.k)>1e-7)throw Error('Journal non certifié');
  if(a.rawOps.slice(buy.index+1).some(x=>/^(?:Accélérer|Terminer la production|Récolter|Récolte :|Satisfaction|Attendre)/.test(x))||b.rawOps.slice(0,sell.index).some(x=>/^(?:Récolter|Récolte :|Satisfaction|Accélérer|Terminer la production|Effectuer)/.test(x)))throw Error('Action intermédiaire non certifiée');
  const refund=d.cost.map((x,k)=>k===2&&!p.refundAlloy?0:Math.floor(x*.25)),saving=d.cost.map((x,k)=>x-refund[k]);
  const plus=(x,y)=>x?.map((q,k)=>q+y[k]),strip=ls=>{let out=ls.filter(o=>o.uid!==uid);out.hall=ls.hall;return out;};
  const zero=[0,0,0],profile={...p,hc:p.hc+p.bonusCFlat,hs:p.hs+p.bonusSFlat};
  const completed=line=>{
   if(!line.startsWith('Chantiers terminés : '))return line;
   let parts=line.slice('Chantiers terminés : '.length).replace(/\.$/,'').split(', '),k=parts.findIndex(x=>x.endsWith(' × '+d.name));
   if(k<0)return line;let n=parseInt(parts[k]);if(n>1)parts[k]=(n-1)+' × '+d.name;else parts.splice(k,1);
   return parts.length?'Chantiers terminés : '+parts.join(', ')+'.':null;
  };
  const cleanOps=(ops,verb)=>{
   let q=ops.findIndex(x=>x.startsWith(verb+' '+d.name+' ('));if(q<0)throw Error('Instruction non retrouvée');
   return ops.filter((_,k)=>k!==q).map(x=>verb==='Vendre'?completed(x):x).filter(Boolean);
  };
  const shiftHarvest=(ops,delta)=>ops.map(x=>{
   if(!x.startsWith('Stock après récolte : '))return x;
   const m=x.match(/^Stock après récolte : ([\d\s ]+) \/ ([\d\s ]+) \/ ([\d\s ]+)/);if(!m)throw Error('Stock affiché non reconnu');
   let v=m.slice(1).map(x=>Number(x.replace(/\s/g,'')));
   return 'Stock après récolte : '+plus(v,delta).map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';
  });
  let remaining=[...saving];const history=r.history.map((v,k)=>{
   if(k<i)return v;
   let incoming=k===i?zero:k===z?d.cost:[...remaining];if(k>z){let e=(r.branch||[]).find(e=>Math.abs(e.t-v.t)<1e-7);if(e?.real?.stock)remaining=remaining.map((n,j)=>e.real.stock[j]!=null?0:n);}
   let outgoing=k===i?d.cost:[...remaining];
   let n={...v,stock:plus(v.stock,outgoing),arrival:{...v.arrival,stock:plus(v.arrival.stock,incoming)}};
   let ops=v.rawOps||[],trace=v.rawTrace||[];
   if(k===i||k===z){
    const tr=k===i?buy:sell,verb=k===i?'Construire':'Vendre',indices=new Map(),newOps=[];
    for(let [j,line] of ops.entries()){
     if(j===tr.index)continue;
     let value=k===z?completed(line):line;if(value!==null){indices.set(j,newOps.length);newOps.push(value);}
    }
    if(!ops[tr.index]?.startsWith(verb+' '+d.name+' ('))throw Error('Index du journal incohérent');
    n.rawOps=newOps;n.ops=cleanOps(v.ops,verb);
    n.rawTrace=trace.filter(e=>e.o.uid!==uid).map(e=>({...e,index:indices.get(e.index),before:strip(e.before),stock:plus(e.stock,k===i?(e.index>tr.index?d.cost:zero):(e.index>tr.index?saving:d.cost))}));
    if(n.rawTrace.some(e=>!Number.isInteger(e.index)))throw Error('Index de transaction perdu');
    n.transactions=v.transactions.filter(e=>e.uid!==uid);
    if(k===i){n.layout=strip(v.layout);n.st=stat(n.layout,profile);n.active=stat(n.layout,profile,v.clock,true);}
    else n.beforePlan={...v.beforePlan,layout:strip(v.beforePlan.layout)};
    n.harvestChecks=(v.harvestChecks||[]).map(c=>({...c,list:strip(c.list)}));
    n.directPlacement=v.directPlacement?directPlacementProof(n,n.beforePlan,n.layout,p):v.directPlacement;
    if(v.directPlacement&&!n.directPlacement)throw Error('Plan direct non certifié');
   }else{
    n.rawTrace=trace.map(e=>({...e,stock:plus(e.stock,outgoing)}));n.rawOps=shiftHarvest(ops,outgoing);n.ops=shiftHarvest(v.ops,outgoing);
   }
   if(aqLoss&&k>=z){n.arrival={...n.arrival,aq:n.arrival.aq-aqLoss};const ev=v.quantum.events.map(adjustEvent);minAQ=Math.min(minAQ,...ev.map(e=>e.after));n.quantum=adjustQuantum(v.quantum,ev);}
   if(k>z&&v.afterHarvest)n.afterHarvest=plus(v.afterHarvest,outgoing);
   if(k===z&&v.afterHarvest)throw Error('Récolte à la vente');
   if(!hallGeometryValid(n,p)||!hallGeometryValid(n.beforePlan,p))throw Error('Plan non certifié');
   return n;
  });
  const stock=plus(r.stock,remaining),key={uid,id,t:target.t,sell:target.sell};
  let out={...r,history,stock,score:objectiveScore(r.quantum.points,stock,p,r.shardSpend?.remaining??null),econScore:endScore(stock,p),fixedWaitRules:[...(r.fixedWaitRules||[]),key],searchTrace:(r.searchTrace||[]).map(v=>{let q=history.find(x=>Math.abs(x.t-v.t)<1e-7);return q?{...v,stock:q.stock}:v;})};
  if(aqLoss){out={...out,quantum:adjustQuantum(r.quantum),combatLog:(r.combatLog||[]).map(e=>e.t>=b.t-1e-7?adjustEvent(e):e)};}
  if(!validOutcome(out)||out.stock.some((x,i)=>x<r.stock[i]-1e-7)||out.quantum.points!==r.quantum.points||out.quantum.balance<0)throw Error('Économie non validée');
  return out;
 }
function replayFixedWait(p,r,rules){
  if(!Array.isArray(rules)||rules.length>100)throw Error('Journal des attentes invalide');
  for(let t of rules)r=fixedWaitOne(p,r,t);
  return r;
 }
function fixedWaitAudit(p,r,start){
  let rows=[],best=r;
  for(let a of waitCandidates(r,p,start).filter(x=>B[x.id].type==='C')){
   let entry={name:B[a.id].name,t:a.t,mode:'Parcours inchangé — économies conservées',before:best.quantum.points,accepted:false};
   try{let next=fixedWaitOne(p,best,a);if(!waitBetter(next,best,p))throw Error('Pas de gain final');entry.points=next.quantum.points;entry.stock=next.stock;entry.saving=next.stock.map((x,i)=>x-best.stock[i]);entry.aqDelta=next.quantum.balance-best.quantum.balance;entry.accepted=true;best=next;}catch(e){entry.reason=e.message;}
   rows.push(entry);
  }return {best,rows};
 }
function waitCandidates(r,p,start=0){
  const buys=new Map(),res=[];
  for(let [i,v] of r.history.entries())for(let x of v.transactions||[]){if(x.verb==='buy')buys.set(x.uid,{...x,i,t:v.t});else{let b=buys.get(x.uid);if(!b||b.t<start-1e-8||i!==b.i+1||v.t-b.t>1.01||v.main||!['H','P','C'].includes(B[b.id].type))continue;let a=r.history[b.i],o=a.layout.find(y=>y.uid===b.uid);if(!o||o.reserve)continue;let later=v.transactions.filter(z=>z.verb==='buy'&&B[z.id].type==='P'),pending=a.layout.some(y=>B[y.id].pop>0&&y.readyAt>a.clock+1e-8&&y.readyAt<=v.clock+1e-8),d=B[b.id];res.push({...b,sell:v.t,popBlocked:pending&&later.some(y=>-B[y.id].pop>a.active.free),saving:d.cost.reduce((n,x,k)=>n+x*(k===2?100:1),0)});}}
  return res.sort((a,b)=>Number(b.popBlocked)-Number(a.popBlocked)||b.saving-a.saving||a.t-b.t);
 }
function waitPrefixSafe(old,next,t){
  const a=old.history.filter(v=>v.t<t-1e-7),b=next.history.filter(v=>v.t<t-1e-7);
  const fields=v=>{const {nodeStats,nodeDayStats,...q}=v.quantum;return [v.t,v.stock,v.arrival,v.ops,v.transactions,q,v.resources,v.ext,v.hall,v.layout,v.beforePlan,v.gain];};
  if(a.length!==b.length||JSON.stringify(a.map(fields))!==JSON.stringify(b.map(fields)))return false;
  const x=old.history.find(v=>Math.abs(v.t-t)<1e-7),y=next.history.find(v=>Math.abs(v.t-t)<1e-7);
  return !!x&&!!y&&sameDonationCity(x.beforePlan,y.beforePlan)&&JSON.stringify(x.arrival)===JSON.stringify(y.arrival);
 }
async function waitStrategySearch(p,original,start=0,limit=8,progress=()=>{},stop=()=>false){
  if(Number(p.strategyMode)===1)return {best:original,attempts:0,accepted:0,rows:[]};
  let best=original,rows=[],used=new Set();
  for(let i=0;i<Math.max(limit,waitCandidates(original,p,start).length)&&!stop();i++){
   const target=waitCandidates(best,p,start).find(a=>!used.has(a.id+':'+a.k));if(!target)break;
   used.add(target.id+':'+target.k);const base=best.basePol||best.pol,rule={id:target.id,k:target.k,uid:target.uid},modes=[
    {name:'Attente volontaire',patch:{voluntaryWait:[...(base.voluntaryWait||[]),rule]}},
    {name:'Construction alternative',patch:{postRules:[...(base.postRules||[]),{id:target.id,k:target.k}]}}
   ];
   if(B[target.id].type==='C')modes.push({name:'Réserver la place',patch:{postRules:[...(base.postRules||[]),...B.filter(b=>b.type==='C').map(b=>({id:b.id,k:target.k}))]}});
   let winner=best;
   for(let mode of modes){if(stop())break;let entry={mode:mode.name,name:B[target.id].name,t:target.t,before:best.quantum.points,accepted:false};rows.push(entry);try{
    let pol={...base,...mode.patch},candidate=sim(p,pol,true,best.branch||[]),v=candidate.history.find(v=>Math.abs(v.t-target.t)<1e-7);
    if(mode.name==='Attente volontaire'&&!v?.ops.some(o=>o.startsWith('Attente volontaire')))throw Error('Attente non exécutée');
    if(!v||v.transactions.some(o=>o.verb==='buy'&&o.id===target.id&&o.uid===target.uid))throw Error('Construction temporaire conservée');
    entry.points=candidate.quantum.points;entry.stock=candidate.stock;if(!validOutcome(candidate)||candidate.quantum.points<winner.quantum.points)throw Error('Résultat non amélioré');
    if(original.lockedTransitions)candidate=prepareGuideLegacy(p,candidate);
    if(original.finalAudit)candidate=finalAuditPrepare(p,candidate,original.finalAudit.start??0,candidate);
    if(best.fixedWaitRules?.length)candidate=replayFixedWait(p,candidate,best.fixedWaitRules);if(!validOutcome(candidate)||!waitBetter(candidate,winner,p)||!candidate.history.every(v=>hallGeometryValid(v,p)))throw Error('Parcours non amélioré ou non valide');
    if(!waitPrefixSafe(best,candidate,target.t)||(start>0&&!waitPrefixSafe(original,candidate,start)))throw Error('Historique ou colonie non identiques');
    entry.points=candidate.quantum.points;entry.stock=candidate.stock;entry.accepted=true;winner=candidate;
   }catch(e){entry.reason=e.message;}await progress(rows.length,limit*3,winner.quantum.points);}
   best=winner;
  }
  if(!stop()){let audit=fixedWaitAudit(p,best,start);best=audit.best;rows.push(...audit.rows);}return {best,attempts:rows.length,accepted:rows.filter(x=>x.accepted).length,rows};
 }
function postOptimize(p,original,limit=8){
 let best=original,meta={attempts:0,accepted:0,originalPoints:original.quantum.points,journal:[]};
 const simplified=optimizeRedundancy(p,original);best=simplified.best;meta.attempts+=simplified.attempts;meta.accepted+=simplified.accepted;meta.journal.push(...simplified.journal);
 let waste=postOptimizeWaste(p,best,limit),wm=waste.postOptimization;meta.attempts+=wm.attempts;meta.journal.push(...wm.journal);
 // Reproduce any improvement through the simulator before accepting it. Synthetic savings are not banked.
 if(betterOutcome(waste,best,p)){try{let replay=sim(p,waste.basePol||waste.pol,true,waste.branch||[]);if(betterOutcome(replay,best,p)&&validOutcome(replay)){best=replay;meta.accepted++;}}catch(e){}}
 const tried=new Set();
 const comparePrefix=(a,b,t)=>JSON.stringify(a.history.filter(v=>v.t<t-1e-7).map(v=>[v.t,v.stock,v.transactions,v.quantum.points]))===JSON.stringify(b.history.filter(v=>v.t<t-1e-7).map(v=>[v.t,v.stock,v.transactions,v.quantum.points]));
 for(let round=0;round<2;round++){
  let anchor=best,base=anchor.basePol||anchor.pol,options=[];
  for(let v of anchor.history){if(!v.main||v.t<p.hours*.65||v.t>p.hours-12)continue;
   for(let from=0;from<27;from++){let src=B[from];if(!['H','P','C'].includes(src.type))continue;let count=v.layout.filter(o=>o.id===from&&o.active<=v.clock+1e-8).length;if(!count)continue;
    for(let to=18;to<27;to++){let dst=B[to];if(dst.type!=='C'||dst.qa<=src.qa||dst.area>src.area)continue;let nmax=Math.min(count,src.pop>0?Math.floor(v.active.free/src.pop):count,3);for(let n of [...new Set([1,nmax])]){if(n<1||n>nmax)continue;let net=dst.cost.map((x,i)=>n*(x-(i===2&&!p.refundAlloy?0:Math.floor(src.cost[i]*.25))));if(net.some((x,i)=>x>v.stock[i]+1e-8))continue;let rule={t:v.t,from,to,n},key=JSON.stringify([base.endSwaps||[],rule]);if(tried.has(key))continue;let potential=n*(dst.qa-src.qa)*Math.max(0,p.hours-v.t-buildHours(to,p));options.push({rule,key,potential});}
    }
   }
  }
  options.sort((a,b)=>b.potential-a.potential);let visits=new Map(),picked=[];for(let x of options){let k=x.rule.t;if((visits.get(k)||0)>=3)continue;visits.set(k,(visits.get(k)||0)+1);picked.push(x);if(picked.length>=12)break;}
  for(let {rule,key} of picked){tried.add(key);meta.attempts++;let entry={mode:'conversion AQ',...rule,accepted:false};meta.journal.push(entry);try{let r=sim(p,{...base,endSwaps:[...(base.endSwaps||[]),rule]},true,anchor.branch||[]);if(!validOutcome(r)||!comparePrefix(anchor,r,rule.t))throw Error('Parcours ou préfixe non valide');entry.points=r.quantum.points;entry.stock=r.stock;if(betterOutcome(r,best,p)){best=r;entry.accepted=true;meta.accepted++;}}catch(e){entry.reason=e.message;}}
  if(best===anchor)break;
 }
 // Compare actual complete trajectories, not simply the instantaneous benefit of a paid construction.
 if(!(best.branch||[]).length){
  const root=best.basePol||best.pol,plans=[];
  if(!root.keepLastWorkshop&&best.quantum.balance>=p.combatCost&&best.quantum.blocked>0)plans.push({...root,keepLastWorkshop:true});
  for(const d of [0,.08,.15])if(d!==(root.aqDensity||0))plans.push({...root,aqDensity:d});
  if(best.shardSpend?.construction){
   let sp=root.shardPlan||{};
   plans.push({...root,shardPlan:{...sp,noBuild:true}});
   if(best.shardBuildLog?.some(x=>x.tier===2))plans.push({...root,shardPlan:{...sp,noT2:true}});
   for(const action of (best.shardBuildLog||[]).slice(0,6))plans.push({...root,shardPlan:{...sp,blockBuild:[...(sp.blockBuild||[]),action]}});
  }
  for(const policy of plans){let entry={mode:'Comparaison densité AQ / accélération',accepted:false};meta.attempts++;meta.journal.push(entry);try{let alt=sim(p,policy,true,[]);if(validOutcome(alt)&&betterOutcome(alt,best,p)){best=alt;meta.accepted++;entry.accepted=true;}entry.points=alt.quantum.points;}catch(e){entry.reason=e.message;}}
 }
 return {...best,postOptimization:meta};
}
function lockedTransitionReplay(p,original){
 p={...p,mobileHall:!original.basePol?.anchorHall&&p.mobileHall};
 if(!original.history?.length||original.lockedTransitions)return original;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),zero=()=>[0,0,0],refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25)),eligible=o=>['H','P','C'].includes(B[o.id].type)&&!o.reserve;
 let aliases=new Map(),offset=zero(),journal=[],history=[];
 const mapped=o=>{let a=aliases.get(o.uid);return a?{...o,uid:a.uid,active:a.active,readyAt:a.readyAt,next:Math.abs(o.next-a.nextNew)<1e-8?a.nextOld:o.next}:({...o});};
 const mapLayout=ls=>{let out=ls.map(mapped);out.hall=ls.hall;return out;};
 const sameStats=(ls,k)=>{let x=stat(ls,p,k,true),y=stat(ls.map(mapped),p,k,true);return ['pop','used','e','qa','cap','pc','ps','pa','bc','bs'].every(z=>x[z]===y[z]);};
 const signature=ls=>ls.map(o=>o.uid+':'+o.id).sort().join(',');
 const silent=o=>/^Libérer les cases du bâtiment|^Atelier militaire libéré|^Prévoir .* à produire après|^Atelier en chantier :|^Atelier demandé en chantier :/.test(o);
 // No new collection, completion visit or AQ production change is allowed.
 function equivalentClock(old,newer,ix,k){
  if(old.active>newer.active+1e-8||old.next>newer.next+1e-8)return false;
  if((old.active<=k+1e-8)!==(newer.active<=k+1e-8)||old.active>k+1e-8&&Math.abs(old.active-newer.active)>1e-8)return false;
  if(B[old.id].tier!==1)return Math.abs(old.active-newer.active)<1e-8&&Math.abs(old.next-newer.next)<1e-8&&old.checked===newer.checked;
  // Main collection times are fixed independently of future policy. Do not rely on future branch decisions.
  const schedule=[...mainSchedule(p),p.hours];
  for(let t of schedule){if(t<=original.history[ix].t+1e-8)continue;let x=t/p.interval;
   if((old.next<=x+1e-8)!==(newer.next<=x+1e-8))return false;
   if((old.next<=x+5/3600/p.interval+1e-8)!==(newer.next<=x+5/3600/p.interval+1e-8))return false;
   if(newer.next<=x+1e-8)return true;
  }return true;
 }
 for(let [ix,v] of original.history.entries()){if(v.t<startAt-1e-8){history.push(v);continue;}
  if(!v.rawTrace||!v.rawOps) return original;
  // Validate mapped clocks at the actual harvest checkpoints, not merely visit totals.
  for(const cp of v.harvestChecks||[]){if(!sameStats(cp.list,cp.k))return original;for(let o of cp.list){const q=mapped(o);if((q.next<=cp.k+1e-8&&q.active<=cp.k+1e-8)!==(o.next<=cp.k+1e-8&&o.active<=cp.k+1e-8))return original;}}
  let incoming=[...offset],beforePlan=v.beforePlan?{...v.beforePlan,layout:mapLayout(v.beforePlan.layout)}:null,ops=[],newTx=[],run=[],visitSavings=zero(),changed=false;
  const directive=(original.branch||[]).find(e=>Math.abs(e.t-v.t)<1e-7);
  const traceBy=new Map(v.rawTrace.map(e=>[e.index,e]));
  let afterHarvest=v.afterHarvest?add(v.afterHarvest,offset):null;
  const flush=()=>{
   if(!run.length)return;
   const initial=run[0],k=initial.k,ext=initial.ext;
   let same=run.every(e=>Math.abs(e.k-k)<1e-8&&e.ext===ext);
   // Do not cross implicit changes in money, reservations or construction clocks.
   const vectorEqual=(a,b)=>a.length===b.length&&a.every((x,j)=>Math.abs(x-b[j])<1e-7);
   const rawSig=ls=>ls.map(o=>[o.uid,o.id,o.active,o.readyAt,o.next,o.reserve||null]).sort((a,b)=>a[0]-b[0]).map(x=>JSON.stringify(x)).join('|');
   for(let j=0;same&&j<run.length-1;j++){let e=run[j],f=run[j+1],ls=e.before.slice(),cash=e.stock.slice(),res=e.reserved.slice(),d=B[e.o.id];if(e.verb==='sell'){let o=ls.find(x=>x.uid===e.o.uid);ls=ls.filter(x=>x.uid!==e.o.uid);cash=add(cash,refund(d));if(o?.reserve)res=res.map((x,z)=>x-o.reserve[z]);}else{ls.push(e.o);cash=cash.map((x,z)=>x-d.cost[z]);if(e.o.reserve)res=add(res,e.o.reserve);}if(!vectorEqual(cash,f.stock)||!vectorEqual(res,f.reserved)||rawSig(ls)!==rawSig(f.before))same=false;}
   const events=run.map(e=>({...e,o:mapped(e.o)}));
   const start=initial.before.map(mapped),funds=add(initial.stock,offset);
   const target=events.reduce((ls,e)=>e.verb==='sell'?ls.filter(o=>o.uid!==e.o.uid):[...ls,e.o],start);
   // Replaying the legal resource/population trajectory and witnessing a placement for every state.
   const replay=(skip,replacements)=>{
    const expected=target.map(o=>replacements.get(o.uid)||o);
    for(let mode=0;mode<2;mode++){
     let list=start.slice(),cash=funds.slice(),reserved=initial.reserved.slice(),order=[],pending=events.map((_,i)=>i).filter(i=>!skip.has(i));
     if(mode)pending.sort((a,b)=>{const rank=i=>{let e=events[i],d=B[e.o.id];return e.verb==='sell'?(d.pop<=0?0:1):(d.pop>0?2:3)};return rank(a)-rank(b)||a-b;});
     while(pending.length){let done=false;for(let j=0;j<(mode?pending.length:1);j++){
      let i=pending[j],e=events[i],d=B[e.o.id],ls=list.slice(),c=cash.slice(),r=reserved.slice();
      if(e.verb==='sell'){let pos=ls.findIndex(o=>o.uid===e.o.uid);if(pos<0)continue;let o=ls.splice(pos,1)[0];c=add(c,refund(d));if(o.reserve)r=r.map((x,z)=>x-o.reserve[z]);}
      else{if(ls.some(o=>o.uid===e.o.uid)||d.cost.some((x,z)=>x>c[z]-r[z]+1e-8))continue;ls.push(e.o);c=c.map((x,z)=>x-d.cost[z]);if(e.o.reserve)r=add(r,e.o.reserve);}
      if(c.some((x,z)=>x<r[z]-1e-8)||stat(ls,p,k,true).free<0||!pack(ls,ext,{...p,hallX:v.hall[0],hallY:v.hall[1]},true))continue;
      list=ls;cash=c;reserved=r;order.push(i);pending.splice(j,1);done=true;break;
     }if(!done)break;}
     if(!pending.length&&signature(list)===signature(expected))return {order,list,cash};
    }return null;
   };
   let skip=new Set(),replacements=new Map(),pairs=[],certificate=null;
   if(same){
    // Same building bought and sold without any intervening harvest or time advance.
    // Then retain an existing T1 rather than selling and buying another one of that type.
    for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){
     let a=events[i];if(skip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy'))continue;
     if(mode&&!start.some(o=>o.uid===a.o.uid))continue;
     for(let j=0;j<events.length;j++){
      let b=events[j];if(j===i||skip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode){if(a.o.id!==b.o.id||!target.some(o=>o.uid===b.o.uid)||!equivalentClock(a.o,b.o,ix,k))continue;}
      else if(j<=i||a.o.uid!==b.o.uid)continue;
      let ss=new Set([...skip,i,j]),mm=new Map(replacements);if(mode)mm.set(b.o.uid,a.o);
      let cert=replay(ss,mm);if(!cert)continue;
      skip=ss;replacements=mm;certificate=cert;pairs.push({id:a.o.id,oldUid:a.o.uid,newUid:b.o.uid,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
     }
    }
   }
   if(certificate){
    let saved=pairs.reduce((s,x)=>add(s,x.save),zero());offset=add(offset,saved);visitSavings=add(visitSavings,saved);changed=true;
    for(const x of pairs){if(x.mode){let old=events.find(e=>e.verb==='sell'&&e.o.uid===x.oldUid).o,nu=events.find(e=>e.verb==='buy'&&e.o.uid===x.newUid).o;aliases.set(x.newUid,{uid:old.uid,active:old.active,readyAt:old.readyAt,nextOld:old.next,nextNew:nu.next});}journal.push({t:v.t,name:B[x.id].name,save:x.save,mode:x.mode?'conservation':'annulation'});}
    for(let i of certificate.order){let e=events[i];ops.push(v.rawOps[e.index]);newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});}
    for(const pair of pairs)if(pair.mode)ops.push('Conserver '+B[pair.id].name+' existant(e) ; déplacer si nécessaire selon le plan, sans vendre ni reconstruire.');
    ops.push('Transition optimisée à objectifs inchangés : '+pairs.length+' paire(s) évitée(s) ; économie '+saved.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).');
   }else{
    // Preserve original legal transaction ordering when no proven cancellation exists.
    ops.push(...arrangeGuideOps(run.map(e=>v.rawOps[e.index]),run.map((e,i)=>({...e,index:i})),p));for(let e of events)newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});
   }
   run=[];
  };
  for(let i=0;i<v.rawOps.length;i++){
   let op=v.rawOps[i],e=traceBy.get(i);
   if(e){if(run.length&&(Math.abs(run[0].k-e.k)>1e-8||run[0].ext!==e.ext))flush();run.push(e);continue;}
   if(silent(op))continue;
   flush();if(op.startsWith('Ajustement manuel du guide')&&directive){offset=offset.map((x,j)=>directive.real?.stock?.[j]!=null?0:x);}
   if(op.startsWith('Stock après récolte : ')){afterHarvest=add(v.afterHarvest,offset);op='Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}ops.push(op);
  }flush();
  let out={...v,arrival:{...v.arrival,stock:add(v.arrival.stock,incoming)},beforePlan,stock:add(v.stock,offset),afterHarvest,layout:mapLayout(v.layout),transactions:newTx,ops:changed?ops:v.ops.map(o=>o.startsWith('Stock après récolte : ')&&afterHarvest?'Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o)};
  // Final composition, production and AQ state are immutable; validate all identities.
  if(new Set(out.layout.map(o=>o.uid)).size!==out.layout.length||out.stock.some(x=>x< -1e-8)||!sameStats(v.layout,v.clock))return original;
  history.push(out);
 }
 if(!journal.length)return {...original,lockedTransitions:{journal:[],savings:zero()}};
 let stock=add(original.stock,offset),layout=history.at(-1).layout;
 let searchTrace=original.searchTrace.map(v=>{let h=history.find(x=>Math.abs(x.t-v.t)<1e-8);return h?{...v,stock:h.stock}:v;});
 return {...original,history,stock,layout,searchTrace,score:objectiveScore(original.quantum.points,stock,p,original.shardSpend?.remaining??null),econScore:endScore(stock,p),lockedTransitions:{journal,savings:offset}};
}
function safeTransitionReplay(p,original){
 p={...p,mobileHall:!original.basePol?.anchorHall&&p.mobileHall};
 if(!original.history?.length||original.lockedTransitions)return original;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),zero=()=>[0,0,0],refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25)),eligible=o=>['H','P','C'].includes(B[o.id].type)&&!o.reserve;
 let aliases=new Map(),offset=zero(),journal=[],history=[];
 const mapped=o=>{let a=aliases.get(o.uid);return a?{...o,uid:a.uid,active:a.active,readyAt:a.readyAt,next:Math.abs(o.next-a.nextNew)<1e-8?a.nextOld:o.next}:({...o});};
 const mapLayout=ls=>{let out=ls.map(mapped);out.hall=ls.hall;return out;};
 const sameStats=(ls,k)=>{let x=stat(ls,p,k,true),y=stat(ls.map(mapped),p,k,true);return ['pop','used','e','qa','cap','pc','ps','pa','bc','bs'].every(z=>x[z]===y[z]);};
 const signature=ls=>ls.map(o=>o.uid+':'+o.id).sort().join(',');
 const silent=o=>/^Libérer les cases du bâtiment|^Atelier militaire libéré|^Prévoir .* à produire après|^Atelier en chantier :|^Atelier demandé en chantier :/.test(o);
 // No new collection, completion visit or AQ production change is allowed.
 function equivalentClock(old,newer,ix,k){
  if(old.active>newer.active+1e-8||old.next>newer.next+1e-8)return false;
  if((old.active<=k+1e-8)!==(newer.active<=k+1e-8)||old.active>k+1e-8&&Math.abs(old.active-newer.active)>1e-8)return false;
  if(B[old.id].tier!==1)return Math.abs(old.active-newer.active)<1e-8&&Math.abs(old.next-newer.next)<1e-8&&old.checked===newer.checked;
  // Main collection times are fixed independently of future policy. Do not rely on future branch decisions.
  const schedule=[...mainSchedule(p),p.hours];
  for(let t of schedule){if(t<=original.history[ix].t+1e-8)continue;let x=t/p.interval;
   if((old.next<=x+1e-8)!==(newer.next<=x+1e-8))return false;
   if((old.next<=x+5/3600/p.interval+1e-8)!==(newer.next<=x+5/3600/p.interval+1e-8))return false;
   if(newer.next<=x+1e-8)return true;
  }return true;
 }
 for(let [ix,v] of original.history.entries()){if(v.t<startAt-1e-8){history.push(v);continue;}
  if(!v.rawTrace||!v.rawOps) return original;
  // Validate mapped clocks at the actual harvest checkpoints, not merely visit totals.
  for(const cp of v.harvestChecks||[]){if(!sameStats(cp.list,cp.k))return original;for(let o of cp.list){const q=mapped(o);if((q.next<=cp.k+1e-8&&q.active<=cp.k+1e-8)!==(o.next<=cp.k+1e-8&&o.active<=cp.k+1e-8))return original;}}
  let incoming=[...offset],beforePlan=v.beforePlan?{...v.beforePlan,layout:mapLayout(v.beforePlan.layout)}:null,ops=[],newTx=[],run=[],visitSavings=zero(),changed=false;
  const directive=(original.branch||[]).find(e=>Math.abs(e.t-v.t)<1e-7);
  const traceBy=new Map(v.rawTrace.map(e=>[e.index,e]));
  let afterHarvest=v.afterHarvest?add(v.afterHarvest,offset):null;
  const flush=()=>{
   if(!run.length)return;
   const initial=run[0],k=initial.k,ext=initial.ext;
   let same=run.every(e=>Math.abs(e.k-k)<1e-8&&e.ext===ext);
   // Do not cross implicit changes in money, reservations or construction clocks.
   const vectorEqual=(a,b)=>a.length===b.length&&a.every((x,j)=>Math.abs(x-b[j])<1e-7);
   const rawSig=ls=>ls.map(o=>[o.uid,o.id,o.active,o.readyAt,o.next,o.reserve||null]).sort((a,b)=>a[0]-b[0]).map(x=>JSON.stringify(x)).join('|');
   for(let j=0;same&&j<run.length-1;j++){let e=run[j],f=run[j+1],ls=e.before.slice(),cash=e.stock.slice(),res=e.reserved.slice(),d=B[e.o.id];if(e.verb==='sell'){let o=ls.find(x=>x.uid===e.o.uid);ls=ls.filter(x=>x.uid!==e.o.uid);cash=add(cash,refund(d));if(o?.reserve)res=res.map((x,z)=>x-o.reserve[z]);}else{ls.push(e.o);cash=cash.map((x,z)=>x-d.cost[z]);if(e.o.reserve)res=add(res,e.o.reserve);}if(!vectorEqual(cash,f.stock)||!vectorEqual(res,f.reserved)||rawSig(ls)!==rawSig(f.before))same=false;}
   const events=run.map(e=>({...e,o:mapped(e.o)}));
   const start=initial.before.map(mapped),funds=add(initial.stock,offset);
   const target=events.reduce((ls,e)=>e.verb==='sell'?ls.filter(o=>o.uid!==e.o.uid):[...ls,e.o],start);
   // Replaying the legal resource/population trajectory and witnessing a placement for every state.
   const replay=(skip,replacements)=>{
    const expected=target.map(o=>replacements.get(o.uid)||o);
    for(let mode of [1,0,2,3,4]){
     let list=start.slice(),cash=funds.slice(),reserved=initial.reserved.slice(),order=[],pending=events.map((_,i)=>i).filter(i=>!skip.has(i));
     if(mode)pending.sort((a,b)=>{const rank=i=>{let e=events[i],d=B[e.o.id];return e.verb==='sell'?(d.pop<=0?0:1):(d.pop>0?2:3)};if(mode===2)return (events[a].verb==='sell'?-B[events[a].o.id].area:B[events[a].o.id].area)-(events[b].verb==='sell'?-B[events[b].o.id].area:B[events[b].o.id].area)||rank(a)-rank(b)||a-b;if(mode===3)return rank(a)-rank(b)||b-a;if(mode===4)return b-a;return rank(a)-rank(b)||a-b;});
     while(pending.length){let done=false;for(let j=0;j<(mode?pending.length:1);j++){
      let i=pending[j],e=events[i],d=B[e.o.id],ls=list.slice(),c=cash.slice(),r=reserved.slice();
      if(e.verb==='sell'){let pos=ls.findIndex(o=>o.uid===e.o.uid);if(pos<0)continue;let o=ls.splice(pos,1)[0];c=add(c,refund(d));if(o.reserve)r=r.map((x,z)=>x-o.reserve[z]);}
      else{if(ls.some(o=>o.uid===e.o.uid)||d.cost.some((x,z)=>x>c[z]-r[z]+1e-8))continue;ls.push(e.o);c=c.map((x,z)=>x-d.cost[z]);if(e.o.reserve)r=add(r,e.o.reserve);}
      if(c.some((x,z)=>x<r[z]-1e-8)||stat(ls,p,k,true).free<0||!pack(ls,ext,{...p,hallX:v.hall[0],hallY:v.hall[1]},true))continue;
      list=ls;cash=c;reserved=r;order.push(i);pending.splice(j,1);done=true;break;
     }if(!done)break;}
     if(!pending.length&&signature(list)===signature(expected))return {order,list,cash};
    }return null;
   };
   let skip=new Set(),replacements=new Map(),pairs=[],certificate=null;
   if(same){
    const jointSkip=new Set(),jointMap=new Map(),jointPairs=[];
    for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){
     let a=events[i];if(jointSkip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy')||mode&&!start.some(o=>o.uid===a.o.uid))continue;
     for(let j=0;j<events.length;j++){
      let b=events[j];if(j===i||jointSkip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode){if(a.o.id!==b.o.id||!target.some(o=>o.uid===b.o.uid)||!equivalentClock(a.o,b.o,ix,k))continue;}else if(j<=i||a.o.uid!==b.o.uid)continue;
      jointSkip.add(i);jointSkip.add(j);if(mode)jointMap.set(b.o.uid,a.o);
      jointPairs.push({id:a.o.id,oldUid:a.o.uid,newUid:b.o.uid,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
     }
    }
    if(jointPairs.length>1){let cert=replay(jointSkip,jointMap);if(cert){skip=jointSkip;replacements=jointMap;certificate=cert;pairs=jointPairs;}}
    // Same building bought and sold without any intervening harvest or time advance.
    // Then retain an existing T1 rather than selling and buying another one of that type.
    for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){
     let a=events[i];if(skip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy'))continue;
     if(mode&&!start.some(o=>o.uid===a.o.uid))continue;
     for(let j=0;j<events.length;j++){
      let b=events[j];if(j===i||skip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode){if(a.o.id!==b.o.id||!target.some(o=>o.uid===b.o.uid)||!equivalentClock(a.o,b.o,ix,k))continue;}
      else if(j<=i||a.o.uid!==b.o.uid)continue;
      let ss=new Set([...skip,i,j]),mm=new Map(replacements);if(mode)mm.set(b.o.uid,a.o);
      let cert=replay(ss,mm);if(!cert)continue;
      skip=ss;replacements=mm;certificate=cert;pairs.push({id:a.o.id,oldUid:a.o.uid,newUid:b.o.uid,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
     }
    }
   }
   if(certificate){
    let saved=pairs.reduce((s,x)=>add(s,x.save),zero());offset=add(offset,saved);visitSavings=add(visitSavings,saved);changed=true;
    for(const x of pairs){if(x.mode){let old=events.find(e=>e.verb==='sell'&&e.o.uid===x.oldUid).o,nu=events.find(e=>e.verb==='buy'&&e.o.uid===x.newUid).o;aliases.set(x.newUid,{uid:old.uid,active:old.active,readyAt:old.readyAt,nextOld:old.next,nextNew:nu.next});}journal.push({t:v.t,name:B[x.id].name,save:x.save,mode:x.mode?'conservation':'annulation'});}
    for(let i of certificate.order){let e=events[i];ops.push(v.rawOps[e.index]);newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});}
   }else{
    // Preserve original legal transaction ordering when no proven cancellation exists.
    ops.push(...arrangeGuideOps(run.map(e=>v.rawOps[e.index]),run.map((e,i)=>({...e,index:i})),p));for(let e of events)newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});
   }
   run=[];
  };
  for(let i=0;i<v.rawOps.length;i++){
   let op=v.rawOps[i],e=traceBy.get(i);
   if(e){if(run.length&&(Math.abs(run[0].k-e.k)>1e-8||run[0].ext!==e.ext))flush();run.push(e);continue;}
   if(silent(op))continue;
   flush();if(op.startsWith('Ajustement manuel du guide')&&directive){offset=offset.map((x,j)=>directive.real?.stock?.[j]!=null?0:x);}
   if(op.startsWith('Stock après récolte : ')){afterHarvest=add(v.afterHarvest,offset);op='Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}ops.push(op);
  }flush();
  let out={...v,arrival:{...v.arrival,stock:add(v.arrival.stock,incoming)},beforePlan,stock:add(v.stock,offset),afterHarvest,layout:mapLayout(v.layout),transactions:newTx,ops:changed?ops:v.ops.map(o=>o.startsWith('Stock après récolte : ')&&afterHarvest?'Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o)};
  // Final composition, production and AQ state are immutable; validate all identities.
  if(new Set(out.layout.map(o=>o.uid)).size!==out.layout.length||out.stock.some(x=>x< -1e-8)||!sameStats(v.layout,v.clock))return original;
  history.push(out);
 }
 if(!journal.length)return {...original,lockedTransitions:{journal:[],savings:zero()}};
 let stock=add(original.stock,offset),layout=history.at(-1).layout;
 let searchTrace=original.searchTrace.map(v=>{let h=history.find(x=>Math.abs(x.t-v.t)<1e-8);return h?{...v,stock:h.stock}:v;});
 return {...original,history,stock,layout,searchTrace,score:objectiveScore(original.quantum.points,stock,p,original.shardSpend?.remaining??null),econScore:endScore(stock,p),lockedTransitions:{journal,savings:offset}};
}
function prepareGuideBeta(p,r){if(Number(p.manualVictory)===3||Number(p.strategyMode)===1||r.pol?.milForecast||r.pol?.milRescue||r.pol?.milBalance||r.pol?.milReliable||r.pol?.milLean||r.pol?.lateCombat||r.pol?.projects?.length||r.pol?.massAQ?.jointPlan||r.pol?.milDecor||r.pol?.shardPlan?.joint||r.shardSpend?.construction||r.shardSpend?.production)return r;try{let x=lockedTransitionReplay(p,r);if(x.quantum.points!==r.quantum.points||!validOutcome(x)||betterOutcome(r,x,p))return r;return x;}catch(e){return r;}}

function safeGuideMetrics(r,p){
 let sells=[],buys=[],pairs=0,temporary=0,tx=0;
 for(let h of r.history||[])for(let x of h.transactions||[]){
  tx++;
  if(x.verb==='sell'){
   let n=buys.findIndex(y=>y.uid===x.uid&&x.k>=y.k-1e-8&&(x.k-y.k)*p.interval<=1.01);
   if(n>=0){temporary++;buys.splice(n,1);}sells.push(x);
  }else{
   let n=sells.findIndex(y=>y.id===x.id&&x.k>=y.k-1e-8&&(x.k-y.k)*p.interval<=1.01);
   if(n>=0){pairs++;sells.splice(n,1);}buys.push(x);
  }
 }
 return {tx,pairs,temporary};
}
function prepareGuideBeforeLayout(p,r){
 const beta=prepareGuideBeta(p,r);
 if(Number(p.strategyMode)===1||Number(p.manualVictory)===3||r.branch?.length||r.pol?.projects?.length||r.pol?.shardPlan?.joint||r.shardSpend?.construction||r.shardSpend?.production||r.pol?.massAQ?.jointPlan)return beta;
 try{
  const x=safeTransitionReplay(p,r),a=safeGuideMetrics(beta,p),b=safeGuideMetrics(x,p);
  if(!x.lockedTransitions?.journal?.length||!validOutcome(x)||x.quantum.points!==beta.quantum.points||x.quantum.wasted!==beta.quantum.wasted||x.quantum.losses!==beta.quantum.losses||x.ext!==beta.ext||x.history.length!==beta.history.length||x.stock.some((v,i)=>v<beta.stock[i]-1e-7)||b.tx>a.tx||b.pairs>a.pairs||b.temporary>a.temporary)return beta;
  if(x.history.some((h,i)=>h.t!==beta.history[i].t||h.stock.some((v,j)=>v<beta.history[i].stock[j]-1e-7)))return beta;
  if(b.tx===a.tx&&b.pairs===a.pairs&&b.temporary===a.temporary&&!x.stock.some((v,i)=>v>beta.stock[i]+1e-7))return beta;
  return x;
 }catch(e){return beta;}
}

function hallMovementStats(r,p){
 let hall=0,moves=0,prev={hall:[p.hallX,p.hallY],layout:[]};
 for(let h of r.history){if(h.hall.some((x,j)=>x!==prev.hall[j]))hall++;let old=new Map(prev.layout.map(o=>[o.uid,o]));for(let o of h.layout){let a=old.get(o.uid);if(a&&(a.x!==o.x||a.y!==o.y))moves++;}prev=h;}
 return {hall,moves,total:hall+moves};
}
function hallKeepLayout(list,ext,p,prior,hall){
 const {rows}=geometry(ext,p),old=new Map(prior.map(o=>[o.uid,o]));let best=null,cost=Infinity;
 const [hx,hy]=hall,mask=63<<hx;
 if(hx<0||hy<0||hx+6>W||hy+7>H)return null;
 for(let y=hy;y<hy+7;y++)if((rows[y]&mask)!==mask)return null;
 const pp={...p,hallX:hx,hallY:hy,mobileHall:false},fallback=pack(list,ext,pp);
 function consider(out){if(!out)return;let n=0;for(let o of out){let a=old.get(o.uid);if(a&&(o.x!==a.x||o.y!==a.y))n++;}if(n<cost){best=out;cost=n;}}
 consider(fallback);
 for(let keep of [true,false])for(let mode=0;mode<6;mode++){
  let m=rows.slice(),out=[],todo=[];
  for(let y=hy;y<hy+7;y++)m[y]&=~mask;
  function put(o,x,y){let b=B[o.id],bits=((1<<b.w)-1)<<x;if(x<0||y<0||x+b.w>W||y+b.h>H)return false;for(let j=y;j<y+b.h;j++)if((m[j]&bits)!==bits)return false;for(let j=y;j<y+b.h;j++)m[j]&=~bits;out.push({...o,x,y});return true;}
  for(let o of list){let a=old.get(o.uid);if(!keep||!a||!put(o,a.x,a.y))todo.push(o);}
  todo.sort((a,b)=>{let x=B[a.id],y=B[b.id];return mode%3===0?y.area-x.area||y.h-x.h:mode%3===1?y.h-x.h||y.w-x.w:y.w-x.w||y.h-x.h});
  let ok=true;for(let o of todo){let b=B[o.id],xy=fitRows(m,b.w,b.h,mode);if(!xy||!put(o,...xy)){ok=false;break;}}
  if(ok){out.hall=[...hall];consider(out);if(cost===0)return best;}
 }
 return best;
}
function hallFixedCertificate(h,before,layout,p){
 // Keep every original intermediate composition feasible without moving the HDV.
 const hall=layout.hall,pp={...p,hallX:hall[0],hallY:hall[1],mobileHall:false};
 if(!pack(before.layout,before.ext,pp,true))return false;
 for(let e of h.rawTrace||[]){if(!pack(e.before,e.ext,pp,true))return false;let after=e.verb==='buy'?[...e.before,e.o]:e.before.filter(o=>o.uid!==e.o.uid);if(!pack(after,e.ext,pp,true))return false;}
 // Additionally check the actual guide's displayed sales/constructions, including simplified blocks.
 // Identify expansion purchases and use the exact available terrain at each step.
 let ids=before.layout.map(o=>o.id),ext=before.ext,tx=0;
 for(let op of h.ops||[]){
  if(/^(?:Acheter|Débloquer)\b.*extension/i.test(op)){ext=Math.min(h.ext,ext+1);continue;}
  let m=op.match(/^(Construire|Vendre) (.+?) \([−+]/);if(!m)continue;
  let b=B.find(b=>b.name===m[2]);if(!b)return false;
  if(m[1]==='Construire')ids.push(b.id);else{let j=ids.indexOf(b.id);if(j<0)return false;ids.splice(j,1);}tx++;
  if(!pack(ids.map((id,uid)=>({id,uid})),ext,pp,true))return false;
 }
 if(tx!==(h.transactions||[]).length||ids.slice().sort((a,b)=>a-b).join(',')!==h.layout.map(o=>o.id).sort((a,b)=>a-b).join(','))return false;
 return true;
}
function optimizeGuideHall(p,r){
 let hist=[],attempted=0,certified=0,prior={hall:[p.hallX,p.hallY],layout:[],ext:0};
 for(let h of r.history){
  let before=h.beforePlan||prior,oldPos=new Map(prior.layout.map(o=>[o.uid,o]));
  let beforeLayout=before.layout.map(o=>{let old=oldPos.get(o.uid);return old?{...o,x:old.x,y:old.y}:o});beforeLayout.hall=prior.hall;
  let bp={...before,layout:beforeLayout,hall:prior.hall};
  const move=h.hall.some((x,j)=>x!==prior.hall[j]);
  let lay=null;
  if(!move){let test=hallKeepLayout(h.layout,h.ext,p,prior.layout,prior.hall);if(test&&hallFixedCertificate(h,bp,test,p))lay=test;}
  if(!lay)lay=h.layout;
  let out={...h,beforePlan:bp,layout:lay,hall:lay.hall||h.hall};
  out.ops=h.ops;
  hist.push(out);prior=out;
 }
 let candidate={...r,history:hist},a=hallMovementStats(r,p),b=hallMovementStats(candidate,p);
 // Do not increase either HDV moves or total layout movements.
 let accepted=b.hall===a.hall&&b.moves<a.moves;
 return {result:accepted?candidate:r,attempted,certified,accepted,proposed:b};
}

function hallGeometryValid(v,p){
 if(!v||!Array.isArray(v.hall)||!Array.isArray(v.layout))return false;
 let prof;try{prof=iqTileProfile(v,p);}catch(e){return false;}const [hx,hy]=v.hall, rows=geometry(v.ext,prof).rows.slice();
 function occupy(x,y,w,h){if(![x,y,w,h].every(Number.isInteger)||x<0||y<0||x+w>W||y+h>H)return false;const bits=((1<<w)-1)<<x;for(let j=y;j<y+h;j++)if((rows[j]&bits)!==bits)return false;for(let j=y;j<y+h;j++)rows[j]&=~bits;return true;}
 if(!occupy(hx,hy,6,7))return false;
 return new Set(v.layout.map(o=>o.uid)).size===v.layout.length&&v.layout.every(o=>B[o.id]&&occupy(o.x,o.y,B[o.id].w,B[o.id].h));
}
function prepareGuideLayoutBase(p,r){
 const beta=prepareGuideBeforeLayout(p,r);
 if(Number(p.strategyMode)===1||!beta.history?.length||beta.branch?.length)return beta;
 try{
  const c=optimizeGuideHall(p,beta),x=c.result;
  if(!c.accepted||x.history.length!==beta.history.length||!validOutcome(x))return beta;
  const strip=ls=>ls.map(({x,y,...rest})=>rest).sort((a,b)=>a.uid-b.uid);
  for(let i=0;i<x.history.length;i++){
   const h=x.history[i],old=beta.history[i];
   if(h.hall.some((v,j)=>v!==old.hall[j])||JSON.stringify(strip(h.layout))!==JSON.stringify(strip(old.layout))||!hallGeometryValid(h,p)||!hallGeometryValid(h.beforePlan,p))return beta;
   if(i>0){const prev=x.history[i-1];const pos=new Map(prev.layout.map(o=>[o.uid,o]));if(h.beforePlan.layout.some(o=>{const a=pos.get(o.uid);return !a||a.x!==o.x||a.y!==o.y;}))return beta;}
   if(h.ops!==old.ops||h.stock!==old.stock||h.quantum!==old.quantum||h.transactions!==old.transactions)return beta;
  }
  return x;
 }catch(e){return beta;}
}

function directPlacementProof(h,before,layout,p){
 if(!before||!h.transactions||!h.ops||!hallGeometryValid(before,p)||!hallGeometryValid({...h,layout},p))return null;
 const old=new Map(before.layout.map(o=>[o.uid,o])),last=new Map(layout.map(o=>[o.uid,o]));
 const sold=h.transactions.filter(e=>e.verb==='sell'),bought=h.transactions.filter(e=>e.verb==='buy');
 if(sold.length!==[...old.keys()].filter(id=>!last.has(id)).length||bought.length!==[...last.keys()].filter(id=>!old.has(id)).length)return null;
 if(sold.some(e=>!old.has(e.uid)||last.has(e.uid)||old.get(e.uid).id!==e.id)||bought.some(e=>old.has(e.uid)||!last.has(e.uid)||last.get(e.uid).id!==e.id))return null;
 let sawBuy=false,sales=[],buys=[],ext=before.ext;
 for(let op of h.ops){
  if(/^(?:Acheter|Débloquer)\b.*extension/i.test(op)){if(sawBuy)return null;ext++;continue;}
  let m=op.match(/^(Construire|Vendre) (.+?) \([−+]/);if(!m)continue;
  if(m[1]==='Vendre'){if(sawBuy)return null;sales.push(m[2]);}else{sawBuy=true;buys.push(m[2]);}
 }
 if(ext!==h.ext||sales.slice().sort().join('|')!==sold.map(e=>B[e.id].name).sort().join('|')||buys.slice().sort().join('|')!==bought.map(e=>B[e.id].name).sort().join('|'))return null;
 let state=before.layout.filter(o=>last.has(o.uid)).map(o=>({...o}));
 state.push({uid:-1,id:-1,x:before.hall[0],y:before.hall[1]});
 const targets=new Map(layout.map(o=>[o.uid,o]));targets.set(-1,{x:h.hall[0],y:h.hall[1]});
 const dim=o=>o.id===-1?[6,7]:[B[o.id].w,B[o.id].h];
 const overlap=(a,b)=>{let [w,z]=dim(a),[v,y]=dim(b);return a.x<b.x+v&&b.x<a.x+w&&a.y<b.y+y&&b.y<a.y+z;};
 let sequence=[];
 while(true){
  let pending=state.filter(o=>o.x!==targets.get(o.uid).x||o.y!==targets.get(o.uid).y);
  if(!pending.length)break;
  let o=pending.find(o=>{let t=targets.get(o.uid),q={...o,x:t.x,y:t.y};return !state.some(a=>a.uid!==o.uid&&overlap(a,q));});
  if(!o)return null;
  let t=targets.get(o.uid);sequence.push({uid:o.uid,id:o.id,from:[o.x,o.y],to:[t.x,t.y]});o.x=t.x;o.y=t.y;
 }
 for(let e of bought){let t=last.get(e.uid);if(state.some(o=>overlap(o,t)))return null;state.push(t);}
 return {moves:sequence,builds:bought.map(e=>({uid:e.uid,id:e.id,x:last.get(e.uid).x,y:last.get(e.uid).y}))};
}
function directPlacementImprove(p,r){
 let hist=r.history.map(h=>({...h})),first={layout:[],hall:[p.hallX,p.hallY],ext:0};
 let moved=(a,b)=>{let map=new Map(a.layout.map(o=>[o.uid,o]));return b.layout.reduce((n,o)=>{let x=map.get(o.uid);return n+(x&&(x.x!==o.x||x.y!==o.y)?1:0);},0);};
 let improved=0;
 for(let i=0;i<hist.length;i++){
  let h=hist[i],prev=hist[i-1]||first,after=hist[i+1];
  let layout=hallKeepLayout(h.layout,h.ext,p,prev.layout,h.hall);
  if(!layout)continue;
  let cand={...h,layout},a=moved(prev,h)+(after?moved(h,after):0),b=moved(prev,cand)+(after?moved(cand,after):0);
  if(b>=a)continue;
  if(!directPlacementProof(h,prev,layout,p))continue;
  if(after&&!directPlacementProof(after,cand,after.layout,p))continue;
  hist[i]=cand;improved++;
 }
 for(let i=0;i<hist.length;i++){
  let h=hist[i],prev=hist[i-1]||first,original=h.beforePlan||prev;
  let byId=new Map(prev.layout.map(o=>[o.uid,o]));
  let bp={...original,hall:prev.hall,layout:original.layout.map(o=>{let a=byId.get(o.uid);return a?{...o,x:a.x,y:a.y}:o;})};bp.layout.hall=prev.hall;
  if(!hallGeometryValid(bp,p)||!hallGeometryValid(h,p))return r;
  let proof=directPlacementProof(h,bp,h.layout,p);
  hist[i]={...h,beforePlan:bp,directPlacement:proof};
 }
 let candidate={...r,history:hist},a=hallMovementStats(r,p),b=hallMovementStats(candidate,p);
 if(b.hall!==a.hall||b.moves>a.moves)return r;
 return candidate;
}

function prepareGuideLegacy(p,r){
 let base=prepareGuideLayoutBase(p,r);
 if(Number(p.strategyMode)===1||!base.history?.length||base.branch?.length)return base;
 try{return directPlacementImprove(p,base);}catch(e){return base;}
}

function exactAuditVisit(p,h){
 const add=(a,b,f=1)=>a.map((v,j)=>v+f*b[j]);
 const eq=(a,b)=>a?.length===b?.length&&a.every((v,j)=>Math.abs(v-b[j])<1e-7);
 const refund=d=>d.cost.map((v,j)=>j===2&&!p.refundAlloy?0:Math.floor(v*.25));
 const signature=ls=>ls.map(o=>[o.uid,o.id,o.active,o.readyAt,o.next,o.checked,JSON.stringify(o.reserve||null)].join(':')).sort().join('|');
 // Only messages whose meaning does not depend on the presence of the building.
 const note=o=>/^(Prévision militaire :|Éclats :|Libérer les cases du bâtiment|Atelier militaire libéré après recrutement :|Fin d’incursion : anticiper les canons)/.test(o);
 let trace=(h.rawTrace||[]).map(e=>({...e,before:e.before.map(o=>({...o})),stock:[...e.stock],reserved:[...e.reserved]})),ops=(h.rawOps||[]).slice(),stock=h.stock.slice(),afterHarvest=h.afterHarvest?.slice(),savings=[0,0,0],journal=[],checks=0,inspected=0;
 if(trace.length!==(h.transactions||[]).length||trace.some((e,i)=>{let x=h.transactions[i];return x.uid!==e.o.uid||x.id!==e.o.id||x.verb!==e.verb;}))return {h,savings,journal,checks,inspected:0,skipped:true};
 for(let pass=0;pass<=trace.length;pass++){
  let change=false,byIndex=new Map(trace.map(e=>[e.index,e]));
  for(let i=0;i<trace.length;i++){
   let a=trace[i],d=B[a.o.id];if(a.verb!=='buy')continue;
   let j=trace.findIndex((e,z)=>z>i&&e.verb==='sell'&&e.o.uid===a.o.uid);
   if(j<0)continue;inspected++;checks++;
   let b=trace[j];if(a.o.reserve||b.o.reserve||trace.slice(i,j+1).some(e=>e.ext!==a.ext||Math.abs(e.k-a.k)>1e-8))continue;
   if(ops.slice(a.index+1,b.index).some((o,k)=>!byIndex.has(a.index+1+k)&&!note(o)))continue;
   let original=a.before.slice(),cash=a.stock.slice(),res=a.reserved.slice(),valid=true;
   for(let z=i;z<=j;z++){
    let e=trace[z],d2=B[e.o.id];if(signature(original)!==signature(e.before)||!eq(cash,e.stock)||!eq(res,e.reserved)){valid=false;break;}
    if(e.verb==='buy'){original.push(e.o);cash=add(cash,d2.cost,-1);if(e.o.reserve)res=add(res,e.o.reserve);}
    else{let x=original.find(o=>o.uid===e.o.uid);if(!x){valid=false;break;}original=original.filter(o=>o.uid!==e.o.uid);cash=add(cash,refund(d2));if(x.reserve)res=add(res,x.reserve,-1);}
   }
   if(!valid)continue;
   let ls=a.before.slice(),c=a.stock.slice(),r=a.reserved.slice(),rewritten=new Map(),skip=new Set([a.index,b.index]);
   for(let z=i;z<=j;z++){
    if(z===i||z===j)continue;let e=trace[z],d2=B[e.o.id];rewritten.set(e.index,{...e,before:ls.slice(),stock:c.slice(),reserved:r.slice()});
    if(e.verb==='buy'){if(d2.cost.some((v,j)=>v>c[j]-r[j]+1e-8)){valid=false;break;}ls=[...ls,e.o];c=add(c,d2.cost,-1);if(e.o.reserve)r=add(r,e.o.reserve);}
    else{let o=ls.find(o=>o.uid===e.o.uid);if(!o){valid=false;break;}ls=ls.filter(o=>o.uid!==e.o.uid);c=add(c,refund(d2));if(o.reserve)r=add(r,o.reserve,-1);}
    if(stat(ls,p,e.k,true).free<0||c.some((v,j)=>v<r[j]-1e-8)||!pack(ls,e.ext,{...p,hallX:h.hall[0],hallY:h.hall[1]},true)){valid=false;break;}
   }
   let save=add(d.cost,refund(d),-1);
   if(!valid||signature(ls)!==signature(original)||!eq(r,res)||!eq(c,add(cash,save)))continue;
   if(trace.slice(j+1).some(e=>e.before.some(o=>o.uid===a.o.uid))||h.layout.some(o=>o.uid===a.o.uid))continue;
   let raw=ops.slice(),newIndex=new Map(),newOps=[];
   for(let k=0;k<raw.length;k++){if(skip.has(k))continue;newIndex.set(k,newOps.length);newOps.push(raw[k]);}
   trace=trace.filter(e=>!skip.has(e.index)).map(e=>{let x=rewritten.get(e.index)||e;if(e.index>b.index)x={...x,stock:add(x.stock,save)};return {...x,index:newIndex.get(e.index)};});
   let hi=raw.findIndex(o=>o.startsWith('Stock après récolte : '));
   if(afterHarvest&&hi>b.index){afterHarvest=add(afterHarvest,save);newOps[newIndex.get(hi)]='Stock après récolte : '+afterHarvest.map(v=>Math.round(v).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}
   ops=newOps;stock=add(stock,save);savings=add(savings,save);journal.push({t:h.t,name:d.name,tier:d.tier,type:d.type,uid:a.o.uid,save});
   change=true;break;
  }
  if(!change)break;
 }
 if(!journal.length)return {h,savings,journal,checks,inspected};
 const newH={...h,rawOps:ops,rawTrace:trace,stock,afterHarvest,transactions:trace.map(e=>({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt})),ops:arrangeGuideOps(ops,trace,p)};
 return {h:newH,savings,journal,checks,inspected};
}
function exactFixedAudit(p,original,start=0){
 const add=(a,b)=>a.map((v,j)=>v+b[j]);
 let offset=[0,0,0],history=[],journal=[],checks=0,inspected=0,skipped=0;
 for(let h of original.history){
  let incoming=offset.slice();
  let directive=(original.branch||[]).find(e=>Math.abs(e.t-h.t)<1e-7);
  if(directive?.real?.stock)offset=offset.map((v,j)=>directive.real.stock[j]!=null?0:v);
  if(h.t<start-1e-8){history.push(h);continue;}
  let raw=h;
  if(offset.some(Boolean)){
    let afterHarvest=h.afterHarvest?add(h.afterHarvest,offset):null;
    let update=o=>afterHarvest&&o.startsWith('Stock après récolte : ')?'Stock après récolte : '+afterHarvest.map(v=>Math.round(v).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o;
    raw={...h,stock:add(h.stock,offset),arrival:h.arrival?{...h.arrival,stock:add(h.arrival.stock,offset)}:h.arrival,rawTrace:(h.rawTrace||[]).map(e=>({...e,stock:add(e.stock,offset)})),afterHarvest,rawOps:(h.rawOps||[]).map(update),ops:(h.ops||[]).map(update)};
  }
  let x=exactAuditVisit(p,raw);history.push(x.h);offset=add(offset,x.savings);journal.push(...x.journal);checks+=x.checks;inspected+=x.inspected;skipped+=x.skipped?1:0;
 }
 let result={...original,history,stock:add(original.stock,offset)};
 if(!validOutcome(result))return {result:original,journal:[],checks,inspected,skipped};
 return {result,journal,checks,inspected,skipped,savings:offset};
}

function fullVisitReplay(p,original,startAt=0,allowed=null){
 p={...p,mobileHall:!original.basePol?.anchorHall&&p.mobileHall};
 if(!original.history?.length||original.lockedTransitions)return original;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),zero=()=>[0,0,0],refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25)),eligible=o=>['H','P','C'].includes(B[o.id].type)&&!o.reserve;
 let aliases=new Map(),offset=zero(),journal=[],history=[];
 const mapped=o=>{let a=aliases.get(o.uid);return a?{...o,uid:a.uid,active:a.active,readyAt:a.readyAt,next:Math.abs(o.next-a.nextNew)<1e-8?a.nextOld:o.next}:({...o});};
 const mapLayout=ls=>{let out=ls.map(mapped);out.hall=ls.hall;return out;};
 const sameStats=(ls,k)=>{let x=stat(ls,p,k,true),y=stat(ls.map(mapped),p,k,true);return ['pop','used','e','qa','cap','pc','ps','pa','bc','bs'].every(z=>x[z]===y[z]);};
 const signature=ls=>ls.map(o=>o.uid+':'+o.id).sort().join(',');
 const silent=o=>/^Optimisation :|^Prévision militaire :|^Modèle militaire :|^Libérer les cases du bâtiment|^Atelier militaire libéré|^Prévoir .* à produire après|^Atelier en chantier :|^Atelier demandé en chantier :/.test(o);
 // No new collection, completion visit or AQ production change is allowed.
 function equivalentClock(old,newer,ix,k){
  if(old.active>newer.active+1e-8||old.next>newer.next+1e-8)return false;
  if((old.active<=k+1e-8)!==(newer.active<=k+1e-8)||old.active>k+1e-8&&Math.abs(old.active-newer.active)>1e-8)return false;
  if(B[old.id].tier!==1)return Math.abs(old.active-newer.active)<1e-8&&Math.abs(old.next-newer.next)<1e-8&&old.checked===newer.checked;
  // Main collection times are fixed independently of future policy. Do not rely on future branch decisions.
  const schedule=[...mainSchedule(p),p.hours];
  for(let t of schedule){if(t<=original.history[ix].t+1e-8)continue;let x=t/p.interval;
   if((old.next<=x+1e-8)!==(newer.next<=x+1e-8))return false;
   if((old.next<=x+5/3600/p.interval+1e-8)!==(newer.next<=x+5/3600/p.interval+1e-8))return false;
   if(newer.next<=x+1e-8)return true;
  }return true;
 }
 for(let [ix,v] of original.history.entries()){if(v.t<startAt-1e-8){history.push(v);continue;}
  if(!v.rawTrace||!v.rawOps) return original;
  // Validate mapped clocks at the actual harvest checkpoints, not merely visit totals.
  for(const cp of v.harvestChecks||[]){if(!sameStats(cp.list,cp.k))return original;for(let o of cp.list){const q=mapped(o);if((q.next<=cp.k+1e-8&&q.active<=cp.k+1e-8)!==(o.next<=cp.k+1e-8&&o.active<=cp.k+1e-8))return original;}}
  let incoming=[...offset],beforePlan=v.beforePlan?{...v.beforePlan,layout:mapLayout(v.beforePlan.layout)}:null,ops=[],newTx=[],run=[],visitSavings=zero(),changed=false;
  const directive=(original.branch||[]).find(e=>Math.abs(e.t-v.t)<1e-7);
  const traceBy=new Map(v.rawTrace.map(e=>[e.index,e]));
  let afterHarvest=v.afterHarvest?add(v.afterHarvest,offset):null;
  const flush=()=>{
   if(!run.length)return;
   const initial=run[0],k=initial.k,ext=initial.ext;
   let same=run.every(e=>Math.abs(e.k-k)<1e-8&&e.ext===ext);
   // Do not cross implicit changes in money, reservations or construction clocks.
   const vectorEqual=(a,b)=>a.length===b.length&&a.every((x,j)=>Math.abs(x-b[j])<1e-7);
   const rawSig=ls=>ls.map(o=>[o.uid,o.id,o.active,o.readyAt,o.next,o.reserve||null]).sort((a,b)=>a[0]-b[0]).map(x=>JSON.stringify(x)).join('|');
   for(let j=0;same&&j<run.length-1;j++){let e=run[j],f=run[j+1],ls=e.before.slice(),cash=e.stock.slice(),res=e.reserved.slice(),d=B[e.o.id];if(e.verb==='sell'){let o=ls.find(x=>x.uid===e.o.uid);ls=ls.filter(x=>x.uid!==e.o.uid);cash=add(cash,refund(d));if(o?.reserve)res=res.map((x,z)=>x-o.reserve[z]);}else{ls.push(e.o);cash=cash.map((x,z)=>x-d.cost[z]);if(e.o.reserve)res=add(res,e.o.reserve);}if(!vectorEqual(cash,f.stock)||!vectorEqual(res,f.reserved)||rawSig(ls)!==rawSig(f.before))same=false;}
   const events=run.map(e=>({...e,o:mapped(e.o)}));
   const start=initial.before.map(mapped),funds=add(initial.stock,offset);
   const target=events.reduce((ls,e)=>e.verb==='sell'?ls.filter(o=>o.uid!==e.o.uid):[...ls,e.o],start);
   // Replaying the legal resource/population trajectory and witnessing a placement for every state.
   const replay=(skip,replacements)=>{
    const expected=target.map(o=>replacements.get(o.uid)||o);
    for(let mode of [1,0,2,3,4]){
     let list=start.slice(),cash=funds.slice(),reserved=initial.reserved.slice(),order=[],pending=events.map((_,i)=>i).filter(i=>!skip.has(i));
     if(mode)pending.sort((a,b)=>{const rank=i=>{let e=events[i],d=B[e.o.id];return e.verb==='sell'?(d.pop<=0?0:1):(d.pop>0?2:3)};if(mode===2)return (events[a].verb==='sell'?-B[events[a].o.id].area:B[events[a].o.id].area)-(events[b].verb==='sell'?-B[events[b].o.id].area:B[events[b].o.id].area)||rank(a)-rank(b)||a-b;if(mode===3)return rank(a)-rank(b)||b-a;if(mode===4)return b-a;return rank(a)-rank(b)||a-b;});
     while(pending.length){let done=false;for(let j=0;j<(mode?pending.length:1);j++){
      let i=pending[j],e=events[i],d=B[e.o.id],ls=list.slice(),c=cash.slice(),r=reserved.slice();
      if(e.verb==='sell'){let pos=ls.findIndex(o=>o.uid===e.o.uid);if(pos<0)continue;let o=ls.splice(pos,1)[0];c=add(c,refund(d));if(o.reserve)r=r.map((x,z)=>x-o.reserve[z]);}
      else{if(ls.some(o=>o.uid===e.o.uid)||d.cost.some((x,z)=>x>c[z]-r[z]+1e-8))continue;ls.push(e.o);c=c.map((x,z)=>x-d.cost[z]);if(e.o.reserve)r=add(r,e.o.reserve);}
      if(c.some((x,z)=>x<r[z]-1e-8)||stat(ls,p,k,true).free<0||!pack(ls,ext,{...p,hallX:v.hall[0],hallY:v.hall[1]},true))continue;
      list=ls;cash=c;reserved=r;order.push(i);pending.splice(j,1);done=true;break;
     }if(!done)break;}
     if(!pending.length&&signature(list)===signature(expected))return {order,list,cash};
    }return null;
   };
   let skip=new Set(),replacements=new Map(),pairs=[],certificate=null;
   if(same&&(!allowed||allowed.has(v.t))){
    const jointSkip=new Set(),jointMap=new Map(),jointPairs=[];
    for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){
     let a=events[i];if(jointSkip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy')||mode&&!start.some(o=>o.uid===a.o.uid))continue;
     for(let j=0;j<events.length;j++){
      let b=events[j];if(j===i||jointSkip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode){if(a.o.id!==b.o.id||!target.some(o=>o.uid===b.o.uid)||!equivalentClock(a.o,b.o,ix,k))continue;}else if(j<=i||a.o.uid!==b.o.uid)continue;
      jointSkip.add(i);jointSkip.add(j);if(mode)jointMap.set(b.o.uid,a.o);
      jointPairs.push({id:a.o.id,oldUid:a.o.uid,newUid:b.o.uid,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
     }
    }
    if(jointPairs.length>1){let cert=replay(jointSkip,jointMap);if(cert){skip=jointSkip;replacements=jointMap;certificate=cert;pairs=jointPairs;}}
    // Same building bought and sold without any intervening harvest or time advance.
    // Then retain an existing T1 rather than selling and buying another one of that type.
    for(let mode=0;mode<2;mode++)for(let i=0;i<events.length;i++){
     let a=events[i];if(skip.has(i)||!eligible(a.o)||a.verb!==(mode?'sell':'buy'))continue;
     if(mode&&!start.some(o=>o.uid===a.o.uid))continue;
     for(let j=0;j<events.length;j++){
      let b=events[j];if(j===i||skip.has(j)||!eligible(b.o)||b.verb!==(mode?'buy':'sell'))continue;
      if(mode){if(a.o.id!==b.o.id||!target.some(o=>o.uid===b.o.uid)||!equivalentClock(a.o,b.o,ix,k))continue;}
      else if(j<=i||a.o.uid!==b.o.uid)continue;
      let ss=new Set([...skip,i,j]),mm=new Map(replacements);if(mode)mm.set(b.o.uid,a.o);
      let cert=replay(ss,mm);if(!cert)continue;
      skip=ss;replacements=mm;certificate=cert;pairs.push({id:a.o.id,oldUid:a.o.uid,newUid:b.o.uid,mode,save:B[a.o.id].cost.map((x,z)=>x-refund(B[a.o.id])[z])});break;
     }
    }
   }
   if(certificate){
    let saved=pairs.reduce((s,x)=>add(s,x.save),zero());offset=add(offset,saved);visitSavings=add(visitSavings,saved);changed=true;
    for(const x of pairs){if(x.mode){let old=events.find(e=>e.verb==='sell'&&e.o.uid===x.oldUid).o,nu=events.find(e=>e.verb==='buy'&&e.o.uid===x.newUid).o;aliases.set(x.newUid,{uid:old.uid,active:old.active,readyAt:old.readyAt,nextOld:old.next,nextNew:nu.next});}journal.push({t:v.t,name:B[x.id].name,save:x.save,mode:x.mode?'conservation':'annulation'});}
    for(let i of certificate.order){let e=events[i];ops.push(v.rawOps[e.index]);newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});}
   }else{
    // Preserve original legal transaction ordering when no proven cancellation exists.
    ops.push(...arrangeGuideOps(run.map(e=>v.rawOps[e.index]),run.map((e,i)=>({...e,index:i})),p));for(let e of events)newTx.push({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt});
   }
   run=[];
  };
  for(let i=0;i<v.rawOps.length;i++){
   let op=v.rawOps[i],e=traceBy.get(i);
   if(e){if(run.length&&(Math.abs(run[0].k-e.k)>1e-8||run[0].ext!==e.ext))flush();run.push(e);continue;}
   if(silent(op))continue;
   flush();if(op.startsWith('Ajustement manuel du guide')&&directive){offset=offset.map((x,j)=>directive.real?.stock?.[j]!=null?0:x);}
   if(op.startsWith('Stock après récolte : ')){afterHarvest=add(v.afterHarvest,offset);op='Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).';}ops.push(op);
  }flush();
  let out={...v,arrival:{...v.arrival,stock:add(v.arrival.stock,incoming)},beforePlan,stock:add(v.stock,offset),afterHarvest,layout:mapLayout(v.layout),transactions:newTx,ops:changed?ops:v.ops.map(o=>o.startsWith('Stock après récolte : ')&&afterHarvest?'Stock après récolte : '+afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o)};
  // Final composition, production and AQ state are immutable; validate all identities.
  if(new Set(out.layout.map(o=>o.uid)).size!==out.layout.length||out.stock.some(x=>x< -1e-8)||!sameStats(v.layout,v.clock))return original;
  history.push(out);
 }
 if(!journal.length)return {...original,lockedTransitions:{journal:[],savings:zero()}};
 let stock=add(original.stock,offset),layout=history.at(-1).layout;
 let searchTrace=original.searchTrace.map(v=>{let h=history.find(x=>Math.abs(x.t-v.t)<1e-8);return h?{...v,stock:h.stock}:v;});
 return {...original,history,stock,layout,searchTrace,score:objectiveScore(original.quantum.points,stock,p,original.shardSpend?.remaining??null),econScore:endScore(stock,p),lockedTransitions:{journal,savings:offset}};
}

function finalAuditMetrics(r,p){
 const a=safeGuideMetrics(r,p),h=hallMovementStats(r,p);
 return {...a,...h};
}
function finalAuditPrefix(r,t){
 return JSON.stringify(r.history.filter(h=>h.t<t-1e-8).map(h=>({t:h.t,ops:h.ops,stock:h.stock,hall:h.hall,layout:h.layout,quantum:h.quantum})));
}
function finalAuditAccept(p,a,b,start){
 if(!validOutcome(b)||a.history.length!==b.history.length||JSON.stringify(a.quantum)!==JSON.stringify(b.quantum)||JSON.stringify(a.shardSpend)!==JSON.stringify(b.shardSpend)||a.ext!==b.ext||b.stock.some((v,j)=>v<a.stock[j]-1e-7)||finalAuditPrefix(a,start)!==finalAuditPrefix(b,start))return false;
 const ids=l=>l.map(o=>o.id).sort((a,b)=>a-b).join(',');
 for(let i=0;i<a.history.length;i++){
  const h=a.history[i],v=b.history[i];
  if(h.t!==v.t||h.ext!==v.ext||ids(h.layout)!==ids(v.layout)||JSON.stringify(h.quantum)!==JSON.stringify(v.quantum)||JSON.stringify(h.gain)!==JSON.stringify(v.gain)||v.stock.some((q,j)=>q<h.stock[j]-1e-7)||JSON.stringify(h.resources)!==JSON.stringify(v.resources)||!hallGeometryValid(v,p))return false;
 }
 let x=finalAuditMetrics(a,p),y=finalAuditMetrics(b,p);
 if(['tx','pairs','temporary','moves','hall'].some(k=>y[k]>x[k]))return false;
 return ['tx','pairs','temporary','moves','hall'].some(k=>y[k]<x[k])||b.stock.some((v,j)=>v>a.stock[j]+1e-7);
}
function conservationAccept(p,a,b,start){
 if(!validOutcome(b)||a.history.length!==b.history.length||JSON.stringify(a.quantum)!==JSON.stringify(b.quantum)||JSON.stringify(a.shardSpend)!==JSON.stringify(b.shardSpend)||a.ext!==b.ext||b.stock.some((v,j)=>v<a.stock[j]-1e-7)||finalAuditPrefix(a,start)!==finalAuditPrefix(b,start))return false;
 const ids=l=>l.map(o=>o.id).sort((a,b)=>a-b).join(',');
 for(let i=0;i<a.history.length;i++){
  const h=a.history[i],v=b.history[i];
  if(h.t!==v.t||h.ext!==v.ext||ids(h.layout)!==ids(v.layout)||JSON.stringify(h.quantum)!==JSON.stringify(v.quantum)||JSON.stringify(h.gain)!==JSON.stringify(v.gain)||v.stock.some((q,j)=>q<h.stock[j]-1e-7)||JSON.stringify(h.resources)!==JSON.stringify(v.resources)||!hallGeometryValid(v,p))return false;
 }
 let x=finalAuditMetrics(a,p),y=finalAuditMetrics(b,p);
 if(['tx','pairs','temporary','hall'].some(k=>y[k]>x[k])||y.tx+y.moves+y.hall>x.tx+x.moves+x.hall)return false;
 return ['tx','pairs','temporary','moves','hall'].some(k=>y[k]<x[k])||b.stock.some((v,j)=>v>a.stock[j]+1e-7);
}
function conservationRemaining(r,t){return r.history.filter(h=>h.t>=t-1e-8).reduce((n,h)=>n+h.transactions.filter((a,i)=>a.verb==='sell'&&h.transactions.slice(i+1).some(b=>b.verb==='buy'&&a.id===b.id)).length,0);}
function conserveExperimental(p,base,t=0){
  let result=base,journal=[],reason='',tested=0;
  try{
   const raw=sim(p,base.basePol||base.pol,true,base.branch||[]);
   function align(source,reference){
    if(source.history.length!==reference.history.length)return source;
    function positions(list,ref){const m=new Map(ref.map(o=>[o.uid,o]));if(list.length!==ref.length||list.some(o=>m.get(o.uid)?.id!==o.id))return null;const out=list.map(o=>({...o,x:m.get(o.uid).x,y:m.get(o.uid).y}));out.hall=ref.hall;return out;}
    const history=source.history.map((h,i)=>{let v=reference.history[i];if(h.t!==v.t||h.ext!==v.ext)return h;let layout=positions(h.layout,v.layout),before=positions(h.beforePlan.layout,v.beforePlan.layout);if(!layout||!before)return h;return {...h,hall:v.hall,layout,beforePlan:{...h.beforePlan,hall:v.beforePlan.hall,layout:before}};});
    if(history.some((h,i)=>!hallGeometryValid(h,p)||!hallGeometryValid(h.beforePlan,p)))return source;
    return {...source,history,layout:history.at(-1).layout};
   }
   function accept(candidate){if(!candidate.lockedTransitions?.journal?.length||!conservationAccept(p,result,candidate,t)||!waitPrefixSafe(base,candidate,t))return false;
     journal=candidate.lockedTransitions.journal;result={...candidate,lockedTransitions:base.lockedTransitions,finalAudit:base.finalAudit,fixedWaitRules:base.fixedWaitRules,waitAuditVersion:base.waitAuditVersion};return true;}
   // Retain the previous experimental improvement as a floor.
   tested++;accept(fullVisitReplay(p,raw,t));
   const aligned=align(raw,base);
   const all=raw.history.filter(h=>h.t>=t-1e-8&&h.transactions.some((a,i)=>h.transactions.slice(i+1).some(b=>b.verb!==a.verb&&(a.verb==='buy'?a.uid===b.uid:a.id===b.id)))).map(h=>h.t);
   for(const source of [aligned,raw]){
    let selected=new Set();
    function trySet(set){
     tested++;
     let candidate=fullVisitReplay(p,source,t,set);
     if(!candidate.lockedTransitions?.journal?.length)return false;
     const improved=directPlacementImprove(p,candidate);
     if(waitPrefixSafe(base,improved,t)&&conservationAccept(p,result,improved,t))candidate=improved;
     if(!accept(candidate))return false;
     selected=new Set(set);return true;
    }
    if(!all.length)continue;
    if(!trySet(new Set(all))&&!journal.length){
     function search(group){if(!group.length)return;if(trySet(new Set([...selected,...group])))return;if(group.length>1){let m=Math.ceil(group.length/2);search(group.slice(0,m));search(group.slice(m));}}
     let m=Math.ceil(all.length/2);search(all.slice(0,m));search(all.slice(m));
    }
   }
   if(all.length&&!journal.length)reason='Aucune suppression supplémentaire certifiée.';
  }catch(e){reason=e.message;}
  return {...result,conservationAudit:{version:3,start:t,journal,remaining:conservationRemaining(result,t),reason,tested}};
 }
function lockedSessionSignature(r){
  const out=[];for(let i=0;i<r.history.length;i++){let v=r.history[i];if(i===r.history.length-1||r.history[i+1].main){let first=i;while(first>0&&!r.history[first].main)first--;out.push([r.history[first].t,v.ext,v.hall,v.layout.map(o=>[o.id,o.x,o.y]).sort((a,b)=>a[2]-b[2]||a[1]-b[1]||a[0]-b[0])]);}}return JSON.stringify(out);
 }
function lockedSessionAccept(p,a,b,start){
  return validOutcome(b)&&lockedSessionSignature(a)===lockedSessionSignature(b)&&JSON.stringify(a.quantum)===JSON.stringify(b.quantum)&&JSON.stringify(a.shardSpend)===JSON.stringify(b.shardSpend)&&b.stock.every((x,j)=>x>=a.stock[j]-1e-7)&&finalAuditPrefix(a,start)===finalAuditPrefix(b,start)&&b.history.every(v=>hallGeometryValid(v,p)&&(!v.beforePlan||hallGeometryValid(v.beforePlan,p)));
 }
function lockedConservation(p,r,start){
  const c=conserveExperimental(p,r,start),a=finalAuditMetrics(r,p),b=finalAuditMetrics(c,p);
  return lockedSessionAccept(p,r,c,start)&&(b.tx<a.tx||b.moves<a.moves||b.hall<a.hall||c.stock.some((v,j)=>v>r.stock[j]+1e-7))?c:r;
 }
function groupAdjacentLocal(actions){
  let out=[],run=null;const flush=()=>{if(run){out.push(run.n===1?run.original:run.verb+" "+run.n+" × "+run.name);run=null;}};
  for(let o of actions){let m=o.match(/^(Construire|Vendre) (?:(\d+)\s*×\s*)?(.+?)\s*$/);if(!m||m[3].includes("(")){flush();out.push(o);continue;}let n=+(m[2]||1),name=m[3].trim();if(run&&run.verb===m[1]&&run.name===name)run.n+=n;else{flush();run={verb:m[1],name,n,original:o};}}
  flush();return out;
 }
function localHousingSwap(p,r,i,sale,purchase,advance){
  const a=r.history[i-1],b=r.history[i],eps=1e-7,eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
  const D=B[sale.id],E=B[advance.id],neutral=d=>d&&d.type==="H"&&d.tier===1&&!d.qa&&!d.cap&&!d.red&&!d.blue;
  if(!neutral(D)||!neutral(E)||D.w!==E.w||D.h!==E.h||D.pop<E.pop||D===E||sale.id!==purchase.id)throw Error("Échange d'habitations non équivalent");
  if(b.main||b.manual||b.gain.some(Boolean)||b.quantum.events.length||!eq(a.quantum.troops,b.quantum.troops)||a.quantum.points!==b.quantum.points||a.ext!==b.ext||!eq(a.hall,b.hall)||!eq(a.resources,b.resources)||!eq(a.shardSpend,b.shardSpend)||a.directPlacement||b.directPlacement||(r.branch||[]).some(e=>e.t>=a.t-eps))throw Error("Dépendance de session non certifiée");
  if(b.ops.some(o=>!/^(Se reconnecter à H\+|Chantiers terminés :|Construire |Vendre |Optimisation des cases libres :|Prévision militaire :)/.test(o)))throw Error("Autre action dépendante de la reconnexion");
  const old=a.beforePlan.layout.find(o=>o.uid===sale.uid),remove=a.layout.find(o=>o.uid===advance.uid),fresh=b.layout.find(o=>o.uid===purchase.uid);
  if(!old||!remove||!fresh||old.reserve||remove.reserve||fresh.reserve||a.layout.some(o=>o.uid===sale.uid)||b.layout.some(o=>o.uid===advance.uid)||remove.x!==fresh.x||remove.y!==fresh.y)throw Error("Les cases de remplacement ne coïncident pas");
  const match=v=>v.rawTrace?.length===v.transactions?.length&&v.rawTrace.every((e,j)=>e.verb===v.transactions[j].verb&&e.o.id===v.transactions[j].id);
  if(!match(a)||!match(b))throw Error("Journal de transactions non aligné");
  const sa=a.rawTrace[a.transactions.indexOf(sale)],rb=b.rawTrace[b.transactions.indexOf(advance)],nb=b.rawTrace[b.transactions.indexOf(purchase)];
  if(!sa||!rb||!nb||sa.o.uid!==sale.uid||nb.o.uid!==purchase.uid||sa.o.active>sa.k+eps||rb.o.active>sa.k+eps||a.rawOps.slice(sa.index+1).some(o=>!/^(Construire |Vendre |Optimisation des cases libres :|Prévision militaire :|Déplacer le HDV)/.test(o)))throw Error("Vente avant une récolte ou un combat");
  const rawRemove=sa.before.find(o=>o.uid===rb.o.uid&&o.id===advance.id);
  if(!rawRemove||sa.before.some(o=>o.uid===purchase.uid)||a.rawTrace.some(e=>e.index>sa.index&&[sa.o.uid,rb.o.uid].includes(e.o.uid)))throw Error("Identité ou vente intermédiaire non certifiée");
  const stockAdd=(a,d)=>a.map((v,j)=>v+d[j]),minus=(a,b)=>a.map((v,j)=>v-b[j]);
  const refund=d=>d.cost.map((v,j)=>j===2&&!p.refundAlloy?0:Math.floor(v*.25));
  const saved=minus(D.cost,refund(D)),early=minus(refund(E),refund(D));
  const mapped=o=>o.uid===purchase.uid?{...o,uid:sale.uid,active:sa.o.active,readyAt:sa.o.readyAt,next:Math.abs(o.next-nb.o.next)<eps?sa.o.next:o.next}:o;
  const mapList=ls=>{const out=ls.map(mapped);out.hall=ls.hall;return out;};
  const oldAt=pos=>({...sa.o,x:pos.x,y:pos.y});
  const replaceRaw=ls=>ls.map(o=>o.uid===rb.o.uid?{...sa.o}:o);
  const beforeB=ls=>ls.some(o=>o.uid===purchase.uid)?mapList(ls.filter(o=>o.uid!==rb.o.uid)):[...ls.filter(o=>o.uid!==rb.o.uid),{...sa.o}];
  const beforeBActual=ls=>ls.map(o=>o.uid===advance.uid?oldAt(o):o);
  const validate=(ls,cash,res,k,ext,hall)=>{
   if(new Set(ls.map(o=>o.uid)).size!==ls.length||cash.some((v,j)=>v<(res?.[j]||0)-eps)||stat(ls,p,k,true).free<0||!pack(ls,ext,{...p,hallX:hall[0],hallY:hall[1],mobileHall:false},true))throw Error("Stock, population ou placement intermédiaire non réalisable");
  };
  let aTrace=a.rawTrace.map(e=>{
   if(e.index<sa.index)return e;
   if(e.index===sa.index){let n={...e,o:rawRemove};validate(e.before.filter(o=>o.uid!==rawRemove.uid),stockAdd(e.stock,refund(E)),e.reserved,e.k,e.ext,a.hall);return n;}
   let before=replaceRaw(e.before),cash=stockAdd(e.stock,early);
   validate(before,cash,e.reserved,e.k,e.ext,a.hall);let after=e.verb==="buy"?[...before,e.o]:before.filter(o=>o.uid!==e.o.uid);validate(after,e.verb==="buy"?minus(cash,B[e.o.id].cost):stockAdd(cash,refund(B[e.o.id])),e.reserved,e.k,e.ext,a.hall);return {...e,before,stock:cash};
  });
  let bTrace=[],bRawOps=[],bIndices=new Map(),delta=early.slice();
  for(let j=0;j<b.rawOps.length;j++){if(j===rb.index||j===nb.index)continue;bIndices.set(j,bRawOps.length);bRawOps.push(b.rawOps[j]);}
  for(let e of b.rawTrace){
   const before=beforeB(e.before),cash=stockAdd(e.stock,delta);
   validate(before,cash,e.reserved,e.k,e.ext,b.hall);
   if(e.index===rb.index){delta=minus(delta,refund(E));continue;}
   if(e.index===nb.index){delta=stockAdd(delta,D.cost);continue;}
   let o=mapped(e.o),after=e.verb==="buy"?[...before,o]:before.filter(v=>v.uid!==o.uid);
   validate(after,e.verb==="buy"?minus(cash,B[o.id].cost):stockAdd(cash,refund(B[o.id])),e.reserved,e.k,e.ext,b.hall);
   bTrace.push({...e,index:bIndices.get(e.index),o,before,stock:cash});
  }
  if(!eq(delta,saved))throw Error("Bilan de stocks non réconcilié");
  for(let v of r.history.slice(i+1)){
   for(let c of v.harvestChecks||[]){for(let o of c.list.filter(o=>o.uid===purchase.uid)){let z=mapped(o);if((o.active<=c.k+eps&&o.next<=c.k+eps)!==(z.active<=c.k+eps&&z.next<=c.k+eps))throw Error("Une récolte future serait modifiée");}}
  }
  let aLayout=beforeBActual(a.layout),bLayout=mapList(b.layout);
  if(!hallGeometryValid({...a,layout:aLayout},p)||!hallGeometryValid({...b,layout:bLayout},p))throw Error("Géométrie finale non certifiée");
  const soldText="Vendre "+E.name+" (+"+refund(E).join(" / ")+")";
  let aRawOps=a.rawOps.slice();aRawOps[sa.index]=soldText;
  const opIndex=(v,x,ops)=>{let n=v.transactions.slice(0,v.transactions.indexOf(x)).filter(y=>y.verb===x.verb&&y.id===x.id).length;const prefix=(x.verb==="sell"?"Vendre ":"Construire ")+B[x.id].name+" (";return ops.findIndex(o=>o.startsWith(prefix)&&n--===0);};
  let aOps=a.ops.slice(),ai=opIndex(a,sale,aOps);
  if(ai<0)throw Error("Vente affichée introuvable");
  aOps.splice(ai,1,soldText,"Déplacer la "+D.name.toLowerCase()+" conservée sur les cases du "+E.name.toLowerCase()+" vendu, puis poursuivre la réorganisation.");
  let bOps=b.ops.slice(),bi=opIndex(b,advance,bOps),bj=opIndex(b,purchase,bOps);
  if(bi<0||bj<0)throw Error("Action affichée introuvable");
  bOps=bOps.filter((_,j)=>j!==bi&&j!==bj);
  let profile={...p,hc:p.hc+p.bonusCFlat,hs:p.hs+p.bonusSFlat};
  const shiftStockLine=(ops,d)=>ops.map(o=>{if(!o.startsWith("Stock après récolte : "))return o;let m=o.match(/^Stock après récolte : ([\d\s ]+) \/ ([\d\s ]+) \/ ([\d\s ]+)/);if(!m)throw Error("Stock affiché non reconnu");return "Stock après récolte : "+stockAdd(m.slice(1).map(x=>Number(x.replace(/\s/g,""))),d).map(v=>Math.round(v).toLocaleString("fr-FR")).join(" / ")+" (pièces / marchandises / alliages).";});
  const history=r.history.map((v,j)=>{
   if(j<i-1)return v;
   if(j===i-1)return {...v,layout:aLayout,stock:stockAdd(v.stock,early),st:stat(aLayout,profile),active:stat(aLayout,profile,v.clock,true),ops:aOps,rawOps:aRawOps,rawTrace:aTrace,transactions:v.transactions.map(x=>x===sale?{...x,id:advance.id,uid:advance.uid,readyAt:remove.readyAt}:x)};
   if(j===i)return {...v,layout:bLayout,beforePlan:{...v.beforePlan,layout:beforeBActual(v.beforePlan.layout)},arrival:{...v.arrival,stock:stockAdd(v.arrival.stock,early)},stock:stockAdd(v.stock,saved),ops:bOps,rawOps:bRawOps,rawTrace:bTrace,transactions:v.transactions.filter(x=>x!==advance&&x!==purchase)};
   return {...v,layout:mapList(v.layout),beforePlan:{...v.beforePlan,layout:mapList(v.beforePlan.layout)},arrival:{...v.arrival,stock:stockAdd(v.arrival.stock,saved)},stock:stockAdd(v.stock,saved),afterHarvest:v.afterHarvest?stockAdd(v.afterHarvest,saved):v.afterHarvest,ops:shiftStockLine(v.ops,saved),rawOps:shiftStockLine(v.rawOps,saved),rawTrace:v.rawTrace.map(e=>({...e,o:mapped(e.o),before:mapList(e.before),stock:stockAdd(e.stock,saved)})),harvestChecks:(v.harvestChecks||[]).map(c=>({...c,list:mapList(c.list)})),transactions:v.transactions.map(x=>x.uid===purchase.uid?{...x,uid:sale.uid,readyAt:sa.o.readyAt}:x)};
  });
  const stock=stockAdd(r.stock,saved);
  return {...r,history,stock,layout:history.at(-1).layout,searchTrace:(r.searchTrace||[]).map(v=>{let q=history.find(x=>Math.abs(x.t-v.t)<eps);return q?{...v,stock:q.stock}:v;}),score:objectiveScore(r.quantum.points,stock,p,r.shardSpend?.remaining??null),econScore:endScore(stock,p)};
 }

function iqIdenticalPairs(r,start){
 const seen=[];
 for(const [i,h] of r.history.entries()){
  if(h.t<start-1e-8||!Array.isArray(h.rawTrace)||!h.beforePlan?.layout||!h.layout||(r.branch||[]).some(e=>e.t>h.t+1e-7))continue;
  const before=new Set(h.beforePlan.layout.map(o=>o.uid)),after=new Set(h.layout.map(o=>o.uid));
  for(const a of h.rawTrace){
   const bld=B[a.o.id];if(a.verb!=='buy'||!bld||!['H','P','C','D'].includes(bld.type)||a.o.reserve||!after.has(a.o.uid))continue;
   for(const b of h.rawTrace){
    if(b.verb==='sell'&&b.index>a.index&&b.o.id===a.o.id&&b.o.uid!==a.o.uid&&!b.o.reserve&&before.has(b.o.uid)&&!after.has(b.o.uid))seen.push({i,buy:a.o.uid,sell:b.o.uid});
   }
  }
 }
 return seen;
}
function iqKeepIdenticalOne(p,r,target,start=0){
 const eps=1e-7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),near=(a,b)=>a===b||Math.abs(a-b)<eps;
 const h0=r.history[target.i],a=h0?.rawTrace?.find(e=>e.verb==='buy'&&e.o.uid===target.buy),b=h0?.rawTrace?.find(e=>e.verb==='sell'&&e.o.uid===target.sell);
 if(!a||!b||a.index>=b.index||a.o.id!==b.o.id||a.o.reserve||b.o.reserve||h0.t<start-eps)throw Error('Paire non valide');
 const old=b.o,fresh=a.o,D=B[old.id],nu=fresh.uid,ou=old.uid;
 if(!D||!['H','P','C','D'].includes(D.type)||old.active>a.k+eps||!h0.beforePlan.layout.some(o=>o.uid===ou)||!h0.layout.some(o=>o.uid===nu)||h0.layout.some(o=>o.uid===ou)||(r.branch||[]).some(e=>e.t>h0.t+eps))throw Error('Bâtiment non conservable');
 // Do not change any AQ, capacity, military bonus, workshop or reserved stock trajectory.
 if(D.qa||D.cap||D.red||D.blue){if(!near(a.k,b.k)||fresh.active>b.k+eps)throw Error('Effet AQ ou militaire pendant le chantier');}
 if(!Number.isFinite(fresh.next)||!Number.isFinite(old.next)||!Number.isFinite(old.readyAt)||!Number.isFinite(fresh.readyAt))throw Error('Horloge non certifiée');
 const refund=D.cost.map((x,j)=>j===2&&!p.refundAlloy?0:Math.floor(x*.25)),saving=D.cost.map((x,j)=>x-refund[j]),zero=[0,0,0],add=(x,d)=>x.map((v,j)=>v+d[j]),minus=(x,d)=>x.map((v,j)=>v-d[j]);
 const mapO=o=>o.uid===nu?{...o,uid:ou,active:old.active,readyAt:old.readyAt,next:near(o.next,fresh.next)?old.next:o.next,checked:old.checked}:o;
 const mapList=ls=>{const out=ls.some(o=>o.uid===ou)?ls.filter(o=>o.uid!==nu):ls.map(mapO);if(ls.hall)out.hall=ls.hall;return out;};
 const statP=(v)=>({...iqTileProfile(v,p),hc:p.hc+(p.bonusCFlat||0),hs:p.hs+(p.bonusSFlat||0),bonusMode:'add',_alloyRound:p.alloyRoundFrom!=null&&v.t>=p.alloyRoundFrom-eps});
 const sig=ls=>ls.map(o=>[o.uid,o.id]).sort((a,b)=>a[0]-b[0]);
 const statKeys=['pop','e','qa','cap','pc','ps','pa','bc','bs','red','blue','f','ratio','multC','multS'];
 function validate(ls,cash,res,k,ext,pp,hall){
  if(new Set(ls.map(o=>o.uid)).size!==ls.length||cash.some((x,j)=>!Number.isFinite(x)||x<(res?.[j]||0)-eps)||stat(ls,pp,k,true).free<0||!pack(ls,ext,{...pp,hallX:hall[0],hallY:hall[1]},true))throw Error('Stock, population ou emplacement non réalisable');
 }
 function checkHarvest(cp,pp){
  const l=cp.list,m=mapList(l),x=stat(l,pp,cp.k,true),y=stat(m,pp,cp.k,true);
  if(statKeys.some(z=>!near(x[z],y[z]))||y.free<0)throw Error('Récolte ou bonus modifié');
  const ready=(xs,rename)=>xs.filter(o=>o.active<=cp.k+eps&&o.next<=cp.k+eps&&(B[o.id].pc||B[o.id].ps||B[o.id].pa)).map(o=>[rename&&o.uid===nu?ou:o.uid,o.id,...harvestYield(B[o.id],rename?x:y)]).sort((a,b)=>a[0]-b[0]);
  if(!eq(ready(l,true),ready(m,false)))throw Error('Horloge ou production modifiée');
  return {...cp,list:m};
 }
 const shiftLine=(o,cash)=>o.startsWith('Stock après récolte : ')?'Stock après récolte : '+cash.map(v=>Math.round(v).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o;
 const finishLine=(o)=>{if(!o.startsWith('Chantiers terminés : '))return o;const body=o.slice('Chantiers terminés : '.length).replace(/\.$/,'');let hit=false;const parts=body.split(/,\s*|;\s*/).map(s=>{const match=s.match(/^(\d+) × (.+)$/);if(match&&match[2]===D.name){hit=true;return +match[1]>1?(+match[1]-1)+' × '+D.name:'';}return s;}).filter(Boolean);if(!hit)throw Error('Fin de chantier non reconnue');return parts.length?'Chantiers terminés : '+parts.join(', ')+'.':null;};
 let history=r.history.slice(0,target.i),savings=zero,completed=false,checks=0,transactions=0;
 for(let i=target.i;i<r.history.length;i++){
  const h=r.history[i],first=i===target.i,pp=statP(h),oldBefore=h.beforePlan.layout,oldAfter=h.layout;
  if(!Array.isArray(h.rawOps)||!Array.isArray(h.rawTrace)||!Array.isArray(h.harvestChecks)||!Array.isArray(h.transactions)||h.rawTrace.length!==h.transactions.length||h.rawTrace.some((e,j)=>e.o.uid!==h.transactions[j].uid||e.o.id!==h.transactions[j].id||e.verb!==h.transactions[j].verb||!Number.isInteger(e.index)||e.index<0||e.index>=h.rawOps.length||j&&e.index<=h.rawTrace[j-1].index))throw Error('Journal de transactions non aligné');
  if(h.rawOps.some(o=>/(accélér|terminer la (construction|production))/i.test(o)&&o.includes(D.name))&&(oldBefore.some(o=>o.uid===nu)||oldAfter.some(o=>o.uid===nu)||first))throw Error('Accélération liée au bâtiment');
  if(first){
   const harvestBlock=h.rawOps.findIndex(o=>o.startsWith('Satisfaction avant récolte de ')),wait=h.rawOps.findIndex(o=>o.startsWith('Attendre 5 secondes'));
   if(harvestBlock>=0&&wait>=harvestBlock&&([a.index,b.index].some(x=>x>=harvestBlock&&x<=wait))&&!h.harvestChecks.length)throw Error('Récoltes non journalisées');
  }
  let rawOps=[],rawTrace=[],tx=[],indices=new Map(),delta=first?zero:saving;
  const afterHarvest=h.afterHarvest?add(h.afterHarvest,first?(h.rawOps.findIndex(o=>o.startsWith('Stock après récolte : '))<a.index?zero:h.rawOps.findIndex(o=>o.startsWith('Stock après récolte : '))<b.index?D.cost:saving):saving):null;
  if(first&&h.afterHarvest&&!h.rawOps.some(o=>o.startsWith('Stock après récolte : ')))throw Error('Stock après récolte non repéré');
  const finishedHere=!completed&&oldAfter.some(o=>o.uid===nu&&o.checked)&&!oldBefore.some(o=>o.uid===nu&&o.checked)&&!first;
  let finishFound=false;
  for(let j=0;j<h.rawOps.length;j++){
   if(first&&(j===a.index||j===b.index))continue;
   let line=h.rawOps[j];
   if(finishedHere&&line.startsWith('Chantiers terminés : ')&&line.includes(D.name)){line=finishLine(line);finishFound=true;}
   if(line==null)continue;
   if(afterHarvest)line=shiftLine(line,afterHarvest);
   indices.set(j,rawOps.length);rawOps.push(line);
  }
  if(finishedHere){if(D.tier===2&&!finishFound)throw Error('Visite de construction non certifiée');completed=true;}
  for(let j=0;j<h.rawTrace.length;j++){
   const e=h.rawTrace[j],before=mapList(e.before),cash=add(e.stock,delta);
   if(first&&e.index===a.index){delta=add(delta,D.cost);validate(before,add(e.stock,delta).map((x,z)=>x-D.cost[z]),e.reserved,e.k,e.ext,pp,h.hall);continue;}
   if(first&&e.index===b.index){delta=minus(delta,refund);validate(before,cash,e.reserved,e.k,e.ext,pp,h.hall);continue;}
   const o=mapO(e.o),n={...e,index:indices.get(e.index),o,before,stock:cash};
   if(n.index===undefined)throw Error('Transaction affichée non repérée');
   // The original journal is the source of all remaining transactions.
   if(first&&e.index>a.index||!first){
    validate(before,cash,e.reserved,e.k,e.ext,pp,h.hall);
    const d=B[o.id],exists=before.some(x=>x.uid===o.uid),res=e.reserved.slice();
    if((e.verb==='buy'&&exists)||(e.verb==='sell'&&!exists))throw Error('Identité de transaction modifiée');
    const after=e.verb==='buy'?[...before,o]:before.filter(x=>x.uid!==o.uid);
    const cost=d.cost.map((x,z)=>z===2&&!p.refundAlloy?0:Math.floor(x*.25));
    const reserved=o.reserve?res.map((x,z)=>x+(e.verb==='buy'?1:-1)*o.reserve[z]):res;
    validate(after,e.verb==='buy'?minus(cash,d.cost):add(cash,cost),reserved,e.k,e.ext,pp,h.hall);
    transactions++;
   }
   rawTrace.push(n);const t=h.transactions[j];tx.push(t.uid===nu?{...t,uid:ou,readyAt:old.readyAt}:t);
  }
  if(!eq(delta,saving))throw Error('Bilan des stocks non réconcilié');
  const harvestChecks=h.harvestChecks.map(cp=>{if(!cp.list.some(o=>o.uid===nu))return cp;checks++;return checkHarvest(cp,pp);});
  const layout=mapList(h.layout),beforePlan={...h.beforePlan,layout:mapList(h.beforePlan.layout)},stock=add(h.stock,saving);
  if(!hallGeometryValid({...h,layout},p)||!hallGeometryValid(beforePlan,p))throw Error('Géométrie finale modifiée');
  const active=stat(layout,pp,h.clock,true),st=stat(layout,pp);
  if(active.free<0||['qa','cap','red','blue'].some(z=>!near(active[z],h.active[z])))throw Error('AQ, capacité ou armée modifiée');
  if(!eq(sig(h.layout).map(([u,id])=>[u===nu?ou:u,id]).sort((a,b)=>a[0]-b[0]),sig(layout)))throw Error('Composition finale modifiée');
  const ops=arrangeGuideOps(rawOps,rawTrace,pp);
  // No hidden active visits are removed. A retained building may need the same move as the original final plan.
  const result={...h,rawOps,rawTrace,transactions:tx,ops,harvestChecks,layout,beforePlan,stock,arrival:first?h.arrival:{...h.arrival,stock:add(h.arrival.stock,saving)},afterHarvest,active,st};
  history.push(result);
 }
 const stock=add(r.stock,saving),last=history.at(-1),candidate={...r,history,stock,layout:last.layout,st:last.st,score:objectiveScore(r.quantum.points,stock,p,r.shardSpend?.remaining??null),econScore:endScore(stock,p),searchTrace:(r.searchTrace||[]).map(v=>{const h=history.find(x=>near(x.t,v.t));return h&&v.t>=h0.t-eps?{...v,stock:h.stock}:v;})};
 if(!lockedSessionAccept(p,r,candidate,start)||!conservationAccept(p,r,candidate,start)||!candidate.history.every((v,i)=>v.t<(candidate.historyLockFrom??0)-eps||iqCityBoundary(candidate,i)))throw Error('Validation complète du guide refusée');
 if(candidate.history.reduce((n,v)=>n+v.transactions.length,0)!==r.history.reduce((n,v)=>n+v.transactions.length,0)-2)throw Error('Nombre de transactions incohérent');
 return {candidate,saving,checks,transactions,id:D.id,oldUid:ou,newUid:nu,t:h0.t};
}
function iqConserveIdentical(p,r,start=0,limit=24){
 let best=r,journal=[],tried=new Set(),attempts=0,rejected={};
 while(attempts<limit){
  const targets=iqIdenticalPairs(best,start),target=targets.find(z=>!tried.has(z.i+'|'+z.buy+'|'+z.sell));
  if(!target)break;
  tried.add(target.i+'|'+target.buy+'|'+target.sell);attempts++;
  try{const x=iqKeepIdenticalOne(p,best,target,start);best=x.candidate;const {candidate,...entry}=x;journal.push(entry);}catch(e){rejected[e.message]=(rejected[e.message]||0)+1;}
 }
 if(!journal.length)return r;
 return {...best,identicalAudit:{version:1,start,journal:[...(r.identicalAudit?.journal||[]),...journal],attempts,rejected}};
}

function iqReinvestVariant(p,policy,i,t){
const pick=(rnd,ls)=>ls[Math.min(ls.length-1,Math.floor(rnd()*ls.length))];
function variant(i,t){
 const local=i>>1,rand=rng(20261212+local*7919+(t===120?193:0)),base=iqCopyState(policy);
 if(local===0)return base;
 if(local===1)return {...base,qBias:Math.max(8,base.qBias*2),directAQ:4,limit:36,buildEnd:1};
 if(local===2)return {...base,qBias:24,directAQ:8,limit:36,fillMode:2,buildEnd:1};
 if(local===3)return {...base,milDecor:1,milReliable:40000,milRescue:true,milForecast:{start:72,reserve:1,weight:.8},lateCombat:{start:168,decor:true,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true}};
 const factor=()=>Math.exp((rand()-.5)*2.5);
 const family=local%10;
 if(family===0||family===1||family===2||family===9){
  base.qBias=clamp(base.qBias*factor()*(family===2?3:1.6),.2,32);
  base.directAQ=pick(rand,[0,1,2,4,6,8,12]);
  base.limit=pick(rand,[8,12,16,24,32,36]);base.fillMode=pick(rand,[0,1,2,3]);base.buildEnd=1;
 }
 if(family===3||family===4||family===9){
  for(const key of ['c','s','a','cost','space','look'])base[key]=clamp((base[key]||1)*factor(),.03,key==='look'?40:30);
  base.expand=pick(rand,[.8,1,2,4,8]);base.rushTier=pick(rand,[0,1,2,5]);base.limit=pick(rand,[12,24,36]);base.fillMode=pick(rand,[0,1,2,3]);
 }
 if(family===5||family===6||family===9){
  base.massAQ={...base.massAQ,start:pick(rand,[t,t+12,t+24,t+48,Math.max(0,t-24)]),reserve:pick(rand,[.65,.85,1,1.15,1.35,1.6,2]),alloy:pick(rand,[.5,1,2,3,4]),batch:pick(rand,[8,12,16,24,32]),skipNormal:rand()<.5,frequent:rand()<.75,adaptive:rand()<.5,keepLast:true,t3Only:rand()<.25,lookAhead:{strength:pick(rand,[0,.5,1,2,4,8]),horizon:pick(rand,[2,4,8,12]),buffer:pick(rand,[150000,500000,1000000,2000000,4000000])}};
 }
 if(family===7||family===8||family===9){
  base.milDecor=pick(rand,[0,1,2,3]);base.milReliable=pick(rand,[40000,75000,100000,150000]);base.milRescue=true;
  base.milForecast={start:t,reserve:pick(rand,[.75,1,1.25,1.5]),weight:pick(rand,[.5,.8,1,1.5])};
  base.lateCombat={start:pick(rand,[Math.max(t,144),Math.max(t,168),Math.max(t,192),Math.max(t,216)]),decor:rand()<.6,canon:true,forceCanon:rand()<.2,extensions:pick(rand,[0,1,2]),reserve:pick(rand,[.15,.25,.5]),liquidate:true};
  base.canonBias=pick(rand,[.15,.5,1,2,4]);base.armyPlan=pick(rand,['legacy','demand','lean','balanced','safe','stock']);
 }
 // Same continuous mutations in both arms; uniqueness without changing the model.
 base.qBias=clamp((base.qBias||1)*(1+(rand()-.5)*.035),.02,40);
 return base;
}

return variant(i,t);
}


function iqHarvestProfile(p,h){return {...iqTileProfile(h,p),hc:p.hc+(p.bonusCFlat||0),hs:p.hs+(p.bonusSFlat||0),bonusMode:'add',_alloyRound:p.alloyRoundFrom!=null&&h.t>=p.alloyRoundFrom-1e-7};}
function iqHarvestNumbers(s){return s.split('/').map(x=>Number(x.replace(/[^\d-]/g,'')));}
function iqHarvestBlock(p,h){
 const eps=1e-7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ops=h.rawOps||[],cps=h.harvestChecks||[],g=ops.findIndex(o=>o.startsWith('Satisfaction juste avant la récolte générale')),byIndex=new Map((h.rawTrace||[]).map(e=>[e.index,e]));
 if(g<0||!/^Récolter (?:maintenant toutes les autres productions|toutes les productions économiques) prêtes/.test(ops[g+1]||''))return null;
 const early=[];for(let i=0;i<g;i++){const m=ops[i].match(/^Satisfaction avant récolte de (.+?) : ([\d.,]+) %$/);if(!m)continue;const line=ops[i+1]?.trim().match(/^Récolter 1 × (.+?) \(\+([^)]+)\)$/);if(!line||line[1]!==m[1])return null;const cp=cps[early.length],after=cps[early.length+1];if(!cp||!after)return null;
  const d=B.find(b=>b.name===m[1]);if(!d)return null;const y=iqHarvestNumbers(line[2]),prof=iqHarvestProfile(p,h),st=stat(cp.list,prof,cp.k,true);if(!eq(y,harvestYield(d,st)))return null;
  const sale=byIndex.get(i+2),sold=sale?.verb==='sell'&&sale.o.id===d.id?sale:null;
  const candidates=cp.list.filter(o=>o.id===d.id&&o.active<=cp.k+eps&&o.next<=cp.k+eps&&(sold?o.uid===sold.o.uid:after.list.some(z=>z.uid===o.uid&&z.next>cp.k+eps&&Math.abs(z.next-(cp.k+10/p.interval))<eps)));
  if(candidates.length!==1)return null;early.push({i,cp,after,d,o:candidates[0],y,sold});
 }
 const general=cps[early.length];if(!general)return null;const prof=iqHarvestProfile(p,h),st=stat(general.list,prof,general.k,true);
 const ready=general.list.filter(o=>o.active<=general.k+eps&&o.next<=general.k+eps&&(B[o.id].pc||B[o.id].ps||B[o.id].pa));
 if(!ready.length||Math.abs(Number(ops[g].match(/: ([\d.,]+) %/)?.[1]?.replace(',','.'))-100*st.ratio)>.051)return null;
 const expected=new Map();for(let o of ready){let q=expected.get(o.id)||{n:0,y:[0,0,0]};q.n++;q.y=q.y.map((x,j)=>x+harvestYield(B[o.id],st)[j]);expected.set(o.id,q);}
 let end=g+2;const lines=new Map();while(end<ops.length&&ops[end].startsWith('Récolte : ')){const m=ops[end].match(/^Récolte : (\d+) × (.+?) \(\+([^)]+)\)$/);if(!m)return null;const d=B.find(b=>b.name===m[2]),q=d&&expected.get(d.id);if(!q||lines.has(d.id)||q.n!==+m[1]||!eq(q.y,iqHarvestNumbers(m[3])))return null;lines.set(d.id,end++);}
 if(lines.size!==expected.size)return null;
 for(let j=0;j<ready.length;j++){const cp=cps[early.length+1+j];if(!cp||Math.abs(cp.k-general.k)>eps||!cp.list.some(o=>o.uid===ready[j].uid&&o.active<=cp.k+eps&&o.next<=cp.k+eps))return null;
  if(j&&cp.list.some(o=>o.uid===ready[j-1].uid&&o.next<=cp.k+eps))return null;}
 return {g,end,early,general,ready,lines,expected,st,prof};
}
function iqDeferHarvestOne(p,r,ix,uid,start){
 const eps=1e-7,near=(a,b)=>a===b||Math.abs(a-b)<eps,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const h=r.history[ix],block=iqHarvestBlock(p,h);if(!block||h.t<start-eps||(r.branch||[]).some(e=>e.t>h.t+eps))throw Error('Passage non certifié');
 const target=block.early.find(x=>x.o.uid===uid&&!x.sold);if(!target||target.o.reserve||!['H','P'].includes(target.d.type))throw Error('Récolte individuelle non reportable');
 const oldDue=target.cp.k+10/p.interval,newDue=block.general.k+10/p.interval,originalDue=target.o.next;
 const o=block.general.list.find(o=>o.uid===uid);
 if(!o||!near(o.next,oldDue)||o.active>block.general.k+eps||!eq(target.y,harvestYield(target.d,block.st)))throw Error('Production ou bonus différent');
 if(h.rawTrace.some(e=>e.o.uid===uid&&e.index>target.i&&e.index<block.g))throw Error('Transaction liée');
 const allowed=new Set(block.early.flatMap(x=>[x.i,x.i+1]));for(const e of h.rawTrace)allowed.add(e.index);
 for(let j=target.i+2;j<block.g;j++)if(!allowed.has(j)&&!/^Attendre 5 secondes, le temps de terminer les constructions T1\.$/.test(h.rawOps[j]))throw Error('Action intermédiaire non certifiée');
 const shift=(o,pre=false)=>o.uid===uid&&near(o.next,oldDue)?{...o,next:pre?originalDue:newDue}:o;
 function ls(list,pre=false){const a=list.map(o=>shift(o,pre));if(list.hall)a.hall=list.hall;return a;}
 const ready=(list,k)=>list.filter(o=>o.active<=k+eps&&o.next<=k+eps&&(B[o.id].pc||B[o.id].ps||B[o.id].pa)).map(o=>o.uid).sort((a,b)=>a-b);
 const rewrite=e=>{const beforeGeneral=e.index>target.i+1&&e.index<block.g,stock=beforeGeneral?e.stock.map((x,j)=>x-target.y[j]):e.stock;
  if(stock.some((x,j)=>!Number.isFinite(x)||x<(e.reserved?.[j]||0)-eps))throw Error('Stock intermédiaire insuffisant');
  if(beforeGeneral&&e.verb==='buy'&&B[e.o.id].cost.some((x,j)=>x>stock[j]-(e.reserved?.[j]||0)+eps))throw Error('Construction dépendante de la récolte individuelle');
  return {...e,before:ls(e.before,beforeGeneral),o:shift(e.o,beforeGeneral),stock};};
 const oldCp=h.harvestChecks,early=block.early.map(x=>x.cp),n=early.length,at=early.indexOf(target.cp),count=block.ready.length;
 const generalCps=oldCp.slice(n,n+count+1).map(cp=>({...cp,list:ls(cp.list,true)}));
 const last=generalCps.at(-1),lastUid=block.ready.at(-1).uid;
 const tail={...last,list:last.list.map(o=>o.uid===lastUid?{...o,next:block.general.k+10/p.interval}:o)};
 const cps=[...early.filter((_,i)=>i!==at).map(cp=>({...cp,list:ls(cp.list,true)})),...generalCps,tail];
 for(const cp of oldCp.slice(n+count+1)){const l=ls(cp.list);if(!eq(ready(cp.list,cp.k),ready(l,cp.k)))throw Error('Production ultérieure dans la connexion modifiée');cps.push({...cp,list:l});}
 const rawOps=[],trace=[],by=new Map(h.rawTrace.map(e=>[e.index,e])),lineIndex=block.lines.get(target.d.id);
 const fmt=v=>v.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ');
 for(let j=0;j<h.rawOps.length;j++){
  if(j===target.i||j===target.i+1)continue;
  const e=by.get(j);if(e)trace.push({...rewrite(e),index:rawOps.length});
  let line=h.rawOps[j];
  if(j===lineIndex){const q=block.expected.get(target.d.id);line='Récolte : '+(q.n+1)+' × '+target.d.name+' (+'+fmt(q.y.map((x,k)=>x+target.y[k]))+')';}
  if(j===block.end&&lineIndex===undefined)rawOps.push('Récolte : 1 × '+target.d.name+' (+'+fmt(target.y)+')');
  if(j===block.end&&lineIndex===undefined&&e)trace.at(-1).index++;
  rawOps.push(line);
 }
 if(lineIndex===undefined&&block.end===h.rawOps.length)rawOps.push('Récolte : 1 × '+target.d.name+' (+'+fmt(target.y)+')');
 const history=r.history.slice(0,ix),layout=ls(h.layout);
 const tx=h.transactions.map((e,j)=>{if(e.uid!==uid)return e;return {...e,readyAt:trace[j]?.o.readyAt??e.readyAt};});
 history.push({...h,rawOps,rawTrace:trace,transactions:tx,ops:arrangeGuideOps(rawOps,trace,block.prof),harvestChecks:cps,layout});
 for(let i=ix+1;i<r.history.length;i++){
  const v=r.history[i];
  const relevant=[...v.beforePlan.layout,...v.layout,...(v.rawTrace||[]).flatMap(e=>[e.o,...e.before])].some(o=>o.uid===uid&&near(o.next,oldDue));
  if(!relevant){history.push(v);continue;}
  if(v.t/p.interval>=oldDue-eps&&v.t/p.interval<newDue-eps)throw Error('Disponibilité à la connexion suivante modifiée');
  if((v.rawOps||[]).some(o=>/(accélér|terminer la (construction|production))/i.test(o)&&o.includes(target.d.name)))throw Error('Accélération liée à la production');
  const checkpoints=(v.harvestChecks||[]).map(cp=>{const l=ls(cp.list);if(!eq(ready(cp.list,cp.k),ready(l,cp.k)))throw Error('Récolte suivante modifiée');return {...cp,list:l};});
  const tr=(v.rawTrace||[]).map(e=>({...e,o:shift(e.o),before:ls(e.before)}));
  history.push({...v,layout:ls(v.layout),beforePlan:{...v.beforePlan,layout:ls(v.beforePlan.layout)},rawTrace:tr,harvestChecks:checkpoints});
 }
 const v={...r,history,layout:history.at(-1).layout};
 if(finalAuditPrefix(r,start)!==finalAuditPrefix(v,start)||!lockedSessionAccept(p,r,v,start)||!v.history.every((a,i)=>a.t<(v.historyLockFrom??0)-eps||iqCityBoundary(v,i)))throw Error('Continuité, placement ou score modifié');
 if(!iqHarvestBlock(p,history[ix]))throw Error('Journal de récolte regroupée non vérifiable');
 iqValidateSavedResult(p,iqImportSavedResult(iqExportSavedResult(v)),{base:v.basePol||v.pol,branch:v.branch,step:h.t});
 return {candidate:v,t:h.t,uid,name:target.d.name,y:target.y,delaySeconds:(newDue-oldDue)*p.interval*3600};
}
function iqOptimizeHarvestOrder(p,r,start=0){
 let best=r,rows=[],attempts=0;
 for(let i=0;i<r.history.length;i++){
  if(r.history[i].t<start-1e-7)continue;const tried=new Set();
  for(let n=0;n<100;n++){let block;try{block=iqHarvestBlock(p,best.history[i]);}catch(e){break;}if(!block)break;
   const target=block.early.find(x=>!x.sold&&!tried.has(x.o.uid));if(!target)break;tried.add(target.o.uid);attempts++;
   try{const x=iqDeferHarvestOne(p,best,i,target.o.uid,start);best=x.candidate;const {candidate,...row}=x;rows.push({...row,accepted:true});}catch(e){rows.push({t:best.history[i].t,uid:target.o.uid,name:target.d.name,accepted:false,reason:e.message});}
  }
 }
 return {...best,harvestOrderAudit:{version:1,start,attempts,accepted:rows.filter(x=>x.accepted).length,rows}};
}

function iqPreHarvestPlacement(h,p,initial,keep,buyEvents){
 const cut=new Set(initial.filter(o=>keep.has(o.uid)).map(o=>o.uid)),start=initial.filter(o=>!cut.has(o.uid)),hall=h.beforePlan.hall,ext=h.beforePlan.ext;
 const afterIds=new Set(h.layout.map(o=>o.uid)),targets=buyEvents.map(e=>{const f=h.layout.find(o=>o.uid===e.o.uid);return f&&{...e.o,x:f.x,y:f.y};});
 if(targets.some(o=>!o)||targets.length>3)return null;
 const overlaps=(a,b)=>a.x<b.x+B[b.id].w&&a.x+B[a.id].w>b.x&&a.y<b.y+B[b.id].h&&a.y+B[a.id].h>b.y;
 if(targets.some((o,i)=>targets.slice(0,i).some(q=>overlaps(o,q))))return null;
 const rows=geometry(ext,p).rows;
 function valid(list){return hallGeometryValid({ext,hall,layout:list,...(h.beforePlan.tileOrder?{tileOrder:h.beforePlan.tileOrder,mapRevision:h.beforePlan.mapRevision}:{})},p);}
 if(!valid(start))return null;
 const blockers=start.filter(o=>targets.some(q=>overlaps(o,q)));
 if(blockers.length>2)return null;
 const freeSites=initial.filter(o=>cut.has(o.uid)).map(o=>[o.x,o.y]);let attempts=0;
 function rec(list,left,moves){
  if(++attempts>1600)return null;
  if(!left.length){if(valid([...list,...targets]))return {moves,targets,layout:[...list,...targets]};return null;}
  for(const uid of left){
   const o=list.find(o=>o.uid===uid),d=B[o.id],f=h.layout.find(q=>q.uid===uid);
   if(o.reserve||o.active>buyEvents[0].k+1e-7)continue;
   const sites=f?[[f.x,f.y]]:[...freeSites,...Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>[x,y])).flat()];
   const seen=new Set(),without=list.filter(q=>q.uid!==uid);
   for(const [x,y] of sites){
    const key=x+','+y;if(seen.has(key))continue;seen.add(key);
    if(x<0||y<0||x+d.w>W||y+d.h>H||x===o.x&&y===o.y)continue;
    const mask=((1<<d.w)-1)<<x;let fit=true;for(let j=y;j<y+d.h;j++)if((rows[j]&mask)!==mask){fit=false;break;}if(!fit)continue;
    const dest={...o,x,y};if(targets.some(q=>overlaps(dest,q))||without.some(q=>overlaps(dest,q)))continue;
    const next=list.map(q=>q.uid===uid?dest:q);if(!valid(next))continue;
    const r=rec(next,left.filter(i=>i!==uid),[...moves,{uid,id:o.id,from:[o.x,o.y],to:[x,y]}]);if(r)return r;
   }
  }return null;
 }
 return rec(start,blockers.map(o=>o.uid),[]);
}
function iqTryPreHarvestPlacement(p,r,ix,keep,placement,start=0){
 const eps=1e-7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),add=(a,b)=>a.map((v,j)=>v+b[j]),neg=a=>a.map(v=>-v),zero=()=>[0,0,0];
 const h=r.history[ix],b=iqHarvestBlock(p,h),ops=h.rawOps,raw=h.rawTrace,prof=b.prof,clock=b.general.k;
 const early=b.early,postponed=early.filter(q=>!keep.has(q.o.uid)),kept=early.filter(q=>keep.has(q.o.uid)),buys=raw.filter(e=>e.verb==='buy'&&e.index<b.g&&e.index>early[0].i);
 if(!postponed.length||!buys.length||h.t<start-eps||early.some(q=>!q.sold)||h.harvestChecks.length!==early.length+1+b.ready.length)throw Error('Journal de récolte non compatible');
 if(postponed.some(q=>q.d.type!=='H'||q.d.qa||q.d.cap||q.d.red||q.d.blue||q.o.reserve))throw Error('Vente liée à un bonus AQ ou à un autre usage');
 if(h.beforePlan.ext!==h.ext||!eq(h.beforePlan.hall,h.hall)||buys.some(e=>B[e.o.id].tier!==1||e.o.reserve||e.ext!==h.ext))throw Error('Extension ou chantier non compatible');
 if(raw.length!==h.transactions.length||raw.some((e,j)=>e.o.uid!==h.transactions[j].uid||e.verb!==h.transactions[j].verb||e.o.id!==h.transactions[j].id))throw Error('Transactions non alignées');
 const first=early[0].i,allowed=new Set(early.flatMap(x=>[x.i,x.i+1,x.sold.index]));for(const e of buys)allowed.add(e.index);
 for(let j=first;j<b.g;j++)if(!allowed.has(j)&&!/^Attendre 5 secondes, le temps de terminer les constructions T1\.$/.test(ops[j]))throw Error('Autre action avant récolte');
 if(early.some(x=>x.sold.index!==x.i+2||Math.abs(x.cp.k-early[0].cp.k)>eps)||buys.some(e=>Math.abs(e.k-early[0].cp.k)>eps)||raw.some(e=>e.index<first))throw Error('Chronologie avant récolte non certifiée');
 if(!ops[b.end]?.startsWith('Stock après récolte : ')||!h.afterHarvest)throw Error('Stock de récolte non certifié');
 const originalPos=new Map(h.beforePlan.layout.map(o=>[o.uid,o])),moved=new Map(placement.moves.map(m=>[m.uid,m.to])),targetPos=new Map(placement.targets.map(o=>[o.uid,[o.x,o.y]]));
 function pos(o,after=false){const xy=after&&(moved.get(o.uid)||targetPos.get(o.uid));const prev=originalPos.get(o.uid);return xy?{...o,x:xy[0],y:xy[1]}:prev?{...o,x:prev.x,y:prev.y}:o;}
 function laterPos(o){const xy=moved.get(o.uid)||targetPos.get(o.uid);return xy?{...o,x:xy[0],y:xy[1]}:o;}
 function cloneList(a){return a.map(o=>({...o}));}
 const signature=ls=>ls.map(o=>[o.uid,o.id,o.active,o.readyAt,o.next,o.checked,JSON.stringify(o.reserve||null)]).sort((a,b)=>a[0]-b[0]);
 const init=early[0].cp.list.map(o=>pos(o)),reserve=early[0].sold.reserved;
 if(!eq(init.map(o=>o.uid).sort((a,b)=>a-b),h.beforePlan.layout.map(o=>o.uid).sort((a,b)=>a-b)))throw Error('Colonie avant récolte non certifiée');
 if([...early.map(x=>x.sold),...buys].some(e=>!eq(e.reserved,reserve)||e.o.reserve))throw Error('Réserves non constantes');
 const refund=o=>B[o.id].cost.map((x,j)=>j===2&&!p.refundAlloy?0:Math.floor(x*.25));
 const delayedRefund=postponed.reduce((acc,x)=>add(acc,refund(x.o)),zero()),delayedProduction=postponed.reduce((acc,x)=>add(acc,x.y),zero());
 const due=o=>o.active<=clock+eps&&o.next<=clock+eps,prod=o=>!!(B[o.id].pc||B[o.id].ps||B[o.id].pa),fmt=a=>a.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ');
 const statKeys=['qa','cap','red','blue','bc','bs','f'],validGeometry=ls=>hallGeometryValid({...h.beforePlan,layout:ls},p);
 function validate(list,cash,k){if(!validGeometry(list)||stat(list,prof,k,true).free<0||cash.some((x,j)=>!Number.isFinite(x)||x<(reserve?.[j]||0)-eps))throw Error('Placement, population ou stock impossible');}
 // Verify all original arithmetic from the start of the staged harvest through the general collection.
 let initialCash=add(early[0].sold.stock,neg(early[0].y)),oldCash=initialCash.slice();
 for(const x of early){oldCash=add(oldCash,x.y);if(!eq(oldCash,x.sold.stock))throw Error('Stock de vente initial incohérent');oldCash=add(oldCash,refund(x.o));}
 for(const e of buys){if(!eq(oldCash,e.stock))throw Error('Stock de construction initial incohérent');oldCash=add(oldCash,neg(B[e.o.id].cost));}
 const oldGeneral=b.ready.reduce((acc,o)=>add(acc,harvestYield(B[o.id],b.st)),zero());
 if(!eq(add(oldCash,oldGeneral),h.afterHarvest))throw Error('Stock initial après récolte incohérent');
 let state=cloneList(init),cash=initialCash.slice(),rawOps=ops.slice(0,first),trace=[],cps=[],stage=zero();
 validate(state,cash,early[0].cp.k);
 for(const x of kept){
  const k=x.cp.k,o=state.find(o=>o.uid===x.o.uid),st=stat(state,prof,k,true);
  if(!o||o.next>k+eps||o.active>k+eps||!eq(harvestYield(x.d,st),x.y))throw Error('Rendement individuel modifié');
  cps.push({k,list:cloneList(state)});rawOps.push('Satisfaction avant récolte de '+x.d.name+' : '+(st.ratio*100).toFixed(1)+' %','Récolter 1 × '+x.d.name+' (+'+fmt(x.y)+') ');
  cash=add(cash,x.y);stage=add(stage,x.y);state=state.map(q=>q.uid===o.uid?{...q,next:k+10/p.interval}:q);
  const sold=state.find(q=>q.uid===o.uid);trace.push({...x.sold,index:rawOps.length,o:{...sold},before:cloneList(state),stock:cash.slice()});
  rawOps.push(ops[x.sold.index]);state=state.filter(q=>q.uid!==o.uid);cash=add(cash,refund(o));validate(state,cash,k);
 }
 for(const m of placement.moves){const o=state.find(o=>o.uid===m.uid);if(!o||o.x!==m.from[0]||o.y!==m.from[1])throw Error('Déplacement incohérent');state=state.map(q=>q.uid===m.uid?{...q,x:m.to[0],y:m.to[1]}:q);validate(state,cash,buys[0].k);
  rawOps.push('Déplacer 1 × '+B[m.id].name+' : case ('+(m.from[0]+1)+', '+(m.from[1]+1)+') vers ('+(m.to[0]+1)+', '+(m.to[1]+1)+').');
 }
 for(const e of buys){
  const o=placement.targets.find(o=>o.uid===e.o.uid),cost=B[o.id].cost;
  if(cost.some((x,j)=>x>cash[j]-(reserve?.[j]||0)+eps))throw Error('Construction dépendante des ventes reportées');
  trace.push({...e,index:rawOps.length,o:{...o},before:cloneList(state),stock:cash.slice()});
  rawOps.push(ops[e.index]);rawOps.push('Emplacement de '+B[o.id].name+' : case ('+(o.x+1)+', '+(o.y+1)+').');
  state.push({...o});cash=add(cash,neg(cost));validate(state,cash,e.k);
 }
 if(!eq(cash,add(oldCash,neg(add(delayedRefund,delayedProduction)))))throw Error('Stock avant récolte non identique à la projection');
 const authoritative=new Map(b.general.list.map(o=>[o.uid,o]));
 state=state.map(o=>authoritative.has(o.uid)?{...authoritative.get(o.uid),x:o.x,y:o.y}:o);
 if(!eq(state.map(o=>o.uid).sort((a,b)=>a-b),[...b.general.list.map(o=>o.uid),...postponed.map(q=>q.o.uid)].sort((a,b)=>a-b)))throw Error('Identités de la récolte modifiées');
 validate(state,cash,clock);
 const st=stat(state,prof,clock,true);if(statKeys.some(k=>Math.abs(st[k]-b.st[k])>eps))throw Error('Bonus de récolte ou militaires différents');
 const ready=state.filter(o=>due(o)&&prod(o)),expected=[...b.ready.map(o=>o.uid),...postponed.map(q=>q.o.uid)].sort((a,b)=>a-b);
 if(!eq(ready.map(o=>o.uid).sort((a,b)=>a-b),expected))throw Error('Disponibilité des productions modifiée');
 const originalYield=new Map(b.ready.map(o=>[o.uid,harvestYield(B[o.id],b.st)]));for(const x of postponed)originalYield.set(x.o.uid,x.y);
 const batches=new Map();let total=zero();
 cps.push({k:clock,list:cloneList(state)});
 for(const o of state){
  if(!due(o))continue;
  if(prod(o)){
   const y=harvestYield(B[o.id],st);if(!eq(y,originalYield.get(o.uid)))throw Error('Rendement modifié');
   cps.push({k:clock,list:cloneList(state)});let q=batches.get(o.id)||{n:0,y:zero()};q.n++;q.y=add(q.y,y);batches.set(o.id,q);total=add(total,y);
  }o.next=clock+10/p.interval;
 }
 // Check the production amount, including the deferred houses, exactly.
 if(!eq(total,add(oldGeneral,delayedProduction)))throw Error('Récolte totale différente');
 rawOps.push('Attendre 5 secondes, le temps de terminer les constructions T1.');
 rawOps.push('Satisfaction juste avant la récolte générale : '+(st.ratio*100).toFixed(1)+' % — '+(st.ratio>=2?'objectif 200 % atteint':'objectif 200 % non atteint'));
 rawOps.push('Récolter maintenant toutes les autres productions prêtes');
 for(const [id,q] of batches)rawOps.push('Récolte : '+q.n+' × '+B[id].name+' (+'+fmt(q.y)+')');
 cash=add(cash,total);const afterHarvest=cash.slice();
 if(!eq(afterHarvest,add(h.afterHarvest,neg(delayedRefund))))throw Error('Stock après récolte incohérent');
 rawOps.push('Stock après récolte : '+fmt(afterHarvest)+' (pièces / marchandises / alliages).');
 for(const x of postponed){
  const o=state.find(q=>q.uid===x.o.uid);if(!o||o.next<=clock+eps)throw Error('Bâtiment reporté non récolté');
  trace.push({...x.sold,index:rawOps.length,k:clock,o:{...o},before:cloneList(state),stock:cash.slice()});
  rawOps.push(ops[x.sold.index]);state=state.filter(q=>q.uid!==o.uid);cash=add(cash,refund(o));validate(state,cash,clock);
 }
 if(!eq(cash,h.afterHarvest))throw Error('Stock après ventes reportées différent');
 const rest=raw.filter(e=>e.index>b.end);
 if(rest.length&&!eq(signature(state),signature(rest[0].before)))throw Error('État avant la suite des opérations différent');
 // Every later transaction and the final city are retained, with the temporary coordinates
 // of the moved object reflected until its originally planned sale.
 const oldBy=new Map(rest.map(e=>[e.index,e]));
 for(let j=b.end+1;j<ops.length;j++){const e=oldBy.get(j);if(e)trace.push({...e,index:rawOps.length,o:laterPos(e.o),before:e.before.map(laterPos)});rawOps.push(ops[j]);}
 if(trace.length!==raw.length||!eq(trace.map(e=>[e.verb,e.o.id,e.o.uid]).sort(),raw.map(e=>[e.verb,e.o.id,e.o.uid]).sort()))throw Error('Transactions finales modifiées');
 const tx=trace.map(e=>({verb:e.verb,id:e.o.id,uid:e.o.uid,k:e.k,readyAt:e.o.readyAt}));
 const delta={net:neg(delayedRefund),sales:-postponed.length};
 const shift=m=>m?{...m,net:add(m.net,delta.net),sales:m.sales+delta.sales}:m;
 const audit={version:1,t:h.t,earlyBefore:early.length,earlyAfter:kept.length,postponed:postponed.map(x=>({uid:x.o.uid,id:x.o.id,name:x.d.name})),moves:placement.moves,builds:placement.targets.map(o=>({uid:o.uid,id:o.id,x:o.x,y:o.y})),saleArea:kept.reduce((n,x)=>n+x.d.area,0),deferredRefund:delayedRefund,oldRatio:b.st.ratio,newRatio:st.ratio,productionUnchanged:true};
 const nh={...h,rawOps,rawTrace:trace,transactions:tx,ops:arrangeGuideOps(rawOps,trace,prof),harvestChecks:cps,afterHarvest,harvestMeta:shift(h.harvestMeta),harvestPlacement:audit,resumeState:h.resumeState?{...h.resumeState,harvestTotals:shift(h.resumeState.harvestTotals)}:h.resumeState};
 const history=r.history.map((v,i)=>i<ix?v:i===ix?nh:v.resumeState?{...v,resumeState:{...v.resumeState,harvestTotals:shift(v.resumeState.harvestTotals)}}:v);
 const v={...r,history,harvestTotals:shift(r.harvestTotals)};
 if(!iqHarvestBlock(p,nh)||!lockedSessionAccept(p,r,v,start)||!eq(r.stock,v.stock)||!eq(r.quantum,v.quantum)||!v.history.every((a,i)=>a.t<(v.historyLockFrom??0)-eps||iqCityBoundary(v,i)))throw Error('Validation globale refusée');
 iqValidateSavedResult(p,iqImportSavedResult(iqExportSavedResult(v)),{base:v.basePol||v.pol,branch:v.branch,step:h.t});
 return {candidate:v,audit};
}
function iqOptimizePreHarvestPlacement(p,r,start=0){
 let best=r,rows=[],checks=0,eligible=0;
 for(let ix=0;ix<r.history.length;ix++){
  const h=best.history[ix];if(h.t<start-1e-7||h.harvestPlacement?.version===1||(best.branch||[]).some(e=>e.t>h.t+1e-7))continue;
  let b;try{b=iqHarvestBlock(p,h);}catch(e){continue;}
  if(!b||!b.early.length||b.early.some(x=>!x.sold)||b.early.length>12||!b.early.some(x=>x.d.type==='H'))continue;
  const early=b.early,buys=h.rawTrace.filter(e=>e.verb==='buy'&&e.index<b.g&&e.index>early[0].i);
  if(!buys.length||buys.length>3||h.beforePlan.ext!==h.ext||JSON.stringify(h.beforePlan.hall)!==JSON.stringify(h.hall))continue;
  const originalPos=new Map(h.beforePlan.layout.map(o=>[o.uid,o])),initial=early[0].cp.list.map(o=>{const prev=originalPos.get(o.uid);return prev?{...o,x:prev.x,y:prev.y}:o;});
  if(!hallGeometryValid({...h.beforePlan,layout:initial},p))continue;
  const mandatory=early.filter(x=>x.d.type!=='H'||x.d.qa||x.d.cap||x.d.red||x.d.blue||x.o.reserve).map(x=>x.o.uid);
  const optional=early.filter(x=>!mandatory.includes(x.o.uid)).map(x=>x.o.uid);if(!optional.length)continue;
  eligible++;
  let accepted=false,local=0;const failures=[];
  function* combinations(a,n,i=0,picked=[]){if(n===0){yield picked;return;}for(let j=i;j<=a.length-n;j++)yield* combinations(a,n-1,j+1,[...picked,a[j]]);}
  for(let n=0;n<optional.length&&!accepted&&local<160;n++){
   const choices=[];
   for(const x of combinations(optional,n)){if(local++>=160)break;const keep=new Set([...mandatory,...x]);checks++;
    let plan;try{plan=iqPreHarvestPlacement(h,b.prof,initial,keep,buys);}catch(e){continue;}if(plan&&plan.moves.length<early.length-keep.size+1)choices.push({keep,plan});
   }
   choices.sort((a,b)=>a.plan.moves.length-b.plan.moves.length);
   for(const x of choices){
    try{const y=iqTryPreHarvestPlacement(p,best,ix,x.keep,x.plan,start);best=y.candidate;rows.push({...y.audit,accepted:true});accepted=true;break;}catch(e){if(failures.length<4)failures.push(e.message);}
   }
  }
  if(!accepted)rows.push({t:h.t,accepted:false,reason:failures.join(' ; ')||'Aucun déplacement certifié avec moins de ventes',checks:local});
 }
 return {...best,preHarvestPlacementAudit:{version:1,start,eligible,checks,accepted:rows.filter(x=>x.accepted).length,rows}};
}

function iqExplainHarvestOps(h,p){
 const ops=h.ops||[];try{
  const b=iqHarvestBlock(p,h);if(!b)return ops;
  const sales=b.early.filter(x=>x.sold),buys=(h.rawTrace||[]).filter(e=>e.verb==='buy'&&e.index<b.g&&e.index>=(sales[0]?.i??0));
  if(!sales.length&&!buys.length)return ops;
  const add=(a,x)=>a.map((v,j)=>v+x[j]),zero=[0,0,0],restored=b.general.list.concat(sales.map(x=>x.sold.o)),base=stat(restored,b.prof,b.general.k,true),reason=[];
  const saleArea=sales.reduce((n,x)=>n+x.d.area,0);
  const names=[...new Set(buys.map(e=>B[e.o.id].name))].join(', ');
  if(sales.length&&buys.length){
   const area=restored.reduce((n,o)=>n+B[o.id].area,0),cap=geometry(h.ext,b.prof).rows.reduce((n,x)=>{let a=x>>>0;while(a){n++;a&=a-1;}return n;},0)-42;
   const fixed={...b.prof,hallX:h.beforePlan.hall[0],hallY:h.beforePlan.hall[1],mobileHall:false,_deepPack:true};
   if(area>cap||!pack(restored,h.ext,fixed,true)&&pack(b.general.list,h.ext,fixed,true))reason.push('libérer '+saleArea+' cases pour la construction de : '+names);
   const costs=buys.reduce((v,e)=>add(v,B[e.o.id].cost),zero),refund=sales.reduce((v,x)=>add(v,x.d.cost.map((q,j)=>j===2&&!p.refundAlloy?0:Math.floor(q*.25))),zero),cash=buys[0].stock.map((x,j)=>x-(buys[0].reserved?.[j]||0)-refund[j]);
   if(costs.some((x,j)=>x>cash[j]+1e-7))reason.push('financer les constructions avant la récolte générale');
  }
  if(sales.length&&b.st.f>base.f+1e-8)reason.push('augmenter le rendement lié à la satisfaction ('+Math.round(base.ratio*100)+' % → '+Math.round(b.st.ratio*100)+' %)');
  const without=b.general.list.filter(o=>!buys.some(e=>e.o.uid===o.uid)),before=stat(without,b.prof,b.general.k,true);
  const gains=b.ready.filter(o=>without.some(x=>x.uid===o.uid)).reduce((acc,o)=>add(acc,harvestYield(B[o.id],b.st).map((v,j)=>v-harvestYield(B[o.id],before)[j])),zero);
  const benefits=[];if(b.st.bc>before.bc)benefits.push('+'+(b.st.bc-before.bc)+' points de bonus pièces');if(b.st.bs>before.bs)benefits.push('+'+(b.st.bs-before.bs)+' points de bonus marchandises');
  const resources=['pièces','marchandises','alliages'],extra=gains.map((x,j)=>x>0?'+'+x.toLocaleString('fr-FR')+' '+resources[j]:null).filter(Boolean);
  const out=ops.slice();let i=out.findIndex(o=>/^Satisfaction juste avant la récolte générale/.test(o));
  if(i<0)return ops;const buyAt=out.findIndex((o,j)=>j<i&&/^Construire /.test(o));
  if(buys.length&&benefits.length){out.splice(i,0,'Objectif des constructions avant récolte : '+benefits.join(' et ')+(extra.length?' ('+extra.join(' / ')+' sur cette récolte)':'')+'.');}
  if(h.harvestPlacement?.version===1){const a=h.harvestPlacement,at=out.findIndex((o,j)=>j<i&&/^Déplacer 1 × /.test(o));const where=at>=0?at:buyAt>=0?buyAt:i;const desc=(a.moves.length?'libérer '+a.saleArea+' cases pour déplacer '+[...new Set(a.moves.map(m=>B[m.id].name))].join(', ')+' et construire '+names:'limiter les ventes nécessaires à la construction de '+names);out.splice(where,0,'Objectif des ventes avant récolte : '+desc+'. '+a.postponed.length+' vente'+(a.postponed.length>1?'s':'')+' reportée'+(a.postponed.length>1?'s':'')+' après la récolte.');}else if(reason.length){out.splice(buyAt>=0?buyAt:i,0,'Objectif des ventes avant récolte : '+reason.join(' ; ')+'.');}
  return out;
 }catch(e){return ops;}
}

async function iqReinvestSavingsCore(p,original,start=0,progress=()=>{},stop=()=>false){
 if(!original?.history?.length||original.visualPlacement||stop()||Number(p.manualVictory)===3)return original;
 const clean=iqCleanResumeProfile(p),eps=1e-7;
 let conserved=original;
 try{conserved=iqConserveIdentical(clean,original,start,24);}catch(e){}
 try{conserved=await iqConserveSessionTrades(clean,conserved,start,48,progress,stop);}catch(e){}const gains=conserved.identicalAudit?.journal?.filter(e=>e.t>=start-eps)||[];
 const triggers=[...gains.map(e=>e.t),...(conserved.sessionTradeAudit?.rows||[]).filter(e=>e.accepted&&e.t>=start-eps).map(e=>e.t)];
 if(!triggers.length||Number(p.strategyMode)===1||stop())return conserved;
 const root=conserved.basePol||conserved.pol,first=Math.min(...triggers),lastManual=Math.max(start,...(conserved.branch||[]).map(e=>e.t));
 const rows=conserved.history.filter(h=>h.main&&h.t>first+eps&&h.t>lastManual+eps&&h.t<clean.hours-12-eps&&triggers.some(t=>t<h.t-eps));
 if(!rows.length)return conserved;
 const chosen=[];for(const t of [first+48,first+96]){const h=rows.reduce((a,b)=>Math.abs(a.t-t)<=Math.abs(b.t-t)?a:b);if(!chosen.some(v=>v.t===h.t))chosen.push(h);}
 let attempts=0,shortlist=[],rejected=[];
 for(const h of chosen){
  if(stop())break;const k=conserved.history.indexOf(h);
  if(k<1||!conserved.history[k-1].resumeState||!sameDonationCity(conserved.history[k-1],h.beforePlan))continue;
  let resume;try{resume=iqResumeProfile(clean,conserved,h.t,null,true);}catch(e){continue;}
  for(const i of [0,2,4,6,14,18,24,98,258,598]){
   if(stop())break;attempts++;
   try{const pol=iqReinvestVariant(clean,root,i,h.t),x=sim(resume,pol,false,conserved.branch||[]);
    if(validOutcome(x)&&x.quantum.points>conserved.quantum.points&&x.shardSpend?.remaining>=0)shortlist.push({t:h.t,k,resume,pol,iq:x.quantum.points});
   }catch(e){if(rejected.length<5)rejected.push(e.message);}
   await progress(attempts,20,conserved.quantum.points);
  }
 }
 shortlist.sort((a,b)=>b.iq-a.iq);
 for(const z of shortlist.slice(0,5)){
  if(stop())break;
  try{
   let x=sim(z.resume,z.pol,true,conserved.branch||[]);
   if(!validOutcome(x)||x.quantum.points!==z.iq||x.quantum.points<=conserved.quantum.points||x.shardSpend.remaining<0||JSON.stringify(x.history.slice(0,z.k))!==JSON.stringify(conserved.history.slice(0,z.k))||JSON.stringify(x.branch)!==JSON.stringify(conserved.branch)||!x.history.every((h,i)=>hallGeometryValid(h,clean)&&hallGeometryValid(h.beforePlan,clean)&&(i<z.k||iqCityBoundary(x,i))))throw Error('Rejeu ou continuité non validés');
   if(finalAuditPrefix(original,start)!==finalAuditPrefix(x,start))throw Error('Le passé a changé');
   const retained=gains.filter(e=>e.t<z.t-eps);
   x={...x,cityCheckRevision:conserved.cityCheckRevision,stableRevision:conserved.stableRevision,guideRevision:conserved.guideRevision,optimizationRevision:conserved.optimizationRevision,sessionTradeAudit:conserved.sessionTradeAudit?{...conserved.sessionTradeAudit,rows:conserved.sessionTradeAudit.rows.filter(e=>e.t<z.t-eps),accepted:conserved.sessionTradeAudit.rows.filter(e=>e.accepted&&e.t<z.t-eps).length}:undefined,historyLockRevision:2,historyLockFrom:start,identicalAudit:{...conserved.identicalAudit,journal:(conserved.identicalAudit?.journal||[]).filter(e=>e.t<z.t-eps)},reinvestmentAudit:{version:1,start,anchor:z.t,baseline:original.quantum.points,afterConservation:conserved.quantum.points,final:x.quantum.points,attempts,saving:retained.reduce((a,e)=>a.map((v,j)=>v+e.saving[j]),[0,0,0])}};
   const restored=iqImportSavedResult(iqExportSavedResult(x));iqValidateSavedResult(clean,restored,{base:restored.basePol||restored.pol,branch:restored.branch,step:restored.history.find(h=>h.t>=start-eps).t});
   return x;
  }catch(e){if(rejected.length<5)rejected.push(e.message);}
 }
 // Preserve the certified conservation result even if the second search fails or is stopped.
 return {...conserved,reinvestmentAudit:{version:1,start,baseline:original.quantum.points,afterConservation:conserved.quantum.points,final:conserved.quantum.points,attempts,rejected}};
}


function iqAnticipationConfig(pol,t){const v=iqV2Window(pol,t);if(v)return {from:v.from,horizon:v.horizon,reserve:v.reserve,delayUntil:v.delayUntil};const a=pol.anticipation;return a&&t>=a.from-1e-7?a:null;}
function iqAnticipationHarvest(ls,p,t,schedule,horizon){const due=ls.map(o=>o.next),out=[0,0,0];for(const at of schedule.filter(x=>x>t+1e-7).slice(0,horizon)){const k=at/p.interval,s=stat(ls,p,k,true);for(let i=0;i<ls.length;i++){const o=ls[i],b=B[o.id];if(o.active<=k+1e-8&&due[i]<=k+1e-8&&(b.pc||b.ps||b.pa)){const gain=harvestYield(b,s);for(let j=0;j<3;j++)out[j]+=gain[j];due[i]=k+10/p.interval;}}}return out;}
function iqAnticipationCompare(x,y,start){if(x.quantum.points!==y.quantum.points)return x.quantum.points>y.quantum.points;const m=iqSpatialMoveCount(x,start)-iqSpatialMoveCount(y,start);if(m)return m<0;if(x.ext!==y.ext)return x.ext<y.ext;return x.stock.every((v,i)=>v>=y.stock[i]-1e-7)&&x.stock.some((v,i)=>v>y.stock[i]+1e-7);}
function iqAnticipationFree(h,p){return geometry(h.ext,iqTileProfile(h,p)).rows.reduce((n,r)=>n+(r>>>0).toString(2).replace(/0/g,'').length,0)-42-h.layout.reduce((n,o)=>n+B[o.id].area,0);}
async function iqAnticipationSearch(p,original,start=0,progress=()=>{},stop=()=>false){
 if(!original?.history?.length||original.visualPlacement||stop())return original;
 const clean=iqCleanResumeProfile(p),eps=1e-7,lastManual=Math.max(start,...(original.branch||[]).map(e=>e.t)),root=original.basePol||original.pol;
 const anchors=original.history.filter((h,i)=>i>0&&h.main&&h.t>=lastManual-eps&&h.t<clean.hours-12&&original.history[i-1].resumeState&&(sameDonationCity(original.history[i-1],h.beforePlan)||(original.branch||[]).some(e=>Math.abs(e.t-h.t)<eps&&e.city)));
 const selected=[];for(const h of anchors){const j=original.history.indexOf(h),next=original.history.slice(j+1).find(v=>v.main)?.t??clean.hours;const session=original.history.filter(v=>v.t>=h.t-eps&&v.t<next-eps);if(session.some(v=>v.ext>v.beforePlan.ext&&iqAnticipationFree(v,clean)>=4))selected.push(h);}
 if(anchors[0]&&!selected.includes(anchors[0]))selected.unshift(anchors[0]);const targets=selected.slice(0,4);let best=original,report={attempts:0,valid:0,baseline:original.quantum.points,baselineMoves:iqSpatialMoveCount(original,start),rows:[],accepted:false};const variants=[{name:'2 récoltes',horizon:2,reserve:0,delay:0},{name:'4 récoltes',horizon:4,reserve:0,delay:0},{name:'Réserve 60 000',horizon:4,reserve:60000,delay:0},{name:'Réserve 120 000',horizon:4,reserve:120000,delay:0},{name:'Extension reportée',horizon:4,reserve:0,delay:12},{name:'Extension reportée + réserve',horizon:4,reserve:60000,delay:12}];
 for(const a of targets){let resume;const edit=(original.branch||[]).find(e=>Math.abs(e.t-a.t)<eps&&e.city)||null;try{resume=iqResumeProfile(clean,original,a.t,edit,true);}catch(e){continue;}const hall=a.beforePlan.hall;
 for(const v of variants){if(stop())return best;const rule={from:a.t,horizon:v.horizon,reserve:v.reserve,delayUntil:a.t+v.delay},row={t:a.t,name:v.name};report.attempts++;iqSpatialCache.clear();try{const pol={...root,anticipation:rule,anchorHall:true};let x=sim({...resume,hallX:hall[0],hallY:hall[1],mobileHall:false,_spatialBudget:{remaining:48,hits:0}},pol,true,original.branch||[]);row.score=x.quantum.points;row.moves=iqSpatialMoveCount(x,start);row.ext=x.ext;
 if(!validOutcome(x)||!x.history.every(h=>hallGeometryValid(h,clean)&&hallGeometryValid(h.beforePlan,clean)))throw Error('Plan non valide');x=lockRecalcHistory(original,x,a.t);if(finalAuditPrefix(original,start)!==finalAuditPrefix(x,start)||JSON.stringify(x.branch)!==JSON.stringify(original.branch))throw Error('Historique modifié');
 x={...x,guideRevision:original.guideRevision,stableRevision:original.stableRevision,cityCheckRevision:original.cityCheckRevision,optimizationRevision:original.optimizationRevision,reinvestmentRevision:original.reinvestmentRevision,waitAuditVersion:original.waitAuditVersion,historyLockRevision:2};
 const restored=iqImportSavedResult(iqExportSavedResult(x));iqValidateSavedResult(clean,restored,{base:restored.basePol||restored.pol,branch:restored.branch,step:start});row.valid=true;report.valid++;if(iqAnticipationCompare(x,best,start)){best=x;report.accepted=true;report.anchor=a.t;report.variant=v.name;}
 }catch(e){row.error=e.message;}report.rows.push(row);await progress(report.attempts,targets.length*variants.length,best.quantum.points);
 }}
 report.final=best.quantum.points;report.finalMoves=iqSpatialMoveCount(best,start);return {...best,anticipationAudit:report};
}

function iqSpatialMoveCount(r,start){return r.history.filter(h=>h.t>=start-1e-7&&h.beforePlan&&h.hall.some((x,j)=>x!==h.beforePlan.hall[j])).length;}
async function iqSpatialImprove(p,original,start=0,progress=()=>{},stop=()=>false){
 if(!original?.history?.length||original.visualPlacement||stop())return original;
 const clean=iqCleanResumeProfile(p),eps=1e-7,lastManual=Math.max(start,...(original.branch||[]).map(e=>e.t));
 const anchors=original.history.filter((h,i)=>i>0&&h.main&&h.t>=lastManual-eps&&h.t<clean.hours-12&&original.history[i-1].resumeState&&(sameDonationCity(original.history[i-1],h.beforePlan)||(original.branch||[]).some(e=>Math.abs(e.t-h.t)<eps&&e.city)));
 if(!anchors.length)return original;
 const target=[anchors[0],anchors[Math.min(3,anchors.length-1)],anchors[Math.floor(anchors.length/2)]].filter((h,i,a)=>a.indexOf(h)===i),root=original.basePol||original.pol;
 const stats={attempts:0,feasibilityHits:0,rejected:0,baseline:original.quantum.points,baselineMoves:iqSpatialMoveCount(original,start)},total=target.length*4;
 let best=original,acceptedAnchor=null,acceptedFixed=false;
 const better=(x,y)=>x.quantum.points>y.quantum.points||x.quantum.points===y.quantum.points&&(iqSpatialMoveCount(x,start)<iqSpatialMoveCount(y,start)||iqSpatialMoveCount(x,start)===iqSpatialMoveCount(y,start)&&x.ext<y.ext);
 for(const h of target){const edit=(original.branch||[]).find(e=>Math.abs(e.t-h.t)<eps&&e.city)||null,hall=h.beforePlan.hall;let resume;try{resume=iqResumeProfile(clean,original,h.t,edit,true);}catch(e){continue;}
  for(const fixed of [true,false])for(const i of [0,6]){
   if(stop())return best;const budget={remaining:48,hits:0};stats.attempts++;iqSpatialCache.clear();
   try{const pol={...iqReinvestVariant(clean,root,i,h.t),anchorHall:fixed},branch=(original.branch||[]).map(e=>Math.abs(e.t-h.t)<eps&&e.pol&&i!==0?{...e,pol:{...iqReinvestVariant(clean,e.pol,i,h.t),anchorHall:fixed}}:e);
    let x=sim({...resume,hallX:hall[0],hallY:hall[1],mobileHall:!fixed,_spatialBudget:budget},pol,true,branch);
    if(better(x,best)&&validOutcome(x)&&x.shardSpend?.remaining>=0&&x.history.every(v=>hallGeometryValid(v,clean)&&hallGeometryValid(v.beforePlan,clean))){x=lockRecalcHistory(original,x,h.t);if(finalAuditPrefix(original,start)!==finalAuditPrefix(x,start))throw Error('Historique modifié');x={...x,guideRevision:original.guideRevision,stableRevision:original.stableRevision,cityCheckRevision:original.cityCheckRevision,optimizationRevision:original.optimizationRevision,reinvestmentRevision:original.reinvestmentRevision,waitAuditVersion:original.waitAuditVersion,historyLockRevision:2};const restored=iqImportSavedResult(iqExportSavedResult(x));iqValidateSavedResult(clean,restored,{base:restored.basePol||restored.pol,branch:restored.branch,step:start});best=x;acceptedAnchor=h.t;acceptedFixed=fixed;}
   }catch(e){stats.rejected++;}stats.feasibilityHits+=budget.hits;await progress(stats.attempts,total,best.quantum.points);
  }}
 return {...best,spatialAudit:{...stats,final:best.quantum.points,finalMoves:iqSpatialMoveCount(best,start),anchor:acceptedAnchor,accepted:best!==original,fixedHall:acceptedFixed}};
}
async function iqAnticipationTestCurrent(){if(!results.length||liveBusy||comparisonRunning||updateBusy)return;const r=results[current],t=r.history[step].t,p=iqCleanResumeProfile(lastP),status=$('iqSpatialStatus'),button=$('iqAnticipationTest');if(!confirm('Comparer les investissements et extensions à partir de cette connexion ?'))return;button.disabled=true;liveBusy=true;try{const x=await iqAnticipationSearch(p,r,t,(n,total,iq)=>{status.textContent='Anticipation : '+n+' / '+total+' — meilleur score '+fmt(iq)+' IQ';return tick();});const a=x.anticipationAudit;if(a?.accepted&&confirm('Résultat validé : '+fmt(r.quantum.points)+' → '+fmt(x.quantum.points)+' IQ. Appliquer le nouveau guide ?')){liveUndoStack.push({results,current,step,lastP});results=[...results];results[current]=x;step=x.history.findIndex(h=>Math.abs(h.t-t)<1e-7);liveKey=null;render();}status.textContent=a?'Anticipation : '+a.valid+'/'+a.attempts+' variantes validées. '+fmt(a.baseline)+' → '+fmt(a.final)+' IQ. '+(a.accepted?'Meilleur parcours trouvé : '+a.variant:'Guide initial conservé.'):'Aucun passage compatible.';}catch(e){status.textContent='Test interrompu : '+e.message;}finally{button.disabled=false;liveBusy=false;updateNav();}}
async function iqSpatialTestCurrent(){if(!results.length||liveBusy||comparisonRunning||updateBusy)return;const r=results[current],k=step,t=r.history[k].t,p=iqCleanResumeProfile(lastP),status=$('iqSpatialStatus'),button=$('iqSpatialTest');if(!confirm('Tester les variantes à partir de cette connexion ? Les passages antérieurs seront conservés.'))return;button.disabled=true;liveBusy=true;try{const x=await iqSpatialImprove(p,r,t,(n,total,iq)=>{status.textContent='Recherche spatiale : '+n+' / '+total+' · référence '+fmt(iq)+' IQ';return tick();});if(x.spatialAudit?.accepted){if(confirm('Résultat certifié : '+fmt(x.quantum.points-r.quantum.points)+' IQ, '+x.spatialAudit.baselineMoves+' → '+x.spatialAudit.finalMoves+' déplacements du HDV. Appliquer ce guide expérimental ?')){liveUndoStack.push({results,current,step,lastP});results=[...results];results[current]=x;step=x.history.findIndex(h=>Math.abs(h.t-t)<1e-7);liveKey=null;render();}}const a=x.spatialAudit;status.textContent=a?'Test terminé : '+a.attempts+' variantes, '+a.feasibilityHits+' placements de secours, '+fmt(a.baseline)+' → '+fmt(a.final)+' IQ. '+(a.accepted?'Amélioration certifiée.':'Guide initial conservé.'):'Aucun passage compatible à tester.';}catch(e){status.textContent='Test interrompu : '+e.message;}finally{button.disabled=false;liveBusy=false;updateNav();}}

async function iqReinvestSavings(p,original,start=0,progress=()=>{},stop=()=>false){
 const next=await iqReinvestSavingsCore(p,original,start,progress,stop);
 if(stop()||Number(p.manualVictory)===3||!next?.history?.length)return next;
 let ordered=next;try{ordered=iqOptimizeHarvestOrder(iqCleanResumeProfile(p),next,start);}catch(e){}try{return iqOptimizePreHarvestPlacement(iqCleanResumeProfile(p),ordered,start);}catch(e){return ordered;}
}

async function optimizeVisitSchedule(p,original,start=0,limit=84,progress=()=>{},stop=()=>false,legacyRestore=false){
  if(original.visualPlacement||!original.history?.length)return {best:original,attempts:0,accepted:0,journal:[],reason:"Guide non compatible avec cet audit"};
  let best=original,attempts=0,accepted=0,journal=[];
  const attempt=async(label,t,fn)=>{if(attempts>=limit||stop())return false;attempts++;let row={mode:label,t,accepted:false};journal.push(row);
   try{let x=fn();if(x===best)throw Error("Aucun changement certifié");if(!lockedSessionAccept(p,best,x,start)||Number(p.strategyMode)===1&&(best.history.length!==x.history.length||best.history.some((v,i)=>{const y=x.history[i];return v.t!==y.t||JSON.stringify([v.quantum,v.gain,v.resources,v.shardSpend])!==JSON.stringify([y.quantum,y.gain,y.resources,y.shardSpend]);})))throw Error("Plan final, combats, dons ou récoltes modifiés");if(x.history.reduce((n,v)=>n+v.transactions.length,0)>best.history.reduce((n,v)=>n+v.transactions.length,0))throw Error("Transactions supplémentaires");best=x;row.accepted=true;accepted++;}
   catch(e){row.reason=e.message;}await progress(attempts,limit,best.quantum.points);return row.accepted;
  };
  if(!best.localAudit){await attempt("Conservation dans la connexion",start,()=>lockedConservation(p,best,start));}
  for(let target of waitCandidates(best,p,start).filter(x=>B[x.id].type==="C")){
   if(best.history.find(v=>Math.abs(v.t-target.sell)<1e-7)?.main)continue;
   await attempt("Achat-revente "+B[target.id].name,target.t,()=>fixedWaitOne(p,best,target));
  }
  for(let i=1;i<best.history.length-1&&attempts<limit&&!stop();i++){
   let a=best.history[i-1],v=best.history[i];if(a.t<start-1e-7||v.main||v.localHidden||!v.transactions?.length)continue;
   let changed=false;
   for(let x of a.transactions.filter(x=>x.verb==="sell"&&B[x.id].type==="H"&&B[x.id].tier===1)){
    if(changed)break;
    for(let y of v.transactions.filter(y=>y.verb==="buy"&&y.id===x.id)){
     if(changed)break;
     for(let z of v.transactions.filter(z=>z.verb==="sell"&&B[z.id].type==="H"&&B[z.id].tier===1&&B[z.id].w===B[x.id].w&&B[z.id].h===B[x.id].h&&B[z.id].pop<=B[x.id].pop&&z.id!==x.id)){
      const old=a.layout.find(o=>o.uid===z.uid),fresh=v.layout.find(o=>o.uid===y.uid);if(!old||!fresh||old.x!==fresh.x||old.y!==fresh.y)continue;
      if(await attempt("Conserver "+B[x.id].name+" en avançant la vente de "+B[z.id].name,a.t,()=>localHousingSwap(p,best,i,x,y,z))){changed=true;break;}
     }
    }
   }
   // V7 : aucune recherche de fusion des reconnexions actives. Les passages passifs restent masqués par practicalAudit.
  }
  if(!legacyRestore&&attempts<limit&&!stop()){await attempt('Conservation des bâtiments identiques après récolte',start,()=>iqConserveIdentical(p,best,start,24));}
  if(accepted){best={...best,localAudit:{version:7,start:Math.min(start,original.localAudit?.start??start),journal:[...(original.localAudit?.journal||[]),...journal.filter(x=>x.accepted)]},waitAuditVersion:3};}
  return {best,attempts,accepted,journal,reason:accepted?"Conservation des bâtiments validée":"Aucune simplification supplémentaire certifiée ; plans et score inchangés"};
 }
function practicalAudit(r,start=0){
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const sig=l=>l.map(o=>[o.uid,o.id,o.x,o.y,o.active,o.readyAt,o.next,o.reserve||null]).sort((a,b)=>a[0]-b[0]);
  const passive=[];
  for(let i=1;i<r.history.length-1;i++){
   const h=r.history[i],prev=r.history[i-1];if(h.localHidden&&h.t>=start-1e-8){passive.push(i);continue;}
   if(h.t<start-1e-8||h.main||h.manual||h.transactions?.length!==0||h.gain?.some(Boolean)||h.quantum?.events?.length!==0||!h.ops?.length||!h.ops.every(o=>/^(Se reconnecter à H\+|Chantiers terminés :)/.test(o))||!h.ops.some(o=>o.startsWith('Chantiers terminés :')))continue;
   if(!eq(h.stock,prev.stock)||!eq(h.stock,h.arrival.stock)||!eq(h.resources,prev.resources)||!eq(h.hall,prev.hall)||h.ext!==prev.ext||!eq(h.shardSpend,prev.shardSpend)||h.quantum.points!==prev.quantum.points||!eq(h.quantum.troops,prev.quantum.troops)||!eq(sig(h.layout),sig(prev.layout)))continue;
   // Only passively completed H/P tier 2 buildings, never a workshop requiring activation.
   const old=new Map(prev.layout.map(o=>[o.uid,o]));const changed=h.layout.filter(o=>o.checked&&!old.get(o.uid)?.checked);
   if(!changed.length||changed.some(o=>!['H','P'].includes(B[o.id].type)||B[o.id].tier!==2||!Number.isFinite(o.active)||o.readyAt>h.clock+1e-8))continue;
   if((r.branch||[]).some(e=>Math.abs(e.t-h.t)<1e-7))continue;
   passive.push(i);
  }
  return passive;
 }
function finalAuditPrepare(p,raw,start,base){
 let beta=base||prepareGuideLegacy(p,raw),best=beta,journal=[];
 if(Number(p.strategyMode)===1||!raw.history?.length)return beta;
 start=start??Math.max(0,...(raw.branch||[]).map(x=>x.t));
 try{
  for(const src of [raw,beta]){
   const x=exactFixedAudit(p,src,start);
   if(!x.journal.length)continue;
   const candidate=src===raw&&!raw.branch?.length?prepareGuideLegacy(p,x.result):x.result;
   if(finalAuditAccept(p,best,candidate,start)){best=candidate;journal=x.journal;}
  }
  if(raw.branch?.length){
   const x=fullVisitReplay(p,raw);
   if(x.lockedTransitions?.journal?.length&&finalAuditAccept(p,best,x,start)){best=x;journal=x.lockedTransitions.journal;}
  }
 }catch(e){return best===beta?beta:{...best,finalAudit:{start,journal}};}
 if(best===beta)return beta;
 // Keep the search and presentation totals coherent with the corrected stock.
 const stock=best.stock,history=best.history;
 return {...best,searchTrace:(best.searchTrace||[]).map(v=>{let h=history.find(x=>Math.abs(x.t-v.t)<1e-8);return h?{...v,stock:h.stock}:v;}),score:objectiveScore(best.quantum.points,stock,p,best.shardSpend?.remaining??null),econScore:endScore(stock,p),finalAudit:{start,journal}};
}
function prepareGuide(p,r){return finalAuditPrepare(p,r);}

function iqEconomicStart(r,h){const d=(r?.branch||[]).find(e=>Math.abs(e.t-h.t)<1e-7)?.real?.stock;return h.arrival.stock.map((x,j)=>d?.[j]!=null?d[j]:x);}

function iqEconomicSequence(p,h,initial){
 const eps=1e-5,issues=[],ops=h.ops,number=x=>Number(x.replace(/[\s\u202f\u00a0]/g,'')),parse=x=>x.split('/').map(number),add=(a,b,f=1)=>a.map((v,j)=>v+f*b[j]),eq=(a,b)=>a?.length===3&&b?.length===3&&a.every((x,j)=>Math.abs(x-b[j])<eps);
 let cash=initial.slice(),explicit=[0,0,0],incomes=new Map(),countGeneral=0;
 for(let i=0;i<ops.length;i++){const o=ops[i];let m=o.match(/^Récolter (?:l’hôtel de ville|1 × .+?) \(\+([\d\s/]+)\)/)||o.match(/^Terminer la production : .+? \(\d+ éclats ; \+([\d\s/]+)/);
 if(m){let y=parse(m[1]);if(y.length!==3||y.some(x=>!Number.isFinite(x)||x<0))return {supported:false,issues:[]};incomes.set(i,y);explicit=add(explicit,y);}
 else if(/^Récolter (?:maintenant toutes les autres productions|toutes les productions économiques) prêtes/.test(o))countGeneral++;
 else if(/^Récolter (?:l’hôtel de ville|1 ×)|^Terminer la production :/.test(o))return {supported:false,issues:[]};
 }
 const general=add(h.gain,explicit,-1);if(countGeneral>1||(!countGeneral&&general.some(x=>Math.abs(x)>eps))||general.some(x=>x< -eps))return {supported:false,issues:[]};
 for(let i=0;i<ops.length;i++){
  const o=ops[i];if(incomes.has(i))cash=add(cash,incomes.get(i));else if(/^Récolter (?:maintenant toutes les autres productions|toutes les productions économiques) prêtes/.test(o))cash=add(cash,general);
  let m=o.match(/^(Construire|Vendre) (.+?) \(([−+-])([\d\s/]+)\)$/);
  if(m){let b=B.find(b=>b.name===m[2]);if(!b)return {supported:false,issues:[]};let sale=m[1]==='Vendre',price=b.cost.map((x,j)=>sale?(j===2&&!p.refundAlloy?0:Math.floor(x*.25)):x);cash=add(cash,price,sale?1:-1);}
  else if(/^(Construire|Vendre) /.test(o))return {supported:false,issues:[]};
  else if(/^Produire /.test(o)){m=o.match(/;\s*[−-]([\d\s]+) pièces \/ ([\d\s]+) marchandises/);if(!m)return {supported:false,issues:[]};cash=add(cash,[number(m[1]),number(m[2]),0],-1);}
  else if(/^Dons :/.test(o)){m=o.match(/^Dons : \d+ × (.+?) — ([\d\s]+) au total/);if(!m)return {supported:false,issues:[]};let resource=m[1].toLowerCase(),amount=number(m[2]);if(/pièce/.test(resource))cash[0]-=amount;else if(/marchandise/.test(resource))cash[1]-=amount;else if(/alliage/.test(resource))cash[2]-=amount;}
  if(cash.some(x=>!Number.isFinite(x)||x< -eps))issues.push('ressources insuffisantes à l’action « '+o.slice(0,100)+' »');
  if(o.startsWith('Stock après récolte : ')){const m=o.match(/^Stock après récolte : ([\d\s/]+) \(/);if(!m)return {supported:false,issues:[]};if(!eq(cash,h.afterHarvest)||!eq(cash,parse(m[1])))issues.push('stock après récolte incohérent : '+cash.map(Math.round).join(' / '));}
 }
 if(!eq(cash,h.stock))issues.push('stock final incohérent après rejeu des opérations');
 return {supported:true,issues};
}

function iqEconomicAudit(p,r,start=0){
 const eps=1e-5,issues=[],simple=[],partial=[];const eq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===3&&b.length===3&&a.every((x,j)=>Number.isFinite(x)&&Number.isFinite(b[j])&&Math.abs(x-b[j])<eps);
 const money=x=>Number(x.replace(/[\s\u202f\u00a0]/g,''));
 const add=(a,b,f=1)=>a.map((v,j)=>v+f*b[j]);
 let checked=0;
 for(let i=0;i<r.history.length;i++){
  const h=r.history[i];if(h.t<start-1e-7)continue;const fail=m=>issues.push('H+'+Number(h.t.toFixed(3))+' : '+m);
  if(!Array.isArray(h.ops)||!Array.isArray(h.arrival?.stock)||!Array.isArray(h.gain)||!Array.isArray(h.stock)){fail('données comptables manquantes');continue;}
  const initial=iqEconomicStart(r,h),directive=(r.branch||[]).find(e=>Math.abs(e.t-h.t)<1e-7)?.real?.stock;
  if(initial.some(x=>!Number.isFinite(x)||x<0)||h.gain.some(x=>!Number.isFinite(x)||x<0)){fail('stock initial ou récolte invalide');continue;}
  if(i&&initial.some((x,j)=>directive?.[j]==null&&Math.abs(x-r.history[i-1].stock[j])>eps))fail('rupture du stock entre deux passages sans correction réelle');
  let cash=add(initial,h.gain),unsupported=false;
  for(const o of h.ops){
   let m=o.match(/^(Construire|Vendre) (.+?) \(([−+-])([\d\s/]+)\)$/);
   if(m){let b=B.find(b=>b.name===m[2]);if(!b){unsupported=true;continue;}let sale=m[1]==='Vendre',expected=b.cost.map((x,j)=>sale?(j===2&&!p.refundAlloy?0:Math.floor(x*.25)):x),shown=m[4].split('/').map(money);if(!eq(expected,shown)||sale!==(m[3]==='+'))fail('tarif incohérent : '+m[2]);cash=add(cash,expected,sale?1:-1);continue;}
   if(/^(Construire|Vendre) /.test(o)){unsupported=true;continue;}
   if(/^Produire /.test(o)){m=o.match(/;\s*[−-]([\d\s]+) pièces \/ ([\d\s]+) marchandises/);if(!m){unsupported=true;continue;}cash=add(cash,[money(m[1]),money(m[2]),0],-1);continue;}
   if(/^Dons :/.test(o)){m=o.match(/^Dons : \d+ × (.+?) — ([\d\s]+) au total/);if(!m){unsupported=true;continue;}let resource=m[1].toLowerCase(),amount=money(m[2]);if(/pièce/.test(resource))cash[0]-=amount;else if(/marchandise/.test(resource))cash[1]-=amount;else if(/alliage/.test(resource))cash[2]-=amount;continue;}
  }
  const sequence=iqEconomicSequence(p,h,initial);if(sequence.supported)for(const issue of sequence.issues)fail(issue);else if(!partial.includes(h.t))partial.push(h.t);if(unsupported){if(!partial.includes(h.t))partial.push(h.t);}else{checked++;if(!eq(cash,h.stock))fail('stock final : attendu '+cash.map(Math.round).join(' / ')+' ; obtenu '+h.stock.map(Math.round).join(' / '));}
  if(h.stock.some(x=>!Number.isFinite(x)||x< -eps))fail('stock final négatif ou invalide');
  // Independently check affordability using the saved pre-transaction balances.
  for(const e of h.rawTrace||[]){if(e.verb!=='buy'||!B[e.o?.id]||!Array.isArray(e.stock)||!Array.isArray(e.reserved))continue;const cost=B[e.o.id].cost;if(cost.some((x,j)=>x>e.stock[j]-e.reserved[j]+eps))fail('construction non finançable : '+B[e.o.id].name);}
  // General harvest without accelerations or intermediate sales: independently
  // reconstruct eligible buildings and calculate each yield, then compare totals.
  const ops=h.ops,cp=h.harvestChecks?.[0],general=ops.some(o=>/^Récolter (?:maintenant toutes les autres productions|toutes les productions économiques) prêtes/.test(o));
  if(cp&&general&&!ops.some(o=>/^Récolter 1 ×|^Terminer la production :/.test(o))){
   const list=cp.list||[],k=cp.k;let pop=0,happy=0,bc=0,bs=0;
   for(const o of list){const b=B[o.id];if(!b||!(o.active<=k+1e-8))continue;pop+=Math.max(0,b.pop);happy+=b.e;bc+=b.bc;bs+=b.bs;}
   const f=fac(pop?happy/pop:0),c=f+(bc+p.bonusC)/100,m=f+(bs+p.bonusS)/100;
   const hall=ops.some(o=>o.startsWith('Récolter l’hôtel de ville'))?[p.hc+(p.bonusCFlat||0),p.hs+(p.bonusSFlat||0),p.ha]:[0,0,0];
   let gain=hall.slice(),rows=new Map();
   for(const o of list){const b=B[o.id];if(!b||!(o.active<=k+1e-8&&o.readyAt<=k+1e-8&&o.next<=k+1e-8)||!(b.pc||b.ps||b.pa))continue;
    const y=[Math.floor(b.pc*c+1e-7),Math.floor(b.ps*m+1e-7),Math.round(b.pa*f)];gain=add(gain,y);const row=rows.get(b.name)||{n:0,g:[0,0,0]};row.n++;row.g=add(row.g,y);rows.set(b.name,row);
   }
   if(!eq(gain,h.gain))fail('récolte recalculée : '+gain.join(' / ')+' ; obtenue '+h.gain.join(' / '));
   else simple.push({t:h.t,rows:[...rows].map(([name,v])=>({name,...v})),hall,gain});
  }
 }
 return {version:1,start,checked,partial,issues,simple};
}
function iqEconomicCertify(p,r,start=0){const a=iqEconomicAudit(p,r,start);if(a.issues.length)throw Error('Contrôle économique : '+a.issues[0]+'. Le guide incohérent n’est pas appliqué.');if(a.partial.length)throw Error('Contrôle économique incomplet à H+'+a.partial[0]+'. Le guide non vérifié n’est pas appliqué.');const history=r.history.map(h=>h.t<start-1e-7||!h.afterHarvest?h:{...h,rawOps:(h.rawOps||[]).map(o=>o.startsWith('Stock après récolte : ')?'Stock après récolte : '+h.afterHarvest.map(x=>Math.round(x).toLocaleString('fr-FR')).join(' / ')+' (pièces / marchandises / alliages).':o)});return {...r,history,economicRevision:1,economicAudit:a};}
function iqEconomicPrefer(p,candidate,fallback,start=0){try{return iqEconomicCertify(p,candidate,start);}catch(e){if(!fallback||fallback===candidate)throw e;return iqEconomicCertify(p,typeof fallback==='function'?fallback():fallback,start);}}

function validOutcome(r){if(r.quantum?.donations!==undefined&&r.quantum.wasted>1e-6)return false;if(r.shardSpend&&r.shardSpend.remaining<0)return false;return r.history.every(v=>v.stock.every(x=>Number.isFinite(x)&&x>=-1e-7)&&v.active.free>=0)&&r.stock.every(x=>Number.isFinite(x)&&x>=-1e-7);}
if(typeof module!=='undefined')module.exports={iqMapLayout,iqNodeOptions,iqBestEncounter,iqChooseEncounter,iqEncounterOptions,iqScenarios,iqDamageBounds,enemyBonus,iqDifficulty,iqPreferredSide,prepareGuide,lockedTransitionReplay,optimizeRedundancy,simplifyEconomicBlock,betterOutcome,objectiveScore,validOutcome,postOptimize,growthPolicy,growthFactor,B,def,sim,mainSchedule,planHarvest,harvestYield,stat,military,tierOrder,policy,board,tiles,W,H,PRICE,pack,endScore,phaseWeights,evolutionary,nextPolicy,modeName};

const $=s=>document.getElementById(s),fmt=n=>Math.round(n).toLocaleString('fr-FR'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fnum=(n,d=1)=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:d});
const fields=[['strategyMode','Stratégie de progression',1,0,1],['donationSeed','Paramètre historique (inactif)',1,1,1000000000],['donationGoodsEnabled','Nœuds de ressources (marchandises spécifiques)',1,0,1],['startC',"Pièces quantiques au début de l'incursion",0,0,100000000],['startS',"Marchandises quantiques au début de l'incursion",0,0,100000000],['resourceLots',"Ressources quantiques au début de l'incursion",0,0,500000],['bonusC','Production de pièces quantiques',0,0,10000],['bonusS','Production de marchandises quantiques',0,0,10000],['shardBudget','Éclats que je compte dépenser',0,0,100000],['obstacleCount','Nombre d’obstacles à retirer',0,0,15],['trials','Nombre de simulations de recherche initiale',2000,24,1000000],['deepTrials','Simulations supplémentaires de planification globale',2000,0,1000000]];

const combatfields=[['bonusAQ',"Recharge d'Actions quantiques",0,0,1000000],['bonusCap','Capacité en Actions quantiques',0,0,10000000],['travelDaily','AQ de déplacement par jour (hors combats)',1000,0,1000000]];
const armyfields=[["armyLots","Unités quantiques au début de l'incursion",0,0,500000],["atkAttack","Attaque (%)",0,0,100000],["defAttack","Défense (%)",0,0,100000],["atkDefense","Attaque (%)",0,0,100000],["defDefense","Défense (%)",0,0,100000]];
const bonusIcons={atkAttack:0,defAttack:1,atkDefense:2,defDefense:3,bonusAQ:4,bonusCap:5,bonusC:6,bonusS:7,startC:8,startS:9,resourceLots:10,armyLots:11};
const bonusHints={deepTrials:'Recherche par améliorations successives de parcours complets. Augmentez le nombre pour approfondir ; Arrêter conserve les meilleurs parcours calculés. À profil identique, relancer réévalue également les guides précédents.',startC:'Bonus ajouté une seule fois aux 450 000 pièces de départ.',startS:'Bonus ajouté une seule fois aux 75 000 marchandises de départ.',resourceLots:'Total affiché en jeu (multiple de 5, réparti entre les 5 ressources).',armyLots:'Total affiché en jeu (multiple de 5, réparti entre les 5 types T1).',bonusC:'Bonus en %.',bonusS:'Bonus en %.',bonusAQ:'Bonus d’AQ par heure, hors recharge de base.',bonusCap:'Bonus de capacité en AQ, hors capacité de base.'};
const advanced=[];
let results=[],current=0,step=0,lastP={...def},convergence=[],reference=null,referenceNote="";
function inputrow(v){let [key,label,val,min,max]=v;if(key==='donationSeed')return '<input type="hidden" id="p_donationSeed" value="1">';if(key==='strategyMode')return '<label>Stratégie de progression<select id="p_strategyMode"><option value="0">Militaire</option><option value="1" selected>Dons</option></select></label>';if(key==='donationGoodsEnabled')return '<label>Nœuds de dons de ressources<select id="p_donationGoodsEnabled"><option value="1">Modéliser aussi les dons de ressources</option><option value="0">Pièces et marchandises uniquement</option></select></label>';if(key==='obstacleCount')return `<label>${label}<select id="p_obstacleCount">${OBSTACLE_TOTAL.map((cost,n)=>`<option value="${n}">${n} obstacle${n===1?'':'s'} — ${cost.toLocaleString('fr-FR')} éclats</option>`).join('')}</select><small>Coût inclus dans le budget total d’éclats.</small></label>`;let ix=bonusIcons[key],heading=ix===undefined?esc(label):`<span class="bonus-label"><span class="bonus-icon" aria-hidden="true" style="--ix:${(ix%4)*100/3}%;--iy:${Math.floor(ix/4)*50}%"></span><span>${esc(label)}</span></span>`;let step=['resourceLots','armyLots'].includes(key)?5:['startC','startS'].includes(key)?1:'any';return `<label>${heading}<input type="number" id="p_${key}" value="${val}" min="${min}" max="${max}" step="${step}">${bonusHints[key]?`<small>${esc(bonusHints[key])}</small>`:''}</label>`;}
function initialize(){
 const oldMode=$('p_strategyMode')?.value||'1';
 const groups={startFields:['startC','startS','resourceLots'],economyFields:['bonusC','bonusS'],budgetFields:['shardBudget','obstacleCount'],searchFields:['trials','deepTrials']};
 const find=k=>fields.find(v=>v[0]===k);
 $('fields').innerHTML='<select id="p_strategyMode" hidden><option value="0">Militaire</option><option value="1">Dons</option></select>'+inputrow(find('donationSeed'));
 $('p_strategyMode').value=oldMode;
 for(const [id,keys] of Object.entries(groups))$(id).innerHTML=keys.map(k=>inputrow(find(k))).join('');
 $('resourceChoiceFields').innerHTML=[1,2,3].map(n=>'<label>Ressource '+n+'<select id="p_resourceChoice'+n+'"><option value="">Automatique</option>'+RESOURCE_IDS.map((id,i)=>'<option value="'+id+'">'+['Cordes','Miel','Poudre','Briques','Cuivre'][i]+' — '+esc(B[id].name)+'</option>').join('')+'</select></label>').join('');
 $('donationOptions').innerHTML=inputrow(find('donationGoodsEnabled'));
 $('p_donationPattern').value='';$('p_donationGoodsPattern').value='';$('p_donationCurrencyCosts').value=IQ_DON_CURRENCY.join(',');$('p_donationGoodsCosts').value=IQ_DON_GOODS.join(',');

 $('combatfields').innerHTML=combatfields.filter(v=>v[0]!=='manualVictory').map(inputrow).join('');

 $('armyfields').innerHTML=`<div class="bonus-pair"><h4>Attaquants de l'incursion quantique</h4>${armyfields.slice(1,3).map(inputrow).join('')}</div><div class="bonus-pair"><h4>Défenseurs de l'incursion quantique</h4>${armyfields.slice(3,5).map(inputrow).join('')}</div>${inputrow(armyfields[0])}`;
 $('tiles').value=tiles.map(t=>t.join(',')).join(' ; ');
}
function read(){let p={...def,manualVictory:0};const chosen=[1,2,3].map(n=>$('p_resourceChoice'+n).value);if(chosen.some(Boolean)){const ids=chosen.map(Number);if(chosen.some(v=>!v)||new Set(ids).size!==3||ids.some(id=>!RESOURCE_IDS.includes(id)))throw Error('Sélectionnez trois ressources différentes, ou laissez les trois champs en automatique.');p.fixedResourceIds=ids;}p.eveningGap=12;p.intermediate=1;for(let [k,l,v,min,max] of [...fields,...advanced,...combatfields,...armyfields]){if(Number($('p_strategyMode').value)===1&&(k==='manualVictory'||armyfields.some(a=>a[0]===k))){p[k]=0;continue;}if(k==='obstacleCount'){let o=obstacleSelection($('p_'+k).value);p.obstacleCount=o.count;p.obstacleReserve=o.cost;continue;}let n=Number($('p_'+k).value);if($('p_'+k).value.trim()===''||!Number.isFinite(n)||n<min||n>max)throw Error(l+' : valeur hors limites');if(['resourceLots','armyLots','startC','startS'].includes(k)&&!Number.isInteger(n))throw Error(l+' : nombre entier requis');if(['resourceLots','armyLots'].includes(k)&&n%5!==0)throw Error(l+' : nombre total multiple de 5 requis');p[k]=['resourceLots','armyLots'].includes(k)?n/5:n}p.donationSeed=1;p.donationPattern='';p.donationGoodsPattern='';if(p.strategyMode===1){function table(id){let a=$(id).value.split(/[,;\s]+/).filter(Boolean).map(Number);if(a.length!==12||a.some(n=>!Number.isSafeInteger(n)||n<=0||n>10000000))throw Error('Barème des dons : 12 coûts positifs requis.');return a;}p.donationCurrencyCosts=[...IQ_DON_CURRENCY];p.donationGoodsCosts=table('p_donationGoodsCosts');}p.coins+=p.startC;p.supplies+=p.startS;for(let k of ['shards','maxGoods','trials','deepTrials','hallX','hallY','armyReserve','army0','army1','army2','army3','army4','army5','army6','stockR0','stockR1','stockR2','shardBudget','obstacleReserve'])p[k]=Math.floor(p[k]);if(p.shardBudget<p.obstacleReserve)throw Error('Budget d’éclats inférieur au coût des obstacles sélectionnés.');p.mobileHall=true;p.fixed=true;p.refundAlloy=true;p.tiles=$('tiles').value.split(';').filter(x=>x.trim()).map(x=>x.trim().split(',').map(Number));p.shards=Math.min(p.shards,affordableShards(p));if(p.tiles.length>MAX_EXTENSIONS)throw Error('Nombre de parcelles invalide (0 à 29).');let occ=board(0,p);for(let t of p.tiles){if(t.length!==2||t.some(n=>!Number.isInteger(n)||n<0||n>24||n%4!==0))throw Error('Chaque extension doit commencer sur une coordonnée multiple de 4, entre 0 et 24.');let [x,y]=t,touch=false;for(let j=y;j<y+4;j++)for(let i=x;i<x+4;i++){if(occ[j*W+i]!==-1)throw Error('Deux terrains se superposent.');for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let a=i+dx,b=j+dy;if(a>=0&&b>=0&&a<W&&b<H&&occ[b*W+a]!==-1)touch=true}}if(!touch)throw Error('Une extension ne touche pas les terrains déjà ouverts.');for(let j=y;j<y+4;j++)for(let i=x;i<x+4;i++)occ[j*W+i]=0}p.mode='evolve';p.liquidate=false;if(p.weightC+p.weightS+p.weightA<=0)throw Error('Au moins un poids doit être positif.');if(p.qaInitial>p.qaCap+p.bonusCap||p.qaReserve>=p.qaCap+p.bonusCap||p.qaReserve>p.qaInitial)throw Error("AQ : réserve / stock initial incompatibles avec la capacité.");if(Number(p.strategyMode)!==1)Object.assign(p,{noSaturation:true,expRatio:1,expRecruit:1});p.humanAQFrom=0;return p}
function renderCatalog(){let dons=Number($('p_strategyMode').value)===1;let titles=['Bâtiment','Famille','Palier','Taille plan x × y','Cases','Pièces coût','March. coût','Alliages coût','Travaux','Pop. ±','Euphorie','Pièces /10h','March. /10h','Alliages /10h','Bonus P','Bonus M','AQ / h','Capacité AQ','Bonus militaire rouge','Bonus militaire bleu'];if(dons)titles=titles.slice(0,-2);let fam={H:'Habitation',P:'Production',C:'Culture',R:'Ressources',M:'Militaire',D:'Décoration militaire'};$('catalog').innerHTML='<table><thead><tr>'+titles.map(t=>`<th>${t}</th>`).join('')+'</tr></thead><tbody>'+B.filter(b=>!dons||!['M','D'].includes(b.type)).map(b=>'<tr>'+[b.name,fam[b.type],'T'+b.tier,b.w+' × '+b.h,b.area,...b.cost.map(fmt),(['','5 s','1 h','10 h'][b.tier]),b.pop,b.e,fmt(b.pc),fmt(b.ps),b.pa,b.bc+' %',b.bs+' %',b.qa,b.cap,(b.red||0)+' %',(b.blue||0)+' %'].slice(0,dons?18:20).map(x=>`<td>${esc(x)}</td>`).join('')+'</tr>').join('')+'</tbody></table>';$('lots').innerHTML='<table><tr><th>Quantité</th><th>Pièces</th><th>Marchandises</th><th>Durée</th></tr>'+LOTS.map(l=>`<tr><td>${l[0]}</td><td>${fmt(l[1])}</td><td>${fmt(l[2])}</td><td>1 s</td></tr>`).join('')+'</table>';$('militarylots').innerHTML='<table><tr><th>Unité</th><th>Quantité</th><th>Pièces</th><th>Marchandises</th><th>Durée</th></tr>'+ART.flatMap(a=>a.lots.map(l=>'<tr><td>'+a.name+'</td><td>'+l[0]+'</td><td>'+fmt(l[1])+'</td><td>'+fmt(l[2])+'</td><td>1 s</td></tr>')).join('')+'</table>'}
const tick=()=>new Promise(r=>setTimeout(r,0));
function record(best,r){best.push(r);best.sort((a,b)=>b.score-a.score);if(best.length>20)best.length=20;}
const FAMILY_NAMES={"ref": "Équilibre adaptatif", "eco": "Économie d’abord", "aq": "Priorité AQ", "t3": "Rush T3", "ext": "Rush extensions", "hybrid": "Hybride économie / AQ", "alloy": "Rush alliages", "combo": "Rush extensions + T3", "coins": "Priorité pièces", "supplies": "Priorité marchandises", "lowe": "Euphorie initiale modérée", "highE": "Euphorie initiale 200 %", "late": "Conversion AQ tardive", "earlyconvert": "Conversion AQ précoce", "multi":"Rush multiplicateurs", "t2":"Transition T2 prioritaire", "noext":"Sans extension en ressources", "delayext":"Extensions différées", "lowcost":"Investissements économiques prudents", "reinvest":"Réinvestissement agressif", "convertmax":"Conversion culturelle forte", "cheaparmy":"Priorité artillerie économique", "strongarmy":"Priorité canons", "mix":"Combinaisons libres","massAQ":"Rush T3 / alliages / conversion massive AQ","globalOpt":"Planification globale approfondie"};
function newFamily(i,p,key,parent){let z=parent?evolutionary(5000+i,p,parent.pol):evolutionary(300+i,p);let j=Math.floor(i/2),r=((Math.imul(j+13,2654435761)>>>0)/4294967296),r2=((Math.imul(j+7,134775813)>>>0)/4294967296);z.harvest=i%2===1;z.anchorHall=false;let g={early:.05+.28*r,until:[24,48,72,96][j%4],ramp:[12,24,48][Math.floor(j/4)%3],late:1.6+2.4*r2,target:[.81,1.21,1.41,2][Math.floor(j/3)%4]};if(parent?.pol.growth){let old=parent.pol.growth;g={...old,until:Math.max(12,Math.min(144,old.until+(r-.5)*36)),ramp:Math.max(12,Math.min(72,old.ramp+(r2-.5)*36)),late:Math.max(1,Math.min(6,old.late*(.75+.5*r2)))}}z.growth=g;
 switch(key){case 'alloy':z.a=Math.max(3,Math.min(14,z.a*(parent?1:3.5)));z.pw[0][2]=4+4*r;z.pw[0][0]=Math.max(.5,z.pw[0][0]);break;
 case 'combo':z.a=Math.max(2.5,z.a*(parent?1:2));z.expand=Math.max(3,z.expand*(parent?1:3));z.startR=1;z.rushTier=1+2*r;z.look=26;break;
 case 'coins':z.c=Math.max(2.5,z.c*(parent?1:3));z.pw[0][0]=4+4*r;break;
 case 'supplies':z.s=Math.max(3,z.s*(parent?1:2.5));z.pw[0][1]=4+4*r;break;
 case 'lowe':g.target=[.81,1.21][j%2];z.target=g.target;break;
 case 'highE':g.target=2;z.target=2;break;
 case 'late':g.until=[96,120,144][j%3];g.early=.02+.1*r;g.ramp=12+24*r2;g.late=3+3*r;z.buildEnd=1;break;
 case 'earlyconvert':g.until=[12,24,36][j%3];g.early=.1+.4*r;g.ramp=12+24*r2;g.late=2.5+3*r;break;
 }return z;}

const familyKeys=Object.keys(FAMILY_NAMES),classicFamilyKeys=familyKeys.filter(k=>k!=='massAQ'&&k!=='globalOpt');
function familyInitial(i,p,family){let z=evolutionary(i,p);const j=Math.floor(i/2);z.harvest=i%2===1;z.anchorHall=false;const rng=(n)=>((Math.imul(j+1, 2654435761+n*134775813)>>>0)/4294967296);const cut=[24,48,72,96][j%4],ramp=[12,24,48][Math.floor(j/4)%3];
 switch(family){case 'ref':break;
 case 'eco':z.growth={early:.03+.22*rng(1),until:cut,ramp,late:1.5+2*rng(2),target:[.81,1.21,1.41,2][Math.floor(j/4)%4]};break;
 case 'aq':z.qBias=4+8*rng(1);z.growth={early:1.5+1.5*rng(2),until:cut,ramp,late:1.5+1.5*rng(3),target:[1.21,1.41,2,2][j%4]};break;
 case 't3':z.a*=2.5;z.look=26;z.cost*=.7;z.rushTier=.5+2*rng(1);z.growth={early:.08+.2*rng(2),until:cut,ramp,late:1.3+2*rng(3),target:[1.41,2][j%2]};break;
 case 'ext':z.expand*=3+3*rng(1);z.startR=1;z.expandEnd=.8+.2*rng(2);z.s*=1.8;z.growth={early:.1+.25*rng(3),until:cut,ramp,late:1.2+2*rng(4),target:[1.21,1.41,2][j%3]};break;
 case 'hybrid':z.growth={early:.45+.5*rng(1),until:cut,ramp,late:1.5+2.5*rng(2),target:[1.21,1.41,2][j%3]};break;
 }return z;
}
function familyRefine(i,p,family,poolInput){let pool=[...poolInput].sort((a,b)=>b.score-a.score).slice(0,8),parent=pool[i%pool.length].pol;let z=evolutionary(2000+i,p,parent,pool[(i+3)%pool.length].pol);z.anchorHall=false;z.harvest=i%2===1;let r=(()=>{let s=(i+1)*17713+99;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})();if(parent.growth){let g=parent.growth;let clamp=(x,a,b)=>Math.max(a,Math.min(b,x));z.growth={early:clamp(g.early*(.7+.6*r()),family==='aq'?1.5:family==='hybrid'?.4:.02,family==='aq'?3:family==='hybrid'?1.2:.4),until:clamp(g.until+(r()-.5)*36,24,108),ramp:clamp(g.ramp+(r()-.5)*24,12,72),late:clamp(g.late*(.7+.6*r()),1,4),target:r()<.25?[.81,1.21,1.41,2][Math.floor(r()*4)]:g.target};}if(family==='aq')z.qBias=Math.max(4,z.qBias);if(family==='t3')z.rushTier=Math.max(.5,(parent.rushTier||1)*(.7+.6*r()));if(family==='ext'){z.startR=1;z.expand=Math.max(2,z.expand);}return z;}
function summaryFamily(k,v,n,median){return {name:FAMILY_NAMES[k],n,median,score:v.score,points:v.quantum.points,stock:v.stock,ext:v.ext};}

// First search only classical development. Then replay a bounded portfolio of paid acceleration strategies.
function accelerationVisitTimes(p,original){
 // Exact main sessions and actual short reconnections from the detailed baseline.
 return [...new Set([...mainSchedule(p),...(original.history||[]).map(v=>v.t)].filter(t=>Number.isFinite(t)&&t>=0&&t<=p.hours+1e-7))].sort((a,b)=>a-b).filter((t,i,ls)=>i===0||t-ls[i-1]>1e-6);
}
function accelerationVariants(p,original){
 const root=original.basePol||original.pol, ext=root.shardPlan?.ext??Math.min(p.shards,affordableShards(p));
 const remaining=original.shardSpend?.remaining??0;
 // T1 builds take 5 seconds and can be completed free; paid construction starts at T2 (25).
 if(remaining<25||original.branch?.length)return [];
 const plans=[],seen=new Set(),add=(mode,order,start,fraction,price=.001,future=.75,day1=1,day3=1,visitOnly=null)=>{
  if((mode&2)&&!(mode&1)&&remaining<50)return;
  let shardPlan={ext,mode,tier:0,joint:true,order,start,until:p.hours,day1,day3,totalFraction:fraction,price,future,chain:true,repeat:true};
  if(visitOnly)shardPlan.visitOnly=visitOnly;
  const key=JSON.stringify(shardPlan);if(seen.has(key))return;seen.add(key);plans.push({...root,shardPlan});
 };
 // Every real visit is independently tested, across all valid action stages.
 const times=accelerationVisitTimes(p,original);
 for(let t of times){if(t>=p.hours-1e-8){if(remaining>=50)add(2,31,0,1,.001,0,1,1,[t]);continue;}
  add(1,31,0,1,.001,.75,1,1,[t]);
  if(remaining>=50){add(2,31,0,1,.001,.75,1,1,[t]);add(3,31,0,1,.001,.75,1,1,[t]);}
 }
 // Preserve the established diversified multi-visit policies, also open at intermediate visits.
 add(3,8,48,.4,.003,.25);add(1,16,48,.6,.003,1.5);add(2,16,72,.6,.001,.25);
 add(3,16,96,.8,.001,.25);add(3,24,168,.8,.001,.25);add(3,16,0,1,.001,1.5);
 add(2,16,0,1,.001,.25);add(3,31,0,1);add(1,31,0,1);add(2,31,0,1);
 add(3,31,0,1,.001,.75,0,.5);add(3,31,0,1,.001,.75,.25,.5);
 add(3,31,0,.5);add(3,31,24,.5);add(3,31,48,1);add(3,31,96,1);
 add(3,1,0,1);add(2,2,0,1);add(3,4,0,1);add(3,8,0,1);
 add(1,16,120,1);add(3,31,144,.75,.003,.25);add(2,8,216,.5,.003,.25);add(3,16,216,1,.0005,1.5);
 // Distributed budgets and deferred spending across actual sessions.
 for(let fraction of [.25,.5,.75])for(let mode of (remaining>=50?[1,2,3]:[1]))add(mode,31,0,fraction,.001,.75);
 return plans;
}
function classicalCandidates(p,pools,globalPool=[]){
 let seen=new Set(),out=[];
 for(let c of [...globalPool,...familyKeys.flatMap(k=>pools[k]||[])].sort((a,b)=>b.score-a.score)){
  // All simulations have the same maximum affordable shard extension count.
  let pol={...c.pol,shardPlan:c.pol.shardPlan||{ext:Math.min(p.shards,affordableShards(p)),mode:0,joint:false}},key=JSON.stringify(pol);
  if(seen.has(key))continue;seen.add(key);try{let r=sim(p,pol,true);if(validOutcome(r)){out.push(r);if(out.length===10)break;}}catch(e){}
 }return out;
}
async function optimizeAcceleration(p,original,evaluate,notify=()=>{},stopped=()=>false){
 let best=original,plans=accelerationVariants(p,original),rows=[],singles=[],attempts=0,accepted=0,paid=0,validation=0;
 const exec=evaluate|| (async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 for(let i=0;i<plans.length&&!stopped();i+=8){
  let jobs=plans.slice(i,i+8).map((pol,j)=>({i:i+j,pol}));let answers=await exec(jobs);attempts+=jobs.length;
  for(let a of answers){if(!a?.v)continue;let v=a.v,spent=(v.shardSpend?.construction||0)+(v.shardSpend?.production||0);if(spent>0){paid++;if(v.pol?.shardPlan?.visitOnly?.length===1)singles.push(v);}if(v.quantum.points>original.quantum.points)rows.push(v);}
  await notify(attempts,plans.length,best.quantum.points);
 }
 // Test combinations of the best independently evaluated visits; no fixed 24-variant ceiling.
 if(!stopped()){
  singles.sort((a,b)=>b.score-a.score);let times=[...new Set(singles.map(v=>v.pol.shardPlan.visitOnly[0]))].slice(0,6),extra=[];
  const root=original.basePol||original.pol,ext=root.shardPlan?.ext??Math.min(p.shards,affordableShards(p));
  for(let i=0;i<times.length;i++)for(let j=i+1;j<times.length;j++)for(let f of [.5,1])extra.push({...root,shardPlan:{ext,mode:3,tier:0,joint:true,order:31,start:0,until:p.hours,day1:1,day3:1,totalFraction:f,price:.001,future:.75,chain:true,repeat:true,visitOnly:[times[i],times[j]].sort((a,b)=>a-b)}});
  if(times.length>=3)extra.push({...root,shardPlan:{ext,mode:3,tier:0,joint:true,order:31,start:0,until:p.hours,day1:1,day3:1,totalFraction:1,price:.001,future:.75,chain:true,repeat:true,visitOnly:times.sort((a,b)=>a-b)}});
  for(let i=0;i<extra.length&&!stopped();i+=8){let jobs=extra.slice(i,i+8).map((pol,j)=>({i:plans.length+i+j,pol}));let answers=await exec(jobs);attempts+=jobs.length;for(let a of answers){if(!a?.v)continue;let v=a.v;if((v.shardSpend?.construction||0)+(v.shardSpend?.production||0)>0)paid++;if(v.quantum.points>original.quantum.points)rows.push(v);}await notify(attempts,plans.length+extra.length,best.quantum.points);}
 }
 rows.sort((a,b)=>b.score-a.score);
 // Only a higher final IQ can justify spending. Replay promising candidates with no paid actions as control.
 for(let x of rows){if(stopped()||x.quantum.points<=best.quantum.points)break;
  try{
   validation++;let v=sim(p,x.pol,true);if(!validOutcome(v)||!betterOutcome(v,best,p))continue;
   let free=sim(p,{...x.pol,shardPlan:{...x.pol.shardPlan,totalFraction:0}},true);validation++;
   if(validOutcome(free)&&betterOutcome(free,best,p))best=free;
   if(v.quantum.points>free.quantum.points&&v.quantum.points>best.quantum.points){best=v;accepted++;}
  }catch(e){}
 }
 // Preserve original as a hard lower bound, even if a replay was invalid.
 if(!validOutcome(best)||betterOutcome(original,best,p))best=original;
 return {best,attempts,accepted,paid,validation,improved:best.quantum.points>original.quantum.points};
}
async function showFamilyResults(p,pools,counts,medians,globalPool=[],evaluate){
 liveUndoStack=[];liveKey=null;results=[];const selected=classicalCandidates(p,pools,globalPool);
 if(!selected.length)throw Error('Aucun parcours détaillé valide : vérifiez notamment la capacité AQ, le rythme de connexion et les stocks.');
 let attempts=0,accepted=0,shardAttempts=0,shardAccepted=0,shardPaid=0,shardValidated=0,shardBases=0;
 const store=(r,k)=>{r={...r,pol:{...r.pol,benchmarkFamily:k}};let idx=results.findIndex(v=>v.pol.benchmarkFamily===k);if(idx<0)results.push(r);else if(betterOutcome(r,results[idx],p))results[idx]=r;};
 // Keep every selected baseline before any optimization, so stopping cannot lower the record.
 for(let r of selected)store(r,r.pol.benchmarkFamily);
 for(let k of familyKeys){if(cancel)break;for(let c of pools[k]){try{let r=sim(p,c.pol,true);if(!validOutcome(r))continue;store(r,k);break;}catch(e){}}await tick();}
 for(let [ix,raw] of selected.entries()){
  if(cancel)break;
  let original=raw,k=raw.pol.benchmarkFamily;
  $('status').textContent='Post-optimisation classique : parcours '+(ix+1)+' / '+selected.length;await tick();
  if(!(original.branch||[]).length){attempts++;try{let alt=sim(p,{...(original.basePol||original.pol),openingLegacy:true},true);if(validOutcome(alt)&&betterOutcome(alt,original,p)){original=alt;accepted++;}}catch(e){}}
  let optimized=postOptimize(p,original);if(!validOutcome(optimized)||betterOutcome(original,optimized,p))optimized={...original,postOptimization:{attempts:0,accepted:0}};
  attempts+=optimized.postOptimization?.attempts||0;accepted+=optimized.postOptimization?.accepted||0;store(optimized,k);
  if(accelerationVariants(p,optimized).length){
   shardBases++;
   let g=await optimizeAcceleration(p,optimized,evaluate,async(n,total,best)=>{$('status').textContent='Accélérations : parcours '+(ix+1)+' / '+selected.length+' · '+n+' / '+total+' variantes · référence '+fmt(best)+' IQ';await tick();},()=>cancel);
   shardAttempts+=g.attempts;shardAccepted+=g.improved?1:0;shardPaid+=g.paid;shardValidated+=g.validation;store(g.best,k);
  }
  await tick();
 }
 results.sort((a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0);
 let lateAttempts=0,lateAccepted=0;for(let r of results.slice(0,2)){if(cancel)break;let g=await improveMilitaryPortfolio(p,r,evaluate,async(n,total,best)=>{$('status').textContent='Optimisation militaire : équilibre économique, armée et AQ · '+n+' / '+total+' · '+fmt(best)+' IQ';await tick();},()=>cancel);lateAttempts+=g.attempts;lateAccepted+=g.accepted;store(g.best,r.pol.benchmarkFamily);}
 results.sort((a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0);
 for(let r of results.slice(0,2)){if(cancel)break;let g=await lateCombatOptimize(p,r,evaluate,async(n,total,best)=>{$('status').textContent='Fin d’incursion : extensions / décorations / canons · '+n+' / '+total+' · '+fmt(best)+' IQ';await tick();},()=>cancel);lateAttempts+=g.attempts;lateAccepted+=g.accepted;store(g.best,r.pol.benchmarkFamily);}
 results.sort((a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0);
 for(let r of results.slice(0,3)){if(cancel)break;const k=r.pol.benchmarkFamily;for(let mode of [0,1,2,3]){if(cancel)break;if((r.pol.fillMode||0)===mode)continue;attempts++;try{const alt=sim(p,{...(r.basePol||r.pol),fillMode:mode},true);if(validOutcome(alt)&&betterOutcome(alt,r,p)){store(alt,k);accepted++;}}catch(e){}await tick();}}
 results.sort((a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0);
 results=await Promise.all(results.map(async r=>{let v=prepareGuide(p,r);if(cancel)return v;let q=await optimizeVisitSchedule(p,v,0,84,()=>{},()=>cancel);let next=q.best;if(!cancel)next=await iqReinvestSavings(p,next,0,()=>tick(),()=>cancel);return {...next,waitAuditVersion:3,...(!cancel?{guideRevision:7,historyLockRevision:2,reinvestmentRevision:next.preHarvestPlacementAudit?.version===1?5:next.harvestOrderAudit?.version===1?4:next.sessionTradeAudit?.version===1?3:1}:{})};}));reference=results.map(r=>{let k=r.pol.benchmarkFamily;return summaryFamily(k,r,counts[k],medians[k]);}).sort((a,b)=>b.points-a.points);
 lastP=p;current=0;step=0;if(!comparisonRunning){render();$('export').disabled=false;}
 return {tested:selected.length,attempts,accepted,shardBases,shardAttempts,shardAccepted,shardPaid,shardValidated,lateAttempts,lateAccepted,baseline:selected[0].quantum.points};
}
// Breadth-first portfolio search. All candidates use the same profile, no live edits.
const historicSeeds={"ref":{"i":2042,"f":0,"c":0.6663056931804184,"s":1.2437408240497116,"a":1.3567061277528492,"space":0.7629468358467844,"cost":0.39283210516296985,"noise":0.015171584747731686,"expand":0.7804209436886886,"limit":19,"shards":2,"look":6.55475720840234,"initial":0.5330652657430619,"target":2.1,"qBias":4.187179470535714,"group":23,"startR":3,"canonBias":1.4916994140483437,"pw":[[0.77,0.92,3.5],[1.32,2.6,1.61],[2.47,1.93,0.5],[3.63,1.83,2.66]],"cuts":[0.16511242694248074,0.6566760275241528,0.7288052477043662],"expandEnd":0.882998329654336,"buildEnd":0.9776861440325156,"seed":48,"anchorHall":false,"harvest":false,"benchmarkFamily":"ref"},"eco":{"i":2138,"f":3,"c":0.8059468728986325,"s":1.6947471987187166,"a":1.5842215838100664,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":11.16462928204115,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":1.8049792093659034,"group":22,"startR":1,"canonBias":0.6851425633300096,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco"},"aq":{"i":2134,"f":4,"c":0.8381728659159353,"s":1.5896109633535347,"a":3.1807404253017513,"space":0.9297742919382509,"cost":0.5429314085163192,"noise":0.010776449553668499,"expand":1.3006930094004394,"limit":16,"shards":2,"look":26,"initial":0.22244718833826482,"target":1.216198910638942,"qBias":5.082548400255309,"group":17,"startR":2,"canonBias":1.0235556899569929,"pw":[[1.89,1,2.56],[5.4,8,0.86],[2.36,2.22,1.3],[0.68,1.12,1.89]],"cuts":[0.2181248402318787,0.7238658111361527,0.94],"expandEnd":0.751998490050435,"buildEnd":0.7876224917136132,"seed":2134,"anchorHall":false,"harvest":false,"growth":{"early":1.5,"until":57.24737938866019,"ramp":28.450237752869725,"late":2.006415264810015,"target":2},"benchmarkFamily":"aq"},"t3":{"i":2033,"f":4,"c":0.7046469165498807,"s":1.7332799976698638,"a":4.178990083951823,"space":1.2108392830755748,"cost":0.3221805142143431,"noise":0.016636629812419416,"expand":1.1378471261053313,"limit":20,"shards":1,"look":24.433631700215606,"initial":0.3032712915446609,"target":2.043300914957415,"qBias":2.812228478888321,"group":21,"startR":2,"canonBias":1.6477473220787942,"pw":[[5.31,1.65,0.46],[1.37,3.27,0.74],[1.22,2.76,1.48],[2.18,3.2,3.17]],"cuts":[0.143702555811299,0.6508906457578503,0.7944306538355146],"expandEnd":0.5896761395987122,"buildEnd":0.9389081569025293,"seed":2033,"anchorHall":false,"harvest":true,"rushTier":2.0008240388275667,"growth":{"early":0.35633389267636634,"until":60.52590649109334,"ramp":54.664952136576176,"late":1.8178834069058412,"target":1.21},"benchmarkFamily":"t3"},"ext":{"i":139,"f":3,"c":1.0500519961351529,"s":3.085158999022097,"a":2.850912491185591,"space":0.9184037648141383,"cost":1.0574316158657895,"noise":0.021841809526085856,"expand":10.469029528749196,"limit":20,"shards":3,"look":12.4631141142454,"initial":0.7608781787566841,"target":2.0358910895069133,"qBias":5.539375284314156,"group":24,"startR":1,"canonBias":1.0916095063555986,"pw":[[2.4,1.22,3.56],[0.86,1.73,1.16],[0.67,1.8,0.56],[1.46,1.51,1.02]],"cuts":[0.23474839816827886,0.43498358415493,0.7560597394507919],"expandEnd":0.9311141149140895,"buildEnd":1,"seed":139,"anchorHall":false,"harvest":true,"growth":{"early":0.31304158121347425,"until":48,"ramp":48,"late":1.297524150274694,"target":1.21},"benchmarkFamily":"ext"},"hybrid":{"i":2017,"f":6,"c":1.090004003121854,"s":4.256274936520835,"a":1.115244466237636,"space":0.8398546543519275,"cost":0.3478875670231164,"noise":0.10176428753882646,"expand":1.4843865678402126,"limit":11,"shards":1,"look":26,"initial":0.4989923818502575,"target":1.2837663480836419,"qBias":1.51915815396883,"group":15,"startR":3,"canonBias":1.2939150001853705,"pw":[[0.96,0.33,1.9],[3.89,2.42,2.03],[2.11,1.24,0.3],[3.1,2.6,1.18]],"cuts":[0.31073760579366794,0.4274625484278165,0.94],"expandEnd":0.8683910873830318,"buildEnd":0.9342929264167323,"seed":2017,"anchorHall":false,"harvest":true,"growth":{"early":0.7766940547638165,"until":103.29006130155176,"ramp":21.190941642969847,"late":3.5268715582008814,"target":1.21},"benchmarkFamily":"hybrid"},"alloy":{"i":315,"f":3,"c":1.1250821460271254,"s":1.6489300253801047,"a":6.1948443940142175,"space":0.3362602449953556,"cost":1.3256868462776765,"noise":0.11737982667982579,"expand":2.0894077991601083,"limit":11,"shards":3,"look":23.6742472180631,"initial":0.8718130434863269,"target":1.8843909037415871,"qBias":2.890249794721603,"group":23,"startR":1,"canonBias":1.4255015530157835,"pw":[[1.83,0.89,5.44271894171834],[1.01,1.5,1],[0.06,1.03,0.29],[0.57,1.48,0]],"cuts":[0.29570400754947773,0.6506888242257498,0.8007886208694969],"expandEnd":0.5408623889088631,"buildEnd":0.9547696545021608,"seed":315,"anchorHall":false,"harvest":true,"growth":{"early":0.1509903259202838,"until":96,"ramp":24,"late":2.6543659601360563,"target":1.41},"benchmarkFamily":"alloy"},"combo":{"i":5047,"f":0,"c":1.3895685242636626,"s":1.3910574869174899,"a":2.631079570916997,"space":1.1163755266642093,"cost":1.6693534846572544,"noise":0.07847861047834158,"expand":3.655562074463815,"limit":14,"shards":3,"look":26,"initial":0.6994675628375262,"target":1.919598895650014,"qBias":2.4397344355030683,"group":20,"startR":1,"canonBias":1.9925374840386212,"pw":[[1.06,0.62,2.56],[2.12,5.33,1.99],[1.18,0.37,3.4],[0.96,2.09,1.15]],"cuts":[0.21704369849552027,0.6564170991634689,0.7542856412482056],"expandEnd":0.883840020686388,"buildEnd":0.8886298118131235,"seed":312,"anchorHall":false,"harvest":true,"growth":{"early":0.25794080962426963,"until":62.97204685583711,"ramp":39.890334432944655,"late":3.148248998374881,"target":1.41},"rushTier":1.498447047546506,"benchmarkFamily":"combo"},"coins":{"i":309,"f":5,"c":3.3675729000242427,"s":2.4693293616175653,"a":1.5318063462618738,"space":1.2697424104437232,"cost":1.3267690543318167,"noise":0.03957739427685738,"expand":1.4998594865435737,"limit":17,"shards":1,"look":22.57614040770568,"initial":0.5271220821887255,"target":2,"qBias":2.280560890957713,"group":25,"startR":2,"canonBias":0.7595734150614589,"pw":[[6.026311100460589,1.18,3.08],[0.57,1.79,1.32],[1.71,1.84,0.52],[1.13,0.89,1.98]],"cuts":[0.3018077935933005,0.6351534183142447,0.7692637726393137],"expandEnd":0.9359206231832504,"buildEnd":0.9002065227190033,"seed":309,"anchorHall":false,"harvest":true,"growth":{"early":0.19184177703224126,"until":24,"ramp":24,"late":2.428430397249758,"target":1.21},"benchmarkFamily":"coins"},"supplies":{"i":317,"f":5,"c":1.125934761366807,"s":4.938658949919045,"a":2.5826719394419344,"space":0.42509952317923305,"cost":0.7253261102596298,"noise":0.03664730414748192,"expand":0.8929853705922142,"limit":21,"shards":1,"look":24.040282821515575,"initial":0.9867100305855274,"target":2,"qBias":4.960146095976233,"group":22,"startR":1,"canonBias":0.4474775990005582,"pw":[[0.58,7.914854888804257,2.09],[2.61,1.42,1.56],[0.86,0.85,2.37],[0.69,1.76,0]],"cuts":[0.2936694122015368,0.6558672928629182,0.8912969036128913],"expandEnd":1,"buildEnd":0.9310092261815444,"seed":317,"anchorHall":false,"harvest":true,"growth":{"early":0.324039842216298,"until":24,"ramp":48,"late":2.7296778144314886,"target":1.41},"benchmarkFamily":"supplies"},"lowe":{"i":309,"f":5,"c":1.122524300008081,"s":2.4693293616175653,"a":1.5318063462618738,"space":1.2697424104437232,"cost":1.3267690543318167,"noise":0.03957739427685738,"expand":1.4998594865435737,"limit":17,"shards":1,"look":22.57614040770568,"initial":0.5271220821887255,"target":0.81,"qBias":2.280560890957713,"group":25,"startR":2,"canonBias":0.7595734150614589,"pw":[[2.93,1.18,3.08],[0.57,1.79,1.32],[1.71,1.84,0.52],[1.13,0.89,1.98]],"cuts":[0.3018077935933005,0.6351534183142447,0.7692637726393137],"expandEnd":0.9359206231832504,"buildEnd":0.9002065227190033,"seed":309,"anchorHall":false,"harvest":true,"growth":{"early":0.19184177703224126,"until":24,"ramp":24,"late":2.428430397249758,"target":0.81},"benchmarkFamily":"lowe"},"highE":{"i":309,"f":5,"c":1.122524300008081,"s":2.4693293616175653,"a":1.5318063462618738,"space":1.2697424104437232,"cost":1.3267690543318167,"noise":0.03957739427685738,"expand":1.4998594865435737,"limit":17,"shards":1,"look":22.57614040770568,"initial":0.5271220821887255,"target":2,"qBias":2.280560890957713,"group":25,"startR":2,"canonBias":0.7595734150614589,"pw":[[2.93,1.18,3.08],[0.57,1.79,1.32],[1.71,1.84,0.52],[1.13,0.89,1.98]],"cuts":[0.3018077935933005,0.6351534183142447,0.7692637726393137],"expandEnd":0.9359206231832504,"buildEnd":0.9002065227190033,"seed":309,"anchorHall":false,"harvest":true,"growth":{"early":0.19184177703224126,"until":24,"ramp":24,"late":2.428430397249758,"target":2},"benchmarkFamily":"highE"},"late":{"i":309,"f":5,"c":1.122524300008081,"s":2.4693293616175653,"a":1.5318063462618738,"space":1.2697424104437232,"cost":1.3267690543318167,"noise":0.03957739427685738,"expand":1.4998594865435737,"limit":17,"shards":1,"look":22.57614040770568,"initial":0.5271220821887255,"target":2,"qBias":2.280560890957713,"group":25,"startR":2,"canonBias":0.7595734150614589,"pw":[[2.93,1.18,3.08],[0.57,1.79,1.32],[1.71,1.84,0.52],[1.13,0.89,1.98]],"cuts":[0.3018077935933005,0.6351534183142447,0.7692637726393137],"expandEnd":0.9359206231832504,"buildEnd":1,"seed":309,"anchorHall":false,"harvest":true,"growth":{"early":0.07065777751151472,"until":120,"ramp":20.284303972497582,"late":4.519733325345442,"target":1.21},"benchmarkFamily":"late"},"earlyconvert":{"i":309,"f":5,"c":1.122524300008081,"s":2.4693293616175653,"a":1.5318063462618738,"space":1.2697424104437232,"cost":1.3267690543318167,"noise":0.03957739427685738,"expand":1.4998594865435737,"limit":17,"shards":1,"look":22.57614040770568,"initial":0.5271220821887255,"target":2,"qBias":2.280560890957713,"group":25,"startR":2,"canonBias":0.7595734150614589,"pw":[[2.93,1.18,3.08],[0.57,1.79,1.32],[1.71,1.84,0.52],[1.13,0.89,1.98]],"cuts":[0.3018077935933005,0.6351534183142447,0.7692637726393137],"expandEnd":0.9359206231832504,"buildEnd":0.9002065227190033,"seed":309,"anchorHall":false,"harvest":true,"growth":{"early":0.3026311100460589,"until":24,"ramp":20.284303972497582,"late":4.019733325345442,"target":1.21},"benchmarkFamily":"earlyconvert"}};
const bestV13Seed={"i":2138,"f":3,"c":0.8059468728986325,"s":1.6947471987187166,"a":1.5842215838100664,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":11.16462928204115,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":1.8049792093659034,"group":22,"startR":1,"canonBias":0.6851425633300096,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco","stages":[{"t":60,"label":"Relance économique locale","pol":{"i":2138,"f":3,"c":1.6269556949818453,"s":1.6947471987187166,"a":2.9452507638750887,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":11.16462928204115,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":1.197846433438228,"group":22,"startR":1,"canonBias":0.6851425633300096,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco"}},{"t":72,"label":"Croisement sur une connexion","pol":{"i":2134,"f":4,"c":0.8381728659159353,"s":1.5896109633535347,"a":3.1807404253017513,"space":0.9297742919382509,"cost":0.5429314085163192,"noise":0.010776449553668499,"expand":1.3006930094004394,"limit":16,"shards":2,"look":26,"initial":0.22244718833826482,"target":1.216198910638942,"qBias":5.082548400255309,"group":17,"startR":2,"canonBias":1.0235556899569929,"pw":[[1.89,1,2.56],[5.4,8,0.86],[2.36,2.22,1.3],[0.68,1.12,1.89]],"cuts":[0.2181248402318787,0.7238658111361527,0.94],"expandEnd":0.751998490050435,"buildEnd":0.7876224917136132,"seed":2134,"anchorHall":false,"harvest":false,"growth":{"early":1.5,"until":57.24737938866019,"ramp":28.450237752869725,"late":2.006415264810015,"target":2},"benchmarkFamily":"eco"}},{"t":84,"label":"Reprise du calendrier précédent","pol":{"i":2138,"f":3,"c":0.8059468728986325,"s":1.6947471987187166,"a":1.5842215838100664,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":11.16462928204115,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":1.8049792093659034,"group":22,"startR":1,"canonBias":0.6851425633300096,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco"}},{"t":156,"label":"Arbitrage militaire local","pol":{"i":2138,"f":3,"c":0.8059468728986325,"s":1.6947471987187166,"a":1.5842215838100664,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":10.639891987666488,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":2.731935477730192,"group":22,"startR":1,"canonBias":2.64229052875191,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco"}},{"t":168,"label":"Reprise du calendrier précédent","pol":{"i":2138,"f":3,"c":0.8059468728986325,"s":1.6947471987187166,"a":1.5842215838100664,"space":1.5568888877282732,"cost":0.6291244903744795,"noise":0.06872325159609317,"expand":1.7625420697655203,"limit":14,"shards":2,"look":11.16462928204115,"initial":0.4074710044078529,"target":1.4692969469689772,"qBias":1.8049792093659034,"group":22,"startR":1,"canonBias":0.6851425633300096,"pw":[[2.34,0.83,1.83],[3.55,2.92,1.42],[0.41,1.62,1.09],[1.26,0.88,0]],"cuts":[0.20973324931253307,0.5276471008551978,0.8095078796621952],"expandEnd":0.8047613198757172,"buildEnd":1,"seed":11,"anchorHall":false,"harvest":false,"growth":{"early":0.2646454729871114,"until":43.41939832828939,"ramp":25.999526627361774,"late":1.7261128877597212,"target":1.21},"benchmarkFamily":"eco"}}]};
const legacyFamilies=['ref','eco','aq','t3','ext','hybrid'];
function halton(n,b){let v=0,f=1;while(n>0){f/=b;v+=f*(n%b);n=Math.floor(n/b);}return v;}
function explorationPolicy(j,p,k){
 if(k==='massAQ'){let z=explorationPolicy(j,p,'t3');return {...z,benchmarkFamily:k,massAQ:{start:[48,72,96,120,144,168,192,204][j%8],reserve:[1,1.3,1.6][Math.floor(j/6)%3],alloy:[1,1.5,2.5][Math.floor(j/3)%3],batch:[8,16,24][j%3],frequent:j%2===0,adaptive:j%3===1,skipNormal:j%3!==0,keepLast:true,t3Only:j%3===2},a:z.a*[1,1.5,2.5][Math.floor(j/3)%3],rushTier:Math.max(z.rushTier||0,1.5),buildEnd:1,expandEnd:1,limit:Math.max(z.limit,22)};}

 const ix=familyKeys.indexOf(k),n=j+1,seed=10000+ix*100003+j*37;
 // Known candidates are re-evaluated, never treated as a fixed score.
 if(j===1&&k==='eco')return {...JSON.parse(JSON.stringify(bestV13Seed)),benchmarkFamily:k};
 if(j===0&&historicSeeds[k])return {...JSON.parse(JSON.stringify(historicSeeds[k])),benchmarkFamily:k};
 let z=legacyFamilies.includes(k)?familyInitial(seed,p,k):ix<14?newFamily(seed,p,k,null):evolutionary(seed,p);
 let u=b=>halton(n+ix*11,b),cut=[12,24,36,48,60,72,84,96,120,144][Math.floor(u(2)*10)],ramp=[12,24,36,48,60,72][Math.floor(u(3)*6)],target=[.81,1.02,1.21,1.41,2][Math.floor(u(5)*5)];
 z.harvest=j%2===1;z.anchorHall=false;z.seed=seed;z.i=seed;z.look=8+18*u(7);z.limit=10+Math.floor(16*u(11));
 z.growth=k==='ref'?undefined:{early:.04+.4*u(13),until:cut,ramp,late:1.4+3.6*u(17),target};
 switch(k){
 case 'ref':break;
 case 'eco':z.growth.early=.02+.22*u(13);break;
 case 'aq':z.qBias=4+8*u(19);z.growth.early=1.5+1.5*u(13);z.growth.late=1.5+2*u(17);break;
 case 't3':z.rushTier=.5+3*u(19);z.look=26;break;
 case 'ext':z.expand=Math.max(3,5+7*u(19));z.startR=1;z.expandEnd=.85+.15*u(23);break;
 case 'hybrid':z.growth.early=.4+.8*u(13);break;
 case 'lowe':z.growth.target=[.81,1.02,1.21,1.41][j%4];break;
 case 'highE':z.growth.target=2;break;
 case 'late':z.growth.until=96+48*u(2);z.growth.late=3+3*u(17);break;
 case 'earlyconvert':z.growth.until=12+24*u(2);break;
 case 'multi':z.multBias=.4+2*u(19);z.c*=1.5;z.s*=1.5;break;
 case 't2':z.rushT2=.5+3*u(19);z.a*=1.4;z.rushTier=.4+u(23);break;
 case 'noext':z.expandEnd=0;z.startR=100;break;
 case 'delayext':z.startR=4+Math.floor(5*u(19));z.expand=4+4*u(23);break;
 case 'lowcost':z.cost=1.5+2*u(19);z.look=10+10*u(23);break;
 case 'reinvest':z.cost=.12+.4*u(19);z.look=24+2*u(23);z.limit=20+Math.floor(6*u(11));break;
 case 'convertmax':z.growth.until=48+96*u(2);z.growth.ramp=12+12*u(3);z.growth.late=4+5*u(17);z.qBias=4+4*u(19);z.buildEnd=1;break;
 case 'cheaparmy':z.canonBias=2+5*u(19);break;
 case 'strongarmy':z.canonBias=.12+.3*u(19);break;
 case 'mix':z.c=.35+3*u(7);z.s=.35+4*u(11);z.a=.25+6*u(13);z.qBias=.15+9*u(19);z.expand=.25+9*u(23);z.growth.early=.02+2.6*u(29);z.rushTier=3*u(31);z.multBias=1.5*u(37);z.canonBias=.2+3*u(41);break;
 }
 return {...z,benchmarkFamily:k};
}
function refinePolicy(i,p,k,pool,globalPool){let n=3000000+i*19,r=rng(n+19),parent=pool[Math.floor(r()*Math.min(4,pool.length))].pol,other=globalPool[Math.floor(r()*Math.min(12,globalPool.length))].pol,z=evolutionary(n,p,parent,i%4===0?other:null),g=parent.growth;if(i%4===0&&other.growth&&r()<.5)g=other.growth;
 if(g){z.growth={early:clamp(g.early*Math.exp((r()-.5)*1.25),.01,4),until:clamp(g.until+(r()-.5)*48,0,180),ramp:clamp(g.ramp+(r()-.5)*36,6,96),late:clamp(g.late*Math.exp((r()-.5)*1.1),.2,10),target:r()<.25?[.81,1.02,1.21,1.41,2][Math.floor(r()*5)]:g.target};}else if(r()<.25)z.growth={early:.1+r(),until:24+120*r(),ramp:12+48*r(),late:1+4*r(),target:1.41};
 for(let key of ['rushTier','rushT2','multBias','canonBias'])if(parent[key]!=null||other[key]!=null){let x=(i%4===0&&r()<.5?other[key]:parent[key])??0;z[key]=clamp(x*Math.exp((r()-.5)*.8),0,8);}
 z.anchorHall=false;z.harvest=r()<.2?!parent.harvest:parent.harvest;z.seed=r()<.65?(parent.seed??parent.i):n;
 if(k==='noext'){z.expandEnd=0;z.startR=100;}if(k==='delayext')z.startR=Math.max(4,z.startR);if(k==='lowe'&&z.growth)z.growth.target=Math.min(1.41,z.growth.target);if(k==='highE'&&z.growth)z.growth.target=2;
 return {...z,benchmarkFamily:k};
}
// A diverse archive of complete paths; each branch freezes its earlier decisions and varies the continuation.
function branchPolicy(i,p,parent,donor){let r=rng(881293+i*131),root=plainPolicy(parent),times=mainSchedule(p).filter(t=>t>0&&t<p.hours-12),t=times[Math.floor(r()*times.length)],local=stageAt(parent,t),other=stageAt(donor||parent,t);let existing=(parent.stages||[]).filter(x=>x.t<t-1e-7),z=plainPolicy(local),mode=i%7,label='';
 if(mode===0){z=plainPolicy(other);label='Croisement de continuations';}
 if(mode===1){z=plainPolicy(evolutionary(900000+i,p,plainPolicy(local),plainPolicy(other)));z.growth=local.growth?{...local.growth}:undefined;z.harvest=local.harvest;label='Mutation locale';}
 if(mode===2){z.qBias=clamp((z.qBias||1)*(.07+.4*r()),.02,12);z.c*=1.1+r();z.s*=1.1+r();z.a*=1.1+r();z.buildEnd=1;label='Réinvestissement économique';}
 if(mode===3){z.qBias=clamp((z.qBias||1)*(1.8+3*r()),.1,25);z.growth={early:1,late:1.8+3*r(),until:t,ramp:12+24*r(),target:1.41};z.buildEnd=1;z.directAQ=1+3*r();label='Conversion culturelle progressive';}
 if(mode===4){z.qBias=8+16*r();z.growth={early:1,late:1,until:0,ramp:1,target:1.21};z.c*=.08+.35*r();z.s*=.15+.45*r();z.a*=.08+.3*r();z.directAQ=4+10*r();z.buildEnd=1;z.expandEnd=1;z.limit=26;z.cost*=.3+.5*r();label='Conversion culturelle intensive';}
 if(mode===5){z.expand=4+8*r();z.expandEnd=1;z.startR=1;z.rushTier=1+4*r();z.a*=1.5+2*r();z.buildEnd=1;label='Extensions et T3';}
 if(mode===6){z.canonBias=.12+4*r();z.harvest=r()<.5;z.cost*=.4+1.5*r();z.look=8+18*r();z.buildEnd=1;label='Armée, récoltes et rentabilité';}
 z.anchorHall=root.anchorHall;z.shards=root.shards;z.benchmarkFamily=root.benchmarkFamily;return {...root,stages:[...existing,{t,label,pol:z}]};}
function windowPolicy(i,p,parent,donor,forcedTime=null){let rr=rng(692739+i*313),times=mainSchedule(p).filter(t=>t>0&&t<p.hours-12),t=forcedTime??times[Math.floor(rr()*times.length)],end=mainSchedule(p).find(x=>x>t+1e-7),root=plainPolicy(parent),z=plainPolicy(stageAt(parent,t)),mode=i%8,label='';
 if(mode===0){z.qBias*=.12+.55*rr();z.a*=1.3+rr();z.c*=1.2+rr();label='Relance économique locale';}
 if(mode===1){z.qBias*=1.5+2.5*rr();z.directAQ=.5+3*rr();label='Renforcement culturel local';}
 if(mode===2){z.limit=Math.max(2,Math.floor(z.limit*(.25+.4*rr())));z.cost*=1.2+1.5*rr();label='Investissements différés';}
 if(mode===3){z.limit=26;z.cost*=.25+.45*rr();z.group=40;label='Réinvestissement accéléré';}
 if(mode===4){z.expand*=2+3*rr();z.expandEnd=1;z.startR=1;z.rushTier=1+3*rr();label='Extension / T3 local';}
 if(mode===5){z.c*=.7+2*rr();z.s*=.7+2*rr();z.a*=.4+2*rr();z.harvest=!z.harvest;label='Récolte et équilibre locaux';}
 if(mode===6){z=plainPolicy(stageAt(donor||parent,t));label='Croisement sur une connexion';}
 if(mode===7){z.canonBias=.12+4*rr();z.look=8+18*rr();z.qBias*=.7+1.4*rr();label='Arbitrage militaire local';}
 z.anchorHall=root.anchorHall;z.shards=root.shards;z.benchmarkFamily=root.benchmarkFamily;let old=parent.stages||[],stages=old.filter(x=>x.t<t-1e-7||x.t>end+1e-7);let restore=old.find(x=>Math.abs(x.t-end)<1e-7);stages.push({t,label,pol:z},restore||{t:end,label:'Reprise du calendrier précédent',pol:plainPolicy(stageAt(parent,end))});stages.sort((a,b)=>a.t-b.t);return {...root,stages};}
// V14: independent islands, diverse archives, crossover and local windows.
// Metrics are used only for parent selection. Final ranking is always r.score (IQ first).
const PHASE14=['Exploration globale','Optimisation de chaque famille','Croisement entre familles','Optimisation des branches','Exploration libre'];
function budget14(total){
 let b=[.4,.3,.15,.1,.05].map(x=>Math.floor(x*total));
 let left=total-b.reduce((a,x)=>a+x,0);for(let i=0;i<left;i++)b[i%5]++;
 // A small search covers all families before refining. If possible each family gets a refinement too.
 let nf=classicFamilyKeys.length;
 for(let idx of [0,1]){let need=Math.min(nf,Math.max(0,total-(idx===1?b[0]:0)))-b[idx];for(let j of [4,3,2,1]){if(j<=idx||need<=0)continue;let take=Math.min(need,b[j]);b[j]-=take;b[idx]+=take;need-=take;}}
 return b;
}
function features14(v){
 let trace=v.searchTrace||[],at=t=>trace.filter(x=>x.t<=t+1e-7).at(-1)||trace[0]||{prod:[0,0,0],stock:[0,0,0],ext:0,rate:0,points:0,recruit:0};
 let j2=at(48),j4=at(96),j6=at(144),econ=z=>Math.log1p(z.prod[0]/100000)+Math.log1p(z.prod[1]/100000)+Math.log1p(z.prod[2]/100);
 return [v.score,econ(j2),econ(j4),-(v.firstT3??1e6),j4.ext+j6.ext/20,-j6.recruit/1000000+j6.points/10000,j6.rate,j2.prod[2],j4.prod[1],j4.prod[0]];
}
function signature14(v){let a=v.searchTrace||[];return (a[0]?.initial||'')+'|'+[48,96,144].map(t=>{let z=a.filter(x=>x.t<=t+1e-7).at(-1);return z?[z.ext,Math.round(z.rate/250),...z.prod.map((n,i)=>Math.round(n/(i===2?100:50000)))].join(','):'';}).join('|');}
function island14(){return {elite:[],champ:Array(10).fill(null),novel:new Map(),seen:0};}
function retain14(island,v){
 v.feature14=features14(v);v.signature14=signature14(v);island.seen++;
 let same=island.elite.findIndex(x=>x.signature14===v.signature14);if(same<0)island.elite.push(v);else if(v.score>island.elite[same].score)island.elite[same]=v;
 island.elite.sort((a,b)=>b.score-a.score);island.elite.length=Math.min(12,island.elite.length);
 for(let i=0;i<island.champ.length;i++){let old=island.champ[i];if(!old||v.feature14[i]>old.feature14[i]||(v.feature14[i]===old.feature14[i]&&v.score>old.score))island.champ[i]=v;}
 // Reservoir of distinct trajectories, regardless of score, including mediocre ones.
 let old=island.novel.get(v.signature14);if(old){if(v.score>old.score)island.novel.set(v.signature14,v);}else if(island.novel.size<24)island.novel.set(v.signature14,v);else{let r=rng(9817+island.seen*131);let j=Math.floor(r()*island.seen);if(j<24){island.novel.delete([...island.novel.keys()][j]);island.novel.set(v.signature14,v);}}
}
function parent14(island,j,seed){let r=rng(seed),m=j%5;if(m===0)return island.elite[0];if(m===1)return island.champ[1+Math.floor(j/5)%9]||island.elite[0];if(m===2){let a=[...island.novel.values()];return a[Math.floor(r()*a.length)]||island.elite[0];}if(m===3){let a=island.elite;return a[Math.floor(r()*a.length)];}return island.champ[1+Math.floor(r()*9)]||island.elite[0];}
function crossover14(i,p,parent,donor,t){let root=plainPolicy(parent),earlier=(parent.stages||[]).filter(s=>s.t<t-1e-7),copy=x=>({...plainPolicy(x),anchorHall:root.anchorHall,shards:root.shards,benchmarkFamily:root.benchmarkFamily});let suffix=[{t,label:'Croisement de deux développements',pol:copy(stageAt(donor,t))},...(donor.stages||[]).filter(s=>s.t>t+1e-7&&s.t<p.hours).map(s=>({t:s.t,label:s.label,pol:copy(s.pol)}))];return {...root,stages:[...earlier,...suffix]};}
function candidate14Base(ctx,i,p){let {budget,islands,pools,globalPool,freshCounts,refineCounts,phaseCounts,phaseFamily}=ctx;let phase=0,j=i;while(phase<4&&j>=budget[phase]){j-=budget[phase++];}let nf=classicFamilyKeys.length,k=classicFamilyKeys[j%nf],round=Math.floor(j/nf),r=rng(431731+i*101),times=mainSchedule(p).filter(t=>t>0&&t<p.hours-12),t=times[(round+familyKeys.indexOf(k)*3)%times.length];let island=islands[k],par,donor,pol;
 if(phase===0||phase===4||!island.elite.length){pol=explorationPolicy(freshCounts[k]++,p,k);if(phase===4&&round%2===0){pol=explorationPolicy(freshCounts[k]+100000+round,p,'mix');pol.benchmarkFamily=k;}return {k,pol,phase,fresh:true};}
 par=parent14(island,round,81919+i*71);donor=parent14(island,round+2,81919+i*113)||par;
 if(phase===1){ // Every island receives the same budget (within one trial).
  if(round%3===0)pol=windowPolicy(810000+i*8+Math.floor(round/3)%8,p,par.pol,donor.pol,t);
  else if(round%3===1)pol=branchPolicy(820000+i*7+Math.floor(round/3)%7,p,par.pol,donor.pol);
  else {pol=refinePolicy(830000+i,p,k,[par],[donor]);}
 }else if(phase===2){ // All families contribute as recipients, donor is a different island, not just the global best.
  let others=classicFamilyKeys.filter(x=>x!==k&&islands[x].elite.length);let dk=others[(round+Math.floor(r()*others.length))%others.length];donor=dk?parent14(islands[dk],round+1,720000+i*31):donor;
  pol=crossover14(i,p,par.pol,donor.pol,t);
 }else{ // Best branches, but alternate global leaders with diverse islands.
  if(j%3!==0&&globalPool.length){par=globalPool[Math.floor(r()**1.5*Math.min(12,globalPool.length))];k=par.pol.benchmarkFamily||k;}
  donor=parent14(islands[k],round+3,900000+i)||par;
  pol=j%4===0?branchPolicy(840000+i,p,par.pol,donor.pol):windowPolicy(850000+i,p,par.pol,donor.pol,t);
 }
 pol.benchmarkFamily=k;return {k,pol,phase,fresh:false,parentScore:par.quantum.points};
}
function candidate14(ctx,i,p){let c=candidate14Base(ctx,i,p),j=i;for(let n=0;n<c.phase;n++)j-=ctx.budget[n];let round=Math.floor(j/classicFamilyKeys.length),f=classicFamilyKeys.indexOf(c.k);let mode;if(c.fresh){mode=round===0?'legacy':armyPlans[(round-1+f)%armyPlans.length];}else{mode=(round+f)%3===0?armyPlans[(Math.floor(round/3)+f+c.phase)%armyPlans.length]:armyPlan(c.pol);}c.pol={...c.pol,armyPlan:mode,keepRedundant:true,aqDensity:c.fresh?[0,.03,.08,.15][round%4]:(c.pol.aqDensity??0)};c.pol.milDecor=c.fresh?(round+f)%4:(c.pol.milDecor??0);c.pol.fillMode=(round+f+c.phase)%4;if(c.k==='massAQ'&&!c.pol.massAQ)c.pol.massAQ=explorationPolicy(round,p,'massAQ').massAQ;c.pol.shardPlan={ext:Math.min(p.shards,affordableShards(p)),mode:0,joint:false};return c;}

 // Global trajectory search: unrestricted families, mutations of linked decisions, and full replay.
 function globalDefaultMass(p,t){return {start:t,reserve:1.15,alloy:2,batch:16,skipNormal:true,keepLast:true,t3Only:false,frequent:true,adaptive:false,lookAhead:{strength:4,horizon:8,buffer:4000000}};}
 function globalMutate(p,parent,donor,index,anchor){
   const rnd=rng(731947+index*7919),root=JSON.parse(JSON.stringify(parent.pol||parent)),q=()=>rnd(),pick=a=>a[Math.floor(q()*a.length)],times=mainSchedule(p).filter(t=>t<p.hours-12),t=times[Math.floor(q()*times.length)],maxExt=Math.min(p.shards,affordableShards(p));
   const other=donor?.pol||donor||root,mode=index%14,fac=()=>Math.exp((q()-.5)*1.6);
   let z=root;
   function window(t,changes){
     if(t<=1e-7){Object.assign(z,changes);return;}
     const end=mainSchedule(p).find(x=>x>t+1e-7),prior=plainPolicy(stageAt(z,t)),after=plainPolicy(stageAt(z,end)),old=z.stages||[];
     z.stages=old.filter(s=>s.t<t-1e-7||s.t>end+1e-7);
     z.stages.push({t,label:'Planification globale — arbitrage de connexion',pol:{...prior,...changes}});
     if(end<p.hours)z.stages.push(old.find(s=>Math.abs(s.t-end)<1e-7)||{t:end,label:'Reprise du calendrier',pol:after});
     z.stages.sort((a,b)=>a.t-b.t);
   }
   if(mode===0){const keys=['c','s','a','qBias','cost','expand','look','space'];for(let key of [pick(keys),pick(keys)])z[key]=clamp((z[key]||1)*fac(),.02,key==='look'?40:30);}
   if(mode===1){z.growth={...(z.growth||{early:.2,until:72,ramp:24,late:4,target:1.41})};z.growth.until=clamp(z.growth.until+pick([-36,-24,-12,12,24,36]),0,p.hours-12);z.growth.early=clamp(z.growth.early*fac(),.02,6);z.growth.late=clamp(z.growth.late*fac(),.1,18);}
   if(mode===2||mode===3){let local=stageAt(z,t);window(t,mode===2?{c:local.c*fac(),s:local.s*fac(),a:local.a*fac(),qBias:clamp(local.qBias*fac(),.02,30),limit:pick([8,16,24,36]),buildEnd:1}:{expand:pick([.8,2,4,8]),startR:pick([0,1,2]),expandEnd:1,buildEnd:1,rushTier:pick([0,2,5]),a:local.a*fac()});if(mode===3&&index%3===0){let t2=times.filter(x=>x>t+1e-7);if(t2.length)window(pick(t2),{directAQ:pick([2,4,8]),qBias:pick([4,8,12]),limit:30,buildEnd:1});}}
   if(mode===4){if(t>0)z=crossover14(index,p,z,other,t);else z={...z,c:other.c,s:other.s,a:other.a,pw:other.pw,cuts:other.cuts};}
   if(mode===5){let m=z.massAQ||globalDefaultMass(p,pick(times));z.massAQ={...m,start:clamp(m.start+pick([-48,-24,-12,0,12,24,48]),0,p.hours-12),reserve:pick([.85,1,1.15,1.35,1.6]),batch:pick([8,16,24,32]),skipNormal:q()<.75,frequent:q()<.8,keepLast:true,t3Only:q()<.3,lookAhead:{strength:pick([0,.5,1,2,4,8]),horizon:pick([2,4,8,12]),buffer:pick([500000,1000000,2000000,4000000])}};z.keepLastWorkshop=true;}
   if(mode===6){let m=z.massAQ||globalDefaultMass(p,Math.max(0,t));z.massAQ={...m,jointPlan:q()<.2?undefined:{goal:Math.max(1,p.maxGoods-pick([0,1,2,3])),deadline:Math.min(p.hours-12,Math.max(t+48,m.start+48)),early:Math.max(0,Math.min(t,m.start)-24),bundle:pick([0,1,2]),short:true,buffer:pick([150000,300000,600000])}};z.expand=pick([1,2,4,8]);z.expandEnd=1;z.buildEnd=1;z.keepLastWorkshop=true;}
   if(mode===7){const ext=clamp((z.shardPlan?.ext??maxExt)+pick([-3,-2,-1,0,1,2]),0,maxExt),available=p.shardBudget-p.obstacleReserve-SHARD_TOTAL[ext],mode=available>=50?pick([0,1,2,3]):available>=25?pick([0,1]):0;z.shardPlan={ext,mode,joint:mode!==0,tier:0,order:pick([8,16,31]),start:pick([0,24,48,96,144]),until:p.hours,day1:pick([.25,.5,1]),day3:pick([.5,1]),totalFraction:pick([.5,.75,1]),price:.001,future:pick([.25,.75,1.5]),chain:true,repeat:true};}
   if(mode===8&&Number(p.strategyMode)===1){z.donationReserveFactor=pick([.35,.65,1,1.5,2,3]);z.donationSpendEarly=pick([.15,.35,.55,.75,1]);z.donationPriority=pick(['coins','supplies','auto']);}else if(mode===8){z.armyPlan=pick(armyPlans);z.canonBias=pick([.15,.5,1,2,4]);z.milDecor=pick([0,1,2,3]);z.keepLastWorkshop=true;if(z.massAQ)z.massAQ={...z.massAQ,frequent:q()<.9,keepLast:true};}
   if(mode===9||mode===10||mode===11){
     const rows=(anchor?.history||[]).filter(v=>v.main&&v.t<p.hours-12&&(!z.projects||!z.projects.some(x=>Math.abs(x.t-v.t)<1e-7)));
     if(rows.length){
       const v=pick(rows),early=v.t<p.hours*.5,ids=[...new Set(v.layout.filter(o=>o.active<=v.clock+1e-8&&['H','P','C'].includes(B[o.id].type)).map(o=>o.id))];
       const targets=early&&mode!==10?[0,3,6,9,12,13,15]:[21,22,23,24,25,26];
       const to=pick(targets),froms=ids.filter(id=>id!==to&&(early||B[id].qa<B[to].qa||B[id].qa/B[id].area<B[to].qa/B[to].area));
       const areaFree=150+16*v.ext-v.layout.reduce((a,o)=>a+B[o.id].area,0),from=froms.length?pick(froms):null;
       let n=from===null?0:Math.min(v.layout.filter(o=>o.id===from&&o.active<=v.clock+1e-8).length,pick([1,2,3,4,6,8]));
       if(mode===11)n=0;
       const add=Math.min(12,Math.floor((areaFree+(n?B[from].area*n:0))/B[to].area));
       if(add>0){const nr=pick([1,Math.max(1,Math.floor(add/2)),add]);z.projects=[...(z.projects||[]),{t:v.t,remove:n?[[from,n]]:[],add:[[to,nr]]}].sort((a,b)=>a.t-b.t);}
       else window(t,{limit:36,cost:.1,buildEnd:1});
     }else window(t,{qBias:pick([2,5,10,20]),limit:30,buildEnd:1});
   }
   if(mode===12){if(z.projects?.length&&q()<.6)z.projects=z.projects.filter((_,i)=>i!==Math.floor(q()*z.projects.length));else if(z.stages?.length)z.stages=z.stages.filter((_,i)=>i!==Math.floor(q()*z.stages.length));else{z.harvest=!z.harvest;z.keepRedundant=q()<.5;}}
   if(mode===13){z={...z,...plainPolicy(evolutionary(4000000+index,p,z,other)),stages:z.stages,projects:z.projects,massAQ:z.massAQ,shardPlan:z.shardPlan,armyPlan:z.armyPlan,keepLastWorkshop:z.keepLastWorkshop};}
   z.benchmarkFamily='globalOpt';z.shardPlan=z.shardPlan||{ext:maxExt,mode:0,joint:false};z.anchorHall=false;
   return z;
 }
 function globalProjectPlans(p,v){
 const pol=v.pol,byVisit=[],refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25));
 for(let row of v.history||[]){
   if(!row.main||row.t>=p.hours-12||(pol.projects||[]).some(x=>Math.abs(x.t-row.t)<1e-7))continue;
   const dt=p.hours-row.t,free=150+16*row.ext-row.layout.reduce((a,o)=>a+B[o.id].area,0),stocks=row.stock,options=[],groups=new Map();
   for(let o of row.layout)if(o.active<=row.clock+1e-8&&!o.reserve&&['H','P','C'].includes(B[o.id].type))groups.set(o.id,(groups.get(o.id)||0)+1);
   const froms=[null,...groups.keys()];
   for(let from of froms){
     const src=from===null?null:B[from],count=src?groups.get(from):0;
     for(let nr of src?[...new Set([1,Math.min(3,count),Math.min(8,count)])]:[0]){
       for(let to=18;to<27;to++){
         if(from===to)continue;const b=B[to],build=buildHours(to,p);if(build>=dt)continue;
         const upper=Math.min(16,Math.floor((free+(src?nr*src.area:0))/b.area));if(upper<1)continue;
         for(let n of [...new Set([1,Math.min(upper,3),upper])]){
           const net=b.cost.map((x,i)=>n*x-(src?nr*refund(src)[i]:0));if(net.some((x,i)=>x>stocks[i]+1e-8))continue;
           if(src&&src.pop>0&&row.active.free<nr*src.pop)continue;
           let gain=n*b.qa*(dt-build)-(src?nr*src.qa*dt:0);
           const rate=row.quantum.rate,cap=row.quantum.cap;if(Number(p.manualVictory)!==3||Number(p.strategyMode)===1)gain=Math.min(gain,Math.max(0,cap/Math.max(1,p.eveningGap)-rate)*dt+Math.max(0,b.cap*n)*dt/Math.max(1,p.eveningGap));
           if(gain<=0)continue;
           const h=Math.floor(dt/12),lost=src?nr*(src.pc/1000000+src.ps/1000000+src.pa/1000)*h:0;
           const merit=gain/(1+.10*lost+net.reduce((a,x,i)=>a+.15*Math.max(0,x)/Math.max(1,stocks[i]),0));
           options.push({merit,project:{t:row.t,remove:src?[[from,nr]]:[],add:[[to,n]]}});
         }
       }
     }
   }
   options.sort((a,b)=>b.merit-a.merit);if(options.length)byVisit.push(options.slice(0,4));
 }
 const ranked=[];for(let i=0;i<4;i++){const layer=byVisit.map(x=>x[i]).filter(Boolean).sort((a,b)=>b.merit-a.merit);ranked.push(...layer);}
 return ranked.slice(0,64).map(x=>({...JSON.parse(JSON.stringify(pol)),benchmarkFamily:'globalOpt',projects:[...(pol.projects||[]),x.project].sort((a,b)=>a.t-b.t)}));
 }
 function sameSearchProfile(a,b){
   if(!a||!b)return false;const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>!['trials','deepTrials'].includes(k));
   return keys.every(k=>JSON.stringify(a[k]??null)===JSON.stringify(b[k]??null));
 }
 async function globalSearch(p,seeds,budget,evaluate,onProgress=()=>{},stopped=()=>false){
   let archive=[],best=null,anchor=null,attempts=0,valid=0,rejected=0,improvements=0,seen=new Set(),last=0;
   const compare=(a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0;
   function insert(v){const signature=signature14(v)+'|'+v.quantum.points+'|'+v.shardSpend.remaining;let same=archive.findIndex(x=>x.signature===signature);let item={...v,signature};if(same<0)archive.push(item);else if(compare(item,archive[same])<0)archive[same]=item;archive.sort(compare);archive.length=Math.min(48,archive.length);}
   for(let v of seeds.filter(Boolean))if(v.pol&&!v.branch?.length)insert(v);
   for(let v of archive){try{let d=sim(p,v.pol,true);if(validOutcome(d)&&d.quantum.points===v.quantum.points){best=d;anchor=d;break;}}catch(e){}}
   if(!best)return {best:null,archive:[],attempts,valid,rejected,improvements};
   let initial=best.quantum.points, guided=globalProjectPlans(p,best),guidedIndex=0;
   const evalJobs=evaluate||(async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
   while(attempts<budget&&!stopped()){
     const jobs=[],batch=Math.min(8,budget-attempts),base=attempts;
     for(let j=0;j<batch;j++){const i=base+j,r=rng(612917+i*1223);let parent=archive[i%4===0?0:Math.floor(r()**2*Math.min(archive.length,24))]||best,donor=archive[Math.floor(r()*archive.length)]||parent;let pol=i%8>=6&&guidedIndex<guided.length?guided[guidedIndex++]:globalMutate(p,parent,donor,i,anchor);let key=JSON.stringify(pol);if(seen.has(key)){pol=globalMutate(p,parent,donor,i+100003,anchor);key=JSON.stringify(pol);}seen.add(key);if(seen.size>3000)seen.delete(seen.values().next().value);jobs.push({i,pol});}
     const answers=await evalJobs(jobs);attempts+=jobs.length;
     const ranked=answers.filter(x=>x?.v).map(x=>x.v).sort(compare);valid+=ranked.length;rejected+=jobs.length-ranked.length;
     for(let v of ranked){insert(v);if(compare(v,best)>=0)continue;try{const d=sim(p,v.pol,true);if(!validOutcome(d)||d.quantum.points!==v.quantum.points)continue;if(compare(d,best)<0){best=d;anchor=d;improvements++;last=attempts;guided=globalProjectPlans(p,best);guidedIndex=0;}}catch(e){}}
     // Refresh the actual detailed state of a diverse competitor occasionally, not just the record.
     if(attempts%64===0&&archive.length>1){let ix=Math.min(archive.length-1,1+Math.floor(attempts/64)%8);try{const a=sim(p,archive[ix].pol,true);if(validOutcome(a))anchor=a;}catch(e){anchor=best;}}else if(attempts%64===8)anchor=best;
     await onProgress({attempts,budget,valid,rejected,improvements,points:best.quantum.points,initial,last});
   }
   return {best,archive,attempts,valid,rejected,improvements,initial,last};
 }



function militaryImprovementPlans(p,original){
 if(Number(p.strategyMode)===1||original.branch?.length||p.manualVictory>=2)return [];
 const root=original.basePol||original.pol,late=(start,extensions,reserve)=>({start:Math.max(0,p.hours-start),decor:true,canon:true,forceCanon:true,extensions,reserve,liquidate:true});
 const variants=[
 {milBalance:.45,armyPlan:'balanced',milLean:true},
 {milBalance:.85,armyPlan:'lean',milLean:true},
 {milReliable:40000,armyPlan:'balanced',milRescue:true},
 {milReliable:100000,armyPlan:'demand',milRescue:true,milLean:true},
 {milBalance:.6,milReliable:60000,armyPlan:'balanced',milLean:true,milRescue:true,keepLastWorkshop:true},
 {milBalance:.6,milReliable:100000,armyPlan:'lean',milLean:true,milRescue:true,milSurplus:true,lateCombat:late(96,2,.25)},
 {milBalance:.4,milReliable:100000,armyPlan:'demand',milRescue:true,milSurplus:true,lateCombat:late(72,3,.12)},
 {milReliable:60000,milRescue:true,milSurplus:true,lateCombat:late(48,1,.05)},
 {milForecast:{start:Math.max(0,p.hours-144),reserve:.85,weight:.65},milBalance:.45,milReliable:60000,milLean:true,milRescue:true,armyPlan:'balanced',lateCombat:{...late(72,1,.25),forceCanon:false}},
 {milForecast:{start:Math.max(0,p.hours-120),reserve:1,weight:1.2},milBalance:.6,milReliable:100000,milLean:true,milRescue:true,armyPlan:'lean',lateCombat:{...late(96,2,.25),forceCanon:false}},
 {milForecast:{start:Math.max(0,p.hours-96),reserve:1.15,weight:1.8},milReliable:60000,milRescue:true,milLean:true,armyPlan:'balanced',lateCombat:{...late(72,2,.35),forceCanon:false}},
 {milForecast:{start:Math.max(0,p.hours-72),reserve:.9,weight:.45},milReliable:40000,milRescue:true,milLean:true,armyPlan:'demand',lateCombat:{...late(48,1,.15),forceCanon:false}}
 ];
 return variants.map(v=>({...root,...v}));
}
async function improveMilitaryPortfolio(p,original,evaluate,notify=()=>{},stopped=()=>false){
 let best=original,attempts=0,accepted=0;
 const plans=militaryImprovementPlans(p,original);
 const exec=evaluate||(async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 for(let i=0;i<plans.length&&!stopped();i+=2){
  let jobs=plans.slice(i,i+2).map((pol,j)=>({i:i+j,pol})),ans=await exec(jobs);attempts+=jobs.length;
  for(let a of ans){if(!a?.v||a.v.quantum.points<best.quantum.points)continue;
   try{let d=sim(p,a.v.pol,true);if(validOutcome(d)&&d.quantum.points===a.v.quantum.points&&betterOutcome(d,best,p)){best=d;accepted++;}}catch(e){}
  }
  await notify(attempts,plans.length,best.quantum.points);
 }
 return {best,attempts,accepted};
}

async function lateCombatOptimize(p,original,evaluate,notify=()=>{},stopped=()=>false){
 let best=original,attempts=0,accepted=0,rows=[];
 if(Number(p.strategyMode)===1||original.branch?.length||p.manualVictory>=2||!original.history.some(v=>v.t>=p.hours-96&&v.stock[0]>=400000&&v.stock[1]>=250000)||original.quantum.fights===original.quantum.wins&&original.quantum.blocked===0&&original.quantum.wasted<1e-6&&original.quantum.losses===0)return {best,attempts,accepted,rows};
 const root=original.basePol||original.pol,plans=[
 {start:Math.max(0,p.hours-72),decor:true,canon:false,extensions:0,reserve:.65,liquidate:true},
 {start:Math.max(0,p.hours-72),decor:true,canon:true,forceCanon:true,extensions:0,reserve:.65,liquidate:true},
 {start:Math.max(0,p.hours-72),decor:true,canon:true,forceCanon:true,extensions:2,reserve:.65,liquidate:true},
 {start:Math.max(0,p.hours-48),decor:true,canon:true,forceCanon:true,extensions:2,reserve:.35,liquidate:true},
 {start:Math.max(0,p.hours-96),decor:true,canon:true,forceCanon:true,extensions:2,reserve:1,liquidate:true},
 {start:Math.max(0,p.hours-24),decor:true,canon:false,extensions:1,reserve:.2,liquidate:true}];
 const exec=evaluate||(async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 for(let i=0;i<plans.length&&!stopped();i+=3){
   let jobs=plans.slice(i,i+3).map((lateCombat,j)=>({i:i+j,pol:{...root,lateCombat}}));let ans=await exec(jobs);attempts+=jobs.length;
   for(let a of ans){if(!a?.v){rows.push({error:a?.error});continue;}let v=a.v;rows.push({points:v.quantum.points,stock:v.stock,ext:v.ext,losses:v.quantum.losses,blocked:v.quantum.blocked,lateCombat:v.pol.lateCombat});if(v.quantum.points<best.quantum.points)continue;
     try{let d=sim(p,v.pol,true);if(validOutcome(d)&&d.quantum.points===v.quantum.points&&betterOutcome(d,best,p)){best=d;accepted++;}}catch(e){}
   }
   await notify(attempts,plans.length,best.quantum.points);
 }
 return {best,attempts,accepted,rows};
}
 
function freeCandidate(p,i,archive,anchor){return Number(p.strategyMode)===1?freeCandidateDonations(p,i,archive,anchor):freeCandidateMilitary(p,i,archive,anchor);}
function freeCandidateDonations(p,i,archive,anchor){
 const rnd=rng(194731+i*11939),pick=a=>a[Math.floor(rnd()*a.length)],maxExt=Math.min(p.shards,affordableShards(p));
 let z;
 if(i<8||!archive.length||i%7===0){
   const keys=['ref','eco','t3','aq','ext','multi','massAQ','mix'];
   z=explorationPolicy(Math.floor(i/8),p,keys[i%8]);
 }else if(i%5===0){
   z=evolutionary(710000+i,p);
 }else{
   const parent=archive[i%4===0?0:Math.floor(rnd()**2*Math.min(archive.length,16))],donor=pick(archive);
   z=globalMutate(p,parent,donor,1000+i,anchor);
 }
 z={...z,freeSearch:true,benchmarkFamily:'globalOpt',anchorHall:false,keepRedundant:true};
 if(i>=8&&i%3===0){z.fillMode=pick([0,1,2,3]);z.expandEnd=1;z.buildEnd=1;z.expand=pick([1,2,4,8]);}
 if(i%4===0||i%9===0){let m=z.massAQ||globalDefaultMass(p,pick([36,48,60,72,96,120]));z.massAQ={...m,start:pick([36,48,60,72,84,96,120,144]),skipNormal:pick([true,false]),batch:pick([12,16,24,32]),adaptive:pick([true,false]),t3Only:false,extensionCash:pick([0,150000,300000,600000]),cashMin:pick([0,50000,150000]),lookAhead:{strength:pick([0,.5,1,2]),horizon:pick([2,4,6]),buffer:pick([0,250000,750000,1500000])}};}
 if(i>=8&&i%6===1){z.multBias=pick([.4,1,2,4]);z.growth={early:pick([.1,.3,.7,1.5]),until:pick([24,36,48,60,72]),ramp:pick([12,24,36]),late:pick([2,4,8,12]),target:pick([1.41,1.65,2])};}
 if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0&&i%4===2){z.persistentDecor={start:pick([48,72,96,120,144]),horizon:pick([48,72,96]),max:pick([16,24,32]),reserve:pick([.65,.85,1]),winValue:pick([35000,50000,75000]),economy:pick([.3,.5,.75]),sellHours:pick([48,72,96])};z.milDecor=0;z.milReliable=40000;z.milRescue=true;z.lateCombat={start:Math.max(0,p.hours-96),decor:false,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true};}if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0&&z.persistentDecor&&i%8===6){z.milBalance=[.65,.8,1][Math.floor(i/8)%3];if(i%16===14)z.milForecast={start:48,reserve:1,weight:.8};}if(!z.shardPlan)z.shardPlan={ext:maxExt,mode:0,joint:false};
 return z;
}

function freeCandidateMilitary(p,i,archive,anchor){
 const rnd=rng(194731+i*11939),pick=a=>a[Math.floor(rnd()*a.length)],maxExt=Math.min(p.shards,affordableShards(p));
 let z;
 if(i<familyKeys.length-1){z=explorationPolicy(0,p,familyKeys.filter(k=>k!=='globalOpt')[i]);}else if(!archive.length||i%7===0){
   const keys=['ref','eco','t3','aq','ext','multi','massAQ','mix'];
   z=explorationPolicy(Math.floor(i/8),p,keys[i%8]);
 }else if(i%5===0){
   z=evolutionary(710000+i,p);
 }else{
   const parent=archive[i%4===0?0:Math.floor(rnd()**2*Math.min(archive.length,16))],donor=pick(archive);
   z=globalMutate(p,parent,donor,1000+i,anchor);
 }
 z={...z,freeSearch:true,benchmarkFamily:'globalOpt',anchorHall:false,keepRedundant:true};
 if(i>=8&&i%3===0){z.fillMode=pick([0,1,2,3]);z.expandEnd=1;z.buildEnd=1;z.expand=pick([1,2,4,8]);}
 if(i%4===0||i%9===0){let m=z.massAQ||globalDefaultMass(p,pick([36,48,60,72,96,120]));z.massAQ={...m,start:pick([36,48,60,72,84,96,120,144]),skipNormal:pick([true,false]),batch:pick([12,16,24,32]),adaptive:pick([true,false]),t3Only:false,extensionCash:pick([0,150000,300000,600000]),cashMin:pick([0,50000,150000]),lookAhead:{strength:pick([0,.5,1,2]),horizon:pick([2,4,6]),buffer:pick([0,250000,750000,1500000])}};}
 if(i>=8&&i%6===1){z.multBias=pick([.4,1,2,4]);z.growth={early:pick([.1,.3,.7,1.5]),until:pick([24,36,48,60,72]),ramp:pick([12,24,36]),late:pick([2,4,8,12]),target:pick([1.41,1.65,2])};}
 if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0&&i%4===2){z.persistentDecor={start:pick([48,72,96,120,144]),horizon:pick([48,72,96]),max:pick([16,24,32]),reserve:pick([.65,.85,1]),winValue:pick([35000,50000,75000]),economy:pick([.3,.5,.75]),sellHours:pick([48,72,96])};z.milDecor=0;z.milReliable=40000;z.milRescue=true;z.lateCombat={start:Math.max(0,p.hours-96),decor:false,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true};}if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0&&z.persistentDecor&&i%8===6){z.milBalance=[.65,.8,1][Math.floor(i/8)%3];if(i%16===14)z.milForecast={start:48,reserve:1,weight:.8};}if(!z.shardPlan)z.shardPlan={ext:maxExt,mode:0,joint:false};
 if(i>=8&&i%3!==0){if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0&&i%4!==0){z.persistentDecor={start:pick([0,24,48,72,96,120,144,168]),horizon:pick([48,72,96,120,168,264]),max:pick([8,16,24,32,48]),reserve:pick([.5,.65,.8,1,1.25]),winValue:pick([35000,50000,75000,100000,150000]),economy:pick([.25,.5,.75,1,1.5]),sellHours:pick([48,72,96,120,144])};z.milDecor=0;z.milReliable=100000;z.milRescue=true;z.keepLastWorkshop=true;if(z.lateCombat)z.lateCombat={...z.lateCombat,decor:false};}else if(i%4===0)delete z.persistentDecor;
 if(i%5===1||i%5===2){z.massAQ={...(z.massAQ||globalDefaultMass(p,96)),skipNormal:pick([true,false]),batch:pick([8,16,24]),keepLast:true};let tr=z.trajectory?[...z.trajectory]:Array.from({length:22},(_,j)=>j*12>=z.massAQ.start?Math.min(12,z.massAQ.batch):0);let j=Math.floor(rnd()*22),end=Math.min(22,j+1+Math.floor(rnd()*5));for(;j<end;j++)tr[j]=pick([0,2,4,8,12]);z.trajectory=tr;z.massAQ.start=0;}else if(i%7===0)delete z.trajectory;
 if(i%4===2||i%4===3)z.balanceEconomy={strength:pick([.35,.7,1.1,1.6]),horizon:pick([1,2,4,8]),convert:pick([.4,.65,.9]),buffer:pick([.6,1,1.4]),mil:pick([.7,1,1.5]),don:pick([.3,.5,.7]),mode:pick([0,1])};else if(i%4===0)delete z.balanceEconomy;}
 return z;
}

function guidedProjects(p,v){
 const root=v.basePol||v.pol, ideal=Number(p.manualVictory)===3, militaryMode=Number(p.strategyMode)!==1&&!ideal;
 const refund=b=>b.cost.map((x,i)=>i===2&&!p.refundAlloy?0:Math.floor(x*.25)),sum=(a,b,m=1)=>a.map((x,i)=>x+b[i]*m);
 const ranked=[];
 for(const row of v.history||[]){
   if(!row.main||row.t>=p.hours-1||root.projects?.some(x=>Math.abs(x.t-row.t)<1e-7))continue;
   const dt=p.hours-row.t,groups=new Map(),base=stat(row.layout,p),free=150+16*row.ext-base.area;
   for(const o of row.layout)if(o.active<=row.clock+1e-8&&!o.reserve&&['H','P','C','D'].includes(B[o.id].type))groups.set(o.id,[...(groups.get(o.id)||[]),o]);
   const horizon=Math.min(5,Math.max(1,Math.floor(dt/12))),w=[1/Math.max(100000,row.stock[0]+base.prod[0]*horizon),1/Math.max(75000,row.stock[1]+base.prod[1]*horizon),1.5/Math.max(500,row.stock[2]+base.prod[2]*horizon)];
   const options={economy:[],mixed:[],aq:[],military:[]},removals=[[]],used=new Set();
   function addRem(rem){const key=rem.map(o=>o.uid).sort((a,b)=>a-b).join(',');if(!used.has(key)){used.add(key);removals.push(rem);}}
   for(const [id,os] of groups){for(const n of new Set([1,Math.min(3,os.length),Math.min(6,os.length),Math.min(12,os.length)]))addRem(os.slice(0,n));}
   // A group of inexpensive buildings may free enough space for a more valuable combination.
   const small=[...groups].filter(([id])=>['H','P'].includes(B[id].type)).sort((a,b)=>(B[a[0]].pc+B[a[0]].ps)/B[a[0]].area-(B[b[0]].pc+B[b[0]].ps)/B[b[0]].area).slice(0,4);
   for(let i=0;i<small.length;i++)for(let j=i+1;j<small.length;j++)addRem([...small[i][1].slice(0,2),...small[j][1].slice(0,2)]);
   const side=iqPreferredSide({...p,iqDecorRed:base.red,iqDecorBlue:base.blue},2).side;
   const future=Math.min(p.hours-1,row.t+24),pp={...p,manualVictory:0,iqDecorRed:base.red,iqDecorBlue:base.blue};
   const metric=(red,blue)=>{let a=iqManualAdvice(future,{...pp,iqDecorRed:red,iqDecorBlue:blue})[0];return a.win*8-a.loss;};
   let initialMilitary=null;const metricCache=new Map();
   const decor=militaryMode?IQ_DECOR_IDS.filter(id=>B[id][side]>0).sort((a,b)=>B[b][side]/(B[b].cost[0]+B[b].cost[1]+B[b].cost[2]*100)-B[a][side]/(B[a].cost[0]+B[a].cost[1]+B[a].cost[2]*100)).slice(0,3):[];
   function consider(rem,restStat,cash,space,adds,kind){
     const n=adds.reduce((a,x)=>a+x[1],0),cost=adds.reduce((a,[id,n])=>sum(a,B[id].cost,n),[0,0,0]);if(cost.some((x,i)=>x>cash[i]+1e-8)||adds.reduce((a,[id,n])=>a+B[id].area*n,0)>space)return;
     const list=adds.flatMap(([id,n])=>Array.from({length:n},()=>({id}))),st=adjusted(restStat,[],list,p);
     if(st.free<0||restStat.free+list.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0)return;
     let net=cost.map((x,i)=>x-(cash[i]-row.stock[i])),econ=st.prod.reduce((a,x,i)=>a+(x-base.prod[i])*w[i]*horizon,0)-net.reduce((a,x,i)=>a+x*w[i],0);
     const aq=adds.reduce((a,[id,n])=>a+n*B[id].qa*Math.max(0,dt-buildHours(id,p)),0)-rem.reduce((a,o)=>a+B[o.id].qa*dt,0);
     let merit=(kind==='economy'||kind==='mixed')?econ+aq/Math.max(35000,(p.qaRate+p.bonusAQ)*24):aq/3500+econ*1.5;
     if(kind==='military'){
       if(initialMilitary===null)initialMilitary=metric(base.red,base.blue);
       const key=st.red+'|'+st.blue;let m=metricCache.get(key);if(m===undefined){m=metric(st.red,st.blue);metricCache.set(key,m);}
       const benefit=m-initialMilitary;if(benefit<=.01)return;
       merit=benefit*Math.max(1,(p.qaRate+p.bonusAQ+base.qa)*Math.min(dt,48)/p.combatCost)/8+aq/3500+econ;
     }
     if(merit<=0)return;const counts=new Map();for(let o of rem)counts.set(o.id,(counts.get(o.id)||0)+1);
     options[kind].push({merit,project:{t:row.t,remove:[...counts],add:adds,deferred:true}});
   }
   for(const rem of removals){
     const rest=adjusted(base,rem,[],p),space=free+rem.reduce((a,o)=>a+B[o.id].area,0),cash=rem.reduce((a,o)=>sum(a,refund(B[o.id])),[...row.stock]);if(rest.free<0||space<1)continue;
     // Include all cultural buildings, and economic investments which can pay before the end.
     const ids=dt>36?[...Array.from({length:27},(_,i)=>i),...decor]:[18,19,20,21,22,23,24,25,26,...decor];
     for(const id of ids){const b=B[id],max=Math.min(20,Math.floor(space/b.area),...b.cost.map((c,i)=>c>0?Math.floor(cash[i]/c):Infinity));if(max<1||buildHours(id,p)>=dt)continue;
       if(b.type==='D'&&rem.length&&rem.some(o=>B[o.id].type==='C')&&dt>48)continue;
       for(const n of new Set([1,Math.min(max,3),max]))consider(rem,rest,cash,space,[[id,n]],b.type==='D'?'military':b.type==='C'?'aq':'economy');
     }
     if(dt>36&&space>=10){
       // Coupled housing and production: global multipliers are valued together, not individually.
       for(const [a,b] of [[2,9],[0,10],[3,13],[6,15],[2,13],[3,10],[0,9],[6,13]]){
         for(const n of [1,2,3]){if(buildHours(a,p)>=dt||buildHours(b,p)>=dt)continue;consider(rem,rest,cash,space,[[a,n],[b,n]],'mixed');}
       }
     }
   }
   for(const [kind,arr] of Object.entries(options)){arr.sort((a,b)=>b.merit-a.merit);let kept=0;for(const x of arr.slice(0,32)){const rem=[];for(const [id,n] of x.project.remove)rem.push(...(groups.get(id)||[]).slice(0,n));const rest=row.layout.filter(o=>!rem.includes(o)),adds=x.project.add.flatMap(([id,n])=>Array.from({length:n},()=>({id})));if(stat(rest,p,row.clock,true).free+adds.reduce((a,o)=>a+Math.min(0,B[o.id].pop),0)<0||!pack([...rest,...adds],row.ext,{...p,hallX:row.hall[0],hallY:row.hall[1]},true))continue;ranked.push({...x,kind});if(++kept===2)break;}}
 }
 // Preserve proposals from different visits and different economic/military objectives.
 const queues=['economy','aq','military','mixed'].map(k=>ranked.filter(x=>x.kind===k).sort((a,b)=>b.merit-a.merit));
 const out=[];for(let i=0;i<24;i++)for(const q of queues)if(q[i])out.push({...root,freeSearch:true,projects:[...(root.projects||[]),q[i].project].sort((a,b)=>a.t-b.t)});
 return out;
}
function idealDecorAdvice(p,row){
 const st=row.st,side=iqPreferredSide({...p,iqDecorRed:st.red||0,iqDecorBlue:st.blue||0},2).side,t=Math.min(p.hours-1,row.t+24),pp={...p,manualVictory:0,iqDecorRed:st.red||0,iqDecorBlue:st.blue||0};
 const base=iqManualAdvice(t,pp)[0];if(base.win>=1&&base.loss<=.05)return null;
 const free=150+16*row.ext-row.layout.reduce((a,o)=>a+B[o.id].area,0);let best=null;
 for(const id of IQ_DECOR_IDS.filter(id=>B[id][side]>0)){const b=B[id],max=Math.min(16,Math.floor(free/b.area),...b.cost.map((c,i)=>c?Math.floor(row.stock[i]/c):Infinity));for(const n of new Set([1,Math.min(4,max),max])){if(n<1||n>max)continue;
 let a=iqManualAdvice(t,{...pp,iqDecorRed:pp.iqDecorRed+b.red*n,iqDecorBlue:pp.iqDecorBlue+b.blue*n})[0];let gain=(a.win-base.win)*8+base.loss-a.loss;if(gain<=.05)continue;let rank=gain/(1+b.cost.reduce((s,x,i)=>s+x*[1,1,100][i],0)*n/200000);
 if((!best||rank>best.rank)&&pack([...row.layout,...Array.from({length:n},(_,i)=>({id,uid:100000+i}))],row.ext,p,true))best={name:b.name,n,bonus:b[side]*n,win:a.win,loss:a.loss,baseWin:base.win,baseLoss:base.loss,rank};
 }}
 return best;
}

async function unifiedSearch(p,budget,evaluate,onProgress=()=>{},stopped=()=>false,seeds=[]){
 const archive=[],seen=new Set(),families=iqAdaptiveFamilies(p);let best=null,anchor=null,attempts=0,valid=0,rejected=0,guided=[],guidedIndex=0;const cmp=(a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0;
 const exec=evaluate|| (async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 function retain(v){let key=signature14(v)+'|'+v.quantum.points;const idx=archive.findIndex(a=>a.key===key);if(idx<0)archive.push({...v,key});else if(cmp(v,archive[idx])<0)archive[idx]={...v,key};archive.sort(cmp);archive.length=Math.min(32,archive.length);}
 for(let i=0;i<budget&&!stopped();){let jobs=[];for(let n=0;n<Math.min(4,budget-i);n++){let k=i+n,f=iqAdaptiveFamily(families,k,budget),base=k<seeds.length?seeds[k]:freeCandidate(p,k,f.archive.length?f.archive:archive,f.champ||anchor),pol=k<seeds.length?base:iqAdaptiveCandidate(p,f.mask,k,f.attempts,base);f.attempts++;let key=JSON.stringify(pol);if(seen.has(key))pol=iqAdaptiveCandidate(p,f.mask,k+100003,f.attempts,freeCandidate(p,k+100003,archive,anchor));seen.add(JSON.stringify(pol));jobs.push({i:k,pol,mask:f.mask});}
 const answers=await exec(jobs);attempts+=jobs.length;i+=jobs.length;for(let a of answers){if(!a?.v||!validOutcome(a.v)){rejected++;continue;}valid++;retain(a.v);const f=families.find(f=>f.mask===iqAdaptiveMask(a.v.basePol||a.v.pol))||families[0];f.rawBest=Math.max(f.rawBest,a.v.quantum.points);f.archive.push(a.v);f.archive.sort(cmp);f.archive.length=Math.min(6,f.archive.length);if(!f.champ||cmp(a.v,f.champ)<0){try{let d=iqAdaptiveCertify(p,sim(p,a.v.basePol||a.v.pol,true));if(d.quantum.points===a.v.quantum.points){f.champ=d;if(!best||cmp(d,best)<0){best=d;anchor=d;}}}catch(e){}}}
 
 await onProgress({attempts,valid,rejected,best});
 }
 for(const f of families)for(const v of f.archive.slice(0,2)){try{const d=iqAdaptiveCertify(p,sim(p,v.basePol||v.pol,true));if(!best||cmp(d,best)<0)best=d;}catch(e){}}return {best,archive,attempts,valid,rejected};
}


async function refineUnified(p,original,budget,evaluate,onProgress=()=>{},stopped=()=>false){
 const exec=evaluate||(async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 let best=original,attempts=0,accepted=0,valid=0,decorTrials=0,decorValid=0,mixedTrials=0,errors=[],seen=new Set(),pending=[];
 function refresh(){
   const root=best.basePol||best.pol,plans=guidedProjects(p,best);
   if(Number(p.strategyMode)!==1&&Number(p.manualVictory)===0) {
     const paired=[];
     for(const [start,horizon,balance,forecast] of [[48,96,.65,false],[72,72,1,true],[48,96,.8,true],[96,72,.65,false],[144,72,0,false],[96,72,0,false],[48,72,0,false]]){
       paired.push({...root,milDecor:0,persistentDecor:{start,horizon,max:32,reserve:.8,winValue:50000,economy:.45,sellHours:72},milReliable:40000,milRescue:true,...(balance?{milBalance:balance}:{}),...(forecast?{milForecast:{start:48,reserve:1,weight:.8}}:{}),lateCombat:{start:Math.max(0,p.hours-96),decor:false,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true}});
     }
     plans.unshift(...paired);for(let mode of [1,2,3])plans.push({...root,milDecor:mode,milReliable:40000,milRescue:true,milForecast:{start:Math.max(0,p.hours-120),reserve:1,weight:.8},lateCombat:{start:Math.max(0,p.hours-72),decor:true,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true}});
   }
   for(let mode of [1,2,3])plans.push({...root,fillMode:mode});
   pending=plans.filter(z=>!seen.has(JSON.stringify(z)));
 }
 refresh();
 while(attempts<budget&&pending.length&&!stopped()){
   const jobs=pending.splice(0,Math.min(4,budget-attempts)).map((pol,i)=>({i:attempts+i,pol}));
   for(let job of jobs){seen.add(JSON.stringify(job.pol));if(job.pol.persistentDecor||job.pol.projects?.some(x=>x.add.some(([id])=>B[id].type==='D'))||job.pol.milForecast&&job.pol.milDecor)decorTrials++;if(job.pol.projects?.some(x=>x.add.length>1))mixedTrials++;}
   let ans=await exec(jobs);attempts+=jobs.length;let improved=false;
   for(let a of ans){if(!a?.v||!validOutcome(a.v)){if(errors.length<4)errors.push(a?.error||'invalide');continue;}valid++;
   if(a.v.pol.persistentDecor||a.v.pol.projects?.some(x=>x.add.some(([id])=>B[id].type==='D'))||a.v.pol.milForecast&&a.v.pol.milDecor)decorValid++;
   if(!betterOutcome(a.v,best,p))continue;
   try{let d=sim(p,a.v.pol,true);if(validOutcome(d)&&d.quantum.points===a.v.quantum.points&&betterOutcome(d,best,p)){best=d;accepted++;improved=true;}}catch(e){}
   }
   if(improved)refresh();
   await onProgress({attempts,budget,best,valid,accepted});
 }
 return {best,attempts,accepted,valid,decorTrials,decorValid,mixedTrials,errors};
}


function unifiedShardPlans(p,original){
 const root=original.basePol||original.pol,maxExt=Math.min(p.shards,affordableShards(p)),ext=root.shardPlan?.ext??maxExt,plans=[],seen=new Set();
 if(original.branch?.length)return [];
 const add=(e,mode,start,price=.001,alloyWeight=1,order=31,visitOnly=null,totalFraction=1)=>{
   if(e<0||e>maxExt||p.shardBudget-p.obstacleReserve-SHARD_TOTAL[e]<(mode===1?50:mode===2?50:50))return;
   const shardPlan={ext:e,mode,tier:0,joint:true,order,start,until:p.hours,day1:1,day3:1,totalFraction,price,future:.75,chain:true,repeat:true,noT2:true,alloyWeight};
   if(visitOnly)shardPlan.visitOnly=visitOnly;
   const key=JSON.stringify(shardPlan);if(seen.has(key))return;seen.add(key);plans.push({...root,shardPlan});
 };
 // Same budget: compare existing extension allocation and release one or more extensions.
 const extOptions=[...new Set([ext,Math.max(0,ext-1),maxExt,Math.max(0,maxExt-1),Math.max(0,ext-2),Math.floor(maxExt/2),0])];
 for(let e of extOptions){add(e,2,48,.0003,2);add(e,3,48,.001,1);}
 for(let e of extOptions){add(e,2,0,.001,1);add(e,1,48);add(e,2,96,.0003,3);add(e,3,96,.0005,2);}
 // Try a single real session with the greatest useful economic production per shard.
 const times=(original.history||[]).filter(v=>v.t<p.hours-12).map(v=>{
   const st=v.active||v.st,score=v.layout.reduce((m,o)=>{const b=B[o.id];if(!['H','P'].includes(b.type)||o.active>v.clock+1e-8)return m;const y=harvestYield(b,st),fee=[0,50,75,95][b.tier];return Math.max(m,(y[0]/1000+y[1]/1000+2*y[2])/fee);},0);
   return {t:v.t,score:score*Math.min(1,(p.hours-v.t)/96)};
 }).sort((a,b)=>b.score-a.score).slice(0,6);
 for(let {t} of times){add(ext,2,0,.0003,2,31,[t]);add(Math.max(0,ext-1),3,0,.0005,2,31,[t]);}
 return plans;
}
async function refineUnifiedShards(p,original,budget,evaluate,onProgress=()=>{},stopped=()=>false){
 const exec=evaluate||(async jobs=>jobs.map(j=>{try{return {i:j.i,v:sim(p,j.pol,false)}}catch(e){return {i:j.i,error:e.message}}}));
 const plans=unifiedShardPlans(p,original),limit=Math.min(budget,plans.length);let best=original,attempts=0,valid=0,paid=0,accepted=0,validation=0,rows=[];
 for(let i=0;i<limit&&!stopped();i+=4){
   const jobs=plans.slice(i,Math.min(i+4,limit)).map((pol,j)=>({i:i+j,pol})),answers=await exec(jobs);attempts+=jobs.length;
   for(const a of answers){if(!a?.v||!validOutcome(a.v))continue;valid++;const v=a.v;if(v.shardSpend.construction+v.shardSpend.production>0)paid++;if(betterOutcome(v,best,p))rows.push(v);}
   await onProgress({attempts,limit,best,valid,paid,accepted,validation});
 }
 rows.sort((a,b)=>betterOutcome(a,b,p)?-1:betterOutcome(b,a,p)?1:0);
 for(const x of rows){if(stopped()||!betterOutcome(x,best,p))break;
   try{const v=sim(p,x.pol,true);validation++;if(!validOutcome(v)||!betterOutcome(v,best,p)||v.quantum.points!==x.quantum.points)continue;
     if(v.shardSpend.production+v.shardSpend.construction===0){best=v;accepted++;continue;}
     // Control with exactly the same policy and extension budget, but no paid accelerations.
     const control=sim(p,{...x.pol,shardPlan:{...x.pol.shardPlan,totalFraction:0}},true);validation++;
     if(!validOutcome(control))continue;
     if(betterOutcome(control,best,p))best=control;
     if(v.quantum.points>control.quantum.points&&v.quantum.points>best.quantum.points){best=v;accepted++;}
   }catch(e){}
 }
 await onProgress({attempts,limit,best,valid,paid,accepted,validation});
 return {best,attempts,valid,paid,accepted,validation};
}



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


function iqAdaptiveMask(pol){return Number(!!pol.v2Shard)+2*Number(!!pol.aqTransition)+4*Number(!!pol.v2Military);}
function iqAdaptiveCandidate(p,mask,i,local,base,start=0){
 const donation=Number(p.strategyMode)===1,experimental=true;
 const dates=mainSchedule(p).filter(t=>t>=start-1e-7&&t<p.hours-12),modes=['progressive','aggressive','hybrid','flexible'],maxExt=Math.min(p.shards,affordableShards(p));
 if(!dates.length)dates.push(start);
 const copy=x=>iqCopyState(x),maskOf=pol=>Number(!!pol.v2Shard)+2*Number(!donation&&!!pol.aqTransition)+4*Number(!donation&&!!pol.v2Military);
 const originalTransform=(pol,i)=>{if(!experimental)return pol;const z={...pol};delete z.v2Opening;delete z.v2Windows;const mode=i%8;if(mode===0||mode===3)return z;const configs=[{from:0,until:72,horizon:4,alloy:1.5,swap:false},{from:0,until:120,horizon:6,alloy:2,swap:true},{from:12,until:96,horizon:5,alloy:2.5,swap:true},{from:24,until:120,horizon:6,alloy:2,swap:true}];z.v2Opening=configs[Math.floor(i/8+mode)%configs.length];if(mode===7&&i>=24){let t=[48,72,96,120,144,168][Math.floor(i/8)%6];z.v2Windows=[{from:t,until:t+12,delta:{cost:Math.max(.05,z.cost*.8),limit:Math.max(24,z.limit)},rank:0,horizon:3,reserve:0,delayUntil:t,balance:.65}];}return z;};

 function clean(z,mask){
 z={...z};
 if(!(mask&1))delete z.v2Shard;
 if(!(mask&2))delete z.aqTransition;
 if(!(mask&4))delete z.v2Military;
 if(z.stages)z.stages=z.stages.map(x=>({...x,pol:clean(x.pol,mask)}));
 return z;
}

 function candidate(mask,i,local,base,exact=false){
 const r=rng((981723+Math.imul(i+1,11939)+mask*824531)>>>0),pick=a=>a[Math.floor(r()*a.length)],chance=x=>r()<x;
 let z=clean(copy(base),mask),prior=maskOf(z);
 if(exact&&prior===mask)return z;
 if(!exact&&local%7===0)z=clean(originalTransform(z,i),mask);
 // Root-level feature bits are independent. Retain proven parameters on most inherited candidates,
 // but mutate independently so a strong family cannot permanently fix its first chosen schedule.
 if(mask&2){
  if(!z.aqTransition||chance(.45)){
   const ext=z.shardPlan?.ext??maxExt,options={reserve:pick([.65,.85,1,1.2,1.5]),buffer:pick([0,150000,250000,750000,1500000]),extensionCash:pick([0,150000,300000]),cashMin:pick([0,50000,100000]),batch:pick([12,16,24,32]),strength:pick([.5,1,2,4]),horizon:pick([2,4,6]),t3Only:chance(.3),resourceCap:chance(.2)?Math.max(0,p.maxGoods-pick([1,2,3])):p.maxGoods};
   if(!(mask&1)&&chance(.2))options.shardExt=Math.max(0,ext-pick([0,1,2]));
   z=iqAQTransitionPolicy(p,z,pick(dates),pick(modes),options);
  }
 }else delete z.aqTransition;
 if(mask&1){
  if(!z.v2Shard||chance(.45)){
   const ext=chance(.55)?pick(Array.from({length:maxExt+1},(_,j)=>j)):Math.max(0,Math.min(maxExt,(z.shardPlan?.ext??maxExt)+pick([-2,-1,0,1,2])));
   z.v2Shard={discount:pick([.5,.75,1]),horizon:pick([2,4,6]),reinvest:pick([.5,1,1.5])};
   z.shardPlan={ext,mode:pick([2,2,3,3,1]),joint:true,order:pick([31,5,21,28]),start:pick([0,12,24,36,48,72]),until:p.hours,day1:pick([.25,.5,.75,1]),day3:pick([.65,.85,1]),totalFraction:pick([.5,.75,1,1]),price:pick([.00025,.0005,.001,.002]),future:pick([.5,.75,1]),chain:true,repeat:true,noT2:true,alloyWeight:pick([1,2,3])};
   z.shardPlan.day3=Math.max(z.shardPlan.day1,z.shardPlan.day3);
  }else if(!z.shardPlan?.joint||!z.shardPlan.mode){
   z.shardPlan={...(z.shardPlan||{}),ext:z.shardPlan?.ext??maxExt,mode:2,joint:true,order:31,start:0,until:p.hours,day1:1,day3:1,totalFraction:1,price:.0005,future:.75,chain:true,repeat:true,noT2:true,alloyWeight:2};
  }
 }else delete z.v2Shard;
 if(mask&4){
  if(!z.v2Military||!z.persistentDecor||!z.milForecast||chance(.45)){
   const start=pick([24,36,48,60,72,84,96,120,144]),horizon=pick([48,72,96,144,192]);
   z.v2Military={bufferLots:pick([0,1,2]),winPriority:pick([1,2,4])};
   z.persistentDecor={start,horizon,max:pick([12,24,36,48]),reserve:pick([.65,.85,1,1.2]),winValue:pick([35000,50000,75000,100000]),economy:pick([.3,.5,.75]),sellHours:pick([48,72,96,120])};
   z.milForecast={start:Math.max(0,start-24),reserve:pick([.8,1,1.2]),weight:pick([.5,1,1.5,2])};
   z.milBalance=pick([.55,.8,1,1.25]);
   z.milDecor=0;z.milReliable=40000;z.milRescue=true;
   z.lateCombat={start:Math.max(0,p.hours-96),decor:false,canon:true,forceCanon:false,extensions:1,reserve:.25,liquidate:true};
  }
 }else delete z.v2Military;
 return clean(z,mask);
}

 return candidate(mask,i,local,base,false);
}
function iqAdaptiveFamilies(p){return (Number(p.strategyMode)===1?[0,1]:[0,1,2,3,4,5,6,7]).map(mask=>({mask,attempts:0,rawBest:0,champ:null,archive:[]}));}
function iqAdaptiveFamily(families,total,budget){
 const floor=Math.max(1,Math.min(400,Math.floor(budget*.64/families.length))),under=families.filter(f=>f.attempts<floor);
 if(under.length)return under.sort((a,b)=>a.attempts-b.attempts||a.mask-b.mask)[0];
 const top=Math.max(1,...families.map(f=>f.champ?.quantum.points??f.rawBest));
 const merit=f=>(.85*(f.champ?.quantum.points??f.rawBest)+.15*f.rawBest)/top+.035*Math.sqrt(Math.log(total+1)/Math.max(1,f.attempts));
 return [...families].sort((a,b)=>merit(b)-merit(a)||a.attempts-b.attempts||a.mask-b.mask)[0];
}
function iqAdaptiveCertify(p,r,start=0,old=null){
 if(old)r=lockRecalcHistory(old,r,start);
 if(!validOutcome(r)||!r.history.every((h,i)=>h.t<start-1e-7||(hallGeometryValid(h,p)&&hallGeometryValid(h.beforePlan,p)&&iqCityBoundary(r,i))))throw Error('Parcours non réalisable : géométrie ou continuité.');
 return iqEconomicCertify(p,r,start);
}
function iqAdaptiveChoose(p,candidates,start=0,old=null){
 let best=null,errors=[];
 for(const c of candidates){if(!c)continue;try{const r=iqAdaptiveCertify(p,typeof c==='function'?c():c,start,old);if(!best||betterOutcome(r,best,p))best=r;}catch(e){errors.push(e.message);}}
 if(!best)throw Error(errors[0]||'Aucun parcours validé.');
 return {...best,adaptiveRevision:2};
}
async function iqAdaptiveResume(p,r,v,edit,base,prefix,total=48,progress=()=>{}){
 const families=iqAdaptiveFamilies(p),start=v.t,oldAt=(r.branch||[]).find(e=>Math.abs(e.t-start)<1e-7),active=(r.branch||[]).filter(e=>e.t<=start+1e-7&&e.pol).at(-1)?.pol||stageAt(base,start);
 let best=null,errors=[],raw=[],tested=0;
 const accept=(d,f)=>{if(!f.champ||betterOutcome(d,f.champ,p))f.champ=d;if(!best||betterOutcome(d,best,p))best=d;};
 const certify=(root,branch,f)=>{try{const d=iqAdaptiveCertify(p,sim(p,root,true,branch),start,r);accept(d,f);return d;}catch(e){errors.push(e.message);return null;}};
 const fbase=families.find(f=>f.mask===iqAdaptiveMask(base))||families[0];
 const real=edit.real||{},a=v.arrival,same=(x,y)=>!x||x.every((z,j)=>z==null||z===y?.[j]);
 if(!edit.city&&!edit.orders?.some(o=>o.mode!=='auto'||o.qty!=null||o.keep)&&r.economicRevision===1&&same(real.stock,a.stock)&&same(real.troops,a.troops)&&same(real.resources,a.resources)&&(real.aq==null||real.aq===a.aq)&&(real.points==null||real.points===a.points)){try{accept(iqAdaptiveCertify(p,r,start,r),fbase);}catch(e){errors.push(e.message);}}
 certify(base,[...prefix,{...(oldAt||{}),...edit,...(oldAt?.pol?{pol:oldAt.pol}:{})}],fbase);fbase.attempts++;tested++;
 const seed={...base,...active,stages:[],anchorHall:base.anchorHall};
 for(const k of ['projects','endSwaps','postRules','conservationRules','conservationHarvest','simplifyVisits','skipShortVisits','voluntaryWait','targetInvest'])delete seed[k];
 const city=edit.city?iqCityPlan(edit.city,p,start):iqCityExpected(r,r.history.indexOf(v),r.branch,p);
 const protectedBuildings=(city.layout||[]).filter(o=>B[o.id].type==='C'&&B[o.id].qa>0&&o.active<=start/p.interval+1e-7).sort((a,b)=>B[b.id].qa-B[a.id].qa||a.uid-b.uid);
 for(let i=1;i<total;i++){
  const f=iqAdaptiveFamily(families,tested,total),parent=f.champ?.basePol||best?.basePol||seed;
  let root=iqAdaptiveCandidate(p,f.mask,62000+i,f.attempts,i<5?seed:{...seed,...evolutionary(62000+i,p,parent,seed),stages:[]},start);
  root.anchorHall=base.anchorHall;root.fixedResourceIds=p.fixedResourceIds||base.fixedResourceIds;
  const variant=i%6;
  if(variant>0&&variant<5&&protectedBuildings.length){
   const keep=variant===1?protectedBuildings.length:variant===2?Math.ceil(protectedBuildings.length*.75):variant===3?Math.ceil(protectedBuildings.length*.5):protectedBuildings.length;
   root={...root,qBias:Math.max(root.qBias||0,[0,3,4,6,8][variant]),conservationRules:protectedBuildings.slice(0,keep).map(o=>({verb:'sell',uid:o.uid,id:o.id,from:start,to:Math.min(p.hours,start+(variant===4?48:24))}))};
  }
  if(Number(p.strategyMode)===1)root={...root,donationReserveFactor:[.35,.65,1,1.5,2,3][i%6],donationSpendEarly:[.35,.6,.85,1][Math.floor(i/6)%4],donationPriority:['auto','coins','supplies'][i%3]};
  const branch=[...prefix,{...edit,pol:root,...(Number(p.strategyMode)===1?{futureSeed:0}:{})}];
  f.attempts++;tested++;
  try{const x=sim(p,root,false,branch);if(!validOutcome(x))throw Error('Résultat invalide');
   const prior=f.rawBest;f.rawBest=Math.max(prior,x.quantum.points);raw.push({root,branch,points:x.quantum.points,f});
   if(!f.champ||x.quantum.points>prior)certify(root,branch,f);
  }catch(e){errors.push(e.message);}
  if(i%2===0||i===total-1)await progress(tested,total,best?.quantum.points);
 }
 for(const c of raw.sort((a,b)=>b.points-a.points).slice(0,8))if(!best||c.points>=best.quantum.points)certify(c.root,c.branch,c.f);
 if(!best)throw Error('Aucun recalcul validé. '+(errors[0]||'Vérifiez votre colonie.'));
 return {best:{...best,adaptiveRevision:2},tested,errors};
}

