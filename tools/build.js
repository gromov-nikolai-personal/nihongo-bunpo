// Сборка: npm install && npm run build  →  docs/data.js, docs/keigo.js, docs/cond.js, docs/jita.js, docs/yari.js, docs/sou.js, docs/hazu.js, docs/joshi.js, docs/giongo.js, docs/kanji.js
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),mod=path.resolve(process.argv[2]||root,'node_modules/kuromoji');
const kuromoji=require(mod);
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const keigo=require('./keigo.js'),jita=require('./jita.js'),yari=require('./yari.js'),sou=require('./sou.js'),hazu=require('./hazu.js'),joshi=require('./joshi.js'),giongo=require('./giongo.js'),kanji=require('./kanji.js'),bare=keigo.bare,jlpt=require('./jlpt.js'),levels=require('./levels.js');
const K=/[一-龯々〆]/;
// исправления чтений: [слово целиком, чтение]
const FIX=JSON.parse(fs.readFileSync(path.join(__dirname,'readings.json'),'utf8'));
FIX.words.sort((a,b)=>b[0].length-a[0].length); // длинное совпадение важнее короткого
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
// と・ば・たら・なら. broken: формы, которые тоже подошли бы; они заменяются ошибочными (押したと, 押すば, 押すたら)
const adj=b=>({u:b+'い',ba:b+'ければ',ta:b+'かった'});
function conds(v,g,neg,broken){
  let s;const b=v.slice(0,-1),c=v.slice(-1);
  if(g==='a')s=v==='いい'?{u:v,ba:'よければ',ta:'よかった'}:adj(b);
  else if(neg)s=adj(forms(v,g,'ない')[0].slice(0,-1));
  else s={u:v,ta:forms(v,g,'た')[0],ba:g==='5'?b+rowOf(c)[3]+'ば':b+'れば'};
  const ok=[s.u+'と',s.ba,s.ta+'ら',s.u+'なら'],bad=[s.ta+'と',s.u+'ば',s.u+'たら'];
  return{ok,w:ok.map((x,i)=>broken.includes(i)?bad[i]:x)}}
// выравнивание чтения по кандзи
function align(w,r){
  const parts=w.match(/[一-龯々〆]+|[^一-龯々〆]+/g);
  const re=new RegExp('^'+parts.map(x=>K.test(x)?'(.+?)':hira(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$');
  const m=hira(r).match(re);if(!m)return null;let i=1;
  return parts.map(x=>K.test(x)?[x,m[i++]]:[x])}
const enc=a=>a.map(([x,y])=>y?`{${x}|${y}}`:x).join('');
kuromoji.builder({dicPath:path.join(mod,'dict')}).build((err,tk)=>{ if(err)throw err;
  const out={voice:[],keigo:[],cond:[],jita:[],yari:[],sou:[],hazu:[],joshi:[],giongo:[],kanji:[]},seen=new Set(),hardest=levels(tk),lvWarn=[],errs=[...kanji.errs],reads={},verbs={},turn={};
  const src=[...['plain','passive','causative','causative_passive'].map((f,i)=>['voice',f,i,'npck'[i]]),...['keigo_plain','keigo_sonkei','keigo_kenjo'].map((f,i)=>['keigo',f,i,'msh'[i]]),...['cond_to','cond_ba','cond_tara','cond_nara'].map((f,i)=>['cond',f,i,'tban'[i]]),...['jita_i','jita_t','jita_te','jita_aru'].map((f,i)=>['jita',f,i,'itsr'[i]]),...['ageru','kureru','morau','sashi','kudasaru','itadaku'].map((f,i)=>['yari','yari_'+f,i,'akmakm'[i]]),...['s','d','y','r','m'].map((f,i)=>['sou','sou_'+f,i,f]),...['h','w','b','m','k'].map(f=>['hazu','hazu_'+f,0,f]),...['de','ni','wo','he','to'].map((f,i)=>['joshi','joshi_'+f,i,'dnoht'[i]]),...giongo.G.map(g=>['giongo','giongo_'+g,0,g]),...kanji.TOPICS.map(t=>['kanji','kanji_'+t,0,'k'])];
  // чтения для отдельного слова
  const read=w=>{let q='';for(const tok of tk.tokenize(w)){const s=tok.surface_form;if(!K.test(s)){q+=s;continue}const a=tok.reading&&align(s,hira(tok.reading));if(!a){errs.push('чтение варианта '+w);return w}q+=enc(a)}return q};
  const readFix=w=>{let q='',i=0;while(i<w.length){const f=FIX.words.map(([a,b])=>[w.indexOf(a,i),a,b]).filter(x=>x[0]>=0).sort((x,y)=>x[0]-y[0])[0];if(!f){q+=read(w.slice(i));break}if(f[0]>i)q+=read(w.slice(i,f[0]));q+=enc(align(f[1],f[2]));i=f[0]+f[1].length}return q};
  src.forEach(([topic,f,place,code])=>fs.readFileSync(path.join(root,'data',f+'.txt'),'utf8').split(/\r?\n/).forEach((l,n)=>{
    if(!l||l[0]==='#')return; const at=f+':'+(n+1);let F=l.split(/\|(?![^{]*\})/);
    const gi=topic==='giongo'&&giongo.all.find(o=>o.at===at);if(gi){if(gi.bad)errs.push(at+' поля');F=[gi.lv,gi.g,gi.word,'-',gi.s,'-','-',gi.ru,gi.en]}
    const ka=topic==='kanji'&&kanji.all.find(o=>o.at===at&&o.s);if(ka)F=[ka.lv,'k',ka.word,'-',ka.s,'-','-',ka.ru,ka.en];
    if(topic==='cond'||topic==='jita'||topic==='sou')F.splice(5,0,'-','-');if(topic==='yari')F.splice(2,0,'-');
    if(topic==='joshi'){F.splice(2,0,'-','-');F.splice(5,0,'-','-')}
    if(topic==='hazu'){F.splice(2,0,'-');F.splice(5,0,'-','-')}
    if(F.length!==9){errs.push(at+' поля '+F.length);return}
    let[lv,pat,v,t,s,X,Y,ru,en]=F;const ans=topic==='hazu'?hazu.ANS[pat]:place;
    if(![1,2,3,4,5].includes(+lv))errs.push(at+' уровень');
    if(pat[0]!==code)errs.push(at+' паттерн');
    if((s.match(/＿/g)||[]).length!==1)errs.push(at+' пропуск');
    let w,opts,g;
    if(topic==='keigo'){
      const r=keigo.forms(v,t,turn[v]=(turn[v]??-1)+1);if(!r){errs.push(at+' нет в keigo_verbs: '+v);return}
      opts=r.opts;g=[r.rules[ans],r.bad];w=opts.map(bare);v=v.replace(/#.*/,'');
    }else if(topic==='jita'){
      const r=jita.forms(v,t);if(!r){errs.push(at+' нет в jita_verbs: '+v);return}
      opts=r.opts;g=r.kind;w=opts.map(bare);v=r.pair;
    }else if(topic==='yari'){
      const r=yari.forms(ans,t);opts=r.opts;g='-';w=opts.map(x=>x&&bare(x));v=bare(r.verb);
    }else if(topic==='sou'){
      const r=sou.forms(v,t,ans,pat,n);if(!r){errs.push(at+' варианты '+v+' '+t);return}
      w=r.w;opts=w.map(x=>x&&readFix(x));g=r.cls;v=r.head;
    }else if(topic==='hazu'){
      w=opts=hazu.forms(pat,t);if(!w){errs.push(at+' варианты '+pat+' '+t);return}
      g='-';v=hazu.E[ans][0];
    }else if(topic==='joshi'){
      const r=joshi.forms(pat);if(!r){errs.push(at+' варианты '+pat);return}
      w=opts=r.w;g='-';v=r.head;pat=r.pat;
    }else if(gi){w=opts=gi.w;g='-';
    }else if(ka){w=[ka.word,...ka.sb];const a=align(ka.word,ka.read);if(!a){errs.push(at+' чтение не по слову');return}opts=[enc(a)];g='-';
    }else{
    const kana=FIX.verbs[v]||tk.tokenize(v).map(x=>hira(x.reading||x.surface_form)).join(''),last=tk.tokenize(v).pop();
    g=group(v)||(FIX.groups[v]||(/一段/.test(last.conjugated_type)?'1':/五段/.test(last.conjugated_type)?'5':last.pos==='形容詞'?'a':null));
    if(!g){errs.push(at+' группа '+v);return}
    verbs[v]=kana+' '+g;
    if(topic==='cond'){
      const[h,x]=t.split('!'),neg=h==='ない',br=(x?x.split(','):[]).map(z=>['と','ば','たら'].indexOf(z));
      if(!neg&&h&&h!=='.'||br.includes(-1)||br.includes(ans))errs.push(at+' хвост '+t);
      const c=conds(v,g,neg,br),k=conds(kana,g,neg,br);
      if(g==='k'){if(neg)errs.push(at+' 来ない не поддержано');k.w[2]=k.w[2].replace('くた','きた');k.w[0]=k.w[0].replace('くたと','きたと')}
w=c.w;
      opts=w.map((x,i)=>{const a=align(x,k.w[i]);if(!a){errs.push(at+' align '+x+k.w[i]);return x}return enc(a)});
      g=[g+(neg?'n':''),Object.fromEntries(br.map(i=>[i,c.ok[i]]))];
    }else{
    w=forms(v,g,t);
    let k=forms(kana,g,t);
    if(g==='k'){const pre=kana.slice(0,-2);k=forms(pre+'こる','1',t);k[0]=t[0]==='る'?kana+t.slice(1):forms(pre+'きる','1',t)[0]}
    opts=w.map((x,i)=>{const a=align(x,k[i]);if(!a){errs.push(at+' align '+x+k[i]);return x}return enc(a)});
    }}
    if(new Set(w.filter(Boolean)).size<(ka&&kanji.SAME.includes(ka.t)?Math.max(2,w.length):4))errs.push(at+' одинаковые варианты');
    // предложение
    let clue=false,chars=[];for(const c of s){if(c==='[')clue=true;else if(c===']')clue=false;else chars.push([c,clue])}
    if(clue)errs.push(at+' скобки');
    const bi=chars.findIndex(c=>c[0]==='＿'),plain=chars.map(c=>c[0]).join(''),full=plain.replace('＿',w[ans]);
    if(seen.has(full))errs.push(at+' повтор');seen.add(full);
    // уровень: у слов по темам как в списке JLPT, в грамматике не легче самого трудного слова
    if(gi||ka){const o=gi||ka,l=jlpt.level(o.word,o.read);if(l&&l!==+lv&&!(gi&&/^(バン|パン)$/.test(o.word)))errs.push(`${at} уровень ${o.word}: N${lv}, в списке N${l}. Исправьте или впишите в data/jlpt_fix.txt`)}
    else{const h=hardest(full);if(h.hard<+lv)lvWarn.push(`${at} N${lv}, а ${h.words.filter(x=>x[1]===h.hard).map(x=>x[0]).join(', ')} N${h.hard}`)}
    // чтения
    const rd=[];let pos=0;const forced=[];
    const hit=[];for(const[a,b]of FIX.words){let i=-1;while((i=full.indexOf(a,i+1))>=0)hit.push([i,i+a.length,a,b])}
    for(const h of hit.sort((x,y)=>x[0]-y[0]||y[1]-x[1]))if(!forced.some(z=>h[0]<z[1]&&h[1]>z[0]))forced.push(h);
    const put=(p,surf,r)=>{if(!K.test(surf))return;const a=align(surf,r);if(!a){errs.push(at+' чтение '+surf+' '+r);return}
      let q=p;for(const[x,y]of a){if(y){rd.push([q,x,y]);reads[surf+'='+r]=(reads[surf+'='+r]||0)+1}q+=x.length}};
    for(const tok of tk.tokenize(full)){const p=pos;pos+=tok.surface_form.length;
      if(forced.some(z=>p<z[1]&&pos>z[0]))continue;
      if(p<bi+w[ans].length&&pos>bi){if(p<bi&&K.test(full.slice(p,bi))||pos>bi+w[ans].length&&K.test(full.slice(bi+w[ans].length,pos)))errs.push(at+' стык '+tok.surface_form);continue}
      if(K.test(tok.surface_form)&&!tok.reading)errs.push(at+' нет чтения '+tok.surface_form);else put(p,tok.surface_form,hira(tok.reading||''))}
    for(const z of forced){if(z[0]<bi+w[ans].length&&z[1]>bi)continue;put(z[0],z[2],z[3])}
    const R={},d=w[ans].length-1;for(const[p,x,y]of rd)R[p>bi?p-d:p]=[x,y];
    let q='',c=false;for(let i=0;i<chars.length;){const[ch,cl]=chars[i];if(cl!==c){q+=cl?'[':']';c=cl}
      if(R[i]){const[x,y]=R[i];if(chars.slice(i,i+x.length).some(z=>z[1]!==cl))errs.push(at+' подсказка режет '+x);q+=`{${x}|${y}}`;i+=x.length}else{q+=ch;i++}}
    if(c)q+=']';
    if(K.test(q.replace(/\{[^}]*\}/g,'')))errs.push(at+' кандзи без чтения: '+q);
    out[topic].push([ka?kanji.idOf(ka,4):crypto.createHash('md5').update(full).digest('hex').slice(0,7),+lv,pat,ans,v,g,q,opts,X,Y,ru,en,...(gi?[gi.mean]:ka?[ka]:[])]);
  }));
  if(lvWarn.length)console.log('ВНИМАНИЕ: предложение легче своих слов (уровень или data/jlpt_extra.txt):\n  '+lvWarn.join('\n  '));
  const all=Object.values(out).flat();
  // слова без предложения (первые в парах 反対語): уровень и фуригана
  for(const o of kanji.all)if(!o.s){const l=jlpt.level(o.word,o.read);if(!l&&![1,2,3,4,5].includes(+o.lv)||l&&l!==+o.lv)errs.push(`${o.at} уровень ${o.word}: N${o.lv}, в списке N${l}`);if(!align(o.word,o.read))errs.push(o.at+' чтение не по слову '+o.word)}
  const more=kanji.write(out.kanji,path.join(root,'docs','kanji.js'),o=>enc(align(o.word,o.read)||[]));
  if(new Set([...all.map(o=>o[0]),...more]).size!==all.length+more.length)errs.push('повтор id');
  const write=(file,name,opts,rows)=>fs.writeFileSync(path.join(root,'docs',file),`// Файл создан tools/build.js. Правьте data/*.txt\n// [id, уровень, схема, верная форма, глагол, ${opts}, X, Y, ru, en]\nconst ${name}=[\n`+rows.map(o=>JSON.stringify(o)).join(',\n')+'\n];\n');
  write('data.js','DATA','группа, предложение, [простая,受身,使役,使役受身]',out.voice);
  write('keigo.js','KEIGO','[правило, вид ошибки], предложение, [простая,尊敬語,謙譲語,неправильная]',out.keigo);
  write('cond.js','COND','[группа, {заменённая форма: правильная}], предложение, [と,ば,たら,なら]',out.cond);
  write('jita.js','JITA','связь пары, предложение, [自動詞,他動詞,自動詞＋ている,他動詞＋てある]',out.jita);
  write('yari.js','YARI','-, предложение, [あげる,くれる,もらう,差し上げる,くださる,いただく], из них четыре',out.yari);
  write('sou.js','SOU','вид слова, предложение, [様態そう,伝聞そう,よう,らしい,みたい, те же пять с ошибкой], из них четыре',out.sou);
  write('hazu.js','HAZU','-, предложение, [места из tools/hazu.js], из них четыре',out.hazu);
  write('joshi.js','JOSHI','-, предложение, [で,に,を,へ,と,が,から,の], из них четыре',out.joshi);
  write('giongo.js','GIONGO','-, предложение, [верное слово и три неверных]',out.giongo.map(o=>o));
  for(const[k,o]of Object.entries(out))console.log(k,o.length,'формы',(k==='yari'?[0,1,2,3,4,5]:k==='sou'||k==='joshi'?[0,1,2,3,4]:k==='hazu'?hazu.E.slice(0,19).map((_,i)=>i):[0,1,2,3]).map(i=>o.filter(x=>x[3]===i).length).join('/'),[5,4,3,2,1].map(i=>'N'+i+':'+o.filter(x=>x[1]===i).length).join(' '));
  // номер версии из sw.js ставится в адреса скриптов
  const D=path.join(__dirname,'..','docs'),ver=fs.readFileSync(path.join(D,'sw.js'),'utf8').match(/drill-v(\d+)/)[1],page=path.join(D,'index.html');
  fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace(/\.js\?v=\d+/g,'.js?v='+ver));
  // ключи значений для data/words/<код>.txt
  const wordKeys=[...new Set([...out.giongo.map(o=>'giongo:'+o[4]),...kanji.all.flatMap(k=>[k.t+':'+k.word,...k.parts.map(p=>'p:'+p)])])];
  errs.push(...require('./lang.js').check(),...require('./tr.js')(all.map(o=>o[0]),wordKeys));
  console.log(errs.join('\n'));
  if(process.argv[3]){console.log(Object.entries(verbs).map(x=>x.join('=')).join('  '));console.log(Object.keys(reads).join(' '))}
  if(errs.length)process.exitCode=1});
