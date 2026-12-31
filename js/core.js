const p=n=>String(n).padStart(2,'0');
export const fmt=d=>`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
export function dateKey(now=new Date()){const d=new Date(now);if(d.getHours()===0&&d.getMinutes()<30)d.setDate(d.getDate()-1);return fmt(d)}
export function shift(k,n){const [y,m,d]=k.split('-').map(Number);return fmt(new Date(y,m-1,d+n,12))}
export const sum=(a,f)=>a.reduce((t,x)=>t+x[f],0);
export function score(r){const req=r.items.filter(i=>!i.opt);
return Math.round((req.length?70*req.filter(i=>r.done[i.id]).length/req.length:0)+15*Math.min(1,sum(r.water,'ml')/r.goals.water)+15*Math.min(1,sum(r.study,'min')/r.goals.study))}
const good=(d,k)=>d[k]?.score>=80;
export function streak(days,today){let k=days[today]?.score===undefined?shift(today,-1):today,n=0;while(good(days,k)){n++;k=shift(k,-1)}return n}
export function longest(days){let best=0;for(const k in days){if(good(days,shift(k,-1)))continue;let n=0,c=k;while(good(days,c)){n++;c=shift(c,1)}best=Math.max(best,n)}return best}
export function warning(days,today){const b=k=>days[k]?.bad||0,back=(n,f)=>Array.from({length:n},(_,i)=>shift(today,-i)).every(f);
const week=k=>Array.from({length:7},(_,i)=>b(shift(k,-i))).reduce((x,y)=>x+y);
if(back(14,k=>b(k)>=4)||back(14,k=>week(k)>=6))return 'red';return back(7,k=>b(k)>=3)?'yellow':''}
