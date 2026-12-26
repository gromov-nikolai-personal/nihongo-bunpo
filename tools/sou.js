// そう・よう・らしい・みたい. Места вариантов: 0 S 様態そう, 1 D 伝聞そう, 2 Y よう, 3 R らしい, 4 M みたい, 5–9 те же формы с ошибкой (x)
const KEY=['S','D','Y','R','M','xS','xD','xY','xR','xM'];
const T={'-':['',''],'だ':['だ',''],'です':['です','です'],'な':['な',''],'に':['に','く'],'だった':['だった','かった']};
// какие неверные варианты безопасны: ни один из них не должен подходить по смыслу
function pick(pat,c,n,plain){
  const nx=n%2?'xD':'xS';
  if(pat==='s1')return c==='na'?['D','R','xD']:['D','R','Y'];
  if(pat==='s2')return['D','R','xM'];
  if(pat==='s3')return['D','xS','xY'];
  if(pat==='d1')return c==='n'?[nx,'xR','xM']:c==='v'&&/[ただ]$/.test(plain)?['S','xD','xR']:['xD','xR','xM'];
  if(pat==='r1')return c==='n'?[nx,'xR','xM']:c==='v'&&/[ただ]$/.test(plain)?['S','xR','xM']:['xD','xR','xM'];
  if(pat==='r2')return['Y','D','xR'];
  if(pat==='y1'||pat==='y3')return['D','R','xY'];
  if(pat==='m1')return['D','R','xM'];
  return['D','xM','xY']}
function forms(word,t,ans,pat,n){
  const[tl,own]=t.split('@'),z=T[tl];if(!z)return null;
  const m=word.match(/^(.*):(na|n)$/),c=m?m[2]:'v',[a,b]=m?[c==='na'?m[1]:null,m[1]]:word.includes('/')?word.split('/'):[null,word];
  const adj=c==='v'&&a&&(b===a+'い'||/い$/.test(b)||b===a+'かった');
  const use=[KEY[ans],...(own?own.split(','):pick(pat,adj&&/^[dr]1$/.test(pat)?'i':c,n,b))],N=c!=='v';
  const f={S:a&&a+'そう',D:b+(N?'だ':'')+'そう',Y:b+(c==='n'?'の':c==='na'?'な':'')+'よう',R:b+'らしい',M:b+'みたい',
   xS:c==='n'?b+'そう':a&&/[なよ]さ$/.test(a)?a.slice(0,-1)+'そう':null,
   xD:b+(c==='n'?'の':c==='na'?'な':'だ')+'そう',xY:b+(N?'':'の')+'よう',xR:b+'だらしい',xM:b+(c==='na'?'な':'の')+'みたい'};
  if(use.some(k=>!KEY.includes(k)||!f[k])||new Set(use).size!==4)return null;
  return{w:KEY.map(k=>!use.includes(k)?null:/R$/.test(k)?(z[1]==='く'||z[1]==='かった'?f[k].slice(0,-1):f[k])+z[1]:f[k]+z[0]),head:b,cls:c}}
module.exports={forms};
