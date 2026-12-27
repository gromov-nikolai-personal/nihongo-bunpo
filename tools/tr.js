// Переводы предложений: data/tr/<код>.txt (id|перевод) -> docs/tr/<код>.js. Чего нет, показывается по-английски
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
module.exports=ids=>{
  const errs=[],have=new Set(ids),src=path.join(R,'data','tr'),out=path.join(R,'docs','tr'),n=[];fs.mkdirSync(out,{recursive:true});
  for(const f of fs.readdirSync(src)){const l=f.replace('.txt',''),m={};
    fs.readFileSync(path.join(src,f),'utf8').split(/\r?\n/).forEach((s,i)=>{if(!s)return;const k=s.slice(0,7),v=s.slice(8).trim();
      if(s[7]!=='|'||!v||/[<>]/.test(v))errs.push(`tr/${f}:${i+1} строка: ${s}`);else if(!have.has(k))errs.push(`tr/${f}:${i+1} нет такого предложения: ${s}`);else if(m[k])errs.push(`tr/${f}:${i+1} повтор ${k}`);m[k]=v});
    n.push(l+' '+Object.keys(m).length);const no=ids.filter(k=>!m[k]);if(no.length)console.log(`ВНИМАНИЕ: tr/${f}: без перевода ${no.length} из ${ids.length}, покажем по-английски: ${no.slice(0,5).join(', ')}${no.length>5?'…':''}`);
    fs.writeFileSync(path.join(out,l+'.js'),`// Файл создан tools/tr.js. Правьте data/tr/${f}\nTRS.${l}={\n${Object.entries(m).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')}\n};\n`)}
  console.log('переводы предложений из '+ids.length+': '+n.join(', '));return errs};
