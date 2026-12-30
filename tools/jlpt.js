// Уровень слова по списку data/jlpt.txt; осознанные отступления от него в data/jlpt_fix.txt
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..','data');
const rows=f=>fs.readFileSync(path.join(D,f),'utf8').split(/\r?\n/).filter(l=>l&&l[0]!=='#').map(l=>l.split('|'));
const K=/[一-龯々]/,ks=w=>[...w].filter(c=>K.test(c)).sort().join('');
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const byRead={};for(const[lv,w,r]of rows('jlpt.txt'))(byRead[hira(r)]??=[]).push([+lv,hira(w)]);
const FIX={};for(const[lv,w]of rows('jlpt_fix.txt'))FIX[w]=+lv;
// та же запись и чтение; иначе те же кандзи с другой окуриганой; иначе в списке слово каной (от трёх знаков, чтобы не ловить омонимы). Берём самый простой уровень, нет в списке: null
const listed=(word,read=word)=>{const h=hira(word),c=byRead[hira(read)]||[],easy=a=>a.length?Math.max(...a.map(x=>x[0])):null;
  return easy(c.filter(x=>x[1]===h))??(ks(h)?easy(c.filter(x=>ks(x[1])===ks(h)))??(hira(read).length>2?easy(c.filter(x=>!ks(x[1]))):null):null)};
const level=(word,read)=>FIX[word]??listed(word,read);
module.exports={listed,level,FIX};
