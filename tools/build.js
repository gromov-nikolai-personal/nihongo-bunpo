// Сборка: npm install && npm run build  →  docs/data.js
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),mod=path.resolve(process.argv[2]||root,'node_modules/kuromoji');
const kuromoji=require(mod);
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const K=/[一-龯々〆]/;
// исправления чтений: [слово целиком, чтение]
const FIX=JSON.parse(fs.readFileSync(path.join(__dirname,'readings.json'),'utf8'));
const rows={u:'わいうえおっ',k:'かきくけこい',g:'がぎぐげごい',s:'さしすせそし',t:'たちつてとっ',n:'なにぬねのん',b:'ばびぶべぼん',m:'まみむめもん',r:'らりるれろっ'};
const rowOf=c=>Object.values(rows).find(r=>r[2]===c);
function group(v,kana){ if(/来る$/.test(v))return'k'; if(/する$/.test(v))return's'; return null }
function tail(st,t){ // st: {a,i,u,te,ta}
  if(t[0]==='る')return st.u+t.slice(1);
  if(/^(たい|たく|ま|ながら|そう|やすい)/.test(t))return st.i+t;
  if(t[0]==='た')return st.ta+t.slice(1);
  if(t[0]==='て')return st.te+t.slice(1);
  if(t[0]==='な')return st.a+t;
  throw Error('tail '+t)}
const ichi=b=>({a:b,i:b,u:b+'る',te:b+'て',ta:b+'た'});
function forms(v,g,t){
  let p,pa,ca,cp;
  if(g==='1'){const b=v.slice(0,-1);p=ichi(b);pa=b+'られ';ca=b+'させ';cp=b+'させられ'}
  else if(g==='s'){const b=v.slice(0,-2);p={a:b+'し',i:b+'し',u:v,te:b+'して',ta:b+'した'};pa=b+'され';ca=b+'させ';cp=b+'させられ'}
  else if(g==='k'){const b=v.slice(0,-1);p=ichi(b);pa=b+'られ';ca=b+'させ';cp=b+'させられ'}
  else{const b=v.slice(0,-1),c=v.slice(-1),r=rowOf(c),d=/[ぐぬぶむ]/.test(c);let e=r[5];if(/(行く|(^|[てでに])いく)$/.test(v))e='っ';
    p={a:b+r[0],i:b+r[1],u:v,te:b+e+(d?'で':'て'),ta:b+e+(d?'だ':'た')};
    pa=b+r[0]+'れ';ca=b+r[0]+'せ';cp=c==='す'?b+'させられ':b+r[0]+'され'}
  return[tail(p,t),...[pa,ca,cp].map(x=>tail(ichi(x),t))]}
// выравнивание чтения по кандзи
function align(w,r){
  const parts=w.match(/[一-龯々〆]+|[^一-龯々〆]+/g);
  const re=new RegExp('^'+parts.map(x=>K.test(x)?'(.+?)':hira(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$');
  const m=hira(r).match(re);if(!m)return null;let i=1;
  return parts.map(x=>K.test(x)?[x,m[i++]]:[x])}
const enc=a=>a.map(([x,y])=>y?`{${x}|${y}}`:x).join('');
kuromoji.builder({dicPath:path.join(mod,'dict')}).build((err,tk)=>{ if(err)throw err;
  const files=['plain','passive','causative','causative_passive'],code=['n','p','c','k'],out=[],seen=new Set(),errs=[],reads={},verbs={};
  files.forEach((f,ans)=>fs.readFileSync(path.join(root,'data',f+'.txt'),'utf8').split(/\r?\n/).forEach((l,n)=>{
    if(!l||l[0]==='#')return; const at=f+':'+(n+1),F=l.split('|');
    if(F.length!==9){errs.push(at+' поля '+F.length);return}
    const[lv,pat,v,t,s,X,Y,ru,en]=F;
    if(pat[0]!==code[ans])errs.push(at+' паттерн');
    if((s.match(/＿/g)||[]).length!==1)errs.push(at+' пропуск');
    let last=tk.tokenize(v).pop(),kana=FIX.verbs[v]||tk.tokenize(v).map(x=>hira(x.reading||x.surface_form)).join('');
    let g=group(v)||(FIX.groups[v]||(/一段/.test(last.conjugated_type)?'1':/五段/.test(last.conjugated_type)?'5':null));
    if(!g){errs.push(at+' группа '+v);return}
    verbs[v]=kana+' '+g;
    const w=forms(v,g,t);
    let k=forms(kana,g,t);
    if(g==='k'){const pre=kana.slice(0,-2);k=forms(pre+'こる','1',t);k[0]=t[0]==='る'?kana+t.slice(1):forms(pre+'きる','1',t)[0]}
    const opts=w.map((x,i)=>{const a=align(x,k[i]);if(!a){errs.push(at+' align '+x+k[i]);return x}return enc(a)});
    if(new Set(w).size<4)errs.push(at+' одинаковые варианты');
    // предложение
    let clue=false,chars=[];for(const c of s){if(c==='[')clue=true;else if(c===']')clue=false;else chars.push([c,clue])}
    if(clue)errs.push(at+' скобки');
    const bi=chars.findIndex(c=>c[0]==='＿'),plain=chars.map(c=>c[0]).join(''),full=plain.replace('＿',w[ans]);
    if(seen.has(full))errs.push(at+' повтор');seen.add(full);
    // чтения
    const rd=[];let pos=0;const forced=[];
    for(const[a,b]of FIX.words){let i=-1;while((i=full.indexOf(a,i+1))>=0)if(!forced.some(z=>i<z[1]&&i+a.length>z[0]))forced.push([i,i+a.length,a,b])}
    const put=(p,surf,r)=>{if(!K.test(surf))return;const a=align(surf,r);if(!a){errs.push(at+' чтение '+surf+' '+r);return}
      let q=p;for(const[x,y]of a){if(y){rd.push([q,x,y]);reads[surf+'='+r]=(reads[surf+'='+r]||0)+1}q+=x.length}};
    for(const tok of tk.tokenize(full)){const p=pos;pos+=tok.surface_form.length;
      if(forced.some(z=>p<z[1]&&pos>z[0]))continue;
      if(p<bi+w[ans].length&&pos>bi){if(p<bi||pos>bi+w[ans].length&&K.test(full.slice(bi+w[ans].length,pos)))errs.push(at+' стык '+tok.surface_form);continue}
      if(K.test(tok.surface_form)&&!tok.reading)errs.push(at+' нет чтения '+tok.surface_form);else put(p,tok.surface_form,hira(tok.reading||''))}
    for(const z of forced){if(z[0]<bi+w[ans].length&&z[1]>bi)continue;put(z[0],z[2],z[3])}
    const R={},d=w[ans].length-1;for(const[p,x,y]of rd)R[p>bi?p-d:p]=[x,y];
    let q='',c=false;for(let i=0;i<chars.length;){const[ch,cl]=chars[i];if(cl!==c){q+=cl?'[':']';c=cl}
      if(R[i]){const[x,y]=R[i];if(chars.slice(i,i+x.length).some(z=>z[1]!==cl))errs.push(at+' подсказка режет '+x);q+=`{${x}|${y}}`;i+=x.length}else{q+=ch;i++}}
    if(c)q+=']';
    out.push([crypto.createHash('md5').update(full).digest('hex').slice(0,7),+lv,pat,ans,v,g,q,opts,X,Y,ru,en]);
  }));
  if(new Set(out.map(o=>o[0])).size!==out.length)errs.push('повтор id');
  fs.writeFileSync(path.join(root,'docs','data.js'),'// Файл создан tools/build.js. Правьте data/*.txt\n// [id, уровень, схема, верная форма, глагол, группа, предложение, [простая,受身,使役,使役受身], X, Y, ru, en]\nconst DATA=[\n'+out.map(o=>JSON.stringify(o)).join(',\n')+'\n];\n');
  console.log(out.length,[0,1,2,3].map(i=>out.filter(o=>o[3]===i).length),[4,3,2].map(i=>'N'+i+':'+out.filter(o=>o[1]===i).length));
  console.log(errs.join('\n'));
  if(process.argv[3]){console.log(Object.entries(verbs).map(x=>x.join('=')).join('  '));console.log(Object.keys(reads).join(' '))}
  if(errs.length)process.exitCode=1});
