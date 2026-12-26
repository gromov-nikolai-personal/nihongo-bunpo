// あげる・くれる・もらう и 差し上げる・くださる・いただく
const ich=b=>({a:b,i:b,u:b+'る',ba:b+'れば',te:b+'て',ta:b+'た'});
const V=[ich('あげ'),{...ich('くれ')},{a:'もらわ',i:'もらい',u:'もらう',ba:'もらえば',te:'もらって',ta:'もらった'},ich('{差|さ}し{上|あ}げ'),
 {a:'くださら',i:'ください',u:'くださる',ba:'くだされば',te:'くださって',ta:'くださった',wish:'くださり'},{a:'いただか',i:'いただき',u:'いただく',ba:'いただけば',te:'いただいて',ta:'いただいた'}];
const tail=(s,t)=>{
  if(t[0]==='る')return s.u+t.slice(1);
  if(t[0]==='ば')return s.ba+t.slice(1);
  if(/^たい/.test(t))return(s.wish||s.i)+t;
  if(t[0]==='ま')return s.i+t;
  if(t[0]==='た')return s.ta+t.slice(1);
  if(t[0]==='て')return s.te+t.slice(1);
  if(t[0]==='な')return s.a+t;
  throw Error('хвост '+t)};
// четыре варианта: три направления в нужном стиле и верное направление в другом стиле; остальные места пустые
function forms(ans,t){
  const base=ans<3?0:3,use=[base,base+1,base+2,(ans+3)%6];
  return{opts:V.map((s,i)=>use.includes(i)?tail(s,t):null),verb:V[ans].u}}
module.exports={forms};
