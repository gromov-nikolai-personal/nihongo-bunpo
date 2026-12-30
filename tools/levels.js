// Самое трудное слово предложения: по нему ставим уровень вопросам на грамматику.
// Уровни слов: data/jlpt_extra.txt, затем data/kanji_*.txt, затем data/jlpt.txt с поправками
const fs=require('fs'),path=require('path'),J=require('./jlpt.js'),kanji=require('./kanji.js');
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
// выражения (慣用句) не считаем: в грамматике их слова встречаются и в прямом смысле
const own={};for(const o of kanji.all)if(o.t!=='kanyouku')own[o.word]=+o.lv;
for(const l of fs.readFileSync(path.join(__dirname,'..','data','jlpt_extra.txt'),'utf8').split(/\r?\n/))if(l&&l[0]!=='#'){const[n,w]=l.split('|');own[w]=+n}
const U={え:'う',け:'く',げ:'ぐ',せ:'す',て:'つ',ね:'ぬ',べ:'ぶ',め:'む',れ:'る'},I={い:'う',き:'く',ぎ:'ぐ',し:'す',ち:'つ',び:'ぶ',み:'む',り:'る'};
module.exports=tk=>{
  const c={},br=b=>c[b]??=tk.tokenize(b).map(t=>hira(t.reading||t.surface_form)).join(''),lv=(w,r=br(w))=>own[w]??J.level(w,r),base=t=>t.basic_form==='*'?t.surface_form:t.basic_form;
  // -> {words:[[слово, уровень или null]], hard: самый трудный известный уровень, unknown: есть ли слова без уровня}
  return s=>{const T=tk.tokenize(s),words=[];
    for(let i=0;i<T.length;i++){let hit=false;
      for(let n=Math.min(4,T.length-i);n>1&&!hit;n--){const p=T.slice(i,i+n),last=p[n-1];if(/助詞|助動詞|記号/.test(p[0].pos+last.pos))continue; // составные слова: 誕生日, お酒
        const h=p.slice(0,-1),w=h.map(x=>x.surface_form).join('')+base(last);if(!/[一-龯ァ-ヶ]/.test(w))continue;
        const l=lv(w,h.map(x=>hira(x.reading||x.surface_form)).join('')+br(base(last)));if(l){words.push([w,l]);i+=n-1;hit=true}}
      if(hit)continue;
      const k=T[i],b=base(k);if(!/^(名詞|動詞|形容詞|副詞)/.test(k.pos)||/固有名詞|数|接尾|非自立|代名詞/.test(k.pos_detail_1+k.pos_detail_2)||/^[ぁ-ん]{1,3}$/.test(b))continue;
      let l=lv(b);const z=b.slice(0,-2),y=b.slice(0,-1);
      if(!l&&b.endsWith('る')&&U[b.at(-2)])l=lv(z+U[b.at(-2)]); // 読める -> 読む
      if(!l&&I[b.at(-1)])l=lv(y+I[b.at(-1)])||lv(b+'る'); // 読み -> 読む
      words.push([b,l||null])}
    return{words,hard:Math.min(5,...words.filter(w=>w[1]).map(w=>w[1])),unknown:words.some(w=>!w[1])}}};
