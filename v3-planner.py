"""Integer multi-period construction planner. Candidate generator, NOT an upper bound.
First action is checked by the unchanged JS simulator, including geometry and combat.
Input: JSON on stdin; output: JSON list of proposed transaction bundles.
"""
import json,sys,math,time
import numpy as np
from scipy.optimize import milp,Bounds,LinearConstraint
from scipy.sparse import coo_matrix

class Model:
 def __init__(self):
  self.lb=[];self.ub=[];self.c=[];self.integer=[];self.rows=[];self.lo=[];self.hi=[]
 def var(self,ub,obj=0,integer=False,lb=0):
  i=len(self.c);self.lb.append(lb);self.ub.append(ub);self.c.append(obj);self.integer.append(int(integer));return i
 def row(self,d,lo=-np.inf,hi=np.inf):
  self.rows.append(d);self.lo.append(lo);self.hi.append(hi)
 def solve(self,sec):
  r=[];c=[];v=[]
  for j,d in enumerate(self.rows):
   for i,x in d.items():
    if x:r.append(j);c.append(i);v.append(x)
  A=coo_matrix((v,(r,c)),shape=(len(self.rows),len(self.c))).tocsc()
  return milp(np.array(self.c),integrality=np.array(self.integer),bounds=Bounds(self.lb,self.ub),constraints=LinearConstraint(A,self.lo,self.hi),options={"time_limit":sec,"mip_rel_gap":.03})
def add(d,i,x):
 if x:d[i]=d.get(i,0)+x

def propose(req,task):
 B=req['buildings'];p=req['profile'];rows=req['rows'];start=task['start'];r0=rows[start]
 remain=rows[start:];h=min(len(remain),task['horizon']);remain=remain[:h];K=len(B)
 if h<1:return None
 mode=task['mode'];opening=bool(task.get('opening'));m=Model();scale=[1000,1000,1]
 now=np.array(r0['counts']);sellable=np.array(r0['sellable']);area=np.array([b['area'] for b in B])
 pop=np.array([b['pop'] for b in B]);happy=np.array([b['happy'] for b in B]);pos=np.maximum(pop,0);neg=np.maximum(-pop,0)
 cost=np.array([b['cost'] for b in B],dtype=float);refund=np.floor(cost*.25)
 if not p.get('refundAlloy',True):refund[:,2]=0
 # Future economic production uses a conservative forecast based on observed
 # satisfaction and boosters. The existing engine recomputes exact values.
 # The modes trade off early production, AQ and preservation of military cash.
 parameters={
  'balanced':(1.0,1.0,.90,1.0),
  'economy':(1.7,.85,.85,1.0),
  'aq':(.65,1.25,1.0,.8),
  'supplies':(1.3,1.0,.95,1.0),
  'military':(.85,1.0,.95,1.2),
 }
 econ,aqw,harvestFactor,reserveFactor=parameters[mode]
 shadow=np.array([1/max(100000,r0['stock'][0]+r0['prod'][0]*2),1/max(80000,r0['stock'][1]+r0['prod'][1]*2),1/max(300,r0['stock'][2]+r0['prod'][2]*2)])
 if mode=='supplies':shadow[1]*=2.2
 military=req.get('militaryMerit',{})
 # Values below are a ranking heuristic. Never use as a certified IQ bound.
 n=[];buy=[];sell=[];stock=[]
 for t,r in enumerate(remain):
  dt=min(12,max(0,p['hours']-r['t']));future=p['hours']-r['t'];cap=max(0,r['area']-r['fixedArea']-(task.get('spaceBuffer',0) if t==0 else 0))
  maxn=[int(cap//a) for a in area]
  discrete=(t==0 or task.get('allInteger',True))
  n.append([m.var(maxn[b],obj=-aqw*B[b]['qa']*dt/3500-(military.get(str(B[b]['id']),0)*min(1,dt/48) if mode=='military' else 0),integer=discrete) for b in range(K)])
  buy.append([m.var(min(40,maxn[b]) if B[b]['build']<future and (t or B[b]['id'] not in r0.get('blockedIds',[])) else 0,obj=.004+(.02 if t==0 else .004),integer=discrete) for b in range(K)])
  sell.append([m.var(int(sellable[b]) if t==0 else maxn[b]+40,obj=.008,integer=discrete) for b in range(K)])
  # Stock is in units of 1000 coins/supplies or 1 alloy.
  stock.append([m.var(1e8,obj=0) for k in range(3)])
  m.row({n[t][b]:float(area[b]) for b in range(K)},hi=cap)
  # Housing currently under construction cannot immediately cover new workers.
  m.row({n[t][b]:float(-pop[b]) for b in range(K)},hi=r['fixedFree'])
  # Preserve a reasonable satisfaction target to avoid fictitious harvests.
  if p['hours']-r['t']>24 and mode!='military':
   target=min(2,max(0,r['ratio']*(.75 if mode=='aq' else 1.0)))
   m.row({n[t][b]:float(target*pos[b]-happy[b]) for b in range(K)},hi=r['fixedHappy']-target*r.get('fixedPop',0))
  for b in range(K):
   d={n[t][b]:1,buy[t][b]:-1,sell[t][b]:1}
   if t:add(d,n[t-1][b],-1)
   m.row(d,lo=0 if t else now[b],hi=0 if t else now[b])
   if t:m.row({sell[t][b]:1,n[t-1][b]:-1},hi=0)
   if B[b]['qa']:
    # Correct for construction time on newly built cultural buildings.
    m.c[buy[t][b]]+=aqw*B[b]['qa']*min(dt,B[b]['build'])/3500
  if t==0:
   d={sell[t][b]:float(pop[b]) for b in range(K) if pop[b]}
   m.row(d,hi=r0['free'])
   # Respect active housing remaining after sales before new workers are built.
   for b in range(K):add(d,buy[t][b],float(neg[b]-(pos[b] if opening and B[b]['tier']==1 else 0)))
   m.row(d,hi=r0['free'])
   # No-op is always possible; do not artificially forbid keeping current city.
  # Budget transitions; income occurs at future main visits, never at t=0.
  for k in range(3):
   d={stock[t][k]:1}
   for b in range(K):add(d,buy[t][b],cost[b,k]/scale[k]);add(d,sell[t][b],-refund[b,k]/scale[k])
   if t:
    add(d,stock[t-1][k],-1)
    # Forecast the harvest from the previous composition. For T3 additions,
    # first ordinary collection cannot occur before construction + 10h.
    f=harvestFactor*max(.2,r['multipliers'][k])
    for b in range(K):
     y=B[b]['prod'][k]*f/scale[k]
     add(d,n[t-1][b],-y)
     if B[b]['build']+10>remain[t]['t']-remain[t-1]['t']+1e-6:add(d,buy[t-1][b],y)
    fixed_cost=reserveFactor*r['externalSpend'][k]
    rhs=(req['hall'][k]-fixed_cost)/scale[k]
   else:rhs=r0['stock'][k]/scale[k]
   m.row(d,lo=rhs,hi=rhs)
  # At the end of a short window, value continuing production and reserves.
  if t==h-1:
   tail=max(0,p['hours']-r['t']-dt)
   for b in range(K):
    prod=sum(B[b]['prod'][k]*shadow[k]*max(.2,r['multipliers'][k]) for k in range(3))
    # Short horizon gets terminal value; full horizon does not reward surplus.
    m.c[n[t][b]]-=econ*min(4,tail/12)*prod
    m.c[n[t][b]]-=aqw*B[b]['qa']*tail*.70/3500
   for k in range(3):m.c[stock[t][k]]-=econ*shadow[k]*scale[k]*(.8 if tail>12 else .015)
 # A small value for production across the horizon helps explore economy before AQ.
 for t,r in enumerate(remain):
  for b in range(K):
   prod=sum(B[b]['prod'][k]*shadow[k]*max(.2,r['multipliers'][k]) for k in range(3))
   m.c[n[t][b]]-=econ*prod*.18*min(1,max(0,p['hours']-r['t']-12)/48)
 # Avoid proposing exactly the same net first-stage change after a geometry rejection.
 # A signed disjunction forces at least one net quantity to differ by one unit.
 for rejected in task.get('excluded',[]):
  old={int(i):int(q) for i,q in rejected}
  flags=[]
  for b in range(K):
   bound=int(max(1,now[b]+40+maxn[b]))
   want=old.get(B[b]['id'],0)
   up=m.var(1,integer=True);down=m.var(1,integer=True);flags.extend([up,down])
   m.row({buy[0][b]:1,sell[0][b]:-1,up:-bound},lo=want+1-bound)
   m.row({buy[0][b]:1,sell[0][b]:-1,down:bound},hi=want-1+bound)
   m.row({up:1,down:1},hi=1)
  m.row({i:1 for i in flags},lo=1)
 z=m.solve(req.get('seconds',12))
 out={'start':start,'t':r0['t'],'mode':mode,'horizon':h,'status':int(z.status),'message':str(z.message),'vars':len(m.c),'constraints':len(m.rows),'gap':None}
 gap=getattr(z,'mip_gap',None)
 if gap is not None and np.isfinite(gap):out['gap']=float(gap)
 if z.x is None:return out
 def count(i):return max(0,int(round(z.x[i])))
 # Net simultaneous buy/sell of one type is redundant and can be dropped.
 rem=[];adds=[]
 for b in range(K):
  d=count(buy[0][b])-count(sell[0][b])
  if d>0:adds.append([B[b]['id'],d])
  if d<0:rem.append([B[b]['id'],-d])
 out['project']={'t':r0['t'],'remove':rem,'add':adds,'deferred':True};out['opening']=opening
 out['objective']=float(-z.fun);out['forecast']=[{'t':r['t'],'aq':round(sum(z.x[n[t][b]]*B[b]['qa'] for b in range(K)),1)} for t,r in enumerate(remain)]
 return out
def main():
 req=json.load(sys.stdin);out=[]
 for task in req['tasks']:
  try:out.append(propose(req,task))
  except Exception as e:out.append({'start':task['start'],'mode':task['mode'],'error':str(e)})
 json.dump(out,sys.stdout,allow_nan=False)
if __name__=='__main__':main()
