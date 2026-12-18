'use strict';
const Engine=(()=>{
const defaults=()=>({query:'',include:[],exclude:[],includeMode:'ALL',excludeMode:'ALL',sort:'random',direction:'desc',showImperfect:false});
const text=v=>String(v??'').toLocaleLowerCase();
const tokens=q=>[...new Set(text(q).trim().split(/\s+/).filter(Boolean))];
const search=(c,q)=>{const fields=[c.title,c.description,c.notes,...(c.logs||[]).map(l=>l.text)].map(text);return tokens(q).every(t=>fields.some(v=>v.includes(t)));};
const hit=(tags,chosen,mode)=>chosen.length>0&&(mode==='ALL'?chosen.every(t=>tags.includes(t)):chosen.some(t=>tags.includes(t)));
function classify(c,p){const tags=c.tags||[];if(!search(c,p.query)||p.sort==='due'&&!c.due)return 'hidden';const inc=hit(tags,p.include,p.includeMode),exc=hit(tags,p.exclude,p.excludeMode);if(p.include.length&&!inc)return 'hidden';if(exc)return p.include.length&&inc&&p.showImperfect?'crossed':'hidden';return 'normal';}
const alpha=(a,b)=>a.title.localeCompare(b.title,undefined,{sensitivity:'base'})||a.id.localeCompare(b.id);
function compare(a,b,p){let d=p.sort==='due'?String(a.due||'').localeCompare(String(b.due||'')):(a[p.sort]||0)-(b[p.sort]||0);return (p.direction==='asc'?d:-d)||alpha(a,b);}
function shuffle(ids,avoid){const a=[...ids];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.length>1&&a[0]===avoid){const j=1+Math.floor(Math.random()*(a.length-1));[a[0],a[j]]=[a[j],a[0]];}return a;}
return {defaults,search,classify,compare,shuffle,text,tokens};})();
if(typeof module!=='undefined')module.exports=Engine;
