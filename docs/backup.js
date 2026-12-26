// Сохранение прогресса в файл: создать, проверить, объединить. Без доступа к странице, чтобы легко проверять.
const BACKUP={
 make:(S,now)=>JSON.stringify({app:'nihongo-bunpo',v:1,saved:now,lang:S.lang,topics:S.topics,known:S.known,levels:S.levels,furi:S.furi,stat:S.stat,at:S.at}),
 // возвращает данные файла или {error:'bad'|'newer'}
 read(text){
  const bad={error:'bad'},int=(x,max=1e15)=>Number.isInteger(x)&&x>=0&&x<=max,map=o=>o&&typeof o==='object'&&!Array.isArray(o);
  let d;try{d=JSON.parse(text.replace(/^\uFEFF/,''))}catch(e){return bad}
  if(!map(d)||d.app!=='nihongo-bunpo')return bad;
  if(int(d.v)&&d.v>1)return{error:'newer'};
  if(d.v!==1||!int(d.saved,8e15)||!map(d.stat)||!map(d.at))return bad;
  const id=k=>/^[0-9a-f]{7}$/.test(k);
  for(const[k,s]of Object.entries(d.stat))
   if(!id(k)||!Array.isArray(s)||![3,5].includes(s.length)||!int(s[0],1e6)||!int(s[1],1e6)||!int(s[2],1)||s.length===5&&(!int(s[3],2)||!int(s[4],1e6)))return bad;
  for(const[k,t]of Object.entries(d.at))if(!id(k)||!int(t,8e15))return bad;
  return d},
 // по каждому вопросу остаётся более поздний ответ; без даты — запись, где ответов больше
 merge(S,d){
  const stat={...S.stat},at={...S.at};let added=0,updated=0;
  for(const[k,s]of Object.entries(d.stat)){
   const m=stat[k],t=d.at[k]||0,u=at[k]||0;
   if(m&&(t<u||t===u&&s[0]+s[1]<=m[0]+m[1]))continue;
   m?updated++:added++;stat[k]=[...s];if(t)at[k]=t;else delete at[k]}
  return{stat,at,added,updated}}};
if(typeof module!=='undefined')module.exports=BACKUP;
