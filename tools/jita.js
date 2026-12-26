// 自動詞・他動詞. Словарь пар: data/jita_verbs.txt
const fs=require('fs'),path=require('path'),{tail,bare}=require('./keigo.js');
const LEX={};
for(const l of fs.readFileSync(path.join(__dirname,'..','data','jita_verbs.txt'),'utf8').split(/\r?\n/)){
  if(!l||l[0]==='#')continue;
  const[i,t]=l.split(/\|(?![^{]*\})/),p=s=>bare(s).replace('/1','');LEX[p(i)]=[i,t,p(i),p(t)]}
const kana=s=>s.replace(/\{[^|]*\|([^}]*)\}/g,'$1').replace('/1','');
// как связана пара: a -aru/-eru, s 他動詞 на す, r -れる/-る, x остальное
function kind([i,t]){i=kana(i);t=kana(t);
  if(/す$/.test(t))return's';
  if(/[あかがさざただなはばまやらわ]る$/.test(i)&&/[えけげせぜてでねへべめれ]る$/.test(t))return'a';
  if(/れる$/.test(i)&&/る$/.test(t))return'r';
  return'x'}
// хвост для 〜ている / 〜てある: прошедшее 自動詞 / 他動詞 стоит рядом с настоящим состоянием
const state=t=>t==='た'?'る':t==='ました'?'ます':t;
function forms(v,t){
  const e=LEX[v];if(!e)return null;const s=state(t);
  return{opts:[tail(e[0],t),tail(e[1],t),tail(e[0],'て')+tail('いる/1',s),tail(e[1],'て')+(s==='ない'?'ない':tail('ある',s))],pair:e[2]+'／'+e[3],kind:kind(e)}}
module.exports={forms,LEX,bare};
