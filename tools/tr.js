// Переводы -> docs/tr/<код>.js. Чего нет, показывается по-английски
//   data/tr/<код>.txt     предложения: id|перевод
//   data/words/<код>.txt  значения слов: giongo:ワンワン|…, shigoto:会社|… и частей слов: p:会|…
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
module.exports=(ids,words)=>{
  const errs=[],out=path.join(R,'docs','tr'),n=[];fs.mkdirSync(out,{recursive:true});
  const read=(dir,f,keys)=>{const m={},have=new Set(keys),file=path.join(R,'data',dir,f),at=dir+'/'+f;
    if(fs.existsSync(file))fs.readFileSync(file,'utf8').split(/\r?\n/).forEach((s,i)=>{if(!s)return;const j=s.indexOf('|'),k=s.slice(0,j),v=s.slice(j+1).trim();
      if(j<1||!v||/[<>|]/.test(v))errs.push(`${at}:${i+1} строка: ${s}`);else if(!have.has(k))errs.push(`${at}:${i+1} нет такого ключа: ${s}`);else if(m[k])errs.push(`${at}:${i+1} повтор ${k}`);m[k]=v});
    const no=keys.filter(k=>!m[k]);if(no.length)console.log(`ВНИМАНИЕ: ${at}: без перевода ${no.length} из ${keys.length}, покажем по-английски: ${no.slice(0,5).join(', ')}${no.length>5?'…':''}`);return m};
  for(const f of fs.readdirSync(path.join(R,'data','tr'))){const l=f.replace('.txt',''),a=read('tr',f,ids),b=read('words',f,words);
    n.push(`${l} ${Object.keys(a).length}+${Object.keys(b).length}`);
    fs.writeFileSync(path.join(out,l+'.js'),`// Файл создан tools/tr.js. Правьте data/tr/${f} и data/words/${f}\nTRS.${l}={\n${Object.entries({...a,...b}).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')}\n};\n`)}
  console.log(`переводы предложений из ${ids.length} + слов и частей из ${words.length}: ${n.join(', ')}`);return errs};
