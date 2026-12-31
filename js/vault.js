const enc=new TextEncoder(),ITER=600000;
const b64=a=>btoa(Array.from(new Uint8Array(a),c=>String.fromCharCode(c)).join(''));
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function makeKey(pass,salt){salt=salt?un(salt):crypto.getRandomValues(new Uint8Array(16));
const base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
return {salt:b64(salt),key:await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}}
export async function seal(state,k){const iv=crypto.getRandomValues(new Uint8Array(12));
return {app:'sankalp',v:1,salt:k.salt,iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k.key,enc.encode(JSON.stringify(state))))}}
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const items=a=>Array.isArray(a)&&a.every(i=>typeof i.id==='string'&&typeof i.t==='string');
export function valid(s){return obj(s)&&s.v===1&&typeof s.name==='string'&&s.water>0&&s.study>0&&items(s.items)&&Array.isArray(s.verses)&&obj(s.paath)&&Object.values(s.paath).every(Number.isFinite)&&(s.goals===undefined||items(s.goals))&&['promises','top'].every(f=>s[f]===undefined||Array.isArray(s[f])&&s[f].every(x=>typeof x==='string'))&&(s.me===undefined||obj(s.me))&&(s.mark===undefined||Number.isInteger(s.mark)&&s.mark>=0&&s.mark<43)&&obj(s.days)&&Object.values(s.days).every(d=>items(d.items)&&obj(d.done)&&d.goals?.water>0&&d.goals.study>0&&Array.isArray(d.water)&&d.water.every(w=>w.ml>0)&&Array.isArray(d.study)&&d.study.every(x=>x.min>0))}
export async function open(box,pass){if(box?.app!=='sankalp'||box.v!==1)throw Error('Not a Sankalp backup');const k=await makeKey(pass,box.salt);
const s=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(box.iv)},k.key,un(box.data))));if(!valid(s))throw Error('Invalid data');return {s,k}}
export function db(value){return new Promise((ok,no)=>{const r=indexedDB.open('sankalp',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onerror=()=>no(r.error);
r.onsuccess=()=>{const t=r.result.transaction('v',value?'readwrite':'readonly'),q=value?t.objectStore('v').put(value,'box'):t.objectStore('v').get('box');t.oncomplete=()=>{r.result.close();ok(q.result)};t.onerror=()=>no(t.error)}})}
