// Формы кейго. Словарь: data/keigo_verbs.txt. Кандзи записаны как {漢字|чтение}, спрягается только хвост каны.
const fs=require('fs'),path=require('path');
const bare=s=>s.replace(/\{([^|]*)\|[^}]*\}/g,'$1');
const ROW={う:'わいっ',く:'かきい',ぐ:'がぎい',す:'さしし',つ:'たちっ',ぬ:'なにん',ぶ:'ばびん',む:'まみん',る:'らりっ'};
function stems(x){
  const one=x.endsWith('/1');if(one)x=x.slice(0,-2);
  const b=x.slice(0,-1),c=x.slice(-1);
  if(one)return{a:b,i:b,u:x,te:b+'て',ta:b+'た'};
  if(/来\|く\}る$/.test(x)){const h=x.slice(0,-'{来|く}る'.length);return{a:h+'{来|こ}',i:h+'{来|き}',u:x,te:h+'{来|き}て',ta:h+'{来|き}た'}}
  if(x.endsWith('する')){const h=x.slice(0,-2);return{a:h+'し',i:h+'し',u:x,te:h+'して',ta:h+'した'}}
  const r=ROW[c];if(!r)throw Error('спряжение '+x);
  const e=/\{行\|い\}く$/.test(x)?'っ':r[2],d=/[ぐぬぶむ]/.test(c);
  const i=/(いらっしゃ|おっしゃ|なさ|くださ)る$/.test(x)?'い':r[1];
  return{a:b+r[0],i:b+i,wish:b+r[1],u:x,te:b+e+(d?'で':'て'),ta:b+e+(d?'だ':'た')}}
function tail(x,t){
  const s=stems(x);
  if(t==='ください'){ // お待ちになる → お待ちください
    const m=x.match(/^((?:お|ご).+)(?:になる|なさる)$/);return(m?m[1]:s.te)+t}
  if(t[0]==='る')return s.u+t.slice(1);
  if(/^(たい|たく)/.test(t))return(s.wish||s.i)+t; // なさりたい, но なさいます
  if(/^(ま|ながら|そう|なさい)/.test(t))return s.i+t;
  if(t[0]==='た')return s.ta+t.slice(1);
  if(t[0]==='て')return s.te+t.slice(1);
  if(t[0]==='な'&&t!=='なさい')return s.a+t;
  throw Error('хвост '+t)}
const LEX={};
for(const l of fs.readFileSync(path.join(__dirname,'..','data','keigo_verbs.txt'),'utf8').split(/\r?\n/)){
  if(!l||l[0]==='#')continue;
  const p=[];let d=0,c='';for(const ch of l){if(ch==='{')d++;if(ch==='}')d--;if(ch==='|'&&!d){p.push(c);c=''}else c+=ch}p.push(c);
  const[head,hon,hum,bad,pre]=p,[verb,num]=head.split('#'),noun=/\}する$/.test(verb),n=noun?verb.slice(0,-2):stems(verb).i;
  const o=pre||(noun?'ご':'お'),x=o==='お'?'ご':'お',end=hon==='S'?'なさる':'になる';
  const auto={b:x+n+end,B:x+n+'する',c:o+n+'になられる/1',d:o+n+'する'};
  LEX[bare(verb).replace('/1','')+(num?'#'+num:'')]={
    f:[verb,hon==='R'?o+n+'になる':hon==='S'?o+n+'なさる':hon,hum==='R'?o+n+'する':hum==='I'?n+'いたす':hum],
    rules:['pl',hon==='R'?'on':hon==='S'?'ns':'sp',hum==='R'?'od':hum==='I'?'it':/せていただく$/.test(hum)?'sa':'sp'],
    bad:bad.split(',').map(z=>{const[k,v]=z.split(':');return[k.toLowerCase(),v||auto[k]]})}}
// turn: который раз встречается глагол, чтобы ошибочные формы чередовались
function forms(v,t,turn){
  if(t[0]==='='){const[o,bad]=t.slice(1).split('@');return{opts:o.split('/'),rules:['pl',/^ご\{存/.test(o.split('/')[1])?'zo':'de',/^\{存/.test(o.split('/')[2])?'zo':'od'],bad}}
  const e=LEX[v];if(!e)return null;
  const[k,w]=e.bad[turn%e.bad.length],opts=[...e.f,w].map(x=>tail(x,t)),rules=[...e.rules];
  if(t==='ください'&&!/[てで]ください$/.test(opts[1]))rules[1]='kd';
  return{opts,rules,bad:k}}
module.exports={forms,tail,bare,LEX};
