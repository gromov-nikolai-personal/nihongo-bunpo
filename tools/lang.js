// Строки для машинного перевода (docs/lang/<код>.js). node tools/lang.js проверяет словари, node tools/lang.js keys печатает английские строки
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..','docs');
const rd=f=>fs.readFileSync(path.join(D,f),'utf8');
function keys(){
  const T={'texts.js':'FORM,WHY,NOT,NOT4,RULE,UI'};
  for(const f of fs.readdirSync(D).filter(f=>f.endsWith('texts.js'))){T[f]=[...rd(f).matchAll(/^const (\w+)=/gm)].map(m=>m[1]).filter(n=>!/^[a-z]/.test(n)).join()}
  const src=Object.keys(T).sort((a,b)=>(b==='texts.js')-(a==='texts.js')).map(rd).join('\n');
  const tabs=new Function(src+';return{'+Object.values(T).join()+'}')(),out=new Set(),str=s=>{if(s&&!/^\{R\}$/.test(s))out.add(s)};
  const all=o=>typeof o==='string'?str(o):Object.values(o).forEach(all);
  const walk=o=>{if(!o||typeof o!=='object')return;
    if(o.parts){o.parts.forEach(p=>str(p[0]));return}
    if(Array.isArray(o)&&o.length===3&&o.every(x=>typeof x==='string')){str(o[1]);return}
    if(o.en&&o.ru){all(o.en);return}
    Object.values(o).forEach(walk)};
  for(const k in tabs.UI.en)if(k.startsWith('stat'))delete tabs.UI.en[k]; // согласие на статистику: только ru, en, ja
  walk(tabs);
  ['Here the meaning needed is "{R}".','What is needed here is {R}.'].forEach(str);
  const h=rd('index.html');for(const m of h.matchAll(/(?:sub|X|Y):\['((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)','/g))str(m[2]);
  return[...out]}
function check(){
  const K=keys(),errs=[];const ph=s=>(s.match(/\{[A-Z]\}/g)||[]).sort().join(),dir=path.join(D,'lang'),ja=s=>[...new Set(s.match(/[ぁ-んァ-ヶー]{2,}/g)||[])];
  for(const f of fs.readdirSync(dir)){const o=new Function('LANG',rd('lang/'+f)+';return LANG')({}),d=o[f.replace('.js','')],miss=[];
    for(const k of K){const v=d[k];if(!v)miss.push(k);else{if(ph(k)!==ph(v))errs.push(f+' вставки: '+k+' | '+v);for(const w of ja(k))if(!v.includes(w))errs.push(f+' потеряно '+w+': '+v)}}
    if(miss.length)console.log(`ВНИМАНИЕ: lang/${f}: без перевода ${miss.length}, покажем по-английски: ${miss.slice(0,3).join(' / ')}`);
    for(const k in d)if(!K.includes(k))errs.push(f+' лишнее: '+k)}
  return errs}
module.exports={keys,check};
if(require.main===module){if(process.argv[2]==='keys')keys().forEach((k,i)=>console.log(i+'|'+k));else{const e=check();console.log(e.length?e.join('\n'):'словари в порядке: '+keys().length+' строк');process.exitCode=e.length?1:0}}
