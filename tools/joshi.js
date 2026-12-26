// Частицы. Места: 0 で, 1 に, 2 を, 3 へ, 4 と, 5 が, 6 から, 7 の (последние три только как неверные варианты)
const P=['で','に','を','へ','と','が','から','の'];
const BAD={d1:'にをへ',d2:'にをへ',d3:'にをへ',d4:'にをへ',d5:'にをへ',d6:'にをへ',n1:'でをへ',n2:'でをへ',n3:'でをへ',n4:'でをと',n5:'でをへ',n6:'でをへ',n7:'をへと',n8:'でをへ',
o1:'にへが',o2:'にへと',o3:'にへと',o4:'にでと',h1:'をでと',h2:'にをで',t1:'にをへ',t2:'をでに',t3:'にをで',t5:'にでを',t6:'をへで'};
const ANS={d:0,n:1,o:2,h:3,t:4};
function forms(p){
  const[pat,own]=p.split('@'),a=ANS[pat[0]];if(!BAD[pat])return null;
  const use=[P[a],...(own?own.split(','):BAD[pat])];
  if(new Set(use).size!==4||use.some(x=>!P.includes(x)))return null;
  return{pat,w:P.map(x=>use.includes(x)?x:null),head:P[a]}}
module.exports={forms};
