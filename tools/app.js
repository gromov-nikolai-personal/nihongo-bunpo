// Файлы для приложения из магазина: node tools/app.js  ->  www/ (копия docs/ без сервис-воркера и с app/native.js)
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),from=path.join(root,'docs'),to=path.join(root,'www');
fs.rmSync(to,{recursive:true,force:true});
fs.cpSync(from,to,{recursive:true,filter:f=>!['sw.js','manifest.webmanifest','.nojekyll'].includes(path.basename(f))});
fs.copyFileSync(path.join(root,'app/native.js'),path.join(to,'native.js'));
fs.copyFileSync(path.join(root,'node_modules/@capacitor/core/dist/capacitor.js'),path.join(to,'capacitor.js'));
const page=path.join(to,'index.html');let html=fs.readFileSync(page,'utf8');
const swap=(a,b)=>{if(html.split(a).length!==2)throw Error('index.html: не найдено или найдено не один раз: '+a);html=html.replace(a,()=>b)};
swap('<link rel="manifest" href="manifest.webmanifest">','');
swap('<script src="data.js','<script src="capacitor.js"></script><script src="native.js"></script><script src="data.js');
fs.writeFileSync(page,html);
console.log('www/ готова');
