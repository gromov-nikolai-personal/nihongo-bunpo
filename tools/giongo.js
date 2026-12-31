// オノマトペ: data/giongo_<группа>.txt, строка: уровень|слово|предложение|значение ru|en|ja|перевод ru|en. «!» после слова: не брать в неверные варианты
const fs=require('fs'),path=require('path'),crypto=require('crypto'),D=path.join(__dirname,'..','data');
// группы в порядке, в котором они показаны в точности по темам (названия в docs/giongo-texts.js)
const G=[...'awhsmqebltkopz'];
// группы, слова которых могут подойти к одному предложению: из них неверные варианты не берём
const NEAR={a:'lsm',w:'sthmk',h:'wtek',s:'awlmkt',m:'qpbswoeza',q:'mpok',e:'blpmh',b:'emztkso',l:'asepkz',t:'kowhbs',k:'twslqhb',o:'tqmphb',p:'qmeloz',z:'bpml'};
const near=(a,b)=>a===b||NEAR[a].includes(b)||NEAR[b].includes(a);
// вид слова: чтобы верный ответ не выделялся среди вариантов ни азбукой, ни строением
const shape=w=>(/[ァ-ヶ]/.test(w[0])?'k':'h')+(/と$/.test(w)?'to':w.length%2===0&&w.slice(0,w.length/2)===w.slice(w.length/2)?'rr':/り$/.test(w)?'ri':'x');
const md=s=>crypto.createHash('md5').update(s).digest('hex');
const all=G.flatMap(g=>fs.readFileSync(path.join(D,`giongo_${g}.txt`),'utf8').split(/\r?\n/).map((l,n)=>({l,n,g})).filter(x=>x.l&&x.l[0]!=='#').map(({l,n,g})=>{
  const[lv,w,s,mr,me,mj,ru,en,...x]=l.split('|');return{at:`giongo_${g}:${n+1}`,g,lv,word:w.replace('!',''),solo:w.endsWith('!'),s,mean:[mr,me,mj],ru,en,bad:x.length>0||!en}}));
// 2026-12-30 уровни этих слов исправлены по списку JLPT. Неверные варианты подбираем по прежним, чтобы не сбить наборы, проверенные вручную
const WAS={うんざり:1,そっと:2,そろそろ:3,びっくり:3,さっぱり:2,はっきり:3,ぴったり:2,きちんと:2,ちゃんと:2,しっかり:2,そっくり:2,すっかり:2,のんびり:2,うっかり:2,ばったり:2},lvOf=o=>WAS[o.word]||o.lv;
const used={};
for(const o of all){
  const ok=all.filter(c=>!c.solo&&!near(o.g,c.g)&&!o.s.includes(c.word)),pick=[];
  const cost=c=>(shape(c.word)===shape(o.word)?0:shape(c.word)[0]===shape(o.word)[0]?40:80)+4*Math.abs(lvOf(c)-lvOf(o))+6*(used[c.word]||0)+(pick.some(p=>p.g===c.g)?15:0)+parseInt(md(o.word+c.word).slice(0,4),16)/65536;
  while(pick.length<3){const c=ok.filter(c=>!pick.includes(c)).sort((a,b)=>cost(a)-cost(b))[0];pick.push(c);used[c.word]=(used[c.word]||0)+1}
  o.w=[o.word,...pick.map(c=>c.word)]}
// проверено вручную: эти слова тоже подошли бы к предложению или звучат в нём слишком естественно. Меняем на следующее по очереди
const BAN={モクモク:'グングン',トボトボ:'ブツブツ',ヨロヨロ:'メソメソ',コソコソ:'ガサガサ',モジモジ:'メソメソ',ほっと:'ごろりと',くらっと:'ちかっと',ふらっと:'ぼーっと',ぽっちゃり:'どんより おっとり',ヒソヒソ:'コソコソ',ひっそり:'ひんやり',つるりと:'するりと',スベスベ:'フワフワ',カサカサ:'カリカリ',プルプル:'ガクガク',ぱくりと:'ひょいと',プチプチ:'ピチピチ',シャキシャキ:'カリカリ',あっさり:'すっきり',どっしり:'ひんやり',こぢんまり:'ひんやり',ズタズタ:'ザクザク',ツンツン:'チクチク',ダラリと:'ゴロッと',ぼーっと:'ふらっと',ゴトゴト:'クネクネ',うっとり:'ゆったり',すっきり:'ふんわり',さっぱり:'しっとり',げんなり:'どんより'};
for(const o of all){const no=(BAN[o.word]||'').split(' ');
  o.w=o.w.map((w,i)=>{if(!i||!no.includes(w))return w;
    const c=all.filter(c=>!c.solo&&!near(o.g,c.g)&&!o.w.includes(c.word)&&!no.includes(c.word)&&!o.s.includes(c.word)&&shape(c.word)===shape(o.word)).sort((a,b)=>(used[a.word]||0)-(used[b.word]||0)||(md(o.word+a.word)<md(o.word+b.word)?-1:1))[0];
    used[c.word]=(used[c.word]||0)+1;o.fix=(o.fix||'')+w+'→'+c.word+' ';return c.word})}
module.exports={all,G};
if(require.main===module)for(const o of all)console.log(o.g,o.s.replace(/[\[\]]/g,'').replace('＿','＿'+o.word+'＿'),'|',o.w.slice(1).join(' '),o.fix||'');
